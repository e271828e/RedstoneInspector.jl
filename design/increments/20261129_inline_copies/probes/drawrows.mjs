// Per-level draw counts from a fixture's structure, the draw table's definitions; checked against known rows.
// node drawrows.mjs <fixtures_dir> <name>...
import { readFileSync } from "node:fs";
const [dir, ...names] = process.argv.slice(2);
for (const name of names) {
  const d = JSON.parse(readFileSync(`${dir}/${name}.json`, "utf8"));
  const b = d.kind === "deployment" ? d.deployment.build : d[d.kind];
  const s = b.structure, outs = b.outputs;
  const by = new Map(s.nodes.map((n) => [n.path, n]));
  const parent = (p) => (p.includes("/") ? p.slice(0, p.lastIndexOf("/")) : p === "" ? undefined : "");
  const stage1 = (p) => outs?.components.find((c) => c.path === p)?.stage1.length ?? 0;
  const pinnedFaces = (n) => [...n.inputs, ...n.outputs].filter((f) => f.pinned).length;
  const levels = s.nodes.filter((n) => n.class === "assembly").map((n) => n.path);
  const res = {};
  if (!levels.length) {
    const r = s.nodes[0];
    res[""] = [1 + r.inputs.length + r.outputs.length, r.inputs.length + r.outputs.length, r.inputs.length, r.outputs.length, 0, stage1(""), s.root_inputs.filter((x) => x.pinned).length + pinnedFaces(r)];
  }
  for (const L of levels) {
    const n = by.get(L), kids = s.nodes.filter((k) => k.path !== "" && parent(k.path) === L);
    const ins = n.inputs.length, outsN = n.outputs.length;
    const rootPinned = L === "" ? s.root_inputs.filter((x) => x.pinned).length : 0;
    res[L] = [ins + outsN + kids.length, n.wires.length, ins, outsN, kids.filter((k) => k.class === "assembly").length,
      kids.filter((k) => k.class === "primitive").reduce((a, k) => a + stage1(k.path), 0),
      rootPinned + kids.filter((k) => k.class === "primitive").reduce((a, k) => a + pinnedFaces(k), 0)];
  }
  console.log(name, JSON.stringify(res));
}
