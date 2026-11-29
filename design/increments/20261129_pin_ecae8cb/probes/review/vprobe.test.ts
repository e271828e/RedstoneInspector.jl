// Prints the timing, detail and legend functions' results on each given descriptor, read by the given frontend's modules.
// FRONTEND=$PWD FILES=<a.json>:<b.json> DUMP=<this file> npx vitest run --config <repo>/design/increments/inspector_10_deployment_overlay/tools/vitest.config.mjs
import { readFileSync } from "node:fs";
import { test } from "vitest";
const L = `${process.env.FRONTEND}/src/lib/`;
const T = await import(L + "timing.ts"); const D = await import(L + "detail.ts");
const LD = await import(L + "loader.ts"); const MD = await import(L + "model.ts"); const R = await import(L + "rates.ts");
const ser = (x: unknown) => JSON.stringify(x, (_, v) => (typeof v === "bigint" ? `${v}n` : typeof v === "function" ? "fn" : v));
test("probe", () => {
  for (const f of process.env.FILES!.split(":")) {
    const loaded = LD.parseDescriptor(readFileSync(f, "utf8"), f.split("/").pop()!);
    if (!loaded.ok) { console.log(f, "REFUSED", loaded.reason); continue; }
    const m = MD.loadModel(loaded);
    const out: Record<string, unknown> = {};
    const tryit = (k: string, fn: () => unknown) => { try { out[k] = fn(); } catch (e) { out[k] = "THROWS " + (e as Error).message; } };
    tryit("hasDiscrete", () => T.hasDiscrete(m));
    tryit("headList", () => T.headList(m));
    tryit("anchorTable", () => T.anchorTable(m));
    tryit("scopeTable", () => T.scopeTable(m));
    tryit("componentTable", () => T.componentTable(m));
    tryit("coarsest", () => T.coarsestLine(m));
    tryit("gridReport", () => T.gridReport(m));
    tryit("joint", () => T.jointPeriod(m));
    tryit("chartRows", () => T.chartRows(m));
    tryit("sampleTimesKeyed", () => T.sampleTimesKeyed(m));
    for (const p of ["", "scale", "scale/taps/c"]) tryit("nodeFacts " + p, () => { const n = D.nodeFacts(m, p); return { timing: n.timing, params: n.parameters?.map((x: any) => x.name ?? x) }; });
    tryit("scopeFramesTable(ignoring key) scale", () => { const x = m.structure!.scopes.find((y: any) => y.path === "scale"); return x && T.scopeFramesTable({ ...m, structure: { ...m.structure!, nodes: [...m.structure!.nodes, { ...m.structure!.nodes.find((n: any) => n.class === "primitive"), class: "primitive", tier: "discrete", path: "zz" }] } } as any, "scale"); });
    tryit("legend root", () => R.legend(m, ""));
    console.log("=== " + f.split("/").pop() + "\n" + Object.entries(out).map(([k, v]) => `  ${k}: ${ser(v)}`).join("\n"));
  }
});
