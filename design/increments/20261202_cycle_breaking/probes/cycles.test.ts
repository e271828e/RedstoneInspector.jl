// Probe: cycle breaking by block pairs. Not a test; writes a report to probe/out/.
import { writeFileSync, mkdirSync, appendFileSync } from "node:fs";
import type { ElkNode, ElkExtendedEdge } from "elkjs/lib/elk-api";
import { it } from "vitest";
import { fixtureModel } from "../lib/fixtures";
import { levelOf, parsePortId, regionNodeId, type Level } from "../lib/level";
import { regionsOf } from "../lib/regions";
import { layoutLevel, type Geometry } from "../canvas/layout";
import { sizeLabels, sizeLevel } from "../canvas/size";

// Text measured at 0.55 em per character: the probe compares options, not pixels.
(globalThis as any).document = {
  createElement: () => ({
    getContext: () => {
      const ctx: any = { font: "12px x", measureText: (s: string) => ({ width: s.length * 0.55 * parseFloat(/(\d+(\.\d+)?)px/.exec(ctx.font)![1]) }) };
      return ctx;
    },
  }),
};

const MODELS = (process.env.MODELS ?? "flight_modes,closed_loop,autopilot_deployment,large,library").split(",");

// ---------- the block graph ----------
/** Child-to-child edges, one per direction of a pair, in wire order; pins drop out (no cycle passes through them). */
function blockEdges(level: Level): [string, string][] {
  const kids = new Set(level.blocks.filter((b) => b.role !== "in" && b.role !== "out").map((b) => b.id));
  const seen = new Set<string>(), out: [string, string][] = [];
  for (const w of level.wires) {
    const a = w.from.block, b = w.to.block;
    if (!kids.has(a) || !kids.has(b) || a === b) continue;
    const k = `${a}\u0000${b}`;
    if (!seen.has(k)) { seen.add(k); out.push([a, b]); }
  }
  return out;
}

/** Tarjan's SCCs; returns each node's component index. */
function sccs(nodes: string[], edges: [string, string][]): Map<string, number> {
  const adj = new Map(nodes.map((n) => [n, [] as string[]]));
  for (const [a, b] of edges) adj.get(a)!.push(b);
  let idx = 0, c = 0;
  const index = new Map<string, number>(), low = new Map<string, number>(), on = new Set<string>(), st: string[] = [], comp = new Map<string, number>();
  const go = (v: string) => {
    index.set(v, idx); low.set(v, idx); idx++; st.push(v); on.add(v);
    for (const w of adj.get(v)!) {
      if (!index.has(w)) { go(w); low.set(v, Math.min(low.get(v)!, low.get(w)!)); }
      else if (on.has(w)) low.set(v, Math.min(low.get(v)!, index.get(w)!));
    }
    if (low.get(v) === index.get(v)) { let w; do { w = st.pop()!; on.delete(w); comp.set(w, c); } while (w !== v); c++; }
  };
  for (const n of nodes) if (!index.has(n)) go(n);
  return comp;
}

/** Eades, Lin and Smyth's greedy order on the block graph, model order the tie-break. */
function greedyOrder(nodes: string[], edges: [string, string][]): string[] {
  const rank = new Map(nodes.map((n, i) => [n, i]));
  const live = new Set(nodes);
  const ins = (v: string) => edges.filter(([a, b]) => b === v && live.has(a) && a !== b).length;
  const outs = (v: string) => edges.filter(([a, b]) => a === v && live.has(b) && a !== b).length;
  const left: string[] = [], right: string[] = [];
  const byRank = () => [...live].sort((a, b) => rank.get(a)! - rank.get(b)!);
  while (live.size) {
    let moved = true;
    while (moved) {
      moved = false;
      for (const v of byRank()) if (outs(v) === 0) { right.unshift(v); live.delete(v); moved = true; }
      for (const v of byRank()) if (ins(v) === 0) { left.push(v); live.delete(v); moved = true; }
    }
    if (!live.size) break;
    let best = "", bd = -Infinity;
    for (const v of byRank()) { const d = outs(v) - ins(v); if (d > bd) { bd = d; best = v; } }
    left.push(best); live.delete(best);
  }
  return [...left, ...right];
}

/** Model order within each SCC, the SCCs in topological order: a full order on the children. */
function sccModelOrder(nodes: string[], edges: [string, string][]): string[] {
  const rank = new Map(nodes.map((n, i) => [n, i]));
  const comp = sccs(nodes, edges);
  // reversed set: within an SCC, an edge against model order
  const forward = edges.filter(([a, b]) => comp.get(a) !== comp.get(b) || rank.get(a)! < rank.get(b)!);
  return topo(nodes, forward);
}

/** Kahn's topological order, model order among the ready. */
function topo(nodes: string[], edges: [string, string][]): string[] {
  const rank = new Map(nodes.map((n, i) => [n, i]));
  const indeg = new Map(nodes.map((n) => [n, 0]));
  for (const [, b] of edges) indeg.set(b, indeg.get(b)! + 1);
  const out: string[] = [], ready = nodes.filter((n) => indeg.get(n) === 0);
  while (ready.length) {
    ready.sort((a, b) => rank.get(a)! - rank.get(b)!);
    const v = ready.shift()!; out.push(v);
    for (const [a, b] of edges) if (a === v) { indeg.set(b, indeg.get(b)! - 1); if (indeg.get(b) === 0) ready.push(b); }
  }
  if (out.length !== nodes.length) throw new Error("not a DAG");
  return out;
}

type PageOrder = (nodes: string[], edges: [string, string][]) => string[];

// ---------- handing an order to ELK ----------
const allNodes = (g: ElkNode): ElkNode[] => (g.children ?? []).flatMap((c) => [c, ...allNodes(c)]);
const blockOfPort = (port: string) => parsePortId(port).block;

/** The page's order as forward positions: INTERACTIVE cycle breaking reverses an edge pointing left. */
function viaInteractive(level: Level, order: PageOrder, layering?: string) {
  return (g: ElkNode): ElkNode => {
    const kids = level.blocks.filter((b) => b.role !== "in" && b.role !== "out").map((b) => b.id);
    const seq = order(kids, blockEdges(level));
    const pos = new Map(seq.map((n, i) => [n, (i + 1) * 1000]));
    for (const b of level.blocks) if (b.role === "in") pos.set(b.id, 0); else if (b.role === "out") pos.set(b.id, (seq.length + 1) * 1000);
    for (const n of allNodes(g)) {
      if (pos.has(n.id)) { n.x = pos.get(n.id)!; n.y = 0; }
      else if (n.children) { const xs = n.children.map((c) => pos.get(c.id)!); n.x = Math.min(...xs); n.y = 0; for (const c of n.children) c.x = pos.get(c.id)! - n.x; }
    }
    g.layoutOptions = { ...g.layoutOptions, "elk.layered.cycleBreaking.strategy": "INTERACTIVE", ...(layering ? { "elk.layered.layering.strategy": layering } : {}) };
    for (const n of allNodes(g)) if (n.children) n.layoutOptions = { ...n.layoutOptions, "elk.layered.cycleBreaking.strategy": "INTERACTIVE" };
    return g;
  };
}

/** The page's order as edge priorities: a forward wire's `priority.direction` high, a reversed one's zero. */
function viaPriority(level: Level, order: PageOrder, strategy = "GREEDY_MODEL_ORDER") {
  return (g: ElkNode): ElkNode => {
    const kids = level.blocks.filter((b) => b.role !== "in" && b.role !== "out").map((b) => b.id);
    const seq = order(kids, blockEdges(level));
    const rank = new Map(seq.map((n, i) => [n, i]));
    for (const e of g.edges as ElkExtendedEdge[]) {
      const a = blockOfPort(e.sources[0]), b = blockOfPort(e.targets[0]);
      if (!rank.has(a) || !rank.has(b)) continue;
      e.layoutOptions = { ...e.layoutOptions, "elk.layered.priority.direction": rank.get(a)! < rank.get(b)! ? "100" : "0" };
    }
    g.layoutOptions = { ...g.layoutOptions, "elk.layered.cycleBreaking.strategy": strategy };
    return g;
  };
}

/** The page's layers: longest path over the forward block graph, handed as `layerChoiceConstraint`. */
function viaLayerChoice(level: Level, order: PageOrder) {
  return (g: ElkNode): ElkNode => {
    const kids = level.blocks.filter((b) => b.role !== "in" && b.role !== "out").map((b) => b.id);
    const edges = blockEdges(level);
    const seq = order(kids, edges);
    const rank = new Map(seq.map((n, i) => [n, i]));
    const layer = new Map(kids.map((k) => [k, 1]));
    for (const v of seq) for (const [a, b] of edges) if (a === v && rank.get(a)! < rank.get(b)!) layer.set(b, Math.max(layer.get(b)!, layer.get(a)! + 1));
    for (const n of allNodes(g)) if (layer.has(n.id)) n.layoutOptions = { ...n.layoutOptions, "elk.layered.layering.layerChoiceConstraint": String(layer.get(n.id)) };
    g.layoutOptions = { ...g.layoutOptions, "elk.layered.cycleBreaking.strategy": "GREEDY_MODEL_ORDER" };
    return g;
  };
}

const strategy = (s: string, extra: Record<string, string> = {}) => (g: ElkNode): ElkNode => {
  g.layoutOptions = { ...g.layoutOptions, "elk.layered.cycleBreaking.strategy": s, ...extra };
  return g;
};

const VARIANTS: [string, (l: Level) => (g: ElkNode) => ElkNode][] = [
  ["GREEDY_MODEL_ORDER (now)", () => (g) => g],
  ["GREEDY", () => strategy("GREEDY")],
  ["MODEL_ORDER", () => strategy("MODEL_ORDER")],
  ["DEPTH_FIRST", () => strategy("DEPTH_FIRST")],
  ["SCC_CONNECTIVITY", () => strategy("SCC_CONNECTIVITY")],
  ["SCC_NODE_TYPE", () => strategy("SCC_NODE_TYPE")],
  ["DFS_NODE_ORDER", () => strategy("DFS_NODE_ORDER")],
  ["BFS_NODE_ORDER", () => strategy("BFS_NODE_ORDER")],
  ["page greedy → INTERACTIVE", (l) => viaInteractive(l, greedyOrder)],
  ["page scc+model → INTERACTIVE", (l) => viaInteractive(l, sccModelOrder)],
  ["page greedy → priority", (l) => viaPriority(l, greedyOrder)],
  ["page greedy → layerChoice", (l) => viaLayerChoice(l, greedyOrder)],
];
const ONLY = process.env.VARIANTS?.split(",");

// ---------- metrics ----------
interface Metrics { back: number; backPairs: number; crossings: number; bends: number; width: number; height: number; ms: number }

function metrics(level: Level, g: Geometry, ms: number): Metrics {
  let back = 0, bends = 0;
  const pairs = new Set<string>();
  for (const w of level.wires) {
    const r = g.routes.get(w.id);
    if (!r) continue;
    bends += r.length - 2;
    if (r.at(-1)!.x < r[0].x) { back++; pairs.add(`${w.from.block}>${w.to.block}`); }
  }
  // crossings: a horizontal segment of one wire strictly crossing a vertical segment of another, fan-outs excluded
  type Seg = { src: string; h: boolean; c: number; a: number; b: number };
  const segs: Seg[] = [];
  for (const w of level.wires) {
    const r = g.routes.get(w.id);
    if (!r) continue;
    const src = `${w.from.block}|${w.from.port}`;
    for (let i = 0; i + 1 < r.length; i++) {
      const p = r[i], q = r[i + 1];
      if (p.y === q.y && p.x !== q.x) segs.push({ src, h: true, c: p.y, a: Math.min(p.x, q.x), b: Math.max(p.x, q.x) });
      else if (p.x === q.x && p.y !== q.y) segs.push({ src, h: false, c: p.x, a: Math.min(p.y, q.y), b: Math.max(p.y, q.y) });
    }
  }
  let crossings = 0;
  const H = segs.filter((s) => s.h), V = segs.filter((s) => !s.h);
  for (const h of H) for (const v of V) if (h.src !== v.src && v.c > h.a && v.c < h.b && h.c > v.a && h.c < v.b) crossings++;
  return { back, backPairs: pairs.size, crossings, bends, width: Math.round(g.width), height: Math.round(g.height), ms };
}

/** The children left to right, those whose boxes overlap in x bracketed as one layer. */
function columns(level: Level, g: Geometry, short: (id: string) => string): string {
  const kids = level.blocks.filter((b) => b.role !== "in" && b.role !== "out").map((b) => ({ id: b.id, box: g.boxes.get(b.id)! }));
  kids.sort((a, b) => a.box.x - b.box.x);
  const cols: { end: number; ids: string[] }[] = [];
  for (const k of kids) {
    const last = cols.at(-1);
    if (last && k.box.x < last.end) { last.ids.push(k.id); last.end = Math.max(last.end, k.box.x + k.box.width); }
    else cols.push({ end: k.box.x + k.box.width, ids: [k.id] });
  }
  return cols.map((c) => (c.ids.length > 1 ? `[${c.ids.map(short).join(", ")}]` : short(c.ids[0]))).join("  ");
}

it("probe", { timeout: 600_000 }, async () => {
  mkdirSync("probe/out", { recursive: true });
  const lines: string[] = [];
  const totals = new Map<string, Map<string, Metrics>>();
  const detail: string[] = [];
  for (const name of MODELS) {
    const m = fixtureModel(name);
    const tree = m.tree!;
    const paths = [...tree.byPath.values()].filter((n) => n.class === "assembly").map((n) => n.path);
    for (const path of paths) {
      const level = levelOf(tree, m.resolution!, path);
      const edges = blockEdges(level);
      const kids = level.blocks.filter((b) => b.role !== "in" && b.role !== "out").map((b) => b.id);
      const comp = sccs(kids, edges);
      const cyclic = edges.some(([a, b]) => comp.get(a) === comp.get(b));
      const sizes = sizeLevel(level, m), regions = regionsOf(tree, path), labels = sizeLabels(m, level);
      const rows: string[] = [];
      for (const [vname, make] of VARIANTS) {
        if (ONLY && !ONLY.some((o) => vname.startsWith(o))) continue;
        let met: Metrics, cols = "";
        try {
          const log = `probe/out/${process.env.OUT ?? "report"}.progress`;
          appendFileSync(log, `${new Date().toISOString().slice(11, 19)} ${name} "${path}" ${vname} ...`);
          const t0 = performance.now();
          const g = await layoutLevel(level, sizes, regions, labels, make(level));
          met = metrics(level, g, Math.round(performance.now() - t0));
          appendFileSync(log, ` ${met.ms}ms\n`);
          const short = (id: string) => (path ? id.slice(path.length + 1) : id);
          cols = columns(level, g, short);
        } catch (e) {
          rows.push(`  ${vname.padEnd(30)} ERROR ${String(e).slice(0, 200)}`);
          continue;
        }
        const t = totals.get(name) ?? new Map();
        totals.set(name, t);
        const acc = t.get(vname) ?? { back: 0, backPairs: 0, crossings: 0, bends: 0, width: 0, height: 0, ms: 0 };
        for (const k of Object.keys(acc) as (keyof Metrics)[]) acc[k] += met[k];
        t.set(vname, acc);
        rows.push(`  ${vname.padEnd(30)} back ${String(met.back).padStart(3)} pairs ${String(met.backPairs).padStart(2)} cross ${String(met.crossings).padStart(4)} bends ${String(met.bends).padStart(4)} ${met.width}x${met.height} ${met.ms}ms\n      ${cols}`);
      }
      if (cyclic) detail.push(`${name} "${path}" (${kids.length} children, ${edges.length} pair edges, cyclic)`, ...rows);
    }
  }
  lines.push("# Totals over every level", "");
  for (const [name, t] of totals) {
    lines.push(`## ${name}`);
    for (const [v, a] of t) lines.push(`  ${v.padEnd(30)} back ${String(a.back).padStart(4)} pairs ${String(a.backPairs).padStart(3)} cross ${String(a.crossings).padStart(5)} bends ${String(a.bends).padStart(5)} ms ${a.ms}`);
  }
  lines.push("", "# Cyclic levels", "", ...detail);
  writeFileSync(`probe/out/${process.env.OUT ?? "report"}.txt`, lines.join("\n") + "\n");
});
