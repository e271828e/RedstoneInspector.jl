// An example opened by a link (workspace.md answer 10): the page fetches the example its URL names from
// its own `examples/` folder and draws it as a file of that name; the hash opens a level of it and the parameter
// stays in the address; a name with no file is refused on the landing, and a name that could leave the folder
// makes no request; the example leaves without asking, a file dropped over it asks, and one dropped while it
// loads stays; neither the example nor a refusal waits for the socket, which a browser may leave undecided for a
// minute; on a live tab a push replaces either. The preview server has no `examples/` folder, so a route plays Pages'.
import { test, type Page } from "@playwright/test";
import { dropOver, expect, fixtureText, live, press, readyLevel, shot, status } from "./fixtures";

const BEFORE = "data:text/html,before";

/** The examples the route serves, by file: `autopilot_deployment` carries an envelope name, `aircraft` none. */
const SERVED: Record<string, string> = { "/examples/autopilot_deployment.json": "autopilot_deployment", "/examples/plain.json": "aircraft" };

/** Pages' `examples/` folder: the files of `SERVED`, any other a 404. Returns the paths asked for. */
async function examples(page: Page): Promise<string[]> {
  const asked: string[] = [];
  await page.route("**/examples/**", (route) => {
    const { pathname } = new URL(route.request().url());
    asked.push(pathname);
    return pathname in SERVED
      ? route.fulfill({ contentType: "application/json", body: fixtureText(SERVED[pathname]) })
      : route.fulfill({ status: 404, contentType: "text/html", body: "<h1>404</h1>" });
  });
  return asked;
}

test("the hosted copy draws the example its URL names, labelled as the file would be, with no download", async ({ page }) => {
  const asked = await examples(page);
  await page.goto("/?example=autopilot_deployment");
  await page.locator(readyLevel("")).waitFor();
  await expect(page).toHaveTitle("autopilot_deployment – Redstone inspector");
  await expect(status(page)).toHaveAttribute("data-kind", "deployment");
  await expect(page.locator("button.download")).toHaveCount(0);
  expect(asked).toEqual(["/examples/autopilot_deployment.json"]);
});

test("an example with no envelope name is labelled by the name in its link", async ({ page }) => {
  await examples(page);
  await page.goto("/?example=plain");
  await page.locator(readyLevel("")).waitFor();
  await expect(page).toHaveTitle("plain – Redstone inspector");
});

test("a level in the hash opens with the example, the parameter stays through a climb and an open, and a reload draws it again", async ({ page }) => {
  const asked = await examples(page);
  await page.goto("/?example=autopilot_deployment#level=cascade");
  await page.locator(readyLevel("cascade")).waitFor();
  await shot(page, "autopilot_deployment", "cascade", "example");
  await press(page, "Backspace");
  await page.locator(readyLevel("")).waitFor();
  expect(new URL(page.url()).search + new URL(page.url()).hash).toBe("?example=autopilot_deployment");
  await page.locator('g.block[data-id="sensing"]').dblclick();
  await page.locator(readyLevel("sensing")).waitFor();
  expect(new URL(page.url()).search + new URL(page.url()).hash).toBe("?example=autopilot_deployment#level=sensing");
  await page.reload();
  await page.locator(readyLevel("sensing")).waitFor();
  expect(asked).toEqual(["/examples/autopilot_deployment.json", "/examples/autopilot_deployment.json"]);
});

test("under a base path, as Pages serves the hosted copy, the example comes from the page's own folder", async ({ page, baseURL }) => {
  // network.spec.ts's route of `/hosted/` onto the preview server, every other path refused, with the example beside the page.
  const origin = new URL(baseURL!).origin;
  const outside: string[] = [];
  await page.route(`${origin}/**`, async (route) => {
    const url = new URL(route.request().url());
    if (!url.pathname.startsWith("/hosted/")) {
      outside.push(url.pathname);
      return route.abort();
    }
    if (url.pathname === "/hosted/examples/autopilot_deployment.json") {
      return route.fulfill({ contentType: "application/json", body: fixtureText("autopilot_deployment") });
    }
    url.pathname = url.pathname.slice("/hosted".length);
    await route.fulfill({ response: await route.fetch({ url: url.href }) });
  });
  await page.goto("/hosted/?example=autopilot_deployment");
  await page.locator(readyLevel("")).waitFor();
  expect(outside).toEqual([]);
});

test("a name with no file is refused on the landing in words", async ({ page }) => {
  const asked = await examples(page);
  await page.goto("/?example=nothing");
  await expect(page.locator("pre.outcome")).toHaveText('This page serves no example named "nothing".');
  await expect(page.locator(".landing button.open-file")).toHaveCount(1);
  await expect(page.locator("svg.canvas")).toHaveCount(0);
  expect(asked).toEqual(["/examples/nothing.json"]);
});

test("a name that could leave the folder or the site is refused with no request made", async ({ page, baseURL }) => {
  const urls: string[] = [];
  page.on("request", (r) => urls.push(r.url()));
  for (const name of ["../fixtures/x", "a/b", "//example.org/x", "https://example.org/x", "a.b", ""]) {
    await page.goto(`/?example=${encodeURIComponent(name)}`);
    await expect(page.locator("pre.outcome")).toHaveText(`This page serves no example named ${JSON.stringify(name)}.`);
  }
  const origin = new URL(baseURL!).origin;
  expect(urls.filter((u) => new URL(u).origin !== origin)).toEqual([]);
  expect(urls.filter((u) => /\.json$|\/x$|\/examples\//.test(new URL(u).pathname))).toEqual([]);
});

test("the example leaves without asking", async ({ page }) => {
  await page.goto(BEFORE);
  await examples(page);
  await page.goto("/?example=autopilot_deployment");
  await page.locator(readyLevel("")).waitFor();
  const dialogs: string[] = [];
  page.on("dialog", (d) => { dialogs.push(d.type()); d.dismiss(); });
  await page.locator('g.block[data-id="cascade"]').click();
  await page.goBack({ timeout: 2000 }).catch(() => undefined);
  await expect.poll(() => page.url()).toBe(BEFORE);
  expect(dialogs).toEqual([]);
});

test("a file dropped over the example asks before the page unloads", async ({ page }) => {
  await page.goto(BEFORE);
  await examples(page);
  await page.goto("/?example=autopilot_deployment");
  await page.locator(readyLevel("")).waitFor();
  await dropOver(page, "flight_modes");
  await expect(page).toHaveTitle("flight_modes – Redstone inspector");
  const dialogs: string[] = [];
  page.on("dialog", (d) => { dialogs.push(d.type()); d.dismiss(); });
  await page.locator('g.block[data-id="plant"]').click();
  await page.goBack({ timeout: 2000 }).catch(() => undefined);
  await expect.poll(() => dialogs).toEqual(["beforeunload"]);
  await expect(page).toHaveTitle("flight_modes – Redstone inspector");
});

/**
 * The link opened with the example's answer held. Resolves once the page has asked, with a function that lets the
 * answer go, the example or a 404, and resolves once it has reached the page and the page has had a turn to read it.
 */
async function heldExample(page: Page, status: 200 | 404): Promise<() => Promise<void>> {
  let letGo = () => {};
  const held = new Promise<void>((resolve) => (letGo = resolve));
  let asked = 0;
  await page.route("**/examples/**", async (route) => {
    asked += 1;
    await held;
    await (status === 200
      ? route.fulfill({ contentType: "application/json", body: fixtureText("autopilot_deployment") })
      : route.fulfill({ status, contentType: "text/html", body: "<h1>404</h1>" }));
  });
  await page.goto("/?example=autopilot_deployment");
  await expect.poll(() => asked).toBe(1);
  return async () => {
    const answered = page.waitForEvent("requestfinished", (r) => new URL(r.url()).pathname === "/examples/autopilot_deployment.json");
    letGo();
    await answered;
    await page.evaluate(() => new Promise((resolve) => setTimeout(resolve, 200)));
  };
}

for (const [status, how] of [[200, "arrives"], [404, "is refused"]] as const) {
  test(`a file refused while the example loads keeps its words when the example ${how}`, async ({ page }) => {
    const release = await heldExample(page, status);
    await dropOver(page, "broken", "not a descriptor");
    const words = (await page.locator("pre.outcome").textContent())!;
    expect(words).toContain("This file is not JSON");
    await release();
    await expect(page.locator("pre.outcome")).toHaveText(words);
    await expect(page.locator("svg.canvas")).toHaveCount(0);
  });
}

for (const [status, how] of [[200, "arrives"], [404, "is refused"]] as const) {
  test(`a file dropped while the example loads stays when the example ${how}, and still asks before the page unloads`, async ({ page }) => {
    await page.goto(BEFORE);
    const release = await heldExample(page, status);
    await dropOver(page, "flight_modes");
    await release();
    await expect(page).toHaveTitle("flight_modes – Redstone inspector");
    await expect(page.locator("pre.outcome")).toHaveCount(0);
    const dialogs: string[] = [];
    page.on("dialog", (d) => { dialogs.push(d.type()); d.dismiss(); });
    await page.locator('g.block[data-id="plant"]').click();
    await page.goBack({ timeout: 2000 }).catch(() => undefined);
    await expect.poll(() => dialogs).toEqual(["beforeunload"]);
  });
}

test("the example draws while the socket is still undecided, as under a browser's delay on a host that refused one", async ({ page }) => {
  // Firefox holds a socket to a host that just refused one, doubling the wait to a minute; this one never settles
  await page.addInitScript(() => {
    (window as any).WebSocket = class { static OPEN = 1; readyState = 0; send() {} close() {} };
  });
  await examples(page);
  await page.goto("/?example=autopilot_deployment");
  await page.locator(readyLevel("")).waitFor();
  await expect(page).toHaveTitle("autopilot_deployment – Redstone inspector");
});

test("a name with no file is refused while the socket is still undecided", async ({ page }) => {
  await page.addInitScript(() => {
    (window as any).WebSocket = class { static OPEN = 1; readyState = 0; send() {} close() {} };
  });
  await examples(page);
  await page.goto("/?example=nothing");
  await expect(page.locator("pre.outcome")).toHaveText('This page serves no example named "nothing".');
});

test("a live tab shows the refusal for a name its server has no file for, and a push replaces it", async ({ page }) => {
  const asked = await examples(page);
  const mock = await live(page, "/?example=nothing");
  await expect.poll(() => mock.sent.length).toBe(1);
  await expect(page.locator("pre.outcome")).toHaveText('This page serves no example named "nothing".');
  expect(asked).toEqual(["/examples/nothing.json"]);
  mock.send(fixtureText("flight_modes"));
  await page.locator(readyLevel("")).waitFor();
  await expect(page).toHaveTitle("flight_modes – Redstone inspector");
  await expect(page.locator("pre.outcome")).toHaveCount(0);
});

test("on a live tab whose folder holds the example it draws, and a push replaces it with the download offered", async ({ page }) => {
  await examples(page);
  const mock = await live(page, "/?example=autopilot_deployment");
  await expect.poll(() => mock.sent.length).toBe(1);
  await expect(page).toHaveTitle("autopilot_deployment – Redstone inspector");
  await expect(page.locator("button.download")).toHaveCount(0);
  mock.send(fixtureText("flight_modes"));
  await expect(page).toHaveTitle("flight_modes – Redstone inspector");
  await expect(page.locator("button.download")).toHaveCount(1);
});
