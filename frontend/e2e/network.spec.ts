// The no-CDN rule (build_release.md answer 5): every request the page makes
// while loading, dropping flight_modes, opening sensing and showing the help page
// has the page's origin; the page makes exactly one WebSocket attempt, to its own
// host at `/ws`, which the preview server refuses. The favicon, the loop icon,
// loads relatively with no failed request (the polish batch). Under a base path,
// as GitHub Pages serves the hosted copy, every file loads relatively and the page
// draws (build_release.md answer 7).
import { test } from "@playwright/test";
import { drop, expect, readyLevel, shot } from "./fixtures";

test("every request goes to the preview server's origin, the help page's included", async ({ page, baseURL }) => {
  const urls: string[] = [];
  const sockets: string[] = [];
  page.on("request", (r) => urls.push(r.url()));
  page.on("websocket", (w) => sockets.push(w.url()));
  await drop(page, "flight_modes");
  await page.locator('g.block[data-id="sensing"]').dblclick();
  await page.locator(readyLevel("sensing")).waitFor();
  await shot(page, "flight_modes", "sensing", "network");
  await page.keyboard.press("?");
  await page.locator("article.help svg.sample").first().waitFor();
  expect(urls.length).toBeGreaterThan(0);
  const origin = new URL(baseURL!).origin;
  expect(urls.filter((u) => new URL(u).origin !== origin)).toEqual([]);
  expect(sockets.map((s) => [new URL(s).host, new URL(s).pathname])).toEqual([[new URL(baseURL!).host, "/ws"]]);
});

test("the favicon: a relative link to the loop icon, which the server serves as SVG, and no failed request on load", async ({ page }) => {
  const failed: string[] = [];
  page.on("response", (r) => { if (r.status() >= 400) failed.push(`${r.status()} ${r.url()}`); });
  await drop(page, "flight_modes");
  const link = page.locator('head link[rel="icon"]');
  await expect(link).toHaveAttribute("href", "icon.svg");
  const icon = await page.evaluate(async () => {
    const r = await fetch((document.querySelector('link[rel="icon"]') as HTMLLinkElement).href);
    const svg = new DOMParser().parseFromString(await r.text(), "image/svg+xml");
    return { status: r.status, type: r.headers.get("content-type"), fills: [...svg.querySelectorAll("rect")].map((e) => e.getAttribute("fill")) };
  });
  // a blue block and an amber block, the palette's continuous and discrete fills
  expect(icon).toEqual({ status: 200, type: expect.stringContaining("image/svg+xml"), fills: ["#d6e6fb", "#fde7c8"] });
  expect(failed).toEqual([]);
});

test("under a base path, as the hosted copy is served, every file loads relatively and a drop draws", async ({ page, baseURL }) => {
  // The preview server serves dist/ at its root, so a route maps `/hosted/` onto it and refuses every other
  // path, as Pages does outside the repository's folder; the socket is not routed and is refused as before.
  const origin = new URL(baseURL!).origin;
  const outside: string[] = [];
  await page.route(`${origin}/**`, async (route) => {
    const url = new URL(route.request().url());
    if (!url.pathname.startsWith("/hosted/")) {
      outside.push(url.pathname);
      return route.abort();
    }
    url.pathname = url.pathname.slice("/hosted".length);
    await route.fulfill({ response: await route.fetch({ url: url.href }) });
  });
  await drop(page, "flight_modes", undefined, "/hosted/");
  await expect(page.locator('head link[rel="icon"]')).toHaveAttribute("href", "icon.svg");
  expect(await page.evaluate(() => getComputedStyle(document.body).margin)).toBe("0px");
  expect(outside).toEqual([]);
});
