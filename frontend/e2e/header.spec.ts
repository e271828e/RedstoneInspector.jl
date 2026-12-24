// The header check through the drop (workspace.md answer 10): another major is
// refused in words, a newer minor loads with its note.
import { test } from "@playwright/test";
import { drop, expect, fixtureText, readyLevel, shot } from "./fixtures";

const withVersion = (major: number, minor: number) => {
  const d = JSON.parse(fixtureText("descent"));
  d.format_version = { major, minor };
  return JSON.stringify(d);
};

test("a major 4 copy of descent, the format before the core's D-518, is refused in a sentence naming 4 and 5", async ({ page }) => {
  await drop(page, "descent", withVersion(4, 0));
  const outcome = page.locator("pre.outcome");
  await expect(outcome).toContainText("format 4.0");
  await expect(outcome).toContainText("format 5.0");
  await expect(page.locator("svg.canvas")).toHaveCount(0);
  await shot(page, "descent", "", "major4");
});

test("a minor 1 copy of descent loads with the note shown and the canvas drawn", async ({ page }) => {
  await drop(page, "descent", withVersion(5, 1));
  await expect(page.locator("footer.status .note")).toContainText("format 5.1");
  await expect(page.locator(readyLevel(""))).toHaveCount(1);
  await expect(page.locator("g.block")).toHaveCount(5);
  await shot(page, "descent", "", "minor1");
});
