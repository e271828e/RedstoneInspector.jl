// Search (§5.7, §3.14): `/`, Cmd-K and Ctrl-K focus
// the field; the results stand in the outline's place while it has focus; hits
// take the dashed halo on the open level and the rest dims; the tree's rows take
// the dashed marker with counts up collapsed rows. The counts are the oracle's.
// A face hit under a `type:` term shows its owner's type (the polish batch).
import { test, type Page } from "@playwright/test";
import { drop, effectiveOpacity, expect, openPath, press, readyLevel, rows, shot, status } from "./fixtures";

const field = (page: Page) => page.locator("input.query");
const hitRows = (page: Page) => page.locator(".results .hit");
const groupCount = (page: Page, g: "nodes" | "faces") => page.locator(`.results .group[data-group="${g}"] .group-head .count`);
const canvas = (page: Page) => page.locator("svg.canvas");
const childHits = (page: Page) => page.locator("svg.canvas g.block:not(.pin).search-hit");
const under = (page: Page) => page.locator("svg.canvas g.block.search-under");
const portHits = (page: Page) => page.locator("svg.canvas rect.port.search-hit");
const rowHits = (page: Page, path: string) => page.locator(`nav.tree .row[data-path="${path}"] .hits`);
const isFocused = (page: Page, sel: string) => page.evaluate((s) => document.activeElement === document.querySelector(s), sel);
async function search(page: Page, text: string) {
  await press(page, "/");
  await field(page).fill(text);
}

test("flight_modes: h listed, walked and picked; the markers; type:, path:, face: and two terms each hitting their field, zzz nothing; Escape and the clear button", async ({ page }) => {
  await drop(page, "flight_modes");
  await press(page, "/");
  expect(await isFocused(page, "input.query")).toBe(true);
  await page.locator(".viewport").focus();
  await press(page, "Meta+k");
  expect(await isFocused(page, "input.query")).toBe(true);

  await field(page).fill("h");
  await expect(groupCount(page, "nodes")).toHaveText("8");
  await expect(groupCount(page, "faces")).toHaveText("18");
  await expect(hitRows(page)).toHaveCount(26);
  const first = hitRows(page).first();
  await expect(first).toHaveClass(/active/);
  // GaussianWhiteNoise's h
  await expect(first).toHaveAttribute("data-path", "sensing/imu/q_noise");
  await expect(first).not.toHaveAttribute("data-face");
  const firstFace = page.locator('.results .group[data-group="faces"] .hit').first();
  await expect(firstFace).toHaveAttribute("data-path", "");
  await expect(firstFace).toHaveAttribute("data-side", "in");
  await expect(firstFace).toHaveAttribute("data-face", "h_ref");
  expect(await page.locator(".results .hit:not(:has(mark))").count()).toBe(0);
  await expect(canvas(page)).toHaveClass(/searching/);
  await expect(childHits(page)).toHaveCount(0);
  await expect(under(page)).toHaveCount(4);
  for (const id of ["sensing", "cascade", "selection", "tracker"]) await expect(page.locator(`g.block.search-under[data-id="${id}"]`)).toHaveCount(1);
  await expect(portHits(page)).toHaveCount(7);
  await expect(page.locator('g.block.pin.search-hit[data-id="⟨in⟩h_ref"]')).toHaveCount(1);
  await expect(page.locator('g.block[data-id="⟨in⟩h_ref"] > .halo.dashed')).toHaveCount(1);
  await expect(page.locator('g.block[data-id="sensing"] > .halo.dashed')).toHaveCount(1);
  await expect(page.locator('rect.port-halo.dashed')).toHaveCount(7);
  // a hit stays opaque, the rest dims by opacity
  const opacity = (sel: string) => page.locator(sel).evaluate((el) => getComputedStyle(el).opacity);
  expect(await opacity('g.block[data-id="sensing"] > .shape')).toBe("1");
  expect(await opacity('g.block[data-id="plant"] > .shape')).toBe("0.35");
  expect(await opacity('rect.port[data-port="plant|out|h"]')).toBe("1");
  await shot(page, "flight_modes", "", "search");

  // Down twice and Enter: the third row's node selected as a tree click does, focus on the canvas region, the outline back
  const third = hitRows(page).nth(2);
  await expect(third).toHaveAttribute("data-path", "sensing/ins/γ_noise");
  await press(page, "ArrowDown");
  await press(page, "ArrowDown");
  await expect(third).toHaveClass(/active/);
  await press(page, "Enter");
  await page.locator(readyLevel("sensing/ins")).waitFor();
  await expect(page.locator("nav.breadcrumb")).toHaveAttribute("data-level-path", "sensing/ins");
  await expect(page.locator('g.block.selected[data-id="sensing/ins/γ_noise"]')).toHaveCount(1);
  await expect(page.locator("aside.detail")).toHaveAttribute("data-kind", "primitive");
  expect(await isFocused(page, ".viewport")).toBe(true);
  await expect(page.locator(".results")).toHaveCount(0);
  await expect(page.locator('nav.tree .row.expanded[data-path="sensing"]')).toHaveCount(1);
  await expect(page.locator('nav.tree .row.expanded[data-path="sensing/ins"]')).toHaveCount(1);
  await expect(rowHits(page, "sensing/ins")).toHaveCount(0);
  await expect(page.locator('nav.tree .row.hit[data-path="sensing/ins/γ_noise"]')).toHaveCount(1);
  await expect(page.locator('nav.tree .row.hit[data-path="sensing/ins/θ_noise"]')).toHaveCount(1);
  await expect(rowHits(page, "sensing/imu")).toHaveText("2");
  await expect(rowHits(page, "sensing/air_data")).toHaveText("4");
  await expect(rowHits(page, "cascade")).toHaveText("1");
  await expect(rowHits(page, "selection")).toHaveText("1");
  await expect(rowHits(page, "tracker")).toHaveText("3");
  await expect(page.locator('nav.tree .row.hit[data-path="tracker"]')).toHaveCount(1);
  await page.locator('nav.tree .row[data-path="cascade"] button.chevron').click();
  await expect(page.locator('nav.tree .row.hit[data-path="cascade/h_ctl"]')).toHaveCount(1);
  await expect(rowHits(page, "cascade")).toHaveCount(0);
  await shot(page, "flight_modes", "", "search-markers");
  await press(page, "Backspace");
  await page.locator(readyLevel("sensing")).waitFor();
  await press(page, "Backspace");
  await page.locator(readyLevel("")).waitFor();
  await field(page).focus();
  await expect(hitRows(page)).toHaveCount(26);

  await field(page).fill("type:Junction");
  await expect(hitRows(page)).toHaveCount(19);
  await expect(under(page)).toHaveCount(1);
  await field(page).fill("path:sensing");
  await expect(page.locator('g.block.search-hit[data-id="sensing"]')).toHaveCount(1);
  await expect(under(page)).toHaveCount(0);
  await expect(portHits(page)).toHaveCount(10);
  await expect(page.locator('rect.port.search-hit[data-port="sensing|in|h"]')).toHaveCount(1);
  await expect(page.locator('rect.port.search-hit[data-port="sensing|out|h_meas"]')).toHaveCount(1);
  await field(page).fill("face:z");
  await expect(page.locator('.results .group[data-group="faces"] .hit')).toHaveCount(2);
  await expect(page.locator('.results .group[data-group="nodes"]')).toHaveCount(0);
  // a face hit beneath a closed assembly marks its owner, so the assembly takes the dashed halo (reading 5); the
  // oracle's table counts node hits only beneath and reads none here: the LQR's z and z_ref, inside tracker
  await expect(under(page)).toHaveCount(1);
  await expect(page.locator('g.block.search-under[data-id="tracker"]')).toHaveCount(1);
  await field(page).fill("path:plant face:h");
  await expect(hitRows(page)).toHaveCount(1);
  await expect(portHits(page)).toHaveCount(1);
  await field(page).fill("zzz");
  await expect(hitRows(page)).toHaveCount(0);
  await expect(page.locator(".results .none")).toHaveText("no hits");
  await expect(canvas(page)).not.toHaveClass(/searching/);

  // Escape in the field
  await field(page).fill("h");
  await press(page, "Escape");
  await expect(field(page)).toHaveValue("");
  await expect(canvas(page)).not.toHaveClass(/searching/);
  await expect(page.locator("nav.tree .hits")).toHaveCount(0);
  await expect(page.locator("nav.tree .row.hit")).toHaveCount(0);
  expect(await isFocused(page, ".viewport")).toBe(true);
  // the clear button
  await search(page, "h");
  await page.locator(".search button.clear").click();
  await expect(field(page)).toHaveValue("");
  await expect(canvas(page)).not.toHaveClass(/searching/);
  await expect(page.locator("nav.tree .hits")).toHaveCount(0);
  expect(await isFocused(page, ".viewport")).toBe(true);
});

test("flight_modes: a node row picked by a click selects as a tree click does", async ({ page }) => {
  await drop(page, "flight_modes");
  await search(page, "plant");
  await expect(hitRows(page)).toHaveCount(1);
  await expect(page.locator('g.block.search-hit[data-id="plant"]')).toHaveCount(1);
  await page.locator('.results .hit[data-path="plant"]').click();
  await expect(page.locator('g.block.selected[data-id="plant"]')).toHaveCount(1);
  await expect(page.locator("aside.detail")).toHaveAttribute("data-kind", "primitive");
  // the selected hit's halo is solid
  await expect(page.locator('g.block[data-id="plant"] > .halo.dashed')).toHaveCount(0);
});

test("large: b lists 100 rows and the refine note", async ({ page }) => {
  await drop(page, "large");
  await search(page, "b");
  await expect(hitRows(page)).toHaveCount(100);
  await expect(groupCount(page, "nodes")).toHaveText("170");
  await expect(page.locator(".results .refine")).toHaveText("170 hits; showing 100, refine the query");
});

test("rates: hold marks fast and slow with one beneath each, and fast/outer once fast expands", async ({ page }) => {
  await drop(page, "rates");
  await search(page, "hold");
  await expect(hitRows(page)).toHaveCount(2);
  await page.locator(".viewport").focus();
  await expect(rowHits(page, "fast")).toHaveText("1");
  await expect(rowHits(page, "slow")).toHaveText("1");
  await expect(page.locator('g.block.search-under[data-id="fast"]')).toHaveCount(1);
  await expect(page.locator('g.block.search-under[data-id="slow"]')).toHaveCount(1);
  await page.locator('nav.tree .row[data-path="fast"] button.chevron').click();
  await expect(rowHits(page, "fast/outer")).toHaveText("1");
  await expect(rowHits(page, "fast")).toHaveCount(0);
  await page.locator('g.block[data-id="fast"]').dblclick();
  await page.locator(readyLevel("fast")).waitFor();
  await expect(page.locator('g.block.search-under[data-id="fast/outer"]')).toHaveCount(1);
});

test("flight_modes: a prefix with no text after it is no term, so the query lists, dims and marks nothing and the outline stays", async ({ page }) => {
  await drop(page, "flight_modes");
  for (const q of ["face:", "path:", "type:", "face: type:"]) {
    await search(page, q);
    await expect(page.locator(".results")).toHaveCount(0);
    await expect(rows(page)).toHaveCount(7);
    await expect(canvas(page)).not.toHaveClass(/searching/);
    await expect(page.locator("nav.tree .row.hit")).toHaveCount(0);
  }
  await search(page, "face:i");
  await expect(page.locator(".results")).toHaveCount(1);
  await expect(canvas(page)).toHaveClass(/searching/);
});

test("flight_modes: n and N walk every hit in the list's order, opening its level, the view following, and wrap", async ({ page }) => {
  await drop(page, "flight_modes");
  await search(page, "h");
  await expect(hitRows(page)).toHaveCount(26);
  const hits = await hitRows(page).evaluateAll((els) => els.map((e) => ({
    path: e.getAttribute("data-path")!, side: e.getAttribute("data-side"), face: e.getAttribute("data-face"),
  })));
  // the canvas takes the keyboard; the root zoomed in, so a hit there needs the view to follow
  await press(page, "Tab");
  expect(await isFocused(page, ".viewport")).toBe(true);
  for (let i = 0; i < 6; i++) await press(page, "+");
  const parent = (p: string) => (p.includes("/") ? p.slice(0, p.lastIndexOf("/")) : "");
  const expectAt = async (k: number) => {
    const h = hits[k];
    const [level, sel] = h.face === null
      ? [parent(h.path), `g.block.selected[data-id="${h.path}"]`]
      : h.path === ""
        ? ["", `g.block.selected[data-id="⟨${h.side}⟩${h.face}"]`]
        : [parent(h.path), `rect.port.selected[data-port="${h.path}|${h.side}|${h.face}"]`];
    await expect(page.locator(readyLevel(level)), `hit ${k}'s level`).toHaveCount(1);
    await expect(page.locator(sel), `hit ${k}`).toHaveCount(1);
    // the outline's client box, a block's shape or the port square, inside the canvas's
    const shape = h.face === null || h.path === "" ? `${sel} > .shape` : sel;
    await expect.poll(() => page.evaluate((s) => {
      const r = document.querySelector(s)!.getBoundingClientRect(), c = document.querySelector("svg.canvas")!.getBoundingClientRect();
      return r.x >= c.x && r.y >= c.y && r.right <= c.right && r.bottom <= c.bottom;
    }, shape), `hit ${k} in view`).toBe(true);
  };
  // N with no hit selected: the last; n wraps to the first and walks them all
  const last = hits.length - 1;
  await press(page, "Shift+N");
  await expectAt(last);
  for (let k = 0; k <= last; k++) {
    await press(page, "n");
    await expectAt(k);
  }
  // N from the first wraps to the last
  await press(page, "n");
  await expectAt(0);
  await press(page, "Shift+N");
  await expectAt(last);
  await press(page, "Shift+N");
  await expectAt(last - 1);
  // Caps Lock sends N without Shift, which is n
  await press(page, "N");
  await expectAt(last);
});

test("flight_modes: a face hit found by a type: term shows its owner's type with the match marked; one found by its name alone shows none", async ({ page }) => {
  await drop(page, "flight_modes");
  // x_pack's alias, Redstone.Library.Pack, over its type Junction
  await field(page).fill("type:pac face:γ");
  const hit = page.locator('.results .hit[data-path="tracker/x_pack"][data-face="γ"]');
  await expect(hit).toHaveCount(1);
  await expect(hit.locator(".type")).toHaveText("Pack");
  await expect(hit.locator(".type mark")).toHaveText("Pac");
  await shot(page, "flight_modes", "", "type-hit");
  await field(page).fill("type:library.pa face:γ");
  await expect(hit.locator(".type")).toHaveText("Redstone.Library.Pack");
  await expect(hit.locator(".type mark")).toHaveText("Library.Pa");
  await field(page).fill("path:x_pack face:γ");
  await expect(hit).toHaveCount(1);
  await expect(hit.locator(".type")).toHaveCount(0);
});

test("flight_modes: a search dims nothing on a level without a hit, the status bar saying why, and dims the root, which has one", async ({ page }) => {
  await drop(page, "flight_modes");
  const note = status(page).locator("span.focus-note");
  await search(page, "path:plant");
  await expect(canvas(page)).toHaveClass(/searching/);
  await expect(note).toHaveCount(0);
  await openPath(page, "sensing");
  await expect(canvas(page)).not.toHaveClass(/searching/);
  expect(await effectiveOpacity(page, 'g.block[data-id="sensing/imu"] > .shape')).toBe(1);
  await expect(note).toHaveText("the search has no hit on this level, so nothing dims");
  await press(page, "Backspace");
  await page.locator(readyLevel("")).waitFor();
  await expect(canvas(page)).toHaveClass(/searching/);
  await expect(note).toHaveCount(0);
});

test("flight_modes: a search dims a level that the standing route does not cross, the status bar giving the route's reason alone", async ({ page }) => {
  await drop(page, "flight_modes");
  const note = status(page).locator("span.focus-note");
  const shape = (id: string) => effectiveOpacity(page, `g.block[data-id="${id}"] > .shape`);
  await page.locator('g.block[data-id="⟨in⟩h_ref"]').click();
  await press(page, "t");
  await openPath(page, "sensing");
  await expect(note).toHaveText("the route does not cross this level, so nothing dims");
  await search(page, "path:imu");
  await expect(canvas(page)).toHaveClass(/searching/);
  expect(await shape("sensing/imu")).toBe(1);
  expect(await shape("sensing/ins")).toBeCloseTo(0.35, 5);
  await expect(note).toHaveText("the route does not cross this level");
  // no hit here either, so nothing dims
  await search(page, "path:plant");
  await expect(canvas(page)).not.toHaveClass(/searching/);
  await expect(note).toHaveText("the route does not cross this level, so nothing dims");
});
