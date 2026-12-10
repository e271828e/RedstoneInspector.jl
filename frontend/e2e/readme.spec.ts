// The README's images and the core tutorial's (build_release.md answer 6, increment 11's ruling 4, C2 and
// C3, the notes of the pin to d53fb02 and of the tutorial's images), Chromium alone: 1200 by 750 at double
// density, one side pane folded before the drop or both, the detail pane unless an image says otherwise, the
// pointer and the focus off the canvas, then a fit. The page takes no key before a model, so the folds, the
// pane's width, the color mode and the drawer's height are the stored preferences, written before the page loads.
// The images go to e2e/readme/, never into dist/, and the pages job serves them as img/. CI draws them in wider
// fonts than a Mac's, so each capture checks that the level's path is whole and that no drawer tab wraps.
import { fileURLToPath } from "node:url";
import { test, type Page } from "@playwright/test";
import { drop, expect, press, readyLevel, status } from "./fixtures";

const out = new URL("readme/", import.meta.url);

test.use({ viewport: { width: 1200, height: 750 }, deviceScaleFactor: 2 });

type Side = "tree" | "detail";
const FOLDED: Side[] = ["detail"];

/** The stored preferences: the side panes folded, the detail pane's width, the drawer's height. */
async function prefs(page: Page, mode: "tier" | "rate", { drawer = 200, detail = 360, folded = FOLDED }: { drawer?: number; detail?: number; folded?: Side[] } = {}) {
  await page.addInitScript(({ mode, drawer, detail, folded }) => localStorage.setItem("redstone-inspector/prefs", JSON.stringify(
    { version: 1, sizes: { tree: 280, detail, drawer }, collapsed: { tree: folded.includes("tree"), detail: folded.includes("detail") }, mode })),
  { mode, drawer, detail, folded });
}

/** The level drawn, the pointer on the status bar, the focus dropped, a fit, then the image: the side panes `folded` and no other, a legend in rate mode alone. */
async function capture(page: Page, name: string, mode: "tier" | "rate", level: string, folded: Side[] = FOLDED) {
  await expect(page.locator(readyLevel(level))).toHaveCount(1);
  const bar = (await status(page).boundingBox())!;
  await page.mouse.move(bar.x + 2, bar.y + bar.height / 2);
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
  await press(page, "0");
  for (const pane of folded) await expect(page.locator(`.pane.side.collapsed[data-pane="${pane}"]`)).toHaveCount(1);
  await expect(page.locator(".pane.side.collapsed")).toHaveCount(folded.length);
  await expect(status(page).locator(".mode")).toHaveAttribute("data-mode", mode);
  await expect(page.locator("div.legend")).toHaveCount(mode === "rate" ? 1 : 0);
  await expect(page.locator("svg.canvas .hover")).toHaveCount(0);
  await expect(page.locator(".focused")).toHaveCount(0);
  await expect(page.locator(".selected")).toHaveCount(0);
  expect(await page.locator(".breadcrumb .trail").evaluate((e) => e.scrollWidth - e.clientWidth)).toBe(0);
  // a tab's text is one line, 12 px, where no two of its boxes stand one under another
  for (const tab of await page.locator("section.drawer button.tab").all()) {
    expect(await tab.evaluate((e) => {
      const r = document.createRange();
      r.selectNodeContents(e);
      return r.getBoundingClientRect().height;
    })).toBeLessThan(20);
  }
  await page.screenshot({ path: fileURLToPath(new URL(`${name}.png`, out)) });
}

test("hero: autopilot_deployment's root in rate colors", async ({ page }) => {
  await prefs(page, "rate");
  await drop(page, "autopilot_deployment");
  await capture(page, "hero", "rate", "");
});

test("cascade: autopilot_deployment's cascade level in rate colors", async ({ page }) => {
  await prefs(page, "rate");
  await drop(page, "autopilot_deployment");
  await page.locator('g.block[data-id="cascade"]').dblclick();
  await page.locator(readyLevel("cascade")).waitFor();
  await press(page, "Escape");
  await capture(page, "cascade", "rate", "cascade");
});

test("diagnostics: failure_cycle's root in tier colors, the drawer open on its one diagnostic, shown whole", async ({ page }) => {
  await prefs(page, "tier", { drawer: 280 });
  await drop(page, "failure_cycle");
  const drawer = page.locator("section.drawer");
  await expect(drawer).toHaveAttribute("data-open", "true");
  await expect(drawer).toHaveAttribute("data-tab", "diagnostics");
  const body = (await drawer.locator(".tab-body").boundingBox())!;
  const row = (await drawer.locator("li.diagnostic").boundingBox())!;
  expect(row.y + row.height).toBeLessThanOrEqual(body.y + body.height);
  await capture(page, "diagnostics", "tier", "");
});

// The core tutorial's chapter-end models, one image each at the root, rate colors where the root draws more than
// one rate (chapter 5's is cascade.png); chapter 7's vehicle is closed, so its legend would hold one line. Chapter 1's
// model is one block, so its pane stays open on the root's facts, wide enough to set the parameters in two columns, and
// its tree, of one row, is folded.
test("longitudinal: chapter 1's longitudinal_deployment at the root in tier colors, the detail pane open on its facts, the tree folded", async ({ page }) => {
  await prefs(page, "tier", { detail: 480, folded: ["tree"] });
  await drop(page, "longitudinal_deployment");
  await expect(page.locator('aside.detail[data-kind="primitive"]')).toHaveAttribute("data-id", "");
  await expect(page.locator('g.block[data-id=""] text.segment')).toHaveText("Longitudinal");
  await expect(page.locator('aside.detail details.section[data-section="parameters"]')).toHaveAttribute("open", "");
  await capture(page, "longitudinal", "tier", "", ["tree"]);
});

for (const [name, chapter, fixture, mode] of [
  ["pitch_hold", 4, "pitch_hold_deployment", "rate"],
  ["piloted", 6, "piloted_deployment", "rate"],
  ["approach", 7, "approach_deployment", "tier"],
] as const) {
  test(`${name}: chapter ${chapter}'s ${fixture} at the root in ${mode} colors`, async ({ page }) => {
    await prefs(page, mode);
    await drop(page, fixture);
    await capture(page, name, mode, "");
  });
}

// With the tree open, CI's fonts bring this level's fit under the face names' floor.
test("flight_modes: chapter 9's flight_modes_deployment at the root in rate colors, both side panes folded, its face names drawn", async ({ page }) => {
  await prefs(page, "rate", { folded: ["tree", "detail"] });
  await drop(page, "flight_modes_deployment");
  await capture(page, "flight_modes", "rate", "", ["tree", "detail"]);
  await expect(page.locator("svg.canvas")).toHaveAttribute("data-detail", "full");
});
