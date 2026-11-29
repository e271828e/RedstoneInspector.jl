// Runs gap.spec.ts in chromium against `vite preview` of the given frontend's built dist/, from that frontend/.
// FRONTEND=<worktree>/frontend OUT=<out_dir> npx playwright test --config <this folder>/probe.config.ts
import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: ".", testMatch: "gap.spec.ts", workers: 1,
  use: { baseURL: "http://localhost:4319", viewport: { width: 1600, height: 1000 } },
  projects: [{ name: "chromium", use: { browserName: "chromium" } }],
  webServer: { command: "npx vite preview --port 4319 --strictPort", cwd: process.env.FRONTEND, url: "http://localhost:4319", reuseExistingServer: true },
});
