// Probe: try to make the hosted page request anything outside examples/ through ?example=, in both browsers,
// and check the relative fetch under a base path. Usage, beside a `node_modules` symlink: node escape.mjs <origin of a vite preview over dist/> <path of fixtures/autopilot_deployment.json>
import { chromium, firefox } from "playwright";
import { readFileSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const origin = process.argv[2] ?? "http://localhost:4391";
const fixture = readFileSync(process.argv[3], "utf8");
const home = join(tmpdir(), "playwright-firefox-home");
mkdirSync(home, { recursive: true });

// Raw search strings, written into the address as they stand (no encoding by the probe).
const RAW = [
  "?example=..%2Fx", "?example=../x", "?example=%2e%2e%2fx", "?example=..", "?example=.", "?example=autopilot%00",
  "?example=autopilot%0A", "?example=autopilot%0Ax", "?example=%EF%BC%A1", "?example=autopilot&example=../x",
  "?example=a%5Cb", "?example=%252e%252e", "?example=//127.0.0.1:1/x", "?example=http:%2F%2F127.0.0.1:1%2Fx",
  "?example=javascript:alert(1)", "?example=autopilot.json", "?example=autopilot%23", "?example=autopilot%3F",
  "?example=a+b", "?example=%20autopilot", "?example=autopilot%20", "?example=data:application/json,{}",
  "?example=blob:x", "?example=examples/autopilot", "?example=%C0%AE%C0%AE", "?example=autopilot;x",
];

async function run(browserType, name) {
  const browser = await browserType.launch(name === "firefox" ? { env: { ...process.env, CFFIXED_USER_HOME: home } } : {});
  const out = [];
  for (const raw of RAW) {
    const page = await browser.newPage();
    const reqs = [];
    page.on("request", (r) => reqs.push(r.url()));
    await page.route("**/examples/**", (route) => {
      const p = new URL(route.request().url()).pathname;
      return p === "/examples/autopilot.json"
        ? route.fulfill({ contentType: "application/json", body: fixture })
        : route.fulfill({ status: 404, body: "no" });
    });
    await page.goto(origin + "/" + raw);
    await page.waitForFunction(() => document.querySelector("pre.outcome") || document.querySelector("svg.canvas[data-ready]"), null, { timeout: 15000 }).catch(() => {});
    await page.waitForTimeout(200);
    const outcome = await page.locator("pre.outcome").textContent().catch(() => null);
    const drawn = await page.locator("svg.canvas[data-ready]").count();
    const interesting = reqs.filter((u) => { const x = new URL(u); return x.origin !== origin || /examples|\/x$|json/.test(x.pathname); });
    out.push(`${name} ${raw} -> ${drawn ? "drawn " + (await page.title()) : JSON.stringify(outcome)} | reqs ${JSON.stringify(interesting.map((u) => u.replace(origin, "")))}`);
    await page.close();
  }

  // The base path: /RI/ routed onto the preview server, with and without index.html, and without the trailing slash.
  for (const at of ["/RI/?example=autopilot", "/RI/index.html?example=autopilot", "/RI/index.html?example=autopilot#level=cascade", "/RI?example=autopilot"]) {
    const page = await browser.newPage();
    const asked = [];
    await page.route(`${origin}/**`, async (route) => {
      const url = new URL(route.request().url());
      asked.push(url.pathname);
      if (url.pathname === "/RI/examples/autopilot.json") return route.fulfill({ contentType: "application/json", body: fixture });
      if (!url.pathname.startsWith("/RI")) return route.fulfill({ status: 404, body: "outside" });
      url.pathname = url.pathname.replace(/^\/RI\/?/, "/");
      await route.fulfill({ response: await route.fetch({ url: url.href }) });
    });
    await page.goto(origin + at);
    await page.waitForFunction(() => document.querySelector("pre.outcome") || document.querySelector("svg.canvas[data-ready]"), null, { timeout: 15000 }).catch(() => {});
    const drawn = await page.locator("svg.canvas[data-ready]").getAttribute("data-level").catch(() => null);
    const outcome = await page.locator("pre.outcome").textContent().catch(() => null);
    out.push(`${name} base ${at} -> level ${JSON.stringify(drawn)} outcome ${JSON.stringify(outcome)} | json asked ${JSON.stringify(asked.filter((p) => p.endsWith(".json")))}`);
    await page.close();
  }
  await browser.close();
  return out;
}

for (const [t, n] of [[chromium, "chromium"], [firefox, "firefox"]]) console.log((await run(t, n)).join("\n"));
