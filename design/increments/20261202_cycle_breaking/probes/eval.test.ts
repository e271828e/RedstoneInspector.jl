// forwardRanks on every level of every fixture, written as JSON to $OUT for comparison with `ranks.py --json`.
import { writeFileSync } from "node:fs";
import { test } from "vitest";
const L = `${process.env.FRONTEND}/src/lib/`;
const { fixtureModel, fixtureNames } = await import(L + "fixtures.ts");
const { forwardRanks, levelOf } = await import(L + "level.ts");

test("dump", () => {
  const out: Record<string, Record<string, string[]>> = {};
  for (const name of fixtureNames()) {
    let m;
    try { m = fixtureModel(name); } catch { continue; }
    if (!m.structure) continue;
    const levels: Record<string, string[]> = {};
    for (const n of m.structure.nodes) {
      if (n.class !== "assembly") continue;
      const r: Map<string, number> = forwardRanks(levelOf(m.tree!, m.resolution!, n.path));
      levels[n.path] = [...r.entries()].sort((a, b) => a[1] - b[1]).map(([k]) => k);
    }
    out[name] = levels;
  }
  writeFileSync(process.env.OUT!, JSON.stringify(out));
});
