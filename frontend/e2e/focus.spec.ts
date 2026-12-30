// The legend's focus (§3.11, §3.14 and §6.2,
// as amended in increment 6's look pass): a legend line lights its blocks, the
// closed assemblies with a primitive of it beneath and the wires it tints, dims the
// rest as a search does and marks the tree; a second click, Escape and tier mode
// clear it; it holds across levels and a push that keeps the triple; with a query
// standing the canvas shows the focus and the tree the query's marks. The lit
// sets are the look fixer's oracle's (`continuous.py <fixtures> <key> flight_modes`);
// the legend's steps, renumbered by the assembly rule of 2026-11-02, read by hand.
// A level with nothing of the focused line does not dim (the polish batch).
import { test, type Page } from "@playwright/test";
import { drop, dropOver, effectiveOpacity, expect, openPath, press, readyLevel, shot } from "./fixtures";

const svg = (page: Page) => page.locator("svg.canvas");
const line = (page: Page, sel: string) => page.locator(`.viewport .legend li${sel} button.line`);
const litBlocks = (page: Page) => page.locator("svg.canvas g.block.lit").evaluateAll((gs) => gs.map((g) => g.getAttribute("data-id")).sort());
const litWires = (page: Page) => page.locator("svg.canvas path.wire.lit").evaluateAll((ps) => ps.map((p) => p.getAttribute("data-wire")).sort());
const opacity = (page: Page, sel: string) => page.locator(sel).first().evaluate((e) => getComputedStyle(e).opacity);
const row = (page: Page, path: string) => page.locator(`nav.tree .row[data-path="${path}"]`);

test("flight_modes: the D 4 line lights the gray sensing and cascade and its wires, dims the rest, marks the tree; a second click clears it", async ({ page }) => {
  await drop(page, "flight_modes");
  await press(page, "c");
  await expect(svg(page)).not.toHaveClass(/legend-focus/);
  await line(page, '[data-step="1"]').click();
  await expect(svg(page)).toHaveClass(/\blegend-focus\b/);
  await expect(svg(page)).toHaveAttribute("data-focus", "0,4,0");
  await expect(line(page, '[data-step="1"]')).toHaveAttribute("aria-pressed", "true");
  await expect(line(page, '[data-step="0"]')).toHaveAttribute("aria-pressed", "false");
  await expect(line(page, ".continuous")).toHaveAttribute("aria-pressed", "false");
  expect(await litBlocks(page)).toEqual(["cascade", "sensing"]);
  // the wires θ_meas and γ_meas drive, whatever their consumer
  expect(await litWires(page)).toEqual(["cascade|in|θ_meas", "tracker|in|γ_meas", "tracker|in|θ_meas"]);
  // the search's dimming: the rest at the palette's 0.35, the lit at 1; no pin lit
  expect(await opacity(page, 'g.block[data-id="plant"] > .shape')).toBe("0.35");
  expect(await opacity(page, 'g.block[data-id="⟨in⟩h_ref"] > .shape')).toBe("0.35");
  expect(await opacity(page, 'g.block[data-id="tracker"] > .shape')).toBe("0.35");
  expect(await opacity(page, 'g.block[data-id="cascade"] > .shape')).toBe("1");
  expect(await opacity(page, 'path.wire[data-wire="cascade|in|θ_meas"]')).toBe("1");
  expect(await opacity(page, 'path.wire[data-wire="sensing|in|h"]')).toBe("0.35");
  // the tree: θ_ctl, cascade's one row on D 4, counted up its collapsed parent, marked once expanded; sensing's
  // four primitives under ins and ins itself
  await expect(row(page, "cascade").locator(".hits")).toHaveText("1");
  await expect(row(page, "sensing").locator(".hits")).toHaveText("5");
  await expect(page.locator("nav.tree .row .hits")).toHaveCount(2);
  await row(page, "cascade").locator("button.chevron").click();
  await expect(row(page, "cascade/θ_ctl")).toHaveClass(/\bhit\b/);
  await expect(page.locator("nav.tree .row.hit")).toHaveCount(1);
  await shot(page, "flight_modes", "", "focus");

  // it holds on another level
  await openPath(page, "cascade");
  await expect(svg(page)).toHaveAttribute("data-focus", "0,4,0");
  expect(await litBlocks(page)).toEqual(["cascade/θ_ctl"]);
  expect(await litWires(page)).toEqual(["cascade/h_ctl|in|saturation", "cascade/h_ctl|in|v", "cascade/q_ctl|in|r", "cascade/θ_ctl|in|y"]);
  await line(page, '[data-step="1"]').click();
  await expect(svg(page)).not.toHaveClass(/legend-focus/);
  await expect(svg(page)).not.toHaveAttribute("data-focus");
  await expect(page.locator("svg.canvas .lit")).toHaveCount(0);
  await expect(page.locator("nav.tree .row.hit")).toHaveCount(0);
  expect(await opacity(page, 'g.block[data-id="cascade/h_ctl"] > .shape')).toBe("1");
});

test("flight_modes: sensing's D 4 line held onto actuators, which has none of it, dims nothing there, the status bar saying why", async ({ page }) => {
  await drop(page, "flight_modes");
  await press(page, "c");
  await openPath(page, "sensing");
  await line(page, '[data-step="1"]').click();
  await expect(svg(page)).toHaveAttribute("data-focus", "0,4,0");
  await press(page, "Backspace");
  await page.locator(readyLevel("")).waitFor();
  await openPath(page, "actuators");
  await expect(svg(page)).not.toHaveClass(/legend-focus/);
  await expect(svg(page)).not.toHaveAttribute("data-focus");
  await expect(page.locator("svg.canvas .lit")).toHaveCount(0);
  expect(await effectiveOpacity(page, 'g.block[data-id="actuators/δe_limiter"] > .shape')).toBe(1);
  await expect(page.locator("footer.status span.focus-note")).toHaveText("the focused rate has nothing on this level, so nothing dims");
  await shot(page, "flight_modes", "actuators", "focus-not-here");
  // the focus stands: back on sensing it lights and dims again
  await press(page, "Backspace");
  await openPath(page, "sensing");
  await expect(svg(page)).toHaveAttribute("data-focus", "0,4,0");
  await expect(page.locator("footer.status span.focus-note")).toHaveCount(0);
});

test("flight_modes: the continuous line lights plant and the assemblies with a continuous primitive beneath, sensing not, and the 18 wires continuous producers drive", async ({ page }) => {
  await drop(page, "flight_modes");
  await press(page, "c");
  await line(page, ".continuous").click();
  await expect(svg(page)).toHaveAttribute("data-focus", "continuous");
  expect(await litBlocks(page)).toEqual(["actuators", "cascade", "plant", "selection", "tracker"]);
  const wires = await litWires(page);
  expect(wires).toHaveLength(18);
  expect(wires).toContain("sensing|in|h");
  expect(wires).not.toContain("cascade|in|V_ref");
  expect(wires).not.toContain("cascade|in|h_meas");
  await expect(row(page, "plant")).toHaveClass(/\bhit\b/);
  await expect(row(page, "sensing")).not.toHaveClass(/\bhit\b/);
  await expect(row(page, "sensing").locator(".hits")).toHaveCount(0);
  await expect(row(page, "tracker").locator(".hits")).toHaveText("6");
});

test("flight_modes: Escape clears the focus before the query, tier mode clears it, a push keeps or drops it", async ({ page }) => {
  await drop(page, "flight_modes");
  await press(page, "c");
  // with a query standing the canvas shows the focus, the tree the query's marks
  await press(page, "/");
  await page.keyboard.type("h");
  await press(page, "Tab");
  await expect(svg(page)).toHaveClass(/\bsearching\b/);
  await line(page, '[data-step="1"]').click();
  await expect(svg(page)).toHaveClass(/\blegend-focus\b/);
  await expect(svg(page)).not.toHaveClass(/\bsearching\b/);
  await expect(page.locator("svg.canvas .search-hit")).toHaveCount(0);
  // the query's counts, not the focus's: sensing 11 hits against the line's 5, selection one against none
  await expect(row(page, "sensing").locator(".hits")).toHaveText("11");
  await expect(row(page, "selection").locator(".hits")).toHaveText("1");
  await press(page, "Escape");
  await expect(svg(page)).not.toHaveClass(/legend-focus/);
  await expect(svg(page)).toHaveClass(/\bsearching\b/);
  await expect(page.locator("input.query")).toHaveValue("h");
  await press(page, "Escape");
  await expect(page.locator("input.query")).toHaveValue("");

  // tier mode clears it; back in rate mode nothing is focused
  await line(page, '[data-step="0"]').click();
  await expect(svg(page)).toHaveAttribute("data-focus", "0,1,0");
  await press(page, "c");
  await expect(svg(page)).toHaveAttribute("data-mode", "tier");
  await expect(svg(page)).not.toHaveClass(/legend-focus/);
  await press(page, "c");
  await expect(svg(page)).not.toHaveClass(/legend-focus/);
  await expect(line(page, '[data-step="0"]')).toHaveAttribute("aria-pressed", "false");

  // a push that keeps the triple keeps it; one that does not drops it
  await line(page, '[data-step="1"]').click();
  await dropOver(page, "flight_modes_deployment");
  await expect(svg(page)).toHaveAttribute("data-focus", "0,4,0");
  expect(await litBlocks(page)).toEqual(["cascade", "sensing"]);
  await dropOver(page, "rates");
  await page.locator(readyLevel("")).waitFor();
  await expect(svg(page)).not.toHaveClass(/legend-focus/);
});

test("flight_modes: the continuous line on sensing, whose blocks are all mixed or discrete, lights wires alone and still dims the rest", async ({ page }) => {
  await drop(page, "flight_modes");
  await press(page, "c");
  await openPath(page, "sensing");
  await line(page, ".continuous").click();
  await expect(svg(page)).toHaveClass(/\blegend-focus\b/);
  expect(await litBlocks(page)).toEqual([]);
  expect((await litWires(page)).length).toBeGreaterThan(0);
  expect(await effectiveOpacity(page, 'g.block[data-id="sensing/imu"] > .shape')).toBeCloseTo(0.35, 5);
  await expect(page.locator("footer.status span.focus-note")).toHaveCount(0);
});

test("failure_nested: a focused diagnostic comes before a legend line, which takes over once it is cleared", async ({ page }) => {
  const loop = page.locator('li.diagnostic[data-index="0"] .kind');
  await drop(page, "failure_nested");
  await press(page, "c");
  await line(page, "").first().click();
  await expect(svg(page)).toHaveClass(/\blegend-focus\b/);
  await loop.click();
  await expect(svg(page)).toHaveClass(/\bdiagnostic-focus\b/);
  await expect(svg(page)).not.toHaveClass(/legend-focus/);
  await loop.click();
  await expect(svg(page)).toHaveClass(/\blegend-focus\b/);
});
