// The README's images (build_release.md answer 6, increment 11's ruling 4, C2 and C3), Chromium alone:
// 1200 by 750 at double density, the detail pane folded before the drop, the pointer and the focus off
// the canvas, then a fit. The page takes no key before a model, so the fold, the color mode and the
// drawer's height are the stored preferences, written before the page loads. The images go to
// e2e/readme/, never into dist/, and the pages job serves them as img/.
import { fileURLToPath } from "node:url";
import { test, type Page } from "@playwright/test";
import { drop, expect, press, readyLevel, status } from "./fixtures";

const out = new URL("readme/", import.meta.url);

test.use({ viewport: { width: 1200, height: 750 }, deviceScaleFactor: 2 });

async function prefs(page: Page, mode: "tier" | "rate", drawer = 200) {
  await page.addInitScript(({ mode, drawer }) => localStorage.setItem("redstone-inspector/prefs", JSON.stringify(
    { version: 1, sizes: { tree: 280, detail: 360, drawer }, collapsed: { tree: false, detail: true }, mode })), { mode, drawer });
}

/** The level drawn, the pointer on the status bar, the focus dropped, a fit, then the image. */
async function capture(page: Page, name: string, mode: "tier" | "rate", level: string) {
  await expect(page.locator(readyLevel(level))).toHaveCount(1);
  const bar = (await status(page).boundingBox())!;
  await page.mouse.move(bar.x + 2, bar.y + bar.height / 2);
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
  await press(page, "0");
  await expect(page.locator('.pane[data-pane="detail"]')).toHaveClass(/collapsed/);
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
  await prefs(page, "tier", 280);
  await drop(page, "failure_cycle");
  const drawer = page.locator("section.drawer");
  await expect(drawer).toHaveAttribute("data-open", "true");
  await expect(drawer).toHaveAttribute("data-tab", "diagnostics");
  const body = (await drawer.locator(".tab-body").boundingBox())!;
  const row = (await drawer.locator("li.diagnostic").boundingBox())!;
  expect(row.y + row.height).toBeLessThanOrEqual(body.y + body.height);
  await capture(page, "diagnostics", "tier", "");
});
