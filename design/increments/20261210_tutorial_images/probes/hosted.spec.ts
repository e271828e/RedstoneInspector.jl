// A one-off check of the hosted page after v0.1.8: every hosted example's link, each loaded and reloaded three
// times in a fresh context, every hosted image answering 200 as a PNG, the about section's versions, one fixture
// dropped, and the hosted approach_deployment's frame. Not part of the suite. To run it, copy this file and
// hosted.config.ts into a folder under frontend/, so that @playwright/test and ../fixtures resolve, and run
// `npx playwright test --config <folder>/hosted.config.ts` from frontend/.
import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

const BASE = "https://e271828e.github.io/RedstoneInspector.jl/";
const LINKS: [string, string, string][] = [
  ["?example=approach_deployment", "approach_deployment", ""],
  ["?example=autopilot_deployment", "autopilot_deployment", ""],
  ["?example=autopilot_deployment#level=cascade", "autopilot_deployment", "cascade"],
  ["?example=failure_cycle", "failure_cycle", ""],
  ["?example=flight_modes_deployment", "flight_modes_deployment", ""],
  ["?example=longitudinal_deployment", "Longitudinal", ""],
  ["?example=pitch_hold_deployment", "pitch_hold_deployment", ""],
  ["?example=piloted_deployment", "piloted_deployment", ""],
];
const IMAGES = ["hero", "cascade", "diagnostics", "longitudinal", "pitch_hold", "piloted", "approach", "flight_modes"];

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
      await expect(page.locator("svg.canvas g.blocks > g.block").first()).toBeVisible();
    }
    expect(errors).toEqual([]);
  });
}

test("every hosted image answers 200 as a PNG", async ({ request }) => {
  for (const name of IMAGES) {
    const res = await request.get(`${BASE}img/${name}.png`, { headers: { "Cache-Control": "no-cache" } });
    expect(res.status(), name).toBe(200);
    expect(res.headers()["content-type"], name).toBe("image/png");
    expect((await res.body()).subarray(1, 4).toString(), name).toBe("PNG");
  }
});

test("the about section reads 0.1.8 and major 4, and a dropped flight_modes lists 11 primitives in the order's first group", async ({ page }) => {
  await page.goto(BASE);
  await page.keyboard.press("?");
  const about = page.locator("dl.about");
  await expect(about.locator("dd").nth(0)).toHaveText("0.1.8");
  await expect(about.locator("dd").nth(1)).toHaveText("major 4");
  await page.keyboard.press("Escape");
  const text = readFileSync(new URL("../fixtures/flight_modes.json", import.meta.url), "utf8");
  await page.evaluate((text) => {
    const dt = new DataTransfer();
    dt.items.add(new File([text], "flight_modes.json", { type: "application/json" }));
    window.dispatchEvent(new DragEvent("drop", { dataTransfer: dt, bubbles: true, cancelable: true }));
  }, text);
  await page.locator('svg.canvas[data-level=""][data-ready]').waitFor();
  await page.locator('section.drawer button.tab[data-tab="order"]').click();
  await expect(page.locator('section.order-group[data-stage="1"] li.step')).toHaveCount(11);
});

test("the hosted approach_deployment runs at chapter 7's frame of 1/400 s", async ({ request }) => {
  const d = await (await request.get(`${BASE}examples/approach_deployment.json`, { headers: { "Cache-Control": "no-cache" } })).json();
  expect(d.deployment.dt_frame).toEqual({ num: 1, den: 400 });
  expect(d.deployment.dt_base).toEqual({ num: 1, den: 200 });
});
