// Probe: under Firefox's delay on a refused socket, (a) how long a missing example's refusal takes to show, and
// (b) whether a file refused while the socket is undecided keeps its words once the example's refusal is released.
// Usage, beside a `node_modules` symlink: node order.mjs <firefox-delay|firefox-nodelay|chromium> <loads> <page's address>
import { chromium, firefox } from "playwright";
import { mkdirSync } from "node:fs";
import { join } from "node:path";
const which = process.argv[2];
const loads = Number(process.argv[3] ?? 8);
const base = process.argv[4];
const home = join(import.meta.dirname, "firefox-home");
mkdirSync(home, { recursive: true });
const browser = which === "chromium" ? await chromium.launch()
  : await firefox.launch({ env: { ...process.env, CFFIXED_USER_HOME: home }, firefoxUserPrefs: { "network.websocket.delay-failed-reconnects": which === "firefox-delay" } });
const page = await (await browser.newContext()).newPage();
await page.route("**/examples/**", (route) => route.fulfill({ status: 404, contentType: "text/html", body: "<h1>404</h1>" }));
const outcome = () => page.evaluate(() => document.querySelector("pre.outcome")?.textContent ?? null);
for (let i = 1; i <= loads; i++) {
  const t0 = Date.now();
  let wsClosed;
  const onWs = (w) => w.on("close", () => { wsClosed = Date.now() - t0; });
  page.on("websocket", onWs);
  await page.goto(base + "?example=nothing");
  let shown = "not within 70 s";
  try { await page.locator("pre.outcome", { hasText: "serves no example" }).waitFor({ timeout: 70000 }); shown = `${Date.now() - t0} ms`; } catch {}
  console.log(`${which} (a) load ${i}: socket closed ${wsClosed ?? "-"} ms, refusal shown ${shown}`);
  page.off("websocket", onWs);
}
// (b): a load, then at once a file that is not JSON, then watch the landing's words
{
  const t0 = Date.now();
  let wsClosed;
  page.on("websocket", (w) => w.on("close", () => { wsClosed = Date.now() - t0; }));
  await page.goto(base + "?example=nothing");
  await page.evaluate(() => {
    const dt = new DataTransfer();
    dt.items.add(new File(["not json"], "mine.json", { type: "application/json" }));
    window.dispatchEvent(new DragEvent("drop", { dataTransfer: dt, bubbles: true, cancelable: true }));
  });
  const seen = [];
  for (let k = 0; k < 140; k++) {
    const o = await outcome();
    if (seen.at(-1)?.text !== o) seen.push({ at: Date.now() - t0, text: o });
    if (o?.includes("serves no example")) break;
    await new Promise((r) => setTimeout(r, 500));
  }
  console.log(`${which} (b): socket closed ${wsClosed ?? "-"} ms; the landing said, in order:`);
  for (const s of seen) console.log(`  ${s.at} ms: ${JSON.stringify(s.text?.slice(0, 90))}`);
}
await browser.close();
