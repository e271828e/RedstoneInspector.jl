// The detail pane (§5.5): each layout read field by field on
// flight_modes, the labelled facts with their titles, the open button beside the copy
// button, the links and face rows that select, the copy button; the six collapsible
// sections, their order, headings, states and keys (increment 10's look, 8.1); rates'
// TIMING, containers' folder keys and keyed member; the narrow pane's stacked rows;
// the docstring rendered from Markdown with the `@ref` link rule (§5.6),
// its code blocks scrolling sideways (the look pass's 3.2), a hostile
// source's HTML, image and script link inert; the open level in the assembly
// layout (§5.5; the look pass's 3.5), "open level" where a closed
// assembly has its Open button, its wires among the facts (the second look's 3.1 and
// 3.2); pinning stated on a primitive's own
// face alone (3.4); a location's file name kept whole with its line number (3.5);
// the pane's own keys, h j k l and the arrows scrolling it (increment 8b); a primitive
// root's "open level" mark (§5.5; the polish batch); every header at
// the narrowest pane, its path broken after a slash (the look pass of 2026-11-27, 1.1); a
// stacked parameter's name in the lighter color (3.2 and 4.4).
import { test, type Page } from "@playwright/test";
import { clickWire, cursor, drop, dropOver, expect, expectScrollKeys, fixtureText, live, openPath, openSection, paneRing, press, pressAll, readyLevel, SCROLL_STEP, section, shot, viewBox, widen } from "./fixtures";

/** The docs constant of `src/lib/docstring.ts`, read back by the check. */
const DOCS_URL = "https://e271828e.github.io/Redstone.jl/dev/";

const pane = (page: Page) => page.locator("aside.detail");
const faceRow = (page: Page, port: string) => pane(page).locator(`table.faces tr[data-port="${port}"]`);
const link = (page: Page, cls: "producer" | "consumer", path: string, port: string) =>
  pane(page).locator(`a.${cls}[data-path="${path}"][data-port="${port}"]`);
const fact = (page: Page, name: string) => pane(page).locator(`dl.facts dd[data-fact="${name}"]`);
/** TIMING's table, a row per pair. */
const pairRows = (page: Page) => section(page, "timing").locator("table.pairs tbody tr");
/** The pane's section headings in order, and the ones open. */
const sectionNames = (page: Page) => pane(page).locator("details.section").evaluateAll((ds) => ds.map((d) => (d as HTMLElement).dataset.section));
const openNames = (page: Page) => pane(page).locator("details.section[open]").evaluateAll((ds) => ds.map((d) => (d as HTMLElement).dataset.section));
/** The facts list's labels in order, and that each carries a one-sentence hover title. */
async function expectLabels(page: Page, labels: string[]) {
  const dts = pane(page).locator("dl.facts dt");
  await expect(dts).toHaveText(labels);
  for (const t of await dts.evaluateAll((els) => els.map((e) => e.getAttribute("title") ?? ""))) expect(t).toMatch(/^[A-Z].+\.$/);
}

test.describe("flight_modes", () => {
  test.beforeEach(async ({ page }) => {
    await drop(page, "flight_modes");
  });

  test("at load the pane shows the root level: its label, display name, path, the open level's mark, its counts and the root inputs as faces", async ({ page }) => {
    await expect(pane(page)).toHaveAttribute("data-kind", "level");
    await expect(pane(page)).toHaveAttribute("data-id", "");
    await expect(pane(page).locator("h2 .segment")).toHaveText("flight_modes");
    await expect(pane(page).locator("h2 .name")).toHaveText("Group");
    await expect(pane(page).locator(".path")).toHaveText("/");
    await expect(pane(page).locator(".path-line button.copy + span.level-mark")).toHaveText("open level");
    await expect(pane(page).locator("p.facts")).toHaveCount(0);
    await expect(pane(page).locator('dl.facts dd[data-fact="children"] ~ dd[data-fact="wires"]')).toHaveCount(1);
    await expect(fact(page, "children")).toHaveText("6");
    await expect(fact(page, "wires")).toHaveText("35");
    await expect(pane(page).locator("table.faces tr.in .face-name")).toHaveText(["h_ref", "V_ref", "δe_pilot", "δt_pilot", "mode"]);
    await expect(pane(page).locator("table.faces tr.out")).toHaveCount(0);
  });

  test("the open level takes the assembly layout: the mark where the open button stands, the root's facts with its wires, docstring, locations and parameters", async ({ page }) => {
    await expect(pane(page)).toHaveAttribute("data-kind", "level");
    await expect(pane(page)).toHaveAttribute("data-id", "");
    await expect(pane(page).locator("button.open-level")).toHaveCount(0);
    await expect(pane(page).locator(".path-line button.copy + span.level-mark")).toHaveCount(1);
    await expect(pane(page).locator("p.facts")).toHaveCount(0);
    await expectLabels(page, ["type", "class", "children", "wires"]);
    await expect(fact(page, "type").locator(".type")).toHaveText("Redstone.Group");
    await expect(fact(page, "class")).toHaveText("assembly");
    await expect(fact(page, "children")).toHaveText("6");
    await expect(fact(page, "wires")).toHaveText("35");
    // a Group has no type parameters, so its signature adds nothing to its type
    await expect(section(page, "signature")).toHaveCount(0);
    await openSection(page, "docstring");
    await expect(section(page, "docstring").locator("div.docstring")).toBeVisible();
    await openSection(page, "locations");
    await expect(pane(page).locator(".locations li")).toHaveCount(5);
    await expect(pane(page).locator(".locations li").first()).toBeVisible();
    await expect(pane(page).locator(".parameters tr")).toHaveCount(4);
    // the mark in the header, then the assembly's facts, docstring, locations, parameters and faces
    const order = await pane(page).evaluate((aside) => ["span.level-mark", "dl.facts", "div.docstring", ".locations", ".parameters", "table.faces"]
      .map((s) => [...aside.querySelectorAll("*")].indexOf(aside.querySelector(s)!)));
    expect(order.every((i) => i >= 0)).toBe(true);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
    // the faces carry the assembly layout's links column; a root input has no producer to name
    await expect(pane(page).locator("table.faces td.links")).toHaveCount(5);
    await expect(pane(page).locator("table.faces a.producer")).toHaveCount(0);
    await shot(page, "flight_modes", "", "detail-level");
  });

  test("inside cascade with nothing selected, a face row selects the level's pin and the row links its producer", async ({ page }) => {
    await openPath(page, "cascade");
    await expect(pane(page)).toHaveAttribute("data-kind", "level");
    await expect(pane(page)).toHaveAttribute("data-id", "cascade");
    await expect(pane(page).locator("h2 .segment")).toHaveText("cascade");
    await expect(fact(page, "member")).toHaveText("transparent container children, key cascade");
    await expect(faceRow(page, "cascade|in|h_ref").locator('a.producer[data-path=""][data-port="h_ref"]')).toHaveCount(1);
    await faceRow(page, "cascade|in|h_ref").locator(".face-name").click();
    await expect(page.locator('svg.canvas g.block.selected[data-id="⟨in⟩h_ref"]')).toHaveCount(1);
    await expect(page.locator(readyLevel("cascade"))).toHaveCount(1);
    await expect(pane(page)).toHaveAttribute("data-kind", "pin");
  });

  test("plant: the primitive layout's header, facts and no TIMING, closed docstring, parameters, locations, and faces with stages and links", async ({ page }) => {
    await page.locator('g.block[data-id="plant"]').click();
    await expect(pane(page)).toHaveAttribute("data-kind", "primitive");
    await expect(pane(page)).toHaveAttribute("data-id", "plant");
    await expect(pane(page).locator("h2 .segment")).toHaveText("plant");
    await expect(pane(page).locator("h2 .name")).toHaveText("Longitudinal");
    await expect(pane(page).locator(".path")).toHaveText("plant");
    // the labelled facts; a continuous primitive has no TIMING
    await expectLabels(page, ["type", "class", "member"]);
    await expect(fact(page, "class")).toHaveText("primitive, continuous");
    await expect(section(page, "timing")).toHaveCount(0);
    await expect(fact(page, "member")).toHaveText("transparent container children, key plant");
    await expect(fact(page, "member")).toHaveAttribute("title", /^Transparent: /);
    await expect(pane(page).locator(".alias")).toHaveCount(0);
    await expect(fact(page, "type").locator(".type")).toHaveText("RedstoneExamples.Longitudinal");
    await expect(pane(page).locator("button.open-level")).toHaveCount(0);
    await expect(section(page, "signature")).toHaveCount(0);
    await expect(pane(page).locator(".parameters tr")).toHaveCount(14);
    await openSection(page, "locations");
    await expect(pane(page).locator(".locations li")).toHaveCount(3);
    const docstring = section(page, "docstring");
    await expect(docstring).toHaveCount(1);
    await expect(docstring).not.toHaveAttribute("open");
    // the heading: the title alone, the call form left to the body
    await expect(docstring.locator("summary")).toHaveText("docstring");
    await expect(docstring.locator("div.docstring")).toContainText("Longitudinal(");
    await expect(docstring.locator("div.docstring a")).toHaveCount(0);
    await expect(pane(page).locator("table.faces tr.in .face-name")).toHaveText(["δe", "δt"]);
    await expect(pane(page).locator("table.faces tr.out .face-name")).toHaveText(["V", "γ", "θ", "q", "h", "α"]);
    await expect(pane(page).locator("table.faces tr[data-port] .face-type")).toHaveText(Array(8).fill("Float64"));
    await expect(pane(page).locator("table.faces tr[data-port] .face-kind")).toHaveText(Array(8).fill("float"));
    await expect(pane(page).locator("table.faces tr.out .stage")).toHaveText(Array(6).fill("1"));
    await expect(faceRow(page, "plant|out|V").locator(".stage")).toHaveText("1");
    await expect(faceRow(page, "plant|in|δe").locator("a.producer")).toHaveCount(1);
    await expect(link(page, "producer", "actuators/δe_lag", "y")).toHaveCount(1);
    await expect(link(page, "producer", "actuators/δt_lag", "y")).toHaveCount(1);
    // h's one terminal consumer, two levels down; the root input h_ref's pane holds a face with two
    const h = faceRow(page, "plant|out|h").locator("a.consumer");
    await expect(h).toHaveCount(1);
    await expect(faceRow(page, "plant|out|h").locator('a.consumer[data-path="sensing/air_data/h_meas"][data-port="truth"]')).toHaveCount(1);
    await expect(faceRow(page, "plant|out|α").locator("a.consumer")).toHaveCount(0);
    await shot(page, "flight_modes", "", "detail-primitive");
    await expect(docstring.locator("div.docstring")).toBeHidden();
    await docstring.locator("summary").click();
    await expect(docstring).toHaveAttribute("open");
    await expect(docstring.locator("div.docstring")).toBeVisible();
  });

  test("a consumer link selects that port on its level", async ({ page }) => {
    await page.locator('g.block[data-id="plant"]').click();
    await link(page, "consumer", "sensing/air_data/h_meas", "truth").click();
    await page.locator(readyLevel("sensing/air_data")).waitFor();
    await expect(page.locator('rect.port.selected[data-port="sensing/air_data/h_meas|in|truth"]')).toHaveCount(1);
    await expect(page.locator("svg.canvas .selected")).toHaveCount(1);
    await expect(pane(page)).toHaveAttribute("data-kind", "port");
    await expect(link(page, "producer", "plant", "h")).toHaveCount(1);
  });

  test("a producer link selects that port on its level", async ({ page }) => {
    await openPath(page, "sensing/air_data");
    await page.locator('g.block[data-id="sensing/air_data/h_meas"]').click();
    await link(page, "producer", "plant", "h").click();
    await page.locator(readyLevel("")).waitFor();
    await expect(page.locator('rect.port.selected[data-port="plant|out|h"]')).toHaveCount(1);
    await expect(page.locator("svg.canvas .selected")).toHaveCount(1);
    await expect(pane(page)).toHaveAttribute("data-kind", "port");
  });

  test("tracker/x_pack: the alias against the type", async ({ page }) => {
    await openPath(page, "tracker");
    await page.locator('g.block[data-id="tracker/x_pack"]').click();
    await expect(pane(page).locator("h2 .name")).toHaveText("Pack");
    await expect(fact(page, "type").locator(".alias")).toHaveText("Redstone.Library.Pack");
    await expect(fact(page, "type").locator(".type")).toHaveText("Redstone.Library.Junction");
    const signature = section(page, "signature");
    await expect(signature).not.toHaveAttribute("open");
    await expect(signature.locator("code")).toBeHidden();
    await expect(signature.locator("summary")).toHaveText("signature");
    // below the header: the facts, the signature, the docstring, the locations
    const order = await pane(page).evaluate((aside) => ["dl.facts", "code.signature", "div.docstring", ".locations"]
      .map((s) => [...aside.querySelectorAll("*")].indexOf(aside.querySelector(s)!)));
    expect(order.every((i) => i >= 0)).toBe(true);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
    await openSection(page, "signature");
    await expect(signature.locator("code")).toBeVisible();
    await expect(signature.locator("code")).toHaveText("Redstone.Library.Junction{Float64, StaticArraysCore.SVector{5, Float64}, (:V, :γ, :θ, :q, :h), typeof(Redstone.Library.pack)}");
    await expect(faceRow(page, "tracker/x_pack|in|h").locator('a.producer[data-path="sensing/air_data/h_meas"][data-port="y"]')).toHaveCount(1);
  });

  test("sensing: the closed assembly layout and its open button", async ({ page }) => {
    await openPath(page, "sensing");
    await page.keyboard.press("Backspace");
    await page.locator(readyLevel("")).waitFor();
    await page.locator('g.block[data-id="sensing"]').click();
    await expect(pane(page)).toHaveAttribute("data-kind", "assembly");
    await expect(pane(page).locator("h2 .name")).toHaveText("Group");
    await expectLabels(page, ["type", "class", "children", "wires", "member"]);
    await expect(fact(page, "class")).toHaveText("assembly");
    await expect(fact(page, "children")).toHaveText("3");
    await expect(fact(page, "wires")).toHaveText("10");
    await expect(pane(page).locator('dl.facts dt:text-is("wires")')).toHaveAttribute("title", "How many wires the assembly declares on its own level.");
    // the open button stands beside the copy button on the path line, and no mark
    await expect(pane(page).locator(".path-line button.copy + button.open-level")).toHaveCount(1);
    await expect(pane(page).locator("span.level-mark")).toHaveCount(0);
    await expect(pane(page).locator("table.faces tr.in .face-name")).toHaveText(["q", "θ", "γ", "h", "V"]);
    await expect(pane(page).locator("table.faces tr.out .face-name")).toHaveText(["q_meas", "θ_meas", "γ_meas", "h_meas", "V_meas"]);
    await expect(pane(page).locator("table.faces tr.out td.stage")).toHaveText(Array(5).fill("2"));
    await expect(pane(page).locator("table.faces tr.in td.stage")).toHaveText(Array(5).fill(""));
    await pane(page).locator("button.open-level").click();
    await page.locator(readyLevel("sensing")).waitFor();
    await expect(pane(page)).toHaveAttribute("data-kind", "level");
    await expect(pane(page).locator("table.faces tr.out td.stage")).toHaveText(Array(5).fill("2"));
  });

  test("actuators, whose outputs stage 1 computes inside: stage 1 in its rows, on its port and on its level's pin, as its open squares say", async ({ page }) => {
    await page.locator('g.block[data-id="actuators"]').click();
    await expect(pane(page).locator("table.faces tr.out td.stage")).toHaveText(["1", "1"]);
    await page.locator('rect.port.stage1[data-port="actuators|out|δe"]').click();
    await expect(pane(page).locator("p.facts")).toHaveText("stage 1");
    await openPath(page, "actuators");
    await page.locator('g.block[data-id="⟨out⟩δe"]').click();
    await expect(pane(page)).toHaveAttribute("data-kind", "pin");
    await expect(pane(page).locator("p.facts")).toHaveText("stage 1");
  });

  test("the root wire into sensing|in|h: the wire layout", async ({ page }) => {
    await clickWire(page, "sensing|in|h");
    await expect(pane(page)).toHaveAttribute("data-kind", "wire");
    await expect(pane(page)).toHaveAttribute("data-id", "sensing|in|h");
    await expect(pane(page).locator(".endpoints")).toContainText("plant/h");
    await expect(pane(page).locator(".endpoints")).toContainText("sensing/h");
    await expect(pane(page).locator("a.producer")).toHaveCount(1);
    await expect(link(page, "producer", "plant", "h")).toHaveCount(1);
    await expect(pane(page).locator("a.consumer")).toHaveCount(1);
    await expect(link(page, "consumer", "sensing/air_data/h_meas", "truth")).toHaveCount(1);
    await expect(pane(page).locator(".type")).toContainText("Float64");
    await expect(pane(page).locator(".type")).toContainText("float");
    await expect(pane(page).locator(".facts")).toContainText("level /");
    await shot(page, "flight_modes", "", "detail-wire");
  });

  test("pinning on a primitive's own face and a root input: the root's faces mark h_ref and V_ref, as their tags do, and the pin h_ref says pinned, mode not; the port θ_meas on cascade and the pin h_ref inside it say nothing", async ({ page }) => {
    await expect(pane(page).locator("table.faces tr.in td.pinned")).toHaveText(["◆", "◆", "", "", ""]);
    await expect(page.locator('.pinned[data-port="⟨in⟩h_ref|out|h_ref"] title')).toHaveText("h_ref pinned");
    await expect(page.locator('.pinned[data-port="⟨in⟩V_ref|out|V_ref"]')).toHaveCount(1);
    await expect(page.locator('.pinned[data-port="⟨in⟩mode|out|mode"]')).toHaveCount(0);
    await page.locator('g.block[data-id="⟨in⟩mode"]').click();
    await expect(pane(page).locator("p.facts")).toHaveText("not pinned");
    await page.locator('g.block[data-id="⟨in⟩h_ref"]').click();
    await expect(pane(page)).toHaveAttribute("data-kind", "pin");
    await expect(pane(page).locator(".type")).toContainText("Float64");
    await expect(pane(page).locator(".type")).toContainText("float");
    await expect(pane(page).locator("p.facts")).toHaveText("pinned");
    await expect(pane(page).locator(".root-input")).toHaveText("root input: h_ref Float64");
    await expect(pane(page).locator("a.consumer")).toHaveCount(2);
    await expect(link(page, "consumer", "cascade/h_ctl", "r")).toHaveCount(1);
    await expect(link(page, "consumer", "tracker/z_ref_pack", "h")).toHaveCount(1);
    // a closed assembly's port, fed by sensing's output
    await page.locator('rect.port[data-port="cascade|in|θ_meas"]').click();
    await expect(pane(page)).toHaveAttribute("data-kind", "port");
    await expect(pane(page)).toHaveAttribute("data-id", "cascade|in|θ_meas");
    await expect(pane(page).locator("p.facts")).toHaveCount(0);
    await expect(pane(page)).not.toContainText(/pinned/i);
    // the level's pin inside it, fed by the root input
    await openPath(page, "cascade");
    await page.locator('g.block[data-id="⟨in⟩h_ref"]').click();
    await expect(pane(page)).toHaveAttribute("data-kind", "pin");
    await expect(pane(page)).toHaveAttribute("data-id", "⟨in⟩h_ref");
    await expect(pane(page).locator("p.facts")).toHaveCount(0);
    await expect(pane(page)).not.toContainText(/pinned/i);
  });

  test("a face row selects its port on the canvas", async ({ page }) => {
    await page.locator('g.block[data-id="plant"]').click();
    // on the name cell: the row's middle may be a consumer link
    await faceRow(page, "plant|out|V").locator(".face-name").click();
    await expect(page.locator('rect.port.selected[data-port="plant|out|V"]')).toHaveCount(1);
    await expect(page.locator("svg.canvas .selected")).toHaveCount(1);
    await expect(pane(page)).toHaveAttribute("data-kind", "port");
    await expect(pane(page).locator("p.facts")).toHaveText("stage 1 · not pinned");
  });

  test("the copy button writes the path to the clipboard", async ({ page, context, browserName }) => {
    test.skip(browserName === "firefox", "clipboard permissions are Chromium's");
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.locator('g.block[data-id="plant"]').click();
    await pane(page).locator("button.copy").click();
    await expect(pane(page).locator("button.copy")).toHaveText("Copied");
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("plant");
  });

  test("the copy button writes the root's path as the pane spells it", async ({ page, context, browserName }) => {
    test.skip(browserName === "firefox", "clipboard permissions are Chromium's");
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await pane(page).locator("button.copy").click();
    await expect(pane(page).locator("button.copy")).toHaveText("Copied");
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("/");
  });

  test("a location click writes its file label to the clipboard", async ({ page, context, browserName }) => {
    test.skip(browserName === "firefox", "clipboard permissions are Chromium's");
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.locator('g.block[data-id="plant"]').click();
    await openSection(page, "locations");
    const first = pane(page).locator(".locations li").first();
    const label = (await first.locator(".file").textContent())!;
    await first.locator("button.location").click();
    await expect(first.locator(".copied")).toHaveCount(1);
    const text = await page.evaluate(() => navigator.clipboard.readText());
    expect(text).toMatch(/:\d+$/);
    expect(text).toContain(label);
  });

  test("tracker/lqr: the long face types wrap, the pane does not scroll sideways", async ({ page }) => {
    await openPath(page, "tracker");
    await page.locator('g.block[data-id="tracker/lqr"]').click();
    await expect(pane(page)).toHaveAttribute("data-id", "tracker/lqr");
    const body = page.locator('.pane[data-pane="detail"] .body');
    const widths = () => body.evaluate((e) => ({ scroll: e.scrollWidth, client: e.clientWidth }));
    const wide = await widths();
    expect(wide.scroll).toBe(wide.client);
    // The same at the pane's narrowest width, through the stored prefs, so the fonts of the machine decide nothing.
    await page.evaluate(() => localStorage.setItem("redstone-inspector/prefs",
      JSON.stringify({ version: 1, sizes: { tree: 280, detail: 240, drawer: 200 }, collapsed: { tree: false, detail: false } })));
    await drop(page, "flight_modes");
    await openPath(page, "tracker");
    await page.locator('g.block[data-id="tracker/lqr"]').click();
    await expect(pane(page)).toHaveAttribute("data-id", "tracker/lqr");
    const narrow = await widths();
    expect(narrow.client).toBeLessThan(wide.client);
    expect(narrow.scroll).toBe(narrow.client);
  });
});

// flight_modes declares no anchor but A₀; failure_nested's ctl/pi keys its own, Absolute(1//50), in ctl
test("failure_nested's ctl/pi: a discrete primitive's TIMING is its timing table, with no scope row on its own anchor A₁, a build's two rows, and its chain line", async ({ page }) => {
  await drop(page, "failure_nested");
  await openPath(page, "ctl");
  await page.locator('g.block[data-id="ctl/pi"]').click();
  await expectLabels(page, ["type", "class", "member"]);
  await expect(fact(page, "class")).toHaveText("primitive, discrete");
  await openSection(page, "timing");
  await expect(pairRows(page)).toHaveText([/^anchor\s*A₁ \(pi\)\s*Dₐ = 1\s*Φₐ = 0\s*ticks of A₁$/, /^seconds\s*Δt = 1\/50 s\s*τ = 0$/]);
  await expect(section(page, "timing").locator('tr[data-pair="anchor"] .name')).toHaveAttribute("title", "pi at ctl");
  await expect(section(page, "timing").locator("p.chain")).toHaveText("pi = Absolute(1//50, 0//1)");
});

for (const [fixture, long] of [["flight_modes", "selection/tracker_engaged"], ["approach_deployment", "vehicle/actuators/δe_limiter"]] as const) {
  test(`${fixture} at the narrowest pane, 240 px: every node's and every port's header breaks its path after a slash and the pane never scrolls sideways (the look pass, 1.1)`, async ({ page }) => {
    test.setTimeout(120_000);
    await page.goto("/");
    await page.evaluate(() => localStorage.setItem("redstone-inspector/prefs",
      JSON.stringify({ version: 1, sizes: { tree: 280, detail: 240, drawer: 200 }, collapsed: { tree: false, detail: false } })));
    await drop(page, fixture);
    for (let c = page.locator("nav.tree .row:not(.expanded) button.chevron"); await c.count(); ) await c.first().click();
    const paths = await page.locator("nav.tree .row.node").evaluateAll((rs) => rs.map((r) => r.getAttribute("data-path")!));
    const body = page.locator('.pane[data-pane="detail"] .body');
    const over = () => body.evaluate((e) => e.scrollWidth - e.clientWidth);
    const node = (p: string) => page.locator(`nav.tree .row[data-path="${p}"] .segment`).first().click();
    for (const p of paths) {
      await node(p);
      expect(await over(), p).toBeLessThanOrEqual(0);
      const ports = pane(page).locator("table.faces tr[data-port]");
      for (let i = 0, n = await ports.count(); i < n; i++) {
        const id = await ports.nth(i).getAttribute("data-port");
        await ports.nth(i).locator(".face-name").click();
        await expect(pane(page)).toHaveAttribute("data-kind", /^(port|pin)$/);
        expect(await over(), id!).toBeLessThanOrEqual(0);
        await node(p);
      }
    }
    // the fixture shows the case: this path is wider than its line, so it takes two lines
    await node(long);
    const lines = await pane(page).locator(".path-line .path").evaluate((e) => {
      const r = document.createRange();
      r.selectNodeContents(e);
      return new Set([...r.getClientRects()].map((q) => Math.round(q.top))).size;
    });
    expect(lines).toBeGreaterThan(1);
  });
}

test("rates: level fast's TIMING after the locations and before the parameters, with no scope row on its own anchor; hold's against its scope", async ({ page }) => {
  await drop(page, "rates");
  await openPath(page, "fast");
  await expect(pane(page)).toHaveAttribute("data-kind", "level");
  expect(await sectionNames(page)).toEqual(["docstring", "locations", "timing", "parameters", "faces"]);
  await openSection(page, "timing");
  await expect(pairRows(page)).toHaveText([/^anchor\s*A₁ \(fast\)\s*Dₐ = 1\s*Φₐ = 0\s*ticks of A₁$/, /^seconds\s*Δt = 1\/50 s\s*τ = 0$/]);
  await expect(section(page, "timing").locator("p.chain")).toHaveCount(0);
  await page.locator('g.block[data-id="fast/outer"]').dblclick();
  await page.locator(readyLevel("fast/outer")).waitFor();
  await page.locator('g.block[data-id="fast/outer/hold"]').click();
  await expect(pairRows(page)).toHaveText([/^scope\s*fast\/outer\s*Dₛ = 1\s*Φₛ = 0\s*ticks of fast\/outer$/, /^anchor\s*A₁ \(fast\)\s*Dₐ = 2\s*Φₐ = 0\s*ticks of A₁$/, /^seconds\s*Δt = 1\/25 s\s*τ = 0$/]);
  await expect(section(page, "timing").locator("p.chain")).toHaveText("fast = Absolute(1//50, 0//1) → outer = Relative(2, 0)");
});

/** Each section's own content, seen only while the section is open. */
const CONTENT: Record<string, string> = {
  signature: "code.signature", docstring: "div.docstring", locations: "ul.locations", timing: "table.pairs", parameters: "table.parameters", faces: "table.faces",
};
/** The states as they load: the first four collapsed, the last two open. */
const FIRST = ["parameters", "faces"];
/** The sections open, each state read off its content's visibility too. */
async function expectOpen(page: Page, open: string[]) {
  expect(await openNames(page)).toEqual(open);
  for (const n of await sectionNames(page)) {
    const body = section(page, n!).locator(CONTENT[n!]).first();
    if (open.includes(n!)) await expect(body, n).toBeVisible();
    else await expect(body, n).toBeHidden();
  }
}

test("flight_modes's cascade/h_ctl: the six sections in order under one heading style, a pin's headings' own, the first four collapsed; a heading's click opens and closes it", async ({ page }) => {
  await drop(page, "flight_modes");
  await openPath(page, "cascade");
  /** A heading's look: its case, size, weight, spacing and color. */
  const look = (h: ReturnType<Page["locator"]>) => h.evaluateAll((hs) => hs.map((e) => {
    const c = getComputedStyle(e);
    return [c.textTransform, c.fontSize, c.fontWeight, c.letterSpacing, c.color, c.fontFamily].join(" ");
  }));
  await page.locator('g.block[data-id="⟨in⟩h_ref"]').click();
  await expect(pane(page)).toHaveAttribute("data-kind", "pin");
  await expect(pane(page).locator("details")).toHaveCount(0);
  const fixed = await look(pane(page).locator("h3"));
  expect(new Set(fixed).size).toBe(1);
  expect(fixed[0]).toContain("uppercase");
  await page.locator('g.block[data-id="cascade/h_ctl"]').click();
  expect(await sectionNames(page)).toEqual(["signature", "docstring", "locations", "timing", "parameters", "faces"]);
  // after the facts, the six alone
  expect(await pane(page).locator("dl.facts ~ *").evaluateAll((es) => es.map((e) => e.className.split(" ")[0]))).toEqual(Array(6).fill("section"));
  await expect(pane(page).locator("details.section > summary > h3")).toHaveText(["signature", "docstring", "locations", "timing", "parameters", "faces"]);
  expect(new Set([...await look(pane(page).locator("h3")), ...fixed]).size).toBe(1);
  expect(await look(pane(page).locator("h3"))).toHaveLength(6);
  // each heading shows its disclosure marker
  expect(await pane(page).locator("details.section > summary").evaluateAll((es) => es.filter((e) => {
    const c = getComputedStyle(e);
    return c.display !== "list-item" || c.listStyleType === "none";
  }).length)).toBe(0);
  await expectOpen(page, FIRST);
  for (const n of ["signature", "docstring", "locations", "timing"]) await section(page, n).locator("summary").click();
  await expectOpen(page, ["signature", "docstring", "locations", "timing", "parameters", "faces"]);
  await shot(page, "flight_modes", "cascade", "detail-sections");
  for (const n of ["docstring", "parameters", "faces"]) await section(page, n).locator("summary").click();
  await expectOpen(page, ["signature", "locations", "timing"]);
});

test("flight_modes: a section's state is every node's, kept across selections, levels, a climb, a pin's pane between and a drop over the model", async ({ page }) => {
  await drop(page, "flight_modes");
  await openPath(page, "cascade");
  await page.locator('g.block[data-id="cascade/h_ctl"]').click();
  await section(page, "docstring").locator("summary").click();
  await section(page, "timing").locator("summary").click();
  await section(page, "parameters").locator("summary").click();
  const open = ["docstring", "timing", "faces"];
  await expectOpen(page, open);
  await page.locator('g.block[data-id="cascade/θ_ctl"]').click();
  await expect(pane(page)).toHaveAttribute("data-id", "cascade/θ_ctl");
  await expectOpen(page, open);
  // the docstring and the table are the new selection's
  await expect(section(page, "timing").locator("p.chain")).toHaveText(/^θ_ctl = /);
  await page.locator('g.block[data-id="⟨in⟩h_ref"]').click();
  await expect(pane(page)).toHaveAttribute("data-kind", "pin");
  await press(page, "Escape");
  await expect(pane(page)).toHaveAttribute("data-kind", "level");
  await expectOpen(page, open.filter((n) => n !== "timing"));
  await page.locator('nav.breadcrumb a[data-path=""]').click();
  await page.locator(readyLevel("")).waitFor();
  await page.locator('g.block[data-id="plant"]').click();
  await expectOpen(page, ["docstring", "faces"]);
  await openPath(page, "sensing/imu");
  await page.locator('g.block[data-id="sensing/imu/q_noise"]').click();
  await expectOpen(page, open);
  await dropOver(page, "flight_modes_deployment");
  await expect(pane(page)).toHaveAttribute("data-id", "sensing/imu/q_noise");
  await expect(section(page, "timing").locator('tr[data-pair="base grid"]')).toHaveCount(1);
  await expectOpen(page, open);
});

test("a live tab: the sections' state stands across a push, and a reload resets it", async ({ page }) => {
  const mock = await live(page, "/");
  await expect.poll(() => mock.sent.length).toBe(1);
  mock.send(fixtureText("library"));
  await page.locator(readyLevel("")).waitFor();
  await page.locator('g.block[data-id="d_pid"]').click();
  await expectOpen(page, FIRST);
  await section(page, "timing").locator("summary").click();
  await section(page, "faces").locator("summary").click();
  await expectOpen(page, ["timing", "parameters"]);
  mock.send(fixtureText("library_deployment"));
  await expect(page.locator("footer.status")).toHaveAttribute("data-kind", "deployment");
  await expect(pane(page)).toHaveAttribute("data-id", "d_pid");
  await expectOpen(page, ["timing", "parameters"]);
  await page.reload();
  await expect.poll(() => mock.sent.length).toBe(2);
  mock.send(fixtureText("library"));
  await page.locator(readyLevel("")).waitFor();
  await page.locator('g.block[data-id="d_pid"]').click();
  await expectOpen(page, FIRST);
});

test("the keyboard on a section's heading: Space and Enter open and close it on a primitive; with a closed assembly selected both still press the heading and Shift-j opens the assembly; z j scrolls the pane, Escape clears the selection, Tab leaves for the next region", async ({ page }) => {
  await drop(page, "timing_deployment");
  await openPath(page, "fast");
  await page.locator('g.block[data-id="fast/inner"]').click();
  const summary = section(page, "timing").locator("summary");
  await summary.focus();
  await expect(page.locator("aside.detail.focused")).toHaveCount(1);
  const focused = () => summary.evaluate((e) => e === document.activeElement);
  for (const key of [" ", "Enter"]) {
    await press(page, key);
    await expect(section(page, "timing").locator("table.pairs"), key).toBeVisible();
    await press(page, key);
    await expect(section(page, "timing").locator("table.pairs"), key).toBeHidden();
    expect(await focused()).toBe(true);
  }
  // the state stands on the next node, a closed assembly
  await press(page, " ");
  await page.locator('g.block[data-id="fast/outer"]').click();
  await expect(pane(page)).toHaveAttribute("data-kind", "assembly");
  await summary.focus();
  await expect(section(page, "timing").locator("table.pairs")).toBeVisible();
  await press(page, " ");
  await expect(section(page, "timing").locator("table.pairs")).toBeHidden();
  await press(page, "Enter");
  await expect(section(page, "timing").locator("table.pairs")).toBeVisible();
  await press(page, "Enter");
  await expect(section(page, "timing").locator("table.pairs")).toBeHidden();
  await expect(page.locator("svg.canvas")).toHaveAttribute("data-level", "fast");
  // the shell's own keys: z j scrolls the pane's body by the step
  await openSection(page, "docstring");
  await summary.focus();
  const body = page.locator('.pane[data-pane="detail"] .body');
  await body.evaluate((e) => e.scrollTo(0, 0));
  await pressAll(page, "z", "j");
  expect(await body.evaluate((e) => e.scrollTop)).toBe(SCROLL_STEP);
  await pressAll(page, "z", "k");
  expect(await body.evaluate((e) => e.scrollTop)).toBe(0);
  // Shift-j opens the selected assembly, the section left as it stands, and the region keeps the focus
  await press(page, "Shift+J");
  await page.locator(readyLevel("fast/outer")).waitFor();
  await expect(pane(page)).toHaveAttribute("data-kind", "level");
  await expect(section(page, "timing").locator("table.pairs")).toBeHidden();
  await expect(page.locator("aside.detail.focused")).toHaveCount(1);
  // Escape clears a selection from a heading, and Tab moves to the drawer
  await page.locator('g.block[data-id="fast/outer/hold"]').click();
  await summary.focus();
  await press(page, "Escape");
  await expect(pane(page)).toHaveAttribute("data-kind", "level");
  await summary.focus();
  await press(page, "Tab");
  await expect(page.locator("section.drawer.focused")).toHaveCount(1);
});

test("a section shows only with content: timing_deployment's staggered has no signature apart from its type and no parameters, frozen no timing either; a port's and a wire's headings stay fixed", async ({ page }) => {
  await drop(page, "timing_deployment");
  await page.locator('g.block[data-id="staggered"]').click();
  expect(await sectionNames(page)).toEqual(["docstring", "locations", "timing", "faces"]);
  await page.locator('g.block[data-id="frozen"]').click();
  expect(await sectionNames(page)).toEqual(["docstring", "locations", "faces"]);
  await page.locator('rect.port[data-port="frozen|out|out"]').click();
  await expect(pane(page)).toHaveAttribute("data-kind", "port");
  await expect(pane(page).locator("details")).toHaveCount(0);
  await expect(pane(page).locator("h3")).toHaveText(["Fed by", "Feeds"]);
  await clickWire(page, "fast|in|in");
  await expect(pane(page)).toHaveAttribute("data-kind", "wire");
  await expect(pane(page).locator("details")).toHaveCount(0);
  await expect(pane(page).locator("h3")).toHaveText(["Terminal producer", "Terminal consumers"]);
});

test("containers: the folder's keys select their nodes", async ({ page }) => {
  await drop(page, "containers");
  await page.locator('nav.tree .row[data-path="gains"]').click();
  await expect(pane(page).locator(".keys a")).toHaveText(["a", "b"]);
  await pane(page).locator('.keys a[data-path="gains/a"]').click();
  await expect(pane(page)).toHaveAttribute("data-kind", "primitive");
  await expect(pane(page)).toHaveAttribute("data-id", "gains/a");
  await expect(section(page, "signature")).toHaveCount(0);
  await expect(page.locator('nav.tree .row.selected[data-path="gains/a"]')).toHaveCount(1);
  await expect(page.locator('g.block.selected[data-id="gains/a"]')).toHaveCount(1);
  await expect(fact(page, "member")).toHaveText("keyed container gains, key a");
  await expect(fact(page, "member")).toHaveAttribute("title", /^Keyed: /);
});

/** The client boxes of a row's cells, by class. */
const cells = (page: Page, row: string, classes: string[]) => pane(page).locator(row).first().evaluate((tr, classes) =>
  Object.fromEntries(classes.map((c) => {
    const r = tr.querySelector(`.${c}`)!.getBoundingClientRect();
    return [c, { left: r.left, top: r.top, bottom: r.bottom, width: r.width }];
  })), classes);
/** Stores the detail pane's width in the prefs and drops flight_modes with plant selected. */
async function plantAt(page: Page, detail: number) {
  await drop(page, "flight_modes");
  await page.evaluate((detail) => localStorage.setItem("redstone-inspector/prefs",
    JSON.stringify({ version: 1, sizes: { tree: 280, detail, drawer: 200 }, collapsed: { tree: false, detail: false } })), detail);
  await drop(page, "flight_modes");
  await page.locator('g.block[data-id="plant"]').click();
  await expect(pane(page)).toHaveAttribute("data-id", "plant");
}

for (const [fixture, level, id] of [["kinds", "", "nt"], ["library", "", "ss"]] as const) {
  test(`${fixture}'s ${id}: stacked at the default 360 px, each parameter's name takes the lighter text color and its value the text color; in two columns at 600 px both the text color (the look pass, 3.2 and 4.4)`, async ({ page }) => {
    const colors = () => pane(page).locator("table.parameters").evaluate((t) => {
      const probe = (v: string) => {
        const s = document.createElement("span");
        s.style.color = `var(${v})`;
        t.appendChild(s);
        const c = getComputedStyle(s).color;
        s.remove();
        return c;
      };
      const rows = [...t.querySelectorAll("tr")];
      return {
        light: probe("--text-light"), text: probe("--text"), rows: rows.length,
        names: [...new Set(rows.map((r) => getComputedStyle(r.querySelector(".param-name code")!).color))],
        values: [...new Set(rows.map((r) => getComputedStyle(r.querySelector(".param-value code")!).color))],
        stacked: rows.every((r) => r.querySelector(".param-value")!.getBoundingClientRect().top >= r.querySelector(".param-name")!.getBoundingClientRect().bottom - 1),
      };
    });
    for (const [detail, stacked] of [[360, true], [600, false]] as const) {
      await page.goto("/");
      await page.evaluate((detail) => localStorage.setItem("redstone-inspector/prefs",
        JSON.stringify({ version: 1, sizes: { tree: 280, detail, drawer: 200 }, collapsed: { tree: false, detail: false } })), detail);
      await drop(page, fixture);
      if (level) await openPath(page, level);
      await page.locator(`g.block[data-id="${id}"]`).click();
      await expect(pane(page)).toHaveAttribute("data-id", id);
      await openSection(page, "parameters");
      const c = await colors();
      expect(c.rows).toBeGreaterThan(0);
      expect(c.light).not.toBe(c.text);
      expect(c.stacked, `${detail} px`).toBe(stacked);
      expect(c.names, `${detail} px`).toEqual([stacked ? c.light : c.text]);
      expect(c.values, `${detail} px`).toEqual([c.text]);
      if (stacked) await shot(page, fixture, level, `stacked-names-${id}`);
    }
  });
}

test("a narrow pane stacks each parameter's summary under its name and each face's facts; a wide one keeps the rows", async ({ page }) => {
  await plantAt(page, 240);
  const width = await pane(page).locator("table.parameters").evaluate((t) => t.getBoundingClientRect().width);
  const p = await cells(page, "table.parameters tr", ["param-name", "param-value"]);
  expect(p["param-value"].top).toBeGreaterThanOrEqual(p["param-name"].bottom - 1);
  for (const c of ["param-name", "param-value"]) expect(p[c].width, c).toBeGreaterThan(width - 2);
  const f = await cells(page, 'table.faces tr[data-port="plant|out|V"]', ["face-name", "face-kind", "face-type", "stage", "links"]);
  expect(Math.abs(f["face-kind"].top - f["face-name"].top)).toBeLessThan(2);
  expect(f["face-kind"].left).toBeGreaterThan(f["face-name"].left);
  expect(f["face-type"].top).toBeGreaterThanOrEqual(f["face-name"].bottom - 1);
  for (const c of ["stage", "links"]) expect(f[c].top, c).toBeGreaterThanOrEqual(f["face-type"].bottom - 1);
  await expect(pane(page).locator("table.faces thead")).toBeHidden();
  await expect(pane(page).locator(".parameters tr")).toHaveCount(14);
  await shot(page, "flight_modes", "", "detail-narrow");

  await plantAt(page, 600);
  const q = await cells(page, "table.parameters tr", ["param-name", "param-value"]);
  expect(Math.abs(q["param-value"].top - q["param-name"].top)).toBeLessThan(2);
  const g = await cells(page, 'table.faces tr[data-port="plant|out|V"]', ["face-name", "face-type", "stage"]);
  expect(Math.abs(g["face-type"].top - g["face-name"].top)).toBeLessThan(2);
  expect(Math.abs(g.stage.top - g["face-name"].top)).toBeLessThan(2);
  await expect(pane(page).locator("table.faces thead")).toBeVisible();
  await expect(pane(page).locator("table.faces thead th")).toHaveText(["", "face", "type", "kind", "", "stage", "from / to"]);
  await expect(pane(page).locator('table.faces thead th:text-is("stage")')).toHaveAttribute("title", "an output's stage, or an input's NoFeedthrough mark");
  await shot(page, "flight_modes", "", "detail-wide");
});

// the pin bump to 956242b, ruling 6: a marked input reads no feedthrough in the stage cell an input leaves empty
const NO_FEEDTHROUGH_TITLE = "Marked NoFeedthrough: y_feedthrough does not read this input, so it adds no feedthrough edge.";
for (const width of [600, 240]) {
  test(`cascade/h_ctl at ${width} px: its marked saturation, engaged and v read no feedthrough in the stage cell, titled, never with the stacked stage prefix; r and y read nothing; the port's facts line says so`, async ({ page }) => {
    await plantAt(page, width);
    await openPath(page, "cascade");
    await page.locator('g.block[data-id="cascade/h_ctl"]').click();
    await expect(pane(page)).toHaveAttribute("data-id", "cascade/h_ctl");
    const stage = (name: string) => faceRow(page, `cascade/h_ctl|in|${name}`).locator("td.stage");
    for (const name of ["saturation", "engaged", "v"]) {
      await expect(stage(name), name).toHaveText("no feedthrough");
      await expect(stage(name), name).toHaveClass(/\bno-feedthrough\b/);
      await expect(stage(name), name).toHaveAttribute("title", NO_FEEDTHROUGH_TITLE);
      expect(await stage(name).evaluate((e) => getComputedStyle(e, "::before").content), name).toBe("none");
    }
    for (const name of ["r", "y"]) {
      await expect(stage(name), name).toHaveText("");
      await expect(stage(name), name).not.toHaveAttribute("title");
    }
    await expect(pane(page).locator("td.stage.no-feedthrough")).toHaveCount(3);
    // an output's cell keeps its stage, and its prefix where the rows stack
    const u = faceRow(page, "cascade/h_ctl|out|u").locator("td.stage");
    await expect(u).toHaveText("2");
    expect(await u.evaluate((e) => getComputedStyle(e, "::before").content)).toBe(width < 420 ? '"stage "' : "none");
    expect(await pane(page).evaluate((e) => e.closest(".body")!.scrollWidth - e.closest(".body")!.clientWidth)).toBeLessThanOrEqual(0);
    await shot(page, "flight_modes", "cascade", `detail-no-feedthrough-${width}`);
    await faceRow(page, "cascade/h_ctl|in|v").locator(".face-name button.row").click();
    await expect(pane(page)).toHaveAttribute("data-kind", "port");
    await expect(pane(page).locator("p.facts")).toHaveText("no feedthrough · not pinned");
    await page.locator('g.block[data-id="cascade/h_ctl"]').click();
    await faceRow(page, "cascade/h_ctl|in|y").locator(".face-name button.row").click();
    await expect(pane(page).locator("p.facts")).toHaveText("not pinned");
  });
}

test("the level's facts count its children and wires: aircraft's one child and two wires, kinds' eight and ten", async ({ page }) => {
  await drop(page, "aircraft");
  await expect(fact(page, "children")).toHaveText("1");
  await expect(fact(page, "wires")).toHaveText("2");
  await drop(page, "kinds");
  await expect(fact(page, "children")).toHaveText("8");
  await expect(fact(page, "wires")).toHaveText("10");
});

test("kinds: the root's output faces, fed by pinned primitives, carry no pinned mark, nor does the pin ⟨out⟩i; the primitive's own port does", async ({ page }) => {
  await drop(page, "kinds");
  await expect(pane(page).locator("table.faces tr.out")).toHaveCount(9);
  await expect(pane(page).locator("table.faces td.pinned")).toHaveText(Array(9).fill(""));
  await page.locator('g.block[data-id="⟨out⟩i"]').click();
  await expect(pane(page)).toHaveAttribute("data-kind", "pin");
  await expect(pane(page).locator("p.facts")).toHaveText("stage 1");
  await expect(pane(page)).not.toContainText(/pinned/i);
  await page.locator('rect.port[data-port="i|out|y"]').click();
  await expect(pane(page)).toHaveAttribute("data-kind", "port");
  // the stage and the mark, no kind word
  await expect(pane(page).locator("p.facts")).toHaveText("stage 1 · pinned");
});

test("flight_modes: a location's file name stays on one line with its line number at pane widths 240, 360, 380 and 420", async ({ page }) => {
  for (const detail of [240, 360, 380, 420]) {
    await drop(page, "flight_modes");
    await page.evaluate((detail) => localStorage.setItem("redstone-inspector/prefs",
      JSON.stringify({ version: 1, sizes: { tree: 280, detail, drawer: 200 }, collapsed: { tree: false, detail: false } })), detail);
    await drop(page, "flight_modes");
    await openSection(page, "locations");
    await expect(pane(page).locator(".locations li")).toHaveCount(5);
    // the tops of the characters from the last slash's successor to the line number's end, read from each one's rect
    const lines = await pane(page).locator(".locations .file").evaluateAll((files) => files.map((file) => {
      const text = file.textContent!;
      const tops = new Set<number>();
      const walker = document.createTreeWalker(file, NodeFilter.SHOW_TEXT);
      let offset = 0, start = text.lastIndexOf("/") + 1;
      for (let n = walker.nextNode(); n; n = walker.nextNode()) {
        const len = n.textContent!.length;
        for (let i = Math.max(0, start - offset); i < len; i++) {
          const r = document.createRange();
          r.setStart(n, i);
          r.setEnd(n, i + 1);
          tops.add(Math.round(r.getBoundingClientRect().top));
        }
        offset += len;
      }
      return { text, lines: tops.size };
    }));
    expect(lines.length).toBe(5);
    for (const l of lines) expect(l.lines, `${detail}: ${l.text}`).toBe(1);
  }
});

test("library: integrator's docstring rendered, the signature a code block, fourteen @ref links opening the core's docs in a new tab", async ({ page }) => {
  await drop(page, "library");
  await page.locator('g.block[data-id="integrator"]').click();
  const docstring = section(page, "docstring");
  await docstring.locator("summary").click();
  await expect(docstring).toHaveAttribute("open");
  const body = docstring.locator("div.docstring");
  await expect(body.locator('a[target="_blank"][rel="noopener"]')).toHaveCount(14);
  await expect(body.locator("a")).toHaveCount(14);
  await expect(body.locator(`a[href^="${DOCS_URL}glossary/#g-"]`)).toHaveCount(11);
  await expect(body.locator('a[href$="api/#Redstone.Library.LimitedIntegrator"]')).toHaveCount(1);
  await expect(body.locator("pre code").first()).toHaveText("Integrator(; x0 = 0.0, reset::Bool = false) -> Integrator");
  await expect(body).not.toContainText("@ref");
});

test("library: lqr's long signatures stay on their lines, the code block scrolling sideways at the default pane", async ({ page }) => {
  await drop(page, "library");
  await page.locator('g.block[data-id="lqr"]').click();
  const docstring = section(page, "docstring");
  await docstring.locator("summary").click();
  await expect(docstring).toHaveAttribute("open");
  const pre = docstring.locator("div.docstring pre").first();
  const m = await pre.evaluate((e) => ({ scroll: e.scrollWidth, client: e.clientWidth, space: getComputedStyle(e).whiteSpace, overflow: getComputedStyle(e).overflowX }));
  expect(m.space).toBe("pre");
  expect(m.overflow).toBe("auto");
  expect(m.scroll).toBeGreaterThan(m.client);
  // the pane itself does not scroll sideways
  const body = await page.locator('.pane[data-pane="detail"] .body').evaluate((e) => ({ scroll: e.scrollWidth, client: e.clientWidth }));
  expect(body.scroll).toBe(body.client);
});

test("a hostile docstring: raw HTML shown as text, the image as its text, the script link as text", async ({ page }) => {
  const d = JSON.parse(fixtureText("primitive"));
  d.build.structure.types[0].docstring = "a <b>x</b> and <script>alert(1)</script>\n\n![alt](https://x/y.png) [x](javascript:alert(1))";
  await drop(page, "primitive", JSON.stringify(d));
  await page.locator('g.block[data-id=""]').click();
  const docstring = section(page, "docstring");
  await docstring.locator("summary").click();
  const body = docstring.locator("div.docstring");
  await expect(body).toContainText("<b>x</b>");
  await expect(body).toContainText("<script>alert(1)</script>");
  await expect(body.locator("code")).toHaveText("alt");
  for (const tag of ["b", "img", "script", "a"]) await expect(body.locator(tag), tag).toHaveCount(0);
});

test("large: with the detail pane focused, z with j k scrolls its body by the step, with h l sideways; the view and the selection stay", async ({ page }) => {
  await drop(page, "large");
  const body = page.locator('.pane[data-pane="detail"] .body');
  await widen(pane(page));
  await pane(page).locator("h2").click();
  await expect(page.locator("aside.detail.focused")).toHaveCount(1);
  const state = async () => ({ view: await viewBox(page), id: await pane(page).getAttribute("data-id"), selected: await page.locator("svg.canvas .selected").count() });
  const before = await state();
  await expectScrollKeys(page, body);
  expect(await state()).toEqual(before);
});

test("flight_modes: a producer link's click re-renders the pane, which keeps the focus and its ring; j then takes its first stop, the selection unchanged", async ({ page }) => {
  await drop(page, "flight_modes");
  await page.locator('g.block[data-id="plant"]').click();
  await pane(page).locator("table.faces a.producer").first().click();
  await expect(pane(page)).toHaveAttribute("data-kind", "port");
  const id = await pane(page).getAttribute("data-id");
  await expect(page.locator("aside.detail.focused")).toHaveCount(1);
  expect(await page.evaluate(() => document.activeElement?.matches("aside.detail"))).toBe(true);
  expect(await paneRing(page, "detail")).toBe(true);
  const level = await page.locator("svg.canvas").getAttribute("data-level");
  await press(page, "j");
  expect(await cursor(page)).toBe("button.copy Copy");
  await expect(pane(page)).toHaveAttribute("data-id", id!);
  await expect(page.locator(`svg.canvas[data-level="${level}"] g.block.selected`)).toHaveCount(0);
});

test("primitive: with nothing selected the pane takes the open level's mark where an open button would stand; the root selected keeps it, its pin does not", async ({ page }) => {
  await drop(page, "primitive");
  await expect(pane(page)).toHaveAttribute("data-kind", "primitive");
  await expect(pane(page)).toHaveAttribute("data-id", "");
  await expect(pane(page).locator(".path-line button.copy + span.level-mark")).toHaveText("open level");
  await expect(pane(page).locator("button.open-level")).toHaveCount(0);
  await shot(page, "primitive", "", "detail-level-mark");
  await page.locator('g.block[data-id=""]').click();
  await expect(pane(page).locator("span.level-mark")).toHaveCount(1);
  await page.locator('g.block[data-id="⟨in⟩u"]').click();
  await expect(pane(page)).toHaveAttribute("data-kind", "pin");
  await expect(pane(page).locator("span.level-mark")).toHaveCount(0);
});

// §5.6: the page reads a link's target; no fixture has a rewritten link, so a copy
test("a copy of flight_modes with a rewritten link in Longitudinal's docstring: the target under Redstone. linked, a foreign one and a bare one text", async ({ page }) => {
  const d = JSON.parse(fixtureText("flight_modes"));
  const row = d.build.structure.types.find((t: { name: string }) => t.name === "RedstoneExamples.Longitudinal");
  row.docstring += "\n\nWraps [`Pinned`](@ref Redstone.Pinned), not [`helper`](@ref RedstoneExamples.helper) nor [`init!`](@ref).";
  await drop(page, "flight_modes", JSON.stringify(d));
  await page.locator('g.block[data-id="plant"]').click();
  const docstring = section(page, "docstring");
  await docstring.locator("summary").click();
  const links = docstring.locator("div.docstring a");
  await expect(links).toHaveCount(1);
  await expect(links).toHaveAttribute("href", `${DOCS_URL}api/#Redstone.Pinned`);
  await expect(links).toHaveAttribute("target", "_blank");
  await expect(docstring.locator("div.docstring")).toContainText("not helper nor init!.");
});
