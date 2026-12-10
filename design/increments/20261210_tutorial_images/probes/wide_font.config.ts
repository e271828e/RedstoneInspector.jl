// Runs the repo's own readme.spec.ts over the page wide_font.mjs writes. From a scratch folder that holds this file,
// a package.json of {"type": "module"} and a node_modules symlink to frontend/node_modules:
//   FRONTEND=<repo>/frontend PAGE=<out> npx playwright test -c wide_font.config.ts
// The images land in frontend/e2e/readme/ as in any run, so copy them out before the next.
import { defineConfig } from "@playwright/test";

const { FRONTEND, PAGE } = process.env;
export default defineConfig({
  testDir: `${FRONTEND}/e2e`,
  testMatch: "readme.spec.ts",
  outputDir: "test-results",
  reporter: "list",
  use: { baseURL: "http://localhost:4329" },
  projects: [{ name: "chromium", use: { browserName: "chromium" } }],
  webServer: { command: `npx vite preview --port 4329 --strictPort --outDir "${PAGE}"`, cwd: FRONTEND, url: "http://localhost:4329/" },
});
