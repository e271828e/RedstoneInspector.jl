// The README's images and the core tutorial's (build_release.md answer 6, increment 11's ruling 4, C2 and
// C3, the pin to d53fb02's notes), Chromium alone: 1200 by 750 at double density, the detail pane folded
// before the drop unless an image wants it, the pointer and the focus off the canvas, then a fit. The page
// takes no key before a model, so the fold, the pane's width, the color mode and the drawer's height are the
// stored preferences, written before the page loads. The images go to e2e/readme/, never into dist/, and the
// pages job serves them as img/.
import { fileURLToPath } from "node:url";
import { test, type Page } from "@playwright/test";
import { drop, expect, press, readyLevel, status } from "./fixtures";

const out = new URL("readme/", import.meta.url);

test.use({ viewport: { width: 1200, height: 750 }, deviceScaleFactor: 2 });

/** The stored preferences: the detail pane folded unless given a width. */
async function prefs(page: Page, mode: "tier" | "rate", { drawer = 200, detail }: { drawer?: number; detail?: number } = {}) {
  await page.addInitScript(({ mode, drawer, detail }) => localStorage.setItem("redstone-inspector/prefs", JSON.stringify(
    { version: 1, sizes: { tree: 280, detail: detail ?? 360, drawer }, collapsed: { tree: false, detail: detail === undefined }, mode })),
  { mode, drawer, detail });
}

/** The level drawn, the pointer on the status bar, the focus dropped, a fit, then the image. */
async function capture(page: Page, name: string, mode: "tier" | "rate", level: string, detail = false) {
  await expect(page.locator(readyLevel(level))).toHaveCount(1);
  const bar = (await status(page).boundingBox())!;
  await page.mouse.move(bar.x + 2, bar.y + bar.height / 2);
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
  await press(page, "0");
  if (detail) await expect(page.locator('.pane[data-pane="detail"]')).not.toHaveClass(/collapsed/);
  else await expect(page.locator('.pane[data-pane="detail"]')).toHaveClass(/collapsed/);
  await expect(status(page).locator(".mode")).toHaveAttribute("data-mode", mode);
  await expect(page.locator("svg.canvas .hover")).toHaveCount(0);
  await expect(page.locator(".focused")).toHaveCount(0);
  await expect(page.locator(".selected")).toHaveCount(0);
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

// The core tutorial's chapter-end models, one image each at the root, rate colors where the model has more than
// one rate (chapter 5's is cascade.png). Chapter 1's model is one block, so its pane stays open on the root's facts,
// wide enough to set the parameters in two columns.
test("longitudinal: chapter 1's longitudinal_deployment at the root in tier colors, the detail pane open on its facts", async ({ page }) => {
  await prefs(page, "tier", { detail: 480 });
  await drop(page, "longitudinal_deployment");
  await expect(page.locator('aside.detail[data-kind="primitive"]')).toHaveAttribute("data-id", "");
  await expect(page.locator('g.block[data-id=""] text.segment')).toHaveText("Longitudinal");
  await expect(page.locator('aside.detail details.section[data-section="parameters"]')).toHaveAttribute("open", "");
  await capture(page, "longitudinal", "tier", "", true);
});

for (const [name, chapter, fixture] of [
  ["pitch_hold", 4, "pitch_hold_deployment"],
  ["piloted", 6, "piloted_deployment"],
  ["approach", 7, "approach_deployment"],
  ["flight_modes", 9, "flight_modes_deployment"],
] as const) {
  test(`${name}: chapter ${chapter}'s ${fixture} at the root in rate colors`, async ({ page }) => {
    await prefs(page, "rate");
    await drop(page, fixture);
    await capture(page, name, "rate", "");
  });
}
