// node synth.mjs <repo>/frontend/fixtures
// Whether a committed fixture exhibits each synthetic structure's property.
import { readFileSync, readdirSync } from "node:fs";
const dir = process.argv[2];
const res = { prefixSibling: [], noContinuous: [], nestedKeyed: [], sameNameFaces: [] , classes: {} };
for (const f of readdirSync(dir).filter((x) => x.endsWith(".json")).sort()) {
  const d = JSON.parse(readFileSync(dir + "/" + f, "utf8"));
  const b = d.kind === "deployment" ? d.deployment.build : d[d.kind];
  const s = b.structure;
  if (!s) continue;
  const paths = s.nodes.map((n) => n.path);
  // a path that is a string prefix of another path but not a segment prefix, where the longer one declares events
  const ev = (b.events?.components ?? []).filter((r) => r.events.length).map((r) => r.path);
  for (const p of paths) for (const q of ev) if (p && q !== p && q.startsWith(p) && !q.startsWith(p + "/")) res.prefixSibling.push(`${f}: ${p} / ${q}`);
  const prims = s.nodes.filter((n) => n.class === "primitive");
  if (prims.length && prims.every((n) => n.tier === "discrete")) res.noContinuous.push(`${f} (${prims.length} primitives)`);
  for (const n of s.nodes) if (n.key !== undefined && n.path.split("/").length > 2) res.nestedKeyed.push(`${f}: ${n.path}`);
  for (const n of s.nodes) if (n.class === "assembly" && n.path !== "") { const i = new Set(n.inputs.map((x) => x.name)); for (const o of n.outputs) if (i.has(o.name)) res.sameNameFaces.push(`${f}: ${n.path}.${o.name}`); }
  for (const p of ["ctl", "ctl/pi", "plant", "sensing", "fast/outer"]) { const n = s.nodes.find((x) => x.path === p); if (n) (res.classes[p] ??= []).push(`${f}:${n.class}`); }
}
for (const [k, v] of Object.entries(res)) console.log(k, Array.isArray(v) ? (v.length ? v.slice(0, 12).join("; ") : "none") : JSON.stringify(v));
