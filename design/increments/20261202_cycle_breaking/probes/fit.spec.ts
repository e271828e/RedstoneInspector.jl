// Which candidate the rate-mode fit takes on each fixture's root: the legend's height free at the bottom or its width free at the left.
import { appendFileSync, readdirSync } from "node:fs";
import { test } from "@playwright/test";
import { drop, press } from "../../e2e/fixtures";

const OUT = new URL("./shots/fit.txt", import.meta.url).pathname;
const names = readdirSync(new URL("../../fixtures/", import.meta.url)).filter((f) => f.endsWith(".json")).map((f) => f.slice(0, -5));
for (const name of names) {
  test(name, async ({ page }, info) => {
    await drop(page, name);
    if (!(await page.locator("svg.canvas").count())) return;
    await press(page, "c");
    await press(page, "0");
    if (!(await page.locator(".viewport .legend").count())) { appendFileSync(OUT, `${info.project.name} ${name}: no legend\n`); return; }
    const m = await page.evaluate(() => {
      const vp = document.querySelector<HTMLElement>(".viewport")!.getBoundingClientRect();
      const lg = document.querySelector<HTMLElement>(".viewport .legend")!.getBoundingClientRect();
      const svg = document.querySelector<SVGSVGElement>("svg.canvas")!;
      const shapes = [...document.querySelectorAll("svg.canvas g.block .shape, svg.canvas g.region rect.shape")].map((e) => e.getBoundingClientRect());
      return {
        W: vp.width, H: vp.height, bw: lg.right - vp.left, bh: vp.bottom - lg.top, scale: svg.clientWidth / svg.viewBox.baseVal.width,
        left: Math.min(...shapes.map((r) => r.left)) - vp.left, right: Math.max(...shapes.map((r) => r.right)) - vp.left,
        top: Math.min(...shapes.map((r) => r.top)) - vp.top, bottom: Math.max(...shapes.map((r) => r.bottom)) - vp.top,
      };
    });
    const P = 24, e = 0.5;
    const inside = (x0: number, y1: number) => m.left >= x0 + P - e && m.right <= m.W - P + e && m.top >= P - e && m.bottom <= y1 - P + e;
    const bottom = inside(0, m.H - m.bh), left = inside(m.bw, m.H);
    const w = (m.right - m.left) / m.scale, h = (m.bottom - m.top) / m.scale;
    const sb = Math.min((m.W - 2 * P) / w, (m.H - m.bh - 2 * P) / h, 2), sl = Math.min((m.W - m.bw - 2 * P) / w, (m.H - 2 * P) / h, 2);
    appendFileSync(OUT, `${info.project.name} ${name}: bottom ${sb.toFixed(3)} left ${sl.toFixed(3)} ratio ${(sl / sb).toFixed(3)} · ${bottom && left ? "both (max scale)" : bottom ? "bottom" : left ? "left" : "neither"} scale ${m.scale.toFixed(3)} legend ${Math.round(m.bw)}x${Math.round(m.bh)}\n`);
  });
}
