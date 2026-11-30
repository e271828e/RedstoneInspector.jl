// Candidate captures for the README by C2: 1200x750 at 2x, the pane folded before the drop,
// the pointer and the focus off the canvas, then a fit. Keys wait for a model, so the fold and
// the color mode are the stored preferences, written before the page loads.
// node capture.mjs <fixtures_dir> <port> <out_dir>
import { readFileSync, mkdirSync } from "node:fs";
import { chromium } from "@playwright/test";
const [fixtures, port, out] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const ready = (level) => `svg.canvas[data-level="${level}"][data-ready]`;
const frame = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));

async function capture(name, fixture, mode, level = "", drawer = 200) {
  const context = await browser.newContext({ viewport: { width: 1200, height: 750 }, deviceScaleFactor: 2 });
  await context.addInitScript(({ mode, drawer }) => localStorage.setItem("redstone-inspector/prefs",
    JSON.stringify({ version: 1, sizes: { tree: 280, detail: 360, drawer }, collapsed: { tree: false, detail: true }, mode })), { mode, drawer });
  const page = await context.newPage();
  page.on("console", (m) => { if (m.type() === "error" && !m.text().includes("/ws")) console.log("console error:", m.text()); });
  const press = async (key) => { await page.keyboard.press(key); await page.evaluate(frame); await page.waitForTimeout(250); };
  await page.goto(`http://localhost:${port}/`);
  const text = readFileSync(`${fixtures}/${fixture}.json`, "utf8");
  await page.evaluate(({ text, file }) => {
    const dt = new DataTransfer();
    dt.items.add(new File([text], file, { type: "application/json" }));
    window.dispatchEvent(new DragEvent("drop", { dataTransfer: dt, bubbles: true, cancelable: true }));
  }, { text, file: `${fixture}.json` });
  await page.locator(ready("")).waitFor();
  if (level) {
    await page.locator(`g.block[data-id="${level}"]`).dblclick();
    await page.locator(ready(level)).waitFor();
    await press("Escape");
  }
  const bar = await page.locator("footer.status").boundingBox();
  await page.mouse.move(bar.x + 2, bar.y + bar.height / 2);
  await page.evaluate(() => document.activeElement?.blur?.());
  await press("0");
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${out}/${name}.png` });
  console.log(name, "|", (await page.locator("footer.status").innerText()).replaceAll("\n", " · "));
  await context.close();
}

for (const h of [240, 280, 320]) await capture(`failure_cycle_tier_drawer${h}`, "failure_cycle", "tier", "", h);
await browser.close();
