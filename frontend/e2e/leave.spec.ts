// The leave prompt (workspace.md answer 10): a model from a dropped file asks before
// the page unloads, so a back past the first level does not lose it; a model pushed
// over the socket does not ask. Chromium asks only after a real interaction, which
// the canvas click is. Each check opens a page before the inspector, so a back has
// an entry to reach: Firefox replaces the initial about:blank with the first page.
import { test } from "@playwright/test";
import { drop, expect, fixtureText, live, readyLevel } from "./fixtures";

const BEFORE = "data:text/html,before";

test("a dropped model asks before a back past the first entry, and stays when the prompt is dismissed", async ({ page }) => {
  await page.goto(BEFORE);
  await drop(page, "flight_modes");
  const dialogs: string[] = [];
  page.on("dialog", (d) => { dialogs.push(d.type()); d.dismiss(); });
  await page.locator('g.block[data-id="plant"]').click();
  await page.goBack({ timeout: 2000 }).catch(() => undefined);
  await expect.poll(() => dialogs).toEqual(["beforeunload"]);
  await expect(page.locator(readyLevel(""))).toHaveCount(1);
  await expect(page).toHaveTitle("flight_modes – Redstone inspector");
});

test("a pushed model leaves without asking", async ({ page }) => {
  await page.goto(BEFORE);
  const mock = await live(page, "/");
  await expect.poll(() => mock.sent.length).toBe(1);
  mock.send(fixtureText("flight_modes"));
  await page.locator(readyLevel("")).waitFor();
  const dialogs: string[] = [];
  page.on("dialog", (d) => { dialogs.push(d.type()); d.dismiss(); });
  await page.locator('g.block[data-id="plant"]').click();
  await page.goBack({ timeout: 2000 }).catch(() => undefined);
  await expect.poll(() => page.url()).toBe(BEFORE);
  expect(dialogs).toEqual([]);
});
