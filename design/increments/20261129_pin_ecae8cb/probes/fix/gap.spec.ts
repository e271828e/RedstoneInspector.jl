// Measures the gap under the timing tab's head list, and the sentence's place on a build; run through probe.config.ts.
// FRONTEND=<worktree>/frontend OUT=<out_dir> npx playwright test --config <this folder>/probe.config.ts
import { test } from "@playwright/test";
import { readFileSync, appendFileSync } from "node:fs";
const FX = `${process.env.FRONTEND}/fixtures/`;
const OUT = `${process.env.OUT}/gap.out`;
for (const name of ["timing_deployment", "closed_loop_deployment", "continuous_deployment", "anchored_continuous_deployment", "descent"]) {
  test(name, async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem("redstone-inspector/prefs", JSON.stringify({ version: 1, sizes: { drawer: 640 } })));
    await page.goto("/");
    const text = readFileSync(FX + name + ".json", "utf8");
    await page.evaluate(([t, n]) => { const dt = new DataTransfer(); dt.items.add(new File([t], n + ".json", { type: "application/json" })); window.dispatchEvent(new DragEvent("drop", { dataTransfer: dt, bubbles: true, cancelable: true })); }, [text, name]);
    await page.locator("svg.canvas[data-ready]").waitFor();
    await page.locator('section.drawer button.tab[data-tab="timing"]').click();
    const r = await page.locator("section.drawer .tab-body").evaluate((b) => {
      const heads = b.querySelectorAll("dl.head"), last = heads[heads.length - 1];
      const next = last?.nextElementSibling;
      const pe = b.querySelector("p.empty");
      return { next: next ? next.tagName + "." + next.className : null, gap: last && next ? next.getBoundingClientRect().top - last.getBoundingClientRect().bottom : null,
        emptyTop: pe ? pe.getBoundingClientRect().top - b.getBoundingClientRect().top - b.clientTop - parseFloat(getComputedStyle(b).paddingTop) : null,
        emptyMargin: pe ? getComputedStyle(pe).marginTop : null };
    });
    appendFileSync(OUT, `${name} ${JSON.stringify(r)}\n`);
    await page.locator("section.drawer").screenshot({ path: `${process.env.OUT}/drawer.${name}.png` });
  });
}
