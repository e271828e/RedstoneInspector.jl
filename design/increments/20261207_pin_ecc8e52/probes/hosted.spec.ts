// A one-off check of the hosted page after a release: the README's example links, each loaded and reloaded
// three times, the about section's versions, and one fixture dropped. Not part of the suite. To run it, copy
// this file and hosted.config.ts into a folder under frontend/, so that @playwright/test and ../fixtures resolve,
// and run `npx playwright test --config <folder>/hosted.config.ts` from frontend/.
import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

const BASE = "https://e271828e.github.io/RedstoneInspector.jl/";
const LINKS: [string, string, string][] = [
  ["?example=approach_deployment", "approach_deployment", ""],
  ["?example=autopilot_deployment", "autopilot_deployment", ""],
  ["?example=autopilot_deployment#level=cascade", "autopilot_deployment", "cascade"],
  ["?example=failure_cycle", "failure_cycle", ""],
  ["?example=flight_modes_deployment", "flight_modes_deployment", ""],
];

for (const [query, name, level] of LINKS) {
  test(`${query}: drawn at "${level}", three reloads, no page error`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(String(e)));
    await page.goto(BASE + query);
    for (let i = 0; i < 4; i++) {
      if (i > 0) await page.reload();
      await page.locator(`svg.canvas[data-level="${level}"][data-ready]`).waitFor({ timeout: 30_000 });
      await expect(page).toHaveTitle(`${name} – Redstone inspector`);
      await expect(page.locator("pre.outcome")).toHaveCount(0);
    }
    expect(errors).toEqual([]);
  });
}

test("the about section reads 0.1.6 and major 4, and a dropped kinds draws its tuple as a struct's double line", async ({ page }) => {
  await page.goto(BASE);
  await page.keyboard.press("?");
  const about = page.locator("dl.about");
  await expect(about.locator("dd").nth(0)).toHaveText("0.1.6");
  await expect(about.locator("dd").nth(1)).toHaveText("major 4");
  await page.keyboard.press("Escape");
  const text = readFileSync(new URL("../fixtures/kinds.json", import.meta.url), "utf8");
  await page.evaluate((text) => {
    const dt = new DataTransfer();
    dt.items.add(new File([text], "kinds.json", { type: "application/json" }));
    window.dispatchEvent(new DragEvent("drop", { dataTransfer: dt, bubbles: true, cancelable: true }));
  }, text);
  await page.locator('svg.canvas[data-level=""][data-ready]').waitFor();
  await expect(page.locator('path.wire[data-kind="struct"]')).toHaveCount(2);
  await expect(page.locator('path.wire-core[data-wire="⟨out⟩tup|in|tup"]')).toHaveCount(1);
});
