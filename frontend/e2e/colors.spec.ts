// The color modes (§3.10 to §3.12, §5.1, §5.14 and
// §6.2): tier by default, `c` and the breadcrumb's switch to rate mode, the steps
// in the model's palette order, the badges, the legend, the tree's dots, the
// mode kept per browser. Every count is the oracle's (`grammar.py`), the continuous
// line's the look fixer's (`continuous.py`); those the assembly rule of 2026-11-02
// changed, and the legend's order, read by hand off the fixtures' timings.
import { test, type Page } from "@playwright/test";
import { drop, dropOver, expect, openPath, press, shot, status } from "./fixtures";

const svg = (page: Page) => page.locator("svg.canvas");
const block = (page: Page, id: string) => page.locator(`g.block[data-id="${id}"]`);
const shape = (page: Page, id: string) => block(page, id).locator(".shape");
const badge = (page: Page, id: string) => block(page, id).locator("text.badge");
const badgeTitle = (page: Page, id: string) => block(page, id).locator("g.badge-pill > title");
/** A legend line's anchor, bare (§3.11); each of large's triples has its own. */
const anchorOf = (a: number) => `A${[...String(a)].map((c) => "₀₁₂₃₄₅₆₇₈₉"[+c]).join("")}`;
/** The computed fill and stroke of a block's shape. */
const look = (page: Page, id: string) => shape(page, id).evaluate((e) => [getComputedStyle(e).fill, getComputedStyle(e).stroke]);
const legendLines = (page: Page) => page.locator(".viewport .legend li");
const modeButton = (page: Page, mode: string) => page.locator(`nav.breadcrumb .controls .mode button[data-mode="${mode}"]`);
const wireStroke = (page: Page, id: string) => page.locator(`path.wire[data-wire="${id}"]`).evaluate((w) => getComputedStyle(w).stroke);
/** The fill of the arrowhead a wire's line ends in: its own marker, or its core's for a struct. */
const arrowFill = (page: Page, id: string) => page.evaluate((id) => {
  const end = [...document.querySelectorAll(`[data-wire="${CSS.escape(id)}"]`)].map((p) => p.getAttribute("marker-end")).find(Boolean)!;
  return getComputedStyle(document.querySelector(`${end.slice(4, -1)} path`)!).fill;
}, id);

test("flight_modes: tier at load, r to rate mode with three assemblies on their primitives' triple and two gray, the badges and the legend", async ({ page }) => {
  await drop(page, "flight_modes");
  await expect(svg(page)).toHaveAttribute("data-mode", "tier");
  await expect(status(page).locator(".mode")).toHaveText("tier colors");
  await expect(status(page).locator(".mode")).toHaveAttribute("data-mode", "tier");
  await expect(modeButton(page, "tier")).toHaveAttribute("aria-pressed", "true");
  await expect(modeButton(page, "rate")).toHaveAttribute("aria-pressed", "false");
  await expect(page.locator(".legend")).toHaveCount(0);
  await expect(page.locator("svg.canvas .shape[data-step]")).toHaveCount(0);
  await expect(page.locator("text.badge")).toHaveCount(0);
  const mixed = ["sensing", "cascade"];
  const tierLook = await look(page, "cascade");

  await press(page, "c");
  await expect(svg(page)).toHaveAttribute("data-mode", "rate");
  await expect(status(page).locator(".mode")).toHaveText("rate colors");
  await expect(modeButton(page, "rate")).toHaveAttribute("aria-pressed", "true");
  await expect(modeButton(page, "tier")).toHaveAttribute("aria-pressed", "false");
  await expect(page.locator("g.block.assembly .shape")).toHaveCount(5);
  // an assembly whose discrete primitives share one triple takes its step: tracker's lqr and actuators' two
  // limiters, all on D 1 of A₀, and selection's latch on D 20
  await expect(shape(page, "tracker")).toHaveAttribute("data-step", "0");
  await expect(shape(page, "actuators")).toHaveAttribute("data-step", "0");
  await expect(shape(page, "selection")).toHaveAttribute("data-step", "2");
  // one whose primitives tick on several is the assembly gray, tier mode's, not the continuous color
  for (const id of mixed) {
    await expect(shape(page, id), id).not.toHaveAttribute("data-step");
    expect(await look(page, id), id).toEqual(tierLook);
  }
  expect(await look(page, "plant")).not.toEqual(tierLook);
  // the clock count on every assembly with a discrete primitive beneath, its title telling one clock from several
  const clocks = { sensing: "3 clocks", cascade: "3 clocks", tracker: "1 clock", selection: "1 clock", actuators: "1 clock" };
  for (const [id, text] of Object.entries(clocks)) await expect(badge(page, id), id).toHaveText(text);
  await expect(page.locator("text.badge")).toHaveCount(5);
  await expect(badgeTitle(page, "tracker")).toHaveText("Every discrete primitive inside ticks on this one clock.");
  await expect(badgeTitle(page, "cascade")).toHaveText(/^Multi-rate: .*3 clocks/);
  await expect(shape(page, "plant")).not.toHaveAttribute("data-step");
  await expect(badge(page, "plant")).toHaveCount(0);
  // first the continuous line, unnumbered, in plant's colors; then the three steps, D 1, 4 and 20 of A₀, the colored
  // assemblies' and those the wires carry, in palette order, none an extra
  await expect(legendLines(page)).toHaveCount(4);
  const first = legendLines(page).first();
  await expect(first).toHaveClass(/\bcontinuous\b/);
  await expect(first).not.toHaveAttribute("data-step");
  await expect(first.locator(".word")).toHaveText("continuous");
  await expect(page.locator(".legend li.continuous")).toHaveCount(1);
  const swatch = await first.locator(".swatch").evaluate((e) => [getComputedStyle(e).backgroundColor, getComputedStyle(e).borderTopColor]);
  expect(swatch).toEqual(await look(page, "plant"));
  for (const [i, dt] of ["Δt_base", "4·Δt_base", "20·Δt_base"].entries()) {
    await expect(legendLines(page).nth(i + 1)).toHaveAttribute("data-step", String(i));
    await expect(legendLines(page).nth(i + 1).locator(".anchor")).toHaveText(anchorOf(0));
    await expect(legendLines(page).nth(i + 1).locator(".period")).toHaveText(dt);
  }
  await expect(page.locator(".legend li .number")).toHaveCount(0);
  // the tree's dot follows the canvas: a colored assembly's stroke, a mixed one's gray
  for (const id of ["tracker", "cascade"]) {
    const dot = await page.locator(`nav.tree .row[data-path="${id}"] .dot`).evaluate((e) => getComputedStyle(e).backgroundColor);
    expect(dot, id).toBe((await look(page, id))[1]);
  }
  await shot(page, "flight_modes", "", "colors");
});

test("flight_modes: cascade's three steps and four lines, a root input's wires gray, the tree's dot, an icon's color fixed, the mode kept across a reload", async ({ page }) => {
  await drop(page, "flight_modes");
  const gray = await wireStroke(page, "sensing|in|h");
  await press(page, "c");
  // a root input's wires stay gray in rate mode
  for (const id of ["cascade|in|V_ref", "tracker|in|V_ref"]) expect(await wireStroke(page, id), id).toBe(gray);
  await openPath(page, "cascade");
  // q_ctl ticks every base tick, θ_ctl every 4, h_ctl and V_ctl every 20: three steps, in palette order
  const steps = { "cascade/q_ctl": "0", "cascade/θ_ctl": "1", "cascade/h_ctl": "2", "cascade/V_ctl": "2" };
  const fills = new Set<string | null>();
  for (const [id, step] of Object.entries(steps)) {
    await expect(shape(page, id), id).toHaveAttribute("data-step", step);
    fills.add(await shape(page, id).getAttribute("fill"));
  }
  expect(fills.size).toBe(3);
  await expect(legendLines(page)).toHaveCount(4);
  await expect(legendLines(page).first().locator(".word")).toHaveText("continuous");
  for (const i of [0, 1, 2]) await expect(legendLines(page).nth(i + 1)).toHaveAttribute("data-step", String(i));
  await expect(page.locator(".legend li .number")).toHaveCount(0);
  // the tree's dot follows the mode
  const colorsOf = (id: string) => page.evaluate((id) => ({
    dot: getComputedStyle(document.querySelector(`nav.tree .row[data-path="${id}"] .dot`)!).backgroundColor,
    stroke: getComputedStyle(document.querySelector(`g.block[data-id="${id}"] .shape`)!).stroke,
  }), id);
  const h = await colorsOf("cascade/h_ctl");
  expect(h.dot).toBe(h.stroke);
  await shot(page, "flight_modes", "cascade", "colors");
  // an icon's color never follows the mode
  const iconColor = () => page.locator("g.icon").first().evaluate((e) => getComputedStyle(e).color);
  const inRate = await iconColor();
  await press(page, "c");
  await expect(svg(page)).toHaveAttribute("data-mode", "tier");
  expect(await iconColor()).toBe(inRate);
  await press(page, "c");
  await expect(svg(page)).toHaveAttribute("data-mode", "rate");

  await page.reload();
  await dropOver(page, "flight_modes");
  await expect(svg(page)).toHaveAttribute("data-mode", "rate");
  await modeButton(page, "tier").click();
  await expect(svg(page)).toHaveAttribute("data-mode", "tier");
  await expect(modeButton(page, "tier")).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".legend")).toHaveCount(0);
});

// flight_modes holds three steps and so no extra; large's root holds 43, b022 and b024 the ninth and tenth
test("large: the extras past the eighth step, their badges, legend numbers and own colors, wires in their producers' fills", async ({ page }) => {
  await drop(page, "large");
  const gray = await wireStroke(page, "b008|in|in1");
  await press(page, "c");
  await expect(svg(page)).toHaveAttribute("data-mode", "rate");
  for (const [id, n] of [["b022", "#9"], ["b024", "#10"]]) {
    await expect(block(page, id)).toHaveClass(/\bextra\b/);
    await expect(badge(page, id)).toHaveText(n);
  }
  await expect(page.locator(".legend li .number")).toHaveCount(35);
  await expect(page.locator(".legend li .number").first()).toHaveText("#9");
  // the first four extras take their own colors (§3.10): the two extras' fills differ from each
  // other, from a continuous primitive's and from the shared neutral the number pills keep; each legend swatch
  // matches its block
  const lookAt = (sel: string) => page.locator(sel).first().evaluate((e) => {
    const c = getComputedStyle(e);
    return e instanceof SVGElement ? [c.fill, c.stroke] : [c.backgroundColor, c.borderTopColor];
  });
  const shared = (await lookAt(".legend li .number"))[0];
  const extras = [await look(page, "b022"), await look(page, "b024")];
  const continuous = await look(page, "b003");
  expect(extras[0][0]).not.toBe(extras[1][0]);
  for (const [fill] of extras) expect([shared, continuous[0]]).not.toContain(fill);
  for (const [i, n] of ["9", "10"].entries()) {
    const li = `.legend li[data-step="${Number(n) - 1}"]`;
    await expect(page.locator(`${li} .number`)).toHaveText(`#${n}`);
    expect(await lookAt(`${li} .swatch`), `#${n}`).toEqual(extras[i]);
  }
  for (const id of ["b003", "b004"]) await expect(shape(page, id)).not.toHaveAttribute("data-step");
  // a wire takes its producer's fill, each extra's its own; a continuous producer's wires one color of their own,
  // neither a continuous primitive's fill nor the gray, and the same out of b003 and b004
  for (const [i, id] of ["b024|in|in3", "b025|in|in2"].entries()) expect(await wireStroke(page, id), id).toBe(extras[i][0]);
  const fromContinuous = await wireStroke(page, "b008|in|in1");
  expect(await wireStroke(page, "b007|in|in1")).toBe(fromContinuous);
  expect([continuous[0], continuous[1], ...extras.flat()]).not.toContain(fromContinuous);
  expect(fromContinuous).not.toBe(gray);
  for (const id of ["b024|in|in3", "b008|in|in1"]) expect(await arrowFill(page, id), id).toBe(await wireStroke(page, id));
});

test("rates: fast gray with two clocks whatever its scope row, slow on its primitive's triple with one, the legend's lines at the root and in fast", async ({ page }) => {
  await drop(page, "rates");
  const tierLook = await look(page, "fast");
  await modeButton(page, "rate").click();
  await expect(svg(page)).toHaveAttribute("data-mode", "rate");
  // fast's scope row names anchor 1 and its primitives tick on two clocks: gray; slow's primitive ticks on anchor 2: step 2
  await expect(shape(page, "fast")).not.toHaveAttribute("data-step");
  expect(await look(page, "fast")).toEqual(tierLook);
  await expect(shape(page, "slow")).toHaveAttribute("data-step", "2");
  await expect(badge(page, "fast")).toHaveText("2 clocks");
  await expect(badge(page, "slow")).toHaveText("1 clock");
  await expect(badgeTitle(page, "slow")).toHaveText("Every discrete primitive inside ticks on this one clock.");
  await expect(badgeTitle(page, "fast")).toHaveText(/^Multi-rate: .*2 clocks/);
  await expect(legendLines(page).locator("button.line")).toHaveText(["continuous", "1/50 s · τ 0 A₁", "1/25 s · τ 0 A₁", "1/10 s · τ 0 A₂"]);
  await openPath(page, "fast");
  const inner = await shape(page, "fast/inner").getAttribute("data-step");
  const outer = await shape(page, "fast/outer").getAttribute("data-step");
  expect([inner, outer]).toEqual(["0", "1"]);
  // no continuous block on fast: its line comes from the wires out of src
  await expect(page.locator("g.block:not(.pin) .shape:not([data-step])")).toHaveCount(0);
  await expect(legendLines(page).locator("button.line")).toHaveText(["continuous", "1/50 s · τ 0 A₁", "1/25 s · τ 0 A₁"]);
});

test("nothing yields: failure_nested's ctl shows its clock pill with its loop pill; rates' fast and slow keep their clock pills and order badges under a route; the overlay drawn after the blocks, the order badges after the overlay, the route's pills last (§3.12, §3.14; the look pass, 11.3)", async ({ page }) => {
  // failure_nested: ctl, 60 wide, carries "1 clock" on its top edge and the loop's pill on its bottom edge
  await drop(page, "failure_nested");
  await press(page, "c");
  await expect(svg(page)).toHaveAttribute("data-mode", "rate");
  await expect(page.locator('g.overlay g.badge[data-id="ctl"][data-role="continues"]')).toHaveCount(1);
  await expect(badge(page, "ctl")).toHaveText("1 clock");

  // rates: the route from src enters fast and slow, whose clock pills and order badges stay while it stands
  await dropOver(page, "rates");
  await press(page, "o");
  await expect(svg(page)).toHaveAttribute("data-order", "");
  const clocks = { fast: "2 clocks", slow: "1 clock" };
  const orders = { fast: "1–2", slow: "3" };
  await page.locator('rect.port[data-port="src|out|out"]').click();
  await press(page, "t");
  for (const id of Object.keys(clocks)) await expect(page.locator(`g.route-pills g.badge[data-id="${id}"][data-role="route"]`), id).toHaveCount(1);
  for (const [id, text] of Object.entries(clocks)) await expect(badge(page, id), id).toHaveText(text);
  for (const [id, text] of Object.entries(orders)) await expect(page.locator(`g.order-badge[data-id="${id}"] text.order`), id).toHaveText(text);
  // the groups in drawing order: the blocks, the overlay's fixed pills, the order badges, the route's pills
  expect(await page.evaluate(() => [...document.querySelectorAll("svg.canvas > :is(g.blocks, g.overlay, g.order-badges, g.route-pills)")].map((g) => ["blocks", "overlay", "order-badges", "route-pills"].find((c) => g.classList.contains(c)))))
    .toEqual(["blocks", "overlay", "order-badges", "route-pills"]);
});

// The core's show(::Deployment) at the pin: q_ctl at D₀ 1, θ_ctl at 4, h_ctl and V_ctl at 20, all on A₀ at a base tick of
// 1/200 s. The README's second picture (increment 11's ruling 4).
test("autopilot_deployment at cascade: rate mode draws three rates, q_ctl at the base tick, θ_ctl at four ticks, h_ctl and V_ctl at twenty, after the continuous line of to_elevator", async ({ page }) => {
  await drop(page, "autopilot_deployment");
  await openPath(page, "cascade");
  await press(page, "c");
  await expect(svg(page)).toHaveAttribute("data-mode", "rate");
  const steps = { "cascade/q_ctl": "0", "cascade/θ_ctl": "1", "cascade/h_ctl": "2", "cascade/V_ctl": "2" };
  const fills = new Set<string | null>();
  for (const [id, step] of Object.entries(steps)) {
    await expect(shape(page, id), id).toHaveAttribute("data-step", step);
    fills.add(await shape(page, id).getAttribute("fill"));
  }
  expect(fills.size).toBe(3);
  await expect(legendLines(page)).toHaveCount(4);
  await expect(legendLines(page).first().locator(".word")).toHaveText("continuous");
  for (const [i, [period, dt]] of [["D₀ 1", "1/200 s"], ["D₀ 4", "1/50 s"], ["D₀ 20", "1/10 s"]].entries()) {
    const line = legendLines(page).nth(i + 1);
    await expect(line).toHaveAttribute("data-step", String(i));
    await expect(line.locator(".period, .dt, .anchor")).toHaveText([period, dt, "A₀"]);
  }
  await shot(page, "autopilot_deployment", "cascade", "colors");
});

test("timing_deployment at fast: a level with nothing continuous has no continuous line", async ({ page }) => {
  await drop(page, "timing_deployment");
  await openPath(page, "fast");
  await press(page, "c");
  await expect(legendLines(page)).not.toHaveCount(0);
  await expect(legendLines(page).locator(".word")).toHaveCount(0);
});
