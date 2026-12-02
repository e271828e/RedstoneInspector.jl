import { appendFileSync, mkdirSync } from "node:fs";
import { test } from "@playwright/test";
import { blockBoxes, drop, openPath, readyLevel } from "../../e2e/fixtures";

const OUT = new URL("./shots/", import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });
const CASES: [string, string][] = [
  ["flight_modes", ""], ["flight_modes", "cascade"], ["closed_loop", ""], ["autopilot_deployment", ""],
  ["autopilot_deployment", "cascade"], ["large", ""], ["library", ""],
];

for (const [name, level] of CASES) {
  test(`${name} "${level}"`, async ({ page }, info) => {
    await drop(page, name);
    if (level) await openPath(page, level);
    await page.locator(readyLevel(level)).waitFor();
    const tag = `${name}${level ? "_" + level : ""}.${info.project.name}`;
    await page.screenshot({ path: `${OUT}${tag}.png` });
    // The children left to right, those whose boxes overlap in x bracketed as one layer; and the drawing's size.
    const boxes = (await blockBoxes(page)).filter((b) => !b.id.startsWith("⟨"));
    boxes.sort((a, b) => a.x - b.x);
    const cols: { end: number; ids: string[] }[] = [];
    for (const b of boxes) {
      const last = cols.at(-1);
      if (last && b.x < last.end) { last.ids.push(b.id); last.end = Math.max(last.end, b.x + b.width); }
      else cols.push({ end: b.x + b.width, ids: [b.id] });
    }
    const short = (id: string) => (level ? id.slice(level.length + 1) : id);
    const line = cols.map((c) => (c.ids.length > 1 ? `[${c.ids.map(short).join(", ")}]` : short(c.ids[0]))).join("  ");
    const back = await page.evaluate(() => [...document.querySelectorAll<SVGPolylineElement | SVGPathElement>("svg.canvas g.wire path.line, svg.canvas g.wire polyline")].length);
    appendFileSync(`${OUT}order.txt`, `${tag}: ${line}\n`);
    const pins = (await blockBoxes(page)).filter((b) => b.id.startsWith("⟨in⟩")).sort((a, b) => a.y - b.y).map((b) => b.id.slice(4));
    appendFileSync(`${OUT}pins.txt`, `${tag}: ${pins.join(" ")}\n`);
  });
}
