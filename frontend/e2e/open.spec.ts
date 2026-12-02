// Opening and climbing (workspace.md answer 3): double-click or Enter opens a
// closed assembly, Backspace or Alt-Up goes to the parent, a breadcrumb link opens
// its level, a primitive does not open.
import { test } from "@playwright/test";
import { drop, expect, fixtureText, openPath, readyLevel, shot } from "./fixtures";

const levelLine = (page: import("@playwright/test").Page) => page.locator("nav.breadcrumb[data-level-path]");

test("flight_modes: double-click and Enter open, Backspace climbs", async ({ page }) => {
  await drop(page, "flight_modes");
  await page.locator('g.block[data-id="sensing"]').dblclick();
  await page.locator(readyLevel("sensing")).waitFor();
  await expect(levelLine(page)).toHaveAttribute("data-level-path", "sensing");
  await expect(levelLine(page)).toContainText("sensing");
  await expect(page.locator("g.block")).toHaveCount(13);

  await page.keyboard.press("Backspace");
  await page.locator(readyLevel("")).waitFor();
  await expect(levelLine(page)).toHaveAttribute("data-level-path", "");
  await expect(page.locator("g.block")).toHaveCount(11);

  await page.locator('g.block[data-id="actuators"]').click();
  await page.keyboard.press("Enter");
  await page.locator(readyLevel("actuators")).waitFor();
  await expect(levelLine(page)).toHaveAttribute("data-level-path", "actuators");
  await shot(page, "flight_modes", "actuators", "open");
});

test("flight_modes: a double-click on a primitive leaves the level as it is", async ({ page }) => {
  await drop(page, "flight_modes");
  await page.locator('g.block[data-id="plant"]').dblclick();
  await page.waitForTimeout(300);
  await expect(page.locator(readyLevel(""))).toHaveCount(1);
  await expect(levelLine(page)).toHaveAttribute("data-level-path", "");
  await expect(page.locator("g.block")).toHaveCount(11);
});

test("flight_modes: Enter on a selected primitive leaves the level as it is", async ({ page }) => {
  await drop(page, "flight_modes");
  await page.locator('g.block[data-id="plant"]').click();
  await expect(page.locator('g.block.selected[data-id="plant"]')).toHaveCount(1);
  await page.keyboard.press("Enter");
  await page.waitForTimeout(300);
  await expect(levelLine(page)).toHaveAttribute("data-level-path", "");
  await expect(page.locator(readyLevel(""))).toHaveCount(1);
});

test("flight_modes: actuators draws its pins and its two chains in declared order", async ({ page }) => {
  type Node = { path: string; type: string; inputs: { name: string }[]; outputs: { name: string }[] };
  const nodes: Node[] = JSON.parse(fixtureText("flight_modes")).build.structure.nodes;
  const node = nodes.find((n) => n.path === "actuators")!;
  const children = nodes.filter((n) => n.path.startsWith("actuators/") && !n.path.slice(10).includes("/"));
  await drop(page, "flight_modes");
  await openPath(page, "actuators");
  const at = await page.evaluate(() => Object.fromEntries([...document.querySelectorAll<SVGGElement>("svg.canvas g.block")]
    .map((g) => { const m = g.transform.baseVal.consolidate()!.matrix; return [g.dataset.id!, { x: m.e, y: m.f }]; })));
  const topDown = (ids: string[]) => [...ids].sort((a, b) => at[a].y - at[b].y);
  const ins = node.inputs.map((f) => `⟨in⟩${f.name}`), outs = node.outputs.map((f) => `⟨out⟩${f.name}`);
  expect(topDown(ins)).toEqual(ins);
  expect(topDown(outs)).toEqual(outs);
  // the two chains' children of one type, the limiters and the lags, top to bottom in declaration order
  const byType = new Map<string, string[]>();
  for (const n of children) byType.set(n.type, [...(byType.get(n.type) ?? []), n.path]);
  expect([...byType.values()].map((ids) => ids.length)).toEqual([2, 2]);
  for (const ids of byType.values()) expect(topDown(ids)).toEqual(ids);
});

// lqr is declared first among tracker's children, ahead of every feeder (rules.md, ELK's cycle breaking)
test("flight_modes: tracker runs every wire left to right, lqr after its feeders though declared before them", async ({ page }) => {
  await drop(page, "flight_modes");
  await openPath(page, "tracker");
  const ends = await page.evaluate(() => [...document.querySelectorAll<SVGPathElement>("svg.canvas path.wire")]
    .map((p) => ({ id: p.dataset.wire!, x0: p.getPointAtLength(0).x, x1: p.getPointAtLength(p.getTotalLength()).x })));
  expect(ends.length).toBeGreaterThan(0);
  expect(ends.filter((e) => !(e.x0 < e.x1)).map((e) => e.id)).toEqual([]);
  const at = await page.evaluate(() => Object.fromEntries([...document.querySelectorAll<SVGGElement>("svg.canvas g.block")]
    .map((g) => [g.dataset.id!, g.transform.baseVal.consolidate()!.matrix.e])));
  const x = (name: string) => at[`tracker/${name}`];
  const declared = JSON.parse(fixtureText("flight_modes")).build.structure.nodes.map((n: { path: string }) => n.path).filter((p: string) => p.startsWith("tracker/"));
  expect(declared[0]).toBe("tracker/lqr");
  for (const feeder of ["x_pack", "z_pack", "z_ref_pack", "track_pack", "free", "engaged_pair"])
    expect(x("lqr"), feeder).toBeGreaterThan(x(feeder));
  expect(x("lqr")).toBeLessThan(x("u_unpack"));
});

test("rates: two deep and two Backspaces back", async ({ page }) => {
  await drop(page, "rates");
  await page.locator('g.block[data-id="fast"]').dblclick();
  await page.locator(readyLevel("fast")).waitFor();
  await page.locator('g.block[data-id="fast/outer"]').dblclick();
  await page.locator(readyLevel("fast/outer")).waitFor();
  await expect(levelLine(page)).toHaveAttribute("data-level-path", "fast/outer");
  await page.keyboard.press("Backspace");
  await page.locator(readyLevel("fast")).waitFor();
  await page.keyboard.press("Backspace");
  await page.locator(readyLevel("")).waitFor();
  await expect(levelLine(page)).toHaveAttribute("data-level-path", "");
  await expect(page.locator("g.block")).toHaveCount(6);
  await shot(page, "rates", "", "open");
});

test("rates: the breadcrumb's links at fast/outer, the fast link, and Alt-Up climbing", async ({ page }) => {
  await drop(page, "rates");
  await openPath(page, "fast/outer");
  const crumb = levelLine(page);
  await expect(crumb.locator("a")).toHaveCount(2);
  await expect(crumb.locator('a[data-path=""]')).toHaveText("rates");
  await expect(crumb.locator('a[data-path="fast"]')).toHaveText("fast");
  await expect(crumb.locator(".current")).toHaveText("outer");
  await crumb.locator('a[data-path="fast"]').click();
  await page.locator(readyLevel("fast")).waitFor();
  await expect(crumb).toHaveAttribute("data-level-path", "fast");
  await expect(crumb.locator(".current")).toHaveText("fast");
  await page.keyboard.press("Alt+ArrowUp");
  await page.locator(readyLevel("")).waitFor();
  await expect(crumb).toHaveAttribute("data-level-path", "");
  await expect(crumb.locator(".current")).toHaveText("rates");
});

/** The canvas's selected block, and the detail pane's id. */
const chosen = async (page: import("@playwright/test").Page) =>
  [await page.locator("svg.canvas g.block.selected").getAttribute("data-id"), await page.locator("aside.detail").getAttribute("data-id")];

test("climbing selects the child left: Shift-k at sensing, Shift-j reopening it, back onto the root; rates' root link from fast/outer", async ({ page }) => {
  await drop(page, "flight_modes");
  await page.locator('g.block[data-id="sensing"]').dblclick();
  await page.locator(readyLevel("sensing")).waitFor();
  await page.locator(".viewport").focus();
  await page.keyboard.press("Shift+K");
  await page.locator(readyLevel("")).waitFor();
  expect(await chosen(page)).toEqual(["sensing", "sensing"]);
  await expect(page.locator('nav.tree .row.selected[data-path="sensing"]')).toHaveCount(1);
  // the keyboard continues from it
  await page.keyboard.press("Shift+J");
  await page.locator(readyLevel("sensing")).waitFor();
  await expect(page.locator("svg.canvas g.block.selected")).toHaveCount(0);
  // back lands on the root, an ancestor of sensing: sensing selected again
  await page.keyboard.press("Shift+H");
  await page.locator(readyLevel("")).waitFor();
  expect(await chosen(page)).toEqual(["sensing", "sensing"]);
  await page.keyboard.press("Backspace");
  await expect(levelLine(page)).toHaveAttribute("data-level-path", "");

  await drop(page, "rates");
  await openPath(page, "fast/outer");
  await page.locator('nav.breadcrumb a[data-path=""]').click();
  await page.locator(readyLevel("")).waitFor();
  expect(await chosen(page)).toEqual(["fast", "fast"]);
  await openPath(page, "fast/outer");
  await page.locator(".viewport").focus();
  await page.keyboard.press("Alt+ArrowUp");
  await page.locator(readyLevel("fast")).waitFor();
  expect(await chosen(page)).toEqual(["fast/outer", "fast/outer"]);
  await page.keyboard.press("Backspace");
  await page.locator(readyLevel("")).waitFor();
  expect(await chosen(page)).toEqual(["fast", "fast"]);
});
