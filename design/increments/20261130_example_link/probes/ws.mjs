// Probe: how long after the navigation the hosted page asks for its example, over consecutive loads in one browser.
// v0.1.2's page asked only once its WebSocket to the host had been refused, and browsers delay a WebSocket to a host
// that just refused one; the page asks on mount since. Usage, beside a `node_modules` symlink:
//   node ws.mjs <chromium|firefox-delay|firefox-nodelay> <loads> [<page's address> <path of the fixture to serve as its example>]
// Without an address it loads the hosted copy. With one, as for a `vite preview` over dist/, a route serves the example.
import { chromium, firefox } from "playwright";
import { mkdirSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
const URL_ = (process.argv[4] ?? "https://e271828e.github.io/RedstoneInspector.jl/") + "?example=autopilot_deployment";
const served = process.argv[5] && readFileSync(process.argv[5], "utf8");
const which = process.argv[2];
const loads = Number(process.argv[3] ?? 8);
const home = join(tmpdir(), "playwright-firefox-home");
mkdirSync(home, { recursive: true });
const browser = which === "chromium" ? await chromium.launch()
  : await firefox.launch({ env: { ...process.env, CFFIXED_USER_HOME: home }, firefoxUserPrefs: { "network.websocket.delay-failed-reconnects": which === "firefox-delay" } });
const context = await browser.newContext();
const page = await context.newPage();
if (served) await page.route("**/examples/**", (route) => route.fulfill({ contentType: "application/json", body: served }));
for (let i = 1; i <= loads; i++) {
  const t0 = Date.now();
  let asked, wsClosed;
  const onReq = (r) => { if (r.url().includes("/examples/")) asked = Date.now() - t0; };
  const onWs = (w) => w.on("close", () => { wsClosed = Date.now() - t0; });
  page.on("request", onReq); page.on("websocket", onWs);
  await page.goto(URL_);
  let ready = "not within 25 s";
  try { await page.locator("svg.canvas[data-ready]").waitFor({ timeout: 25000 }); ready = `${Date.now() - t0} ms`; } catch {}
  console.log(`${which} load ${i}: socket closed ${wsClosed ?? "-"} ms, example asked ${asked ?? "-"} ms, drawn ${ready}`);
  page.off("request", onReq); page.off("websocket", onWs);
}
await browser.close();
