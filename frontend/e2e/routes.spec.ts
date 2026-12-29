// Face routes (§3.14, §5.3, §5.13 and §5.14):
// started by `t`, the pane's trace button or the canvas's right-click menu, drawn
// as casings with the origin's halo, the terminal ports marked and a badge on each
// child entered and each pin crossed, the level dimmed, the status bar naming it;
// it survives navigation and selection, clears on Escape, the trace repeated or
// the clear control. Counts from the oracle (`overlay.py`'s `routes`); geometry
// read off the DOM. The polish batch: a push clearing a route whose origin it
// drops, the notice until the next selection, a level the route misses not dimmed.
import { test, type Page } from "@playwright/test";
import { drop, dropOver, effectiveOpacity, expect, expectPillRows, openPath, press, readyLevel, shot, wirePoint } from "./fixtures";

const svg = (page: Page) => page.locator("svg.canvas");
const notice = (page: Page) => page.locator("footer.status span.notice");
const pane = (page: Page) => page.locator("aside.detail");
const statusRoute = (page: Page) => page.locator("footer.status span.route");
const routeBadge = (page: Page, id: string) => page.locator(`g.route-pills g.badge[data-role="route"][data-id="${id}"]`);
const casings = (page: Page) => page.locator("g.casings path.casing.route").evaluateAll((ps) => ps.map((p) => p.getAttribute("data-wire")).sort());
const opacity = (page: Page, sel: string) => page.locator(sel).first().evaluate((e) => getComputedStyle(e).opacity);
const tag = (page: Page, id: string) => page.locator(`g.block[data-id="${id}"]`);
const routeRows = (page: Page) => page.locator('nav.tree .row:has(span.mark[data-mark="route"])').evaluateAll((rs) => rs.map((r) => r.getAttribute("data-path")).sort());
/** The status line as text, the backquotes of the oracle's spelling dropped. */
const plain = (s: string) => s.replaceAll("`", "");
/** Whether the browser's menu would open: a `contextmenu` dispatched at the element's center, not prevented. */
const browserMenu = (page: Page, sel: string) => page.locator(sel).first().evaluate((e) => {
  const r = e.getBoundingClientRect();
  return e.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: r.x + r.width / 2, clientY: r.y + r.height / 2, button: 2 }));
});

test("flight_modes: h_ref traced by t, drawn across its levels by the badges, kept by selection, cleared by t, the pane and the clear control", async ({ page }) => {
  await drop(page, "flight_modes");
  await tag(page, "⟨in⟩h_ref").click();
  await press(page, "t");
  await expect(svg(page)).toHaveClass(/\broute-focus\b/);
  await expect(page.locator("g.block.route-origin")).toHaveCount(1);
  await expect(tag(page, "⟨in⟩h_ref")).toHaveClass(/\broute-origin\b/);
  // the tag is selected too; the origin's halo stands without the selection, below
  expect(await casings(page)).toEqual(["cascade|in|h_ref", "tracker|in|h_ref"]);
  // the casings opaque in a group faded once, so a shared trunk reads as the branches do
  expect(await opacity(page, 'path.casing.route[data-wire="cascade|in|h_ref"]')).toBe("1");
  expect(await effectiveOpacity(page, 'path.casing.route[data-wire="cascade|in|h_ref"]')).toBe(0.4);
  await expect(page.locator('g.badge[data-role="route"]')).toHaveCount(2);
  for (const id of ["cascade", "tracker"]) await expect(routeBadge(page, id).locator("text.badge-text")).toHaveText("route");
  await expect(page.locator('rect.port.route-terminal')).toHaveCount(1);
  await expect(page.locator('rect.port.route-terminal[data-port="⟨in⟩h_ref|out|h_ref"]')).toHaveCount(1);
  expect(await opacity(page, 'g.block[data-id="plant"] > .shape')).toBe("0.35");
  expect(await opacity(page, 'g.block[data-id="cascade"] > .shape')).toBe("1");
  expect(await opacity(page, 'path.wire[data-wire="cascade|in|h_ref"]')).toBe("1");
  expect(await opacity(page, 'path.wire[data-wire="sensing|in|h"]')).toBe("0.35");
  expect(await effectiveOpacity(page, 'g.badge[data-id="cascade"]')).toBe(1);
  await expect(statusRoute(page)).toContainText(plain("tracing `h_ref`: 2 consumers across 3 levels"));
  await expect(statusRoute(page).locator("code")).toHaveText("h_ref");
  await expect(statusRoute(page).locator("button.clear-route")).toHaveText("clear");
  // a child's badge straddles its bottom edge at the right
  expect(Object.keys(await expectPillRows(page)).sort()).toEqual(["cascade", "tracker"]);
  await expect(pane(page).locator("button.trace")).toHaveAttribute("aria-pressed", "true");
  await expect(pane(page).locator("button.trace")).toHaveAttribute("title", "Clear the route");
  // the tree's blue marks on the levels it crosses, the root's included
  expect(await routeRows(page)).toEqual(["", "cascade", "tracker"]);
  await expect(page.locator('nav.tree .row[data-path="sensing"] span.mark')).toHaveCount(0);
  await expect(page.locator('nav.tree .row[data-path="cascade"] span.mark[data-mark="route"]')).toHaveAttribute("title", "on the route");
  await shot(page, "flight_modes", "", "routes");

  // cascade's badge opens it: one casing, the terminal, the pin badged on its bottom edge at the inner end
  await routeBadge(page, "cascade").click();
  await page.locator(readyLevel("cascade")).waitFor();
  expect(await casings(page)).toEqual(["cascade/h_ctl|in|r"]);
  await expect(page.locator('rect.port.route-terminal[data-port="cascade/h_ctl|in|r"]')).toHaveCount(1);
  await expect(page.locator('g.badge[data-role="route"]')).toHaveCount(1);
  await expect(routeBadge(page, "⟨in⟩h_ref").locator("text.badge-text")).toHaveText("route");
  await expect(routeBadge(page, "⟨in⟩h_ref").locator("title")).toHaveText("The route leaves this level here; go to the parent to follow it.");
  expect((await expectPillRows(page))["⟨in⟩h_ref"].kind).toBe("in");
  await expect(page.locator("g.block.route-origin")).toHaveCount(0);
  await expect(statusRoute(page)).toContainText(plain("tracing `h_ref`: 2 consumers across 3 levels"));
  await shot(page, "flight_modes", "cascade", "routes");

  // the pin's badge climbs, the child left selected, the route still drawn
  await routeBadge(page, "⟨in⟩h_ref").click();
  await page.locator(readyLevel("")).waitFor();
  await expect(page.locator('g.block.selected[data-id="cascade"]')).toHaveCount(1);
  expect(await casings(page)).toEqual(["cascade|in|h_ref", "tracker|in|h_ref"]);
  await expect(tag(page, "⟨in⟩h_ref")).not.toHaveClass(/\bselected\b/);
  expect(Number(await opacity(page, 'g.block[data-id="⟨in⟩h_ref"] > .halo'))).toBeGreaterThan(0);

  // a selection elsewhere leaves it; t on a block does nothing
  await tag(page, "plant").click();
  await expect(page.locator('g.block.selected[data-id="plant"]')).toHaveCount(1);
  await press(page, "t");
  await expect(svg(page)).toHaveClass(/\broute-focus\b/);
  await expect(page.locator("path.casing.route")).toHaveCount(2);
  await expect(statusRoute(page)).toContainText("h_ref");

  // t on the tag again clears it
  await tag(page, "⟨in⟩h_ref").click();
  await press(page, "t");
  await expect(svg(page)).not.toHaveClass(/route-focus/);
  await expect(page.locator("path.casing.route")).toHaveCount(0);
  await expect(statusRoute(page)).toHaveCount(0);
  await expect(page.locator('g.badge[data-role="route"]')).toHaveCount(0);
  await expect(page.locator('nav.tree span.mark[data-mark="route"]')).toHaveCount(0);

  // the pane's button traces it, the clear control clears it
  await expect(pane(page).locator("button.trace")).toHaveAttribute("aria-pressed", "false");
  await expect(pane(page).locator("button.trace")).toHaveAttribute("title", "Trace this value's route");
  await pane(page).locator("button.trace").click();
  await expect(svg(page)).toHaveClass(/\broute-focus\b/);
  await expect(pane(page).locator("button.trace")).toHaveAttribute("aria-pressed", "true");
  await statusRoute(page).locator("button.clear-route").click();
  await expect(statusRoute(page)).toHaveCount(0);
  await expect(pane(page).locator("button.trace")).toHaveAttribute("aria-pressed", "false");
});

test("flight_modes: the right-click menu traces a port square and a wire, on those targets alone; Escape clears the route, then the selection", async ({ page }) => {
  await drop(page, "flight_modes");
  await tag(page, "plant").click();
  // the browser's menu stays on the background and a block, and is prevented on a port square
  expect(await browserMenu(page, 'g.block[data-id="plant"] > .shape')).toBe(true);
  expect(await browserMenu(page, "svg.canvas")).toBe(true);
  await expect(page.locator(".viewport div.menu")).toHaveCount(0);
  expect(await browserMenu(page, 'rect.port[data-port="plant|out|V"]')).toBe(false);
  await expect(page.locator(".viewport div.menu button.trace")).toHaveText("Trace");
  // Escape closes the menu alone, the selection kept
  await press(page, "Escape");
  await expect(page.locator(".viewport div.menu")).toHaveCount(0);
  await expect(page.locator('g.block.selected[data-id="plant"]')).toHaveCount(1);

  await page.locator('rect.port[data-port="plant|out|V"]').click({ button: "right" });
  await expect(page.locator(".viewport div.menu")).toHaveCount(1);
  // a press elsewhere closes it
  await page.locator("footer.status").click();
  await expect(page.locator(".viewport div.menu")).toHaveCount(0);
  await page.locator('rect.port[data-port="plant|out|V"]').click({ button: "right" });
  await page.locator(".viewport div.menu button.trace").click();
  await expect(page.locator(".viewport div.menu")).toHaveCount(0);
  // V's one terminal consumer, V_meas's truth, two levels down
  await expect(statusRoute(page)).toContainText(plain("tracing `plant/V`: 1 consumer across 3 levels"));
  await expect(page.locator('rect.port.route-origin[data-port="plant|out|V"]')).toHaveCount(1);
  await expect(page.locator("rect.port.route-origin")).toHaveCount(1);
  await expect(page.locator("g.block.route-origin")).toHaveCount(0);
  expect(await page.locator('rect.port[data-port="plant|out|V"]').evaluate((r) => r.previousElementSibling!.classList.contains("on"))).toBe(true);
  expect(await casings(page)).toEqual(["sensing|in|V"]);
  await expect(page.locator('g.block.selected[data-id="plant"]')).toHaveCount(1);

  // a wire's menu traces its producer face, replacing the route
  const at = await wirePoint(page, "sensing|in|h");
  await page.mouse.click(at.x, at.y, { button: "right" });
  await page.locator(".viewport div.menu button.trace").click();
  await expect(statusRoute(page)).toContainText("tracing plant/h:");
  await expect(page.locator('rect.port.route-origin[data-port="plant|out|h"]')).toHaveCount(1);
  await expect(page.locator('path.casing.route[data-wire="sensing|in|h"]')).toHaveCount(1);
  // a consumer's port traces from itself: the origin its square, not the producer's
  await page.locator('rect.port[data-port="sensing|in|h"]').click({ button: "right" });
  await page.locator(".viewport div.menu button.trace").click();
  await expect(statusRoute(page)).toContainText("tracing sensing/h:");
  await expect(page.locator("rect.port.route-origin")).toHaveCount(1);
  await expect(page.locator('rect.port.route-origin[data-port="sensing|in|h"]')).toHaveCount(1);
  await expect(page.locator('rect.port.route-terminal[data-port="plant|out|h"]')).toHaveCount(1);
  // the wheel closes the menu
  await page.mouse.click(at.x, at.y, { button: "right" });
  await expect(page.locator(".viewport div.menu")).toHaveCount(1);
  await page.mouse.wheel(0, 40);
  await expect(page.locator(".viewport div.menu")).toHaveCount(0);

  await press(page, "Escape");
  await expect(statusRoute(page)).toHaveCount(0);
  await expect(page.locator('g.block.selected[data-id="plant"]')).toHaveCount(1);
  await press(page, "Escape");
  await expect(page.locator("svg.canvas .selected")).toHaveCount(0);
});

test("a push keeps a route whose origin the new model declares, recomputed, and drops one it does not", async ({ page }) => {
  await drop(page, "flight_modes");
  await tag(page, "⟨in⟩h_ref").click();
  await press(page, "t");
  await expect(statusRoute(page)).toContainText(plain("tracing `h_ref`: 2 consumers across 3 levels"));
  await dropOver(page, "flight_modes_deployment");
  await expect(statusRoute(page)).toContainText(plain("tracing `h_ref`: 2 consumers across 3 levels"));
  await expect(svg(page)).toHaveClass(/\broute-focus\b/);
  expect(await casings(page)).toEqual(["cascade|in|h_ref", "tracker|in|h_ref"]);
  expect(await routeRows(page)).toEqual(["", "cascade", "tracker"]);
  await dropOver(page, "rates");
  await page.locator(readyLevel("")).waitFor();
  await expect(statusRoute(page)).toHaveCount(0);
  await expect(notice(page)).toHaveText("the route from h_ref no longer resolves in this model; cleared");
  await expect(notice(page).locator("code")).toHaveText("h_ref");
  await expect(svg(page)).not.toHaveClass(/route-focus/);
  await expect(page.locator("path.casing.route")).toHaveCount(0);
  await expect(page.locator('nav.tree span.mark[data-mark="route"]')).toHaveCount(0);
  await shot(page, "rates", "", "route-cleared");
  // the notice stands until the next selection
  await page.locator('g.block[data-id="fast"]').click();
  await expect(notice(page)).toHaveCount(0);
});

test("flight_modes: an output face, its own producer, reads itself on the pane's fed-by line", async ({ page }) => {
  await drop(page, "flight_modes");
  await page.locator('rect.port[data-port="plant|out|h"]').click();
  await expect(pane(page)).toHaveAttribute("data-id", "plant|out|h");
  await expect(pane(page).locator('h3:text-is("Fed by") + p')).toHaveText("itself");
});

test("flight_modes: on a level the route does not cross nothing dims, the status bar saying why; the levels it crosses dim", async ({ page }) => {
  await drop(page, "flight_modes");
  await tag(page, "⟨in⟩h_ref").click();
  await press(page, "t");
  await expect(svg(page)).toHaveClass(/\broute-focus\b/);
  await openPath(page, "sensing");
  await expect(svg(page)).not.toHaveClass(/route-focus/);
  await expect(svg(page)).not.toHaveAttribute("data-focus");
  await expect(page.locator("svg.canvas .lit")).toHaveCount(0);
  for (const id of ["sensing/imu", "sensing/ins", "sensing/air_data"]) expect(await effectiveOpacity(page, `g.block[data-id="${id}"] > .shape`)).toBe(1);
  await expect(statusRoute(page)).toContainText(plain("tracing `h_ref`"));
  await expect(page.locator("footer.status span.focus-note")).toHaveText("the route does not cross this level, so nothing dims");
  await shot(page, "flight_modes", "sensing", "route-not-here");
  await press(page, "Backspace");
  await page.locator(readyLevel("")).waitFor();
  await expect(svg(page)).toHaveClass(/\broute-focus\b/);
  await expect(page.locator("footer.status span.focus-note")).toHaveCount(0);
  expect(await effectiveOpacity(page, 'g.block[data-id="sensing"] > .shape')).toBeCloseTo(0.35, 5);
});

test("a route that misses the level leaves it to the next focus, a diagnostic or a legend line, the status bar giving the route's reason alone", async ({ page }) => {
  const note = page.locator("footer.status span.focus-note");
  // failure_nested: plant/y never enters ctl, whose pi is a member of the loop
  await drop(page, "failure_nested");
  await page.locator('rect.port[data-port="plant|out|y"]').click();
  await press(page, "t");
  await page.locator('li.diagnostic[data-index="0"] .kind').click();
  // the route is on the root and comes first
  await expect(svg(page)).toHaveClass(/\broute-focus\b/);
  await expect(note).toHaveCount(0);
  await openPath(page, "ctl");
  await expect(svg(page)).toHaveClass(/\bdiagnostic-focus\b/);
  await expect(tag(page, "ctl/pi")).toHaveClass(/\blit\b/);
  await expect(note).toHaveText("the route does not cross this level");

  // flight_modes: h_ref misses sensing, which holds a component at D 4
  await dropOver(page, "flight_modes");
  await page.locator(readyLevel("")).waitFor();
  await tag(page, "⟨in⟩h_ref").click();
  await press(page, "t");
  await press(page, "c");
  await openPath(page, "sensing");
  await expect(note).toHaveText("the route does not cross this level, so nothing dims");
  await page.locator('.viewport .legend li[data-step="1"] button.line').click();
  await expect(svg(page)).toHaveClass(/\blegend-focus\b/);
  await expect(svg(page)).toHaveAttribute("data-focus", "0,4,0");
  await expect(note).toHaveText("the route does not cross this level");
});

test("rates: src/out traced from the menu, fast and slow badged, fast opened by its badge with fast/outer badged and inner's input terminal", async ({ page }) => {
  await drop(page, "rates");
  await page.locator('rect.port[data-port="src|out|out"]').click({ button: "right" });
  await page.locator(".viewport div.menu button.trace").click();
  await expect(statusRoute(page)).toContainText(plain("tracing `src/out`: 3 consumers across 4 levels"));
  expect(await page.locator('rect.port.route-origin[data-port="src|out|out"]').evaluate((r) => r.previousElementSibling!.classList.contains("on"))).toBe(true);
  await expect(page.locator("svg.canvas .selected")).toHaveCount(0);
  await expect(page.locator('g.badge[data-role="route"]')).toHaveCount(2);
  await expect(routeBadge(page, "fast")).toHaveCount(1);
  await expect(routeBadge(page, "slow")).toHaveCount(1);
  await routeBadge(page, "fast").click();
  await page.locator(readyLevel("fast")).waitFor();
  await expect(routeBadge(page, "fast/outer")).toHaveCount(1);
  await expect(routeBadge(page, "⟨in⟩in")).toHaveCount(1);
  await expect(page.locator('rect.port.route-terminal[data-port="fast/inner|in|in"]')).toHaveCount(1);
  expect(await casings(page)).toEqual(["fast/inner|in|in", "fast/outer|in|in"]);
  // the four levels marked in the tree once fast is open, its row expanded
  expect(await routeRows(page)).toEqual(["", "fast", "fast/outer", "slow"]);
});

test("rates' fast: an input pin's route pill on its bottom edge from the bottom-right corner, src/out traced, and an output pin's from the bottom-left, the root output outer traced (§3.12; the look pass, 11.2)", async ({ page }) => {
  await drop(page, "rates");
  await page.locator('rect.port[data-port="src|out|out"]').click();
  await press(page, "t");
  await openPath(page, "fast");
  const inRows = await expectPillRows(page);
  expect(Object.keys(inRows).sort()).toEqual(["fast/outer", "⟨in⟩in"]);
  expect(inRows["⟨in⟩in"].kind).toBe("in");
  await shot(page, "rates", "fast", "route-pin-in");
  await drop(page, "rates");
  await page.locator('g.block[data-id="⟨out⟩outer"]').click();
  await press(page, "t");
  await openPath(page, "fast");
  const outRows = await expectPillRows(page);
  expect(Object.keys(outRows).sort()).toEqual(["fast/outer", "⟨out⟩outer"]);
  expect(outRows["⟨out⟩outer"].kind).toBe("out");
  await shot(page, "rates", "fast", "route-pin-out");
});

test("primitive: the u tag traced reads 0 consumers across 0 levels, the tag the origin, no casing", async ({ page }) => {
  await drop(page, "primitive");
  await tag(page, "⟨in⟩u").click();
  await press(page, "t");
  await expect(statusRoute(page)).toContainText(plain("tracing `u`: 0 consumers across 0 levels"));
  await expect(tag(page, "⟨in⟩u")).toHaveClass(/\broute-origin\b/);
  await expect(page.locator("path.casing.route")).toHaveCount(0);
  await expect(page.locator('g.badge[data-role="route"]')).toHaveCount(0);
});

test("flight_modes: a route inside cascade marks its row and the root's as its ancestor", async ({ page }) => {
  await drop(page, "flight_modes");
  await openPath(page, "cascade");
  await page.locator('rect.port[data-port="cascade/h_ctl|out|u"]').click({ button: "right" });
  await page.locator(".viewport div.menu button.trace").click();
  await expect(statusRoute(page)).toContainText(plain("tracing `cascade/h_ctl/u`: 1 consumer across 1 level"));
  expect(await routeRows(page)).toEqual(["", "cascade"]);
  await expect(page.locator('nav.tree .row[data-path="cascade"] span.mark[data-mark="route"]')).toHaveAttribute("title", "on the route");
  await expect(page.locator('nav.tree .row[data-path=""] span.mark[data-mark="route"]')).toHaveAttribute("title", "on the route, beneath");
});
