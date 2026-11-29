// node unfed.mjs <repo>/frontend/fixtures
// Every node input face fed by a wire on its parent's level, per fixture with a structure.
import { readFileSync, readdirSync } from "node:fs";
const dir = process.argv[2];
for (const f of readdirSync(dir).filter((x) => x.endsWith(".json"))) {
  const d = JSON.parse(readFileSync(dir + "/" + f, "utf8"));
  const s = (d.kind === "deployment" ? d.deployment.build : d[d.kind]).structure;
  if (!s) continue;
  const fed = new Set();
  for (const n of s.nodes) for (const w of n.wires ?? []) fed.add(`${w.to.path}|${w.to.port}`);
  const unfed = [];
  for (const n of s.nodes) if (n.path !== "") for (const i of n.inputs) if (!fed.has(`${n.path}|${i.name}`)) unfed.push(`${n.path}/${i.name}`);
  console.log(f, unfed.length ? unfed.join(" ") : "all fed");
}
