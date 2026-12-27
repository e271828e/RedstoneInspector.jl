// A one-off check of the hosted page after v0.1.10: every hosted example's link, each loaded and reloaded three
// times in a fresh context, every hosted image answering 200 as a PNG, the about section's versions, two
// deployments dropped with their timing heads and tolerances, and the hosted approach_deployment's step bound. Not part of the suite. To run it, copy this file and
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

test("the about section reads 0.1.10 and major 6, and two dropped deployments show their timing head and their localization tolerance", async ({ page }) => {
  await page.goto(BASE);
  await page.keyboard.press("?");
  const about = page.locator("dl.about");
  await expect(about.locator("dd").nth(0)).toHaveText("0.1.10");
  await expect(about.locator("dd").nth(1)).toHaveText("major 6");
  await page.keyboard.press("Escape");
  const drop = async (name: string) => {
    const text = readFileSync(new URL(`../fixtures/${name}.json`, import.meta.url), "utf8");
    await page.evaluate(([text, name]) => {
      const dt = new DataTransfer();
      dt.items.add(new File([text], `${name}.json`, { type: "application/json" }));
      window.dispatchEvent(new DragEvent("drop", { dataTransfer: dt, bubbles: true, cancelable: true }));
    }, [text, name]);
    await expect(page).toHaveTitle(`${name} – Redstone inspector`);
    await page.locator('svg.canvas[data-level=""][data-ready]').waitFor();
  };
  const drawer = page.locator("section.drawer");
  const open = async (tab: string) => {
    if ((await drawer.getAttribute("data-tab")) !== tab || (await drawer.getAttribute("data-open")) === null) await drawer.locator(`button.tab[data-tab="${tab}"]`).click();
    await expect(drawer).toHaveAttribute("data-tab", tab);
  };
  await drop("library_deployment");
  await open("timing");
  await expect(drawer.locator("dl.head")).toHaveText([/algorithm:\s*RK4\(\)\s*h_max:\s*1\/100 s/, /Δt_base:\s*1\/100 s/]);
  await open("events");
  await expect(drawer.locator('.item[data-item="localization_abstol"] dd')).toHaveText("5e-7 s");
  await drop("events_deployment");
  await open("events");
  await expect(drawer.locator('.item[data-item="localization_reltol"] dd')).toHaveText("2.5e-5 × step length");
});

test("the hosted approach_deployment is at format 6.0, with chapter 7's step bound of 1/400 s and no frame", async ({ request }) => {
  const d = await (await request.get(`${BASE}examples/approach_deployment.json`, { headers: { "Cache-Control": "no-cache" } })).json();
  expect(d.format_version.major).toBe(6);
  expect(d.deployment.dt_frame).toBeUndefined();
  expect(d.deployment.h_max).toEqual({ num: 1, den: 400 });
  expect(d.deployment.dt_base).toEqual({ num: 1, den: 200 });
});
