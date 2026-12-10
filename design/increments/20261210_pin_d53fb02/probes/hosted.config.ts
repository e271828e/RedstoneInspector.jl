import { mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { defineConfig } from "@playwright/test";
const home = join(tmpdir(), "playwright-firefox-home");
mkdirSync(home, { recursive: true });
const firefoxEnv = process.platform === "darwin" ? { ...process.env, CFFIXED_USER_HOME: home } as Record<string, string> : undefined;
export default defineConfig({
  testDir: ".",
  retries: 0,
  reporter: "list",
  timeout: 90_000,
  use: { viewport: { width: 1600, height: 1000 } },
  projects: [
    { name: "chromium", use: { browserName: "chromium" } },
    { name: "firefox", use: { browserName: "firefox", launchOptions: firefoxEnv ? { env: firefoxEnv } : {} } },
  ],
});
