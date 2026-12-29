// The live tab (§7.4 to §7.6, §2.2) over a
// mock socket: the greeting with the tab's channel, the connection's states in
// the status bar, a pushed descriptor drawn and saved byte for byte, a location
// sent to the editor, a second push replacing the model, a lost server retried
// and greeted again, a refused push; and the hosted copy, where none of it shows.
import { readFileSync } from "node:fs";
import { test } from "@playwright/test";
import { drop, dropOver, expect, fixtureText, live, openSection, readyLevel, rows, shot, status } from "./fixtures";

const connection = (page: import("@playwright/test").Page) => status(page).locator(".connection");

const major5 = () => {
  const d = JSON.parse(fixtureText("descent"));
  d.format_version = { major: 5, minor: 0 };
  return JSON.stringify(d);
};

test("a live tab greets, draws pushes, saves the bytes, opens locations, and reconnects", async ({ page }) => {
  const mock = await live(page, "/?tab=loop");
  await expect.poll(() => mock.sent.length).toBe(1);
  expect(JSON.parse(mock.sent[0])).toEqual({ type: "hello", channel: "loop", major: 6 });

  await expect(connection(page)).toHaveText("connected, waiting for inspect");
  await expect(connection(page)).toHaveAttribute("data-state", "connected");
  await expect(page.locator(".landing")).toHaveCount(1);
  await expect(page.locator("button.download")).toHaveCount(0);
  await shot(page, "none", "", "live");

  // Valid but not canonical, so a re-serialized download would differ.
  const text = JSON.stringify(JSON.parse(fixtureText("flight_modes")), null, 4);
  mock.send(text);
  await page.locator(readyLevel("")).waitFor();
  await expect(page).toHaveTitle("flight_modes – Redstone inspector");
  await expect(connection(page)).toHaveText("connected");
  await expect(page.locator(".landing")).toHaveCount(0);
  await shot(page, "flight_modes", "", "live");

  const [download] = await Promise.all([page.waitForEvent("download"), page.locator("button.download").click()]);
  expect(download.suggestedFilename()).toBe("flight_modes.json");
  // the text holds non-ASCII names, δe_pilot among them, so the byte match checks the UTF-8 encoding
  expect(text).toContain("δe_pilot");
  expect(readFileSync(await download.path()).equals(Buffer.from(text, "utf8"))).toBe(true);

  await page.locator('g.block[data-id="plant"]').click();
  await openSection(page, "locations");
  const location = page.locator("aside.detail .locations li").first().locator("button.location");
  await expect(location).toHaveAttribute("title", "Open in the editor");
  const label = (await location.locator(".file").textContent())!;
  const at = label.lastIndexOf(":");
  await location.click();
  await expect.poll(() => mock.sent.length).toBe(2);
  expect(JSON.parse(mock.sent[1])).toEqual({ type: "open_location", file: label.slice(0, at), line: Number(label.slice(at + 1)) });

  mock.send(fixtureText("descent"));
  await expect(page).toHaveTitle("descent – Redstone inspector");
  await expect(status(page)).toHaveAttribute("data-kind", "build");
  await expect(rows(page)).toHaveCount(4);

  await mock.close();
  await expect(connection(page)).toHaveAttribute("data-state", "lost");
  await expect(connection(page)).toContainText("retrying");
  await expect.poll(() => mock.connections(), { timeout: 3000 }).toBe(2);
  await expect.poll(() => mock.sent.length, { timeout: 3000 }).toBe(3);
  expect(JSON.parse(mock.sent[2])).toEqual({ type: "hello", channel: "loop", major: 6 });
  await expect(connection(page)).toHaveAttribute("data-state", "connected");

  mock.send(major5());
  await expect(page.locator(".landing pre.outcome")).toContainText("format 5.0");
  await expect(page.locator(".frame")).toHaveCount(0);
});

test("a file dropped over a pushed model offers no download, the bytes held being the push's", async ({ page }) => {
  const mock = await live(page, "/");
  await expect.poll(() => mock.sent.length).toBe(1);
  mock.send(fixtureText("flight_modes"));
  await page.locator(readyLevel("")).waitFor();
  await expect(page.locator("button.download")).toHaveCount(1);
  await dropOver(page, "descent");
  await expect(page).toHaveTitle("descent – Redstone inspector");
  await expect(page.locator("button.download")).toHaveCount(0);
});

test("a file dropped on a live tab has its locations copied, never sent, and a push has them sent again", async ({ page }) => {
  const mock = await live(page, "/");
  await expect.poll(() => mock.sent.length).toBe(1);
  mock.send(fixtureText("flight_modes"));
  await page.locator(readyLevel("")).waitFor();
  await dropOver(page, "flight_modes_deployment");
  await expect(connection(page)).toHaveText("connected");
  await page.locator('g.block[data-id="plant"]').click();
  await openSection(page, "locations");
  const location = page.locator("aside.detail .locations li button.location").first();
  await expect(location).toHaveAttribute("title", "Copy the file label");
  await location.click();
  mock.send(fixtureText("flight_modes"));
  await expect(location).toHaveAttribute("title", "Open in the editor");
  await location.click();
  // one message after the greeting: the pushed model's, and none for the dropped file's
  await expect.poll(() => mock.sent.length).toBe(2);
  expect(JSON.parse(mock.sent[1]).type).toBe("open_location");
});

test("a push keeps the keyboard's focus in the region that held it", async ({ page }) => {
  const mock = await live(page, "/?tab=loop");
  await expect.poll(() => mock.sent.length).toBe(1);
  mock.send(fixtureText("flight_modes"));
  await page.locator(readyLevel("")).waitFor();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await expect(page.locator(".viewport.focused")).toHaveCount(1);
  mock.send(fixtureText("descent"));
  await expect(page).toHaveTitle("descent – Redstone inspector");
  await page.locator(readyLevel("")).waitFor();
  await expect(page.locator(".viewport.focused")).toHaveCount(1);
  expect(await page.evaluate(() => document.activeElement?.classList.contains("viewport"))).toBe(true);
});

test("a control frame from the server is dropped, and so is anything else", async ({ page }) => {
  // A frame fed to the loader would be refused, unloading the model, and descent would then load fresh with
  // nothing selected; dropped, descent replaces flight_modes and the rekeyed selection keeps `plant`.
  const mock = await live(page, "/?tab=loop");
  mock.send(fixtureText("flight_modes"));
  await page.locator(readyLevel("")).waitFor();
  await page.locator('g.block[data-id="plant"]').click();
  await expect(page.locator('g.block.selected[data-id="plant"]')).toHaveCount(1);
  mock.send(JSON.stringify({ type: "hello", channel: "loop", major: 6 }));
  mock.send("[]");
  mock.send("nonsense");
  mock.send(fixtureText("descent"));
  await expect(page).toHaveTitle("descent – Redstone inspector");
  await page.locator(readyLevel("")).waitFor();
  await expect(page.locator('g.block.selected[data-id="plant"]')).toHaveCount(1);
});

test("at / the hello names the default channel", async ({ page }) => {
  const mock = await live(page, "/");
  await expect.poll(() => mock.sent.length).toBe(1);
  expect(JSON.parse(mock.sent[0])).toEqual({ type: "hello", channel: "", major: 6 });
});

test("the hosted copy: no connection, no download", async ({ page }) => {
  const attempt = page.waitForEvent("websocket");
  await drop(page, "flight_modes");
  // the preview server refuses the socket: the page is the hosted copy once it closes
  const socket = await attempt;
  if (!socket.isClosed()) await socket.waitForEvent("close");
  await expect(status(page)).toHaveAttribute("data-kind", "build");
  await page.locator('g.block[data-id="plant"]').click();
  await openSection(page, "locations");
  await expect(page.locator("aside.detail .locations li button.location").first()).toHaveAttribute("title", "Copy the file label");
  await expect(connection(page)).toHaveCount(0);
  await expect(page.locator("button.download")).toHaveCount(0);
});

test("the hosted copy: a location click copies the file label", async ({ page, context, browserName }) => {
  test.skip(browserName === "firefox", "clipboard permissions are Chromium's");
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await drop(page, "flight_modes");
  await page.locator('g.block[data-id="plant"]').click();
  await openSection(page, "locations");
  const first = page.locator("aside.detail .locations li").first();
  await expect(first.locator("button.location")).toHaveAttribute("title", "Copy the file label");
  const label = (await first.locator(".file").textContent())!;
  await first.locator("button.location").click();
  await expect(first.locator(".copied")).toHaveCount(1);
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(label);
});
