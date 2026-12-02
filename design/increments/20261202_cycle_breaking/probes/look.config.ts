import { defineConfig } from "@playwright/test";
// Both bundles served side by side: dist-before (master's level.ts) and dist (the candidate).
const ROOT = new URL("../..", import.meta.url).pathname;
export default defineConfig({
  testDir: ".",
  retries: 0,
  reporter: "list",
  timeout: 120000,
  use: { viewport: { width: 1600, height: 1000 }, browserName: "chromium" },
  projects: [
    { name: "before", use: { baseURL: "http://localhost:4331" } },
    { name: "after", use: { baseURL: "http://localhost:4332" } },
  ],
  webServer: [
    { command: "npx vite preview --outDir dist-before --port 4331 --strictPort", cwd: ROOT, url: "http://localhost:4331/", reuseExistingServer: false },
    { command: "npx vite preview --port 4332 --strictPort", cwd: ROOT, url: "http://localhost:4332/", reuseExistingServer: false },
  ],
});
