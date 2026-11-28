// The live session's two halves together (increment 11 ruling 3): `inspect`'s own server, started by
// `driver.jl` on a free port over dist/, serves the page with no failed request and no console error; the
// page's handshake succeeds; a first `inspect` draws, a second replaces it; a named channel's push draws at
// `/?tab=name` and never reaches `/`. Open-in-editor and reconnection are left to the mocked `e2e/live.spec.ts`.
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { createInterface } from "node:readline";
import { test as base, expect, type Page } from "@playwright/test";

const at = (path: string) => fileURLToPath(new URL(path, import.meta.url));

/** The driver's server and its push, which resolves once `inspect` returned. */
interface Driver {
  url: string;
  push(model: "first" | "second", channel?: string): Promise<void>;
}

const test = base.extend<object, { driver: Driver }>({
  driver: [
    async ({}, use) => {
      const julia = spawn("julia", ["--startup-file=no", `--project=${at("../..")}`, at("driver.jl"), at("../dist")], {
        stdio: ["pipe", "pipe", "inherit"],
      });
      const exited = new Promise((resolve) => julia.on("exit", resolve));
      const failed = new Promise<never>((_, reject) => julia.on("error", reject));
      const lines = createInterface({ input: julia.stdout! })[Symbol.asyncIterator]();
      const next = async () => {
        const line = await Promise.race([lines.next(), failed]);
        if (line.done) throw new Error("the driver exited");
        return line.value;
      };
      const port = /^port (\d+)$/.exec(await next())![1];
      await use({
        url: `http://localhost:${port}/`,
        push: async (model, channel) => {
          julia.stdin!.write(channel === undefined ? `${model}\n` : `${model} ${channel}\n`);
          expect(await next()).toBe("pushed");
        },
      });
      // A driver that stops answering is killed, so a hung push fails the run and leaves no Julia behind.
      julia.stdin!.end();
      const stopped = await Promise.race([exited.then(() => true), new Promise((resolve) => setTimeout(resolve, 10_000, false))]);
      if (!stopped) {
        julia.kill("SIGKILL");
        await exited;
      }
    },
    { scope: "worker", timeout: 300_000 },
  ],
});

/** Every failed request, error response, console error and uncaught error on the page, and the frames it received. */
function watch(page: Page) {
  const faults: string[] = [];
  const frames: string[] = [];
  page.on("requestfailed", (r) => faults.push(`failed ${r.url()}: ${r.failure()?.errorText}`));
  page.on("response", (r) => { if (r.status() >= 400) faults.push(`${r.status()} ${r.url()}`); });
  page.on("console", (m) => { if (m.type() === "error") faults.push(`console: ${m.text()}`); });
  page.on("pageerror", (e) => faults.push(`page: ${e.message}`));
  page.on("websocket", (ws) => ws.on("framereceived", (f) => frames.push(String(f.payload))));
  return { faults, frames };
}

const connection = (page: Page) => page.locator("footer.status .connection");
const block = (page: Page, id: string) => page.locator(`svg.canvas[data-ready] g.block[data-id="${id}"]`);

test("inspect's server serves the page, which greets, draws a push, replaces it, and keeps a named channel's to its tab", async ({ page, context, driver }) => {
  const root = watch(page);
  await page.goto(driver.url);
  await expect(connection(page)).toHaveText("connected, waiting for inspect");
  await expect(connection(page)).toHaveAttribute("data-state", "connected");

  // The page shows `connected` on the socket's open, before the server reads its `hello`, so a first push may be
  // stored before the socket joins and reach the page as the greeting's answer; the second reaches a joined socket.
  await driver.push("first");
  await expect(block(page, "ctl")).toHaveCount(1);
  await expect(page).toHaveTitle("Group – Redstone inspector");
  await expect(connection(page)).toHaveText("connected");

  await driver.push("second");
  await expect(block(page, "plant")).toHaveCount(1);
  await expect(block(page, "ctl")).toHaveCount(0);

  const tab = await context.newPage();
  const named = watch(tab);
  await tab.goto(`${driver.url}?tab=variant`);
  await expect(connection(tab)).toHaveText("connected, waiting for inspect");
  await driver.push("first", "variant");
  await expect(block(tab, "ctl")).toHaveCount(1);
  await expect(tab).toHaveTitle("variant – Redstone inspector");

  // The sync point: a push to `/` sent after the named one reaches `/` as its third frame.
  await driver.push("first");
  await expect(block(page, "ctl")).toHaveCount(1);
  expect(root.frames).toHaveLength(3);
  expect(root.frames.filter((f) => JSON.parse(f).name !== undefined)).toEqual([]);
  expect(named.frames.map((f) => JSON.parse(f).name)).toEqual(["variant"]);
  expect([...root.faults, ...named.faults]).toEqual([]);
});
