// Scratch probe over the committed fixtures: which ones already show each property. Copied into src/lib to run.
import { it } from "vitest";
import { appendFileSync } from "node:fs";
import { fixtureNames, fixtureModel } from "./fixtures";
import { componentTable, gridReport, jointPeriod, frameLines } from "./timing";
import { tripleOrder } from "./rates";
import { diagnosticsOf } from "./diagnostics";

it("probe", () => {
  for (const name of fixtureNames()) {
    const m = fixtureModel(name);
    const s = m.structure;
    const out: string[] = [name];
    if (s) {
      const g = gridReport(m);
      if (g) out.push(`grid entries=${JSON.stringify(g.entries.map((e) => e.split(" makes")[0] + " " + e.split("finer")[0].split("grid ")[1]))} primes=${g.primes}`);
      const jp = jointPeriod(m);
      if (jp) out.push(`joint baseTicks=${jp.baseTicks} frames=${jp.frames}`);
      // build palette order vs deployment exact order
      if (m.kind === "deployment") {
        const a = componentTable(m, true).map((r) => r.path).join(","), b = componentTable({ ...m, kind: "build" } as any, true).map((r) => r.path).join(",");
        out.push(`sortDiffers=${a !== b}`);
      }
      // exact-period ties across anchors
      const anchors = s.anchors;
      const per = (t: number[]) => { if (t[0] === 0) return undefined; const dt = anchors[t[0] - 1].dt; return `${dt.num * t[1]}/${dt.den}`; };
      const order = tripleOrder(m);
      const byPer = new Map<string, number[][]>();
      for (const t of order) { const p = per(t); if (!p) continue; const [n, d] = p.split("/").map(Number); const gcd = (x: number, y: number): number => (y ? gcd(y, x % y) : x); const k = `${n / gcd(n, d)}/${d / gcd(n, d)}`; byPer.set(k, [...(byPer.get(k) ?? []), t]); }
      const ties = [...byPer].filter(([, ts]) => new Set(ts.map((t) => t[0])).size > 1);
      if (ties.length) out.push(`ties=${JSON.stringify(ties)}`);
      // grandparent scope: discrete primitive whose parent is no scope but some further ancestor is
      const scopes = new Set(s.scopes.map((x) => x.path));
      for (const n of s.nodes) {
        if (n.class !== "primitive" || n.tier !== "discrete") continue;
        const segs = n.path.split("/");
        const anc = segs.slice(0, -1).map((_, i) => segs.slice(0, i + 1).join("/")).reverse();
        if (anc.length >= 2 && !scopes.has(anc[0]) && anc.slice(1).some((p) => scopes.has(p))) out.push(`grandparent:${n.path}`);
      }
      const types = new Map(s.types.map((t) => [t.name, t]));
      const userAsm = s.nodes.filter((n) => n.class === "assembly" && n.type && !n.type.startsWith("Redstone")).map((n) => `${n.path}:${n.type}`);
      if (userAsm.length) out.push(`userAsm=${userAsm.join(";")}`);
    }
    const ds = diagnosticsOf(m);
    if (ds.length) out.push(`diags=${JSON.stringify(ds.map((d) => [d.severity, d.kind, d.path, !!d.marks]))}`);
    appendFileSync(process.env.PROBE_OUT!, out.join(" | ") + "\n");
  }
});
