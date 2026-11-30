// A hosted copy in Chromium and Firefox: the files it requests, the sockets it opens and its faults
// after a fixture is opened through the file input.
// Usage: node pages_probe.mjs <page url> <fixture.json>
import { chromium, firefox } from "playwright";
const [url, fixture] = process.argv.slice(2);
for (const bt of [chromium, firefox]) {
  const b = await bt.launch(); const p = await b.newPage();
  const faults = [], reqs = [], ws = [];
  p.on("requestfailed", r => faults.push("failed " + r.url()));
  p.on("response", r => { reqs.push(new URL(r.url()).pathname + " " + r.status()); if (r.status() >= 400) faults.push(r.status() + " " + r.url()); });
  p.on("console", m => { if (m.type() === "error") faults.push("console " + m.text()); });
  p.on("websocket", w => ws.push(w.url()));
  await p.goto(url); await p.waitForTimeout(1500);
  await p.setInputFiles("input[type=file]", fixture);
  await p.waitForSelector("svg.canvas[data-ready] g.block", { timeout: 15000 });
  const blocks = await p.locator("svg.canvas[data-ready] g.block").count();
  const margin = await p.evaluate(() => getComputedStyle(document.body).margin);
  const conn = await p.locator("footer.status .connection").count();
  console.log(bt.name(), JSON.stringify({ blocks, margin, conn, ws, faults, reqs }));
  await b.close();
}
