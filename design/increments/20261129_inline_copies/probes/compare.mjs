// node compare.mjs <repo>/frontend/fixtures/ <out_dir>/
// Applies each inline copy's edit to its fixture and diffs the timing-relevant sections against the probe's writer file.
import { readFileSync } from "node:fs";
const FIX = process.argv[2];
const OUT = process.argv[3];
const fx = (n) => JSON.parse(readFileSync(FIX + n + ".json", "utf8"));
const pr = (n) => JSON.parse(readFileSync(OUT + n + ".json", "utf8"));
const body = (d) => (d.kind === "deployment" ? d.deployment : d[d.kind]);
const build = (d) => (d.kind === "deployment" ? d.deployment.build : d[d.kind]);
function sections(d) {
  const s = build(d).structure, b = body(d);
  const out = {
    anchors: s.anchors, scopes: s.scopes, grid: s.grid, root_inputs: s.root_inputs.map((r) => ({ name: r.name, pinned: r.pinned, pinned_by: r.pinned_by })),
    nodes: s.nodes.filter((n) => n.class === "primitive").map((n) => ({ path: n.path, tier: n.tier, timing: n.timing, rates: n.rates })),
    outputs: build(d).outputs, events: build(d).events,
  };
  if (d.kind === "deployment") Object.assign(out, { dt_frame: b.dt_frame, dt_base: b.dt_base, h_max: b.h_max, h_min: b.h_min, schedule: b.schedule });
  return out;
}
function diff(a, b, path = "") {
  if (JSON.stringify(a) === JSON.stringify(b)) return [];
  if (a && b && typeof a === "object" && typeof b === "object") {
    const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
    return [...keys].flatMap((k) => diff(a[k], b[k], `${path}.${k}`));
  }
  return [`${path}: copy ${JSON.stringify(a)} | writer ${JSON.stringify(b)}`];
}
const cases = {
  "timing L354 / e2e 339 (Δt_base 1/600, counts ×2)": ["timing_deployment", "timing_dep_600", (d) => {
    const s = d.deployment.schedule; d.deployment.dt_base = { num: 1, den: 600 };
    for (const r of [...s.anchors, ...s.rows, ...s.scopes]) [r.D, r.phi] = [r.D * 2, r.phi * 2];
  }],
  "e2e timing 350 (Δt_base 1/3000, counts ×10)": ["timing_deployment", "timing_dep_3000", (d) => {
    const s = d.deployment.schedule; d.deployment.dt_base = { num: 1, den: 3000 };
    for (const r of [...s.anchors, ...s.rows, ...s.scopes]) [r.D, r.phi] = [r.D * 10, r.phi * 10];
  }],
  "timing L166 slow, library build": ["library", "library_slow", (d) => { d.build.structure.nodes.find((n) => n.path === "d_limited").timing.D = 20; }],
  "timing L166 slow, library_deployment": ["library_deployment", "library_slow_dep", (d) => {
    d.deployment.build.structure.nodes.find((n) => n.path === "d_limited").timing.D = 20;
    d.deployment.schedule.rows.find((r) => r.path === "d_limited").D = 20;
  }],
  "focus L109 swapped anchors (spread copy)": ["rates", "rates_swapped", (d) => { const a = d.build.structure.anchors; d.build.structure.anchors = [a[1], a[0]]; }],
  "timing L480 grandparent scope": ["rates", "rates_grand", (d) => {
    const s = d.build.structure; s.scopes = s.scopes.filter((x) => x.path !== "fast/outer");
    s.nodes.find((n) => n.path === "fast/outer/hold").timing = { anchor: 1, D: 2, phi: 1 };
  }],
};
for (const [name, [base, probe, edit]] of Object.entries(cases)) {
  const d = fx(base); edit(d);
  const ds = diff(sections(d), sections(pr(probe)));
  console.log(`== ${name}: ${ds.length ? ds.length + " differences" : "identical"}`);
  for (const x of ds.slice(0, 14)) console.log("   " + x);
}
