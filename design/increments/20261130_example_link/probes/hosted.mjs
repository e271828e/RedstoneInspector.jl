// The release's look at the hosted page: the README's three example links, a dropped fixture, and the version
// the page states. Usage, beside a `node_modules` symlink: node hosted.mjs <path of frontend/fixtures/> [chromium|firefox|both]
import { chromium, firefox } from "playwright";
import { readFileSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const HOSTED = "https://e271828e.github.io/RedstoneInspector.jl/";
const fixtures = process.argv[2];
const which = process.argv[3] ?? "both";
const home = join(tmpdir(), "playwright-firefox-home");
mkdirSync(home, { recursive: true });

const LINKS = ["?example=autopilot_deployment", "?example=autopilot_deployment#level=cascade", "?example=failure_cycle"];

async function link(browser, suffix) {
  const page = await browser.newPage();
  const requests = [];
  const t0 = Date.now();
  let askedAt;
  page.on("request", (r) => {
    requests.push(r.url());
    if (new URL(r.url()).pathname.includes("/examples/")) askedAt = Date.now() - t0;
  });
  await page.goto(HOSTED + suffix);
  await page.locator("svg.canvas[data-ready]").waitFor({ timeout: 30000 });
  const readyAt = Date.now() - t0;
  const facts = await page.evaluate(() => ({
    title: document.title,
    level: document.querySelector("svg.canvas").getAttribute("data-level"),
    kind: document.querySelector("footer.status").getAttribute("data-kind"),
    drawer: [document.querySelector("section.drawer").getAttribute("data-open"), document.querySelector("section.drawer").getAttribute("data-tab")],
    blocks: document.querySelectorAll("svg.canvas g.block").length,
    search: location.search + location.hash,
  }));
  const foreign = requests.filter((u) => new URL(u).origin !== new URL(HOSTED).origin);
  const examples = requests.filter((u) => new URL(u).pathname.includes("/examples/")).map((u) => new URL(u).pathname);
  await page.close();
  return { suffix, ...facts, examples, foreign, askedAtMs: askedAt, readyAtMs: readyAt };
}

async function dropAndVersion(browser) {
  const page = await browser.newPage();
  await page.goto(HOSTED);
  await page.locator(".landing").waitFor();
  await page.evaluate((text) => {
    const dt = new DataTransfer();
    dt.items.add(new File([text], "closed_loop.json", { type: "application/json" }));
    window.dispatchEvent(new DragEvent("drop", { dataTransfer: dt, bubbles: true, cancelable: true }));
  }, readFileSync(join(fixtures, "closed_loop.json"), "utf8"));
  await page.locator("svg.canvas[data-ready]").waitFor({ timeout: 30000 });
  const title = await page.title();
  await page.keyboard.press("?");
  await page.locator("article.help dl.about").waitFor();
  const about = (await page.locator("article.help dl.about").innerText()).replace(/\s+/g, " ");
  await page.close();
  return { dropped: title, about };
}

const browsers = which === "both" ? [["chromium", chromium], ["firefox", firefox]] : [[which, which === "firefox" ? firefox : chromium]];
for (const [name, type] of browsers) {
  const browser = await type.launch(name === "firefox" ? { env: { ...process.env, CFFIXED_USER_HOME: home } } : {});
  for (const suffix of LINKS) console.log(name, JSON.stringify(await link(browser, suffix)));
  console.log(name, JSON.stringify(await dropAndVersion(browser)));
  await browser.close();
}
