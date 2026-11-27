import { defineConfig } from "@playwright/test";
import base from "../playwright.config";

// The real-server check (increment 11 ruling 3): the browser checks' two projects and viewport, against
// `inspect`'s own server, which the spec starts through Julia on a free port. No preview server, so
// `npm run e2e` keeps needing no Julia and this check never touches port 4319. `npm run build` runs first.
export default defineConfig({
  ...base,
  testDir: ".",
  use: { viewport: base.use!.viewport },
  webServer: undefined,
});
