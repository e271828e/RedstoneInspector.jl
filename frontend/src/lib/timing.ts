// A deployment's timing as data (§3.11, §4.1 to
// §4.6): exact fractions over BigInt and their printed form, the schedule's
// rows joined to the nodes, the timing tab's tables, head list and grid report,
// the hyperperiod, the chart's rows and fit, the pane's timing table with its
// chain line, and the legend's line text.
// The page reads no float from the file and multiplies none. Pure.
import type { Node, RateLink, Rational, StructureSection, Timing } from "./descriptor";
import { count } from "./detail";
import type { Model } from "./model";
import { isDiscretePrimitive, stepsOf, tripleKey, type Triple } from "./rates";

// --- exact fractions ---------------------------------------------------------

/** An exact fraction, in lowest terms, its denominator positive. */
export interface Q {
  n: bigint;
  d: bigint;
}

const abs = (a: bigint) => (a < 0n ? -a : a);
export const gcd = (a: bigint, b: bigint): bigint => (b === 0n ? abs(a) : gcd(b, a % b));
export const lcm = (a: bigint, b: bigint): bigint => (a === 0n || b === 0n ? 0n : abs(a / gcd(a, b) * b));

export function q(n: bigint | number, d: bigint | number = 1n): Q {
  let [N, D] = [BigInt(n), BigInt(d)];
  if (D < 0n) [N, D] = [-N, -D];
  const g = gcd(N, D) || 1n;
  return { n: N / g, d: D / g };
}
export const fromRational = (r: Rational): Q => q(r.num, r.den);
export const mul = (a: Q, b: Q): Q => q(a.n * b.n, a.d * b.d);
export const add = (a: Q, b: Q): Q => q(a.n * b.d + b.n * a.d, a.d * b.d);
export const lt = (a: Q, b: Q): boolean => a.n * b.d < b.n * a.d;

/** Seconds as the page prints them: `0`, `1/50 s`, `3 s`. */
export const seconds = (a: Q): string => (a.n === 0n ? "0" : a.d === 1n ? `${a.n} s` : `${a.n}/${a.d} s`);
/** A count of the symbolic base tick, a build's `A₀` seconds: `0`, `Δt_base`, `2·Δt_base`. */
export const baseMultiple = (k: number | bigint): string => (BigInt(k) === 0n ? "0" : BigInt(k) === 1n ? "Δt_base" : `${k}·Δt_base`);
/** A fraction as Julia prints a `Rational`, `1//50`, for the chain line as `show` spells it. */
export const julia = (a: Q): string => `${a.n}//${a.d}`;

// --- names -------------------------------------------------------------------

const SUBSCRIPTS = "₀₁₂₃₄₅₆₇₈₉";
const SUPERSCRIPTS = "⁰¹²³⁴⁵⁶⁷⁸⁹";
export const subscript = (k: number): string => [...String(k)].map((c) => SUBSCRIPTS[+c]).join("");
const superscript = (p: number): string => (p === 1 ? "" : [...String(p)].map((c) => SUPERSCRIPTS[+c]).join(""));
/** `A₂`. */
export const anchorName = (a: number): string => `A${subscript(a)}`;
/** `A₂ (fast)` by the declaring key, `A₀ (base)` for the base grid. */
export const anchorLabel = (s: StructureSection, a: number): string => `${anchorName(a)} (${a === 0 ? "base" : s.anchors[a - 1].key})`;
/** A scope's path as the tables read it, `the root` for "". */
export const scopeName = (path: string): string => (path === "" ? "the root" : path);
/** The tooltip of `A₁ (key)`: the declaring key and scope, `fast at the root`; `the base grid` for `A₀`. */
export const anchorTitle = (s: StructureSection, a: number): string =>
  a === 0 ? "the base grid" : `${s.anchors[a - 1].key} at ${scopeName(s.anchors[a - 1].scope)}`;

// --- the deployment ------------------------------------------------------------

/**
 * What binding fixed: the base tick and the step's bounds, exact, and each anchor's `(D₀, Φ₀)`, `A₀` at `(1, 0)` first.
 * The base tick is absent where the file holds none, which the core writes when no keyword gave one and the structure
 * has no anchor (its D-484); the schedule then has no row.
 */
export interface Bound {
  base?: Q;
  hMax: Q;
  hMin?: Q;
  /** The longest first step of a run under a method that proposes its steps. */
  hMaxStart?: Q;
  anchors: { D: number; phi: number }[];
}

export function boundOf(model: Model): Bound | undefined {
  const d = model.descriptor;
  if (d.kind !== "deployment") return undefined;
  const b = d.deployment;
  return {
    base: b.dt_base && fromRational(b.dt_base), hMax: fromRational(b.h_max), hMin: b.h_min && fromRational(b.h_min),
    hMaxStart: b.h_max_start && fromRational(b.h_max_start),
    anchors: [{ D: 1, phi: 0 }, ...b.schedule.anchors],
  };
}

/** The schedule's rows joined to their nodes by path (§4.2), relying on no order; empty for a build. */
export function scheduleRows(model: Model): Map<string, { D: number; phi: number }> {
  const d = model.descriptor;
  return new Map(d.kind === "deployment" ? d.deployment.schedule.rows.map((r) => [r.path, { D: r.D, phi: r.phi }]) : []);
}

const scopeKey = (path: string, key: string) => `${path}\u0000${key}`;
/** The schedule's scope rows joined to `structure.scopes` by path and key; empty for a build. */
export function scheduleScopes(model: Model): Map<string, { D: number; phi: number }> {
  const d = model.descriptor;
  return new Map(d.kind === "deployment" ? d.deployment.schedule.scopes.map((r) => [scopeKey(r.path, r.key), { D: r.D, phi: r.phi }]) : []);
}
export const scopeRowOf = (model: Model, path: string, key: string) => scheduleScopes(model).get(scopeKey(path, key));

/** A timing's seconds pair: a build's on `A₀` symbolic, every other exact. */
function secondsPair(s: StructureSection, t: Timing, bound?: Bound, counts?: { D: number; phi: number }): { dt: string; tau: string } {
  if (bound?.base && counts) return { dt: seconds(mul(q(counts.D), bound.base)), tau: seconds(mul(q(counts.phi), bound.base)) };
  if (t.anchor === 0) return { dt: baseMultiple(t.D), tau: baseMultiple(t.phi) };
  const a = s.anchors[t.anchor - 1], dt = fromRational(a.dt);
  return { dt: seconds(mul(q(t.D), dt)), tau: seconds(add(fromRational(a.tau), mul(q(t.phi), dt))) };
}

// --- the timing tab's tables (§4.3) --------------------------------------------

/** An anchors table row: the base grid first; a deployment adds `D₀`, `Φ₀`. */
export interface AnchorTableRow {
  index: number;
  label: string;
  dt: string;
  tau: string;
  D?: number;
  phi?: number;
  /** The declaring scope, `""` for the root; undefined for `A₀`. */
  scope?: string;
  key?: string;
}

export function anchorTable(model: Model): AnchorTableRow[] {
  const s = model.structure;
  if (!s) return [];
  const bound = boundOf(model);
  return [
    { index: 0, label: anchorLabel(s, 0), dt: bound?.base ? seconds(bound.base) : "Δt_base", tau: "0", ...(bound && { D: 1, phi: 0 }) },
    ...s.anchors.map((a, i): AnchorTableRow => ({
      index: i + 1, label: anchorLabel(s, i + 1), dt: seconds(fromRational(a.dt)), tau: seconds(fromRational(a.tau)),
      ...(bound && bound.anchors[i + 1]), scope: a.scope, key: a.key,
    })),
  ];
}

/** A component's or a scope's row in the notation's columns: the anchor, `Dₐ`, `Φₐ`, a deployment's `D₀`, `Φ₀`, then `Δt`, `τ`. */
export interface TimingRow {
  path: string;
  /** A scope's key; undefined on a component. */
  key?: string;
  triple: Triple;
  anchor: string;
  Da: number;
  phia: number;
  D0?: number;
  phi0?: number;
  dt: string;
  tau: string;
}

function timingRow(s: StructureSection, path: string, t: Timing, bound?: Bound, counts?: { D: number; phi: number }, key?: string): TimingRow {
  return {
    path, ...(key !== undefined && { key }), triple: [t.anchor, t.D, t.phi], anchor: anchorLabel(s, t.anchor), Da: t.D, phia: t.phi,
    ...(bound?.base && counts && { D0: counts.D, phi0: counts.phi }),
    ...secondsPair(s, t, bound, counts),
  };
}

/**
 * Every discrete primitive in walk order, joined to its schedule row on a deployment. With `byPeriod` a deployment's
 * rows go by their exact `Δt`, which is `D₀·Δt_base`, so by `D₀`; a build's, whose `A₀` rows have a symbolic `Δt`, go
 * in the palette's order of their triples (`tripleOrder`: anchor 0 first, then period ascending). Ties go in the
 * palette's order, then in walk order.
 */
export function componentTable(model: Model, byPeriod = false): TimingRow[] {
  const s = model.structure;
  if (!s) return [];
  const bound = boundOf(model), rows = scheduleRows(model);
  const out = s.nodes.flatMap((n) => (n.class === "primitive" && n.tier === "discrete" ? [timingRow(s, n.path, n.timing, bound, rows.get(n.path))] : []));
  if (!byPeriod) return out;
  const steps = stepsOf(model);
  const step = (r: TimingRow) => steps.get(tripleKey(r.triple))!;
  const byD0 = (a: TimingRow, b: TimingRow) => (bound ? (a.D0! < b.D0! ? -1 : a.D0! > b.D0! ? 1 : 0) : 0);
  return out.sort((a, b) => byD0(a, b) || step(a) - step(b));
}

/** Every rate scope in `structure.scopes`' order, the key after the path, joined by path and key on a deployment. */
export function scopeTable(model: Model): TimingRow[] {
  const s = model.structure;
  if (!s) return [];
  const bound = boundOf(model), rows = scheduleScopes(model);
  return s.scopes.map((x) => timingRow(s, x.path, x.timing, bound, rows.get(scopeKey(x.path, x.key)), x.key));
}

/**
 * Whether the model has a discrete primitive, the one key of the timing tab's tables and the pane's TIMING
 * (§4.6): without one, nothing ticks, whatever the base tick.
 */
export const hasDiscrete = (model: Model): boolean => !!model.structure?.nodes.some(isDiscretePrimitive);

/** Whether `sample_times` keys anything: some primitive's chain holds a link. */
export const sampleTimesKeyed = (model: Model): boolean =>
  !!model.structure?.nodes.some((n) => n.class === "primitive" && n.rates.length > 0);

// --- the grid report (§4.3) -----------------------------------------------------

/** The base grid section's first line: a build's coarsest admissible tick, or a deployment's `Δt_base` beside it. */
export function coarsestLine(model: Model): string | undefined {
  const g = model.structure?.grid;
  if (!g?.admissible) return undefined;
  const admissible = seconds(fromRational(g.admissible)), bound = boundOf(model);
  return bound?.base ? `Δt_base: ${seconds(bound.base)}, coarsest admissible: ${admissible}` : `coarsest admissible Δt_base: ${admissible}`;
}

/** A pool entry's symbol, its anchor in the argument (the core's D-478): `Δt(A₂)`, `τ(A₁)`. */
const entrySymbol = (e: { anchor: number; kind: "period" | "offset" }) => `${e.kind === "period" ? "Δt" : "τ"}(${anchorName(e.anchor)})`;

/** A supplier of a prime power: a pool entry named by its anchor and its kind, `Δt(A₂) (fast)`, `τ(A₁) (staggered)`. */
export interface Supplier {
  anchor: number;
  kind: "period" | "offset";
  text: string;
}
export interface PrimeAttribution {
  /** `2²`, `3`, `1000003 unfactored`. */
  power: string;
  /** A cofactor the writer left unfactored. */
  unfactored: boolean;
  suppliers: Supplier[];
}
/** The base grid section under its first line: a line per pool entry that refines the grid, then one row per prime power. */
export interface GridReport {
  /** In pool order, the entries whose factor is above 1: `Δt(A₂) = 1/50 s (dss) makes the grid 5× finer.`, then an offset's alternatives. */
  entries: string[];
  /** The rows' label, `Prime factors of the denominator, 300 = 2²·3·5²`; undefined on a whole-second grid. */
  primes?: string;
  attribution: PrimeAttribution[];
}

export function gridReport(model: Model): GridReport | undefined {
  const s = model.structure, g = s?.grid;
  if (!s || !g?.admissible) return undefined;
  const admissible = fromRational(g.admissible);
  const entries = g.pool.filter((e) => e.factor > 1).map((e) => {
    const a = s.anchors[e.anchor - 1], symbol = entrySymbol(e);
    const line = `${symbol} = ${seconds(fromRational(e.kind === "period" ? a.dt : a.tau))} (${a.key}) makes the grid ${e.factor}× finer.`;
    if (!e.alternatives) return line;
    const values = e.alternatives.map((x) => seconds(fromRational(x))).join(" or ");
    return `${line} With ${symbol} = ${values}, the coarsest admissible Δt_base would be ${seconds(mul(q(e.factor), admissible))}.`;
  });
  const powers = g.primes.map((p) => (p.unfactored ? `${p.prime} unfactored` : `${p.prime}${superscript(p.power)}`));
  const attribution = g.primes.map((p, i): PrimeAttribution => ({
    power: powers[i],
    unfactored: !!p.unfactored,
    suppliers: p.suppliers.map((j) => {
      const e = g.pool[j - 1];
      return { anchor: e.anchor, kind: e.kind, text: `${entrySymbol(e)} (${s.anchors[e.anchor - 1].key})` };
    }),
  }));
  return { entries, ...(powers.length && { primes: `Prime factors of the denominator, ${admissible.d} = ${powers.join("·")}` }), attribution };
}

// --- the head list (§4.3) ---------------------------------------------------------

export interface HeadItem {
  /** The symbol or name: `h_max`, `algorithm`. */
  label: string;
  value: string;
}

/**
 * The head list of a deployment's tab: the method's line, the algorithm with its step bounds and budget, then the base
 * tick's, absent where the file holds none. `h_min`, `h_max_start` and `attempt_budget` show for a proposing algorithm
 * alone; the event parameters head the events tab (`events.ts`). Undefined for a build.
 */
export function headList(model: Model): HeadItem[][] | undefined {
  const bound = boundOf(model), d = model.descriptor;
  if (!bound || d.kind !== "deployment") return undefined;
  const { algorithm, attempt_budget } = d.deployment;
  return [
    [
      { label: "algorithm", value: algorithm.text },
      { label: "h_max", value: seconds(bound.hMax) },
      ...(algorithm.proposes && bound.hMin ? [{ label: "h_min", value: seconds(bound.hMin) }] : []),
      ...(algorithm.proposes && bound.hMaxStart ? [{ label: "h_max_start", value: seconds(bound.hMaxStart) }] : []),
      ...(algorithm.proposes ? [{ label: "attempt_budget", value: `${attempt_budget}` }] : []),
    ],
    ...(bound.base ? [[{ label: "Δt_base", value: seconds(bound.base) }]] : []),
  ];
}

// --- the hyperperiod and the chart (§4.2, §4.4) ----------------------------------

/** The span after which the schedule repeats, which the chart draws: the least common multiple of the rows' `D₀`. */
export interface Hyperperiod {
  baseTicks: bigint;
  seconds: Q;
}

/** Undefined for a build or a deployment with no rows, which alone can lack a base tick. */
export function hyperperiod(model: Model): Hyperperiod | undefined {
  const base = boundOf(model)?.base, d = model.descriptor;
  if (!base || d.kind !== "deployment" || !d.deployment.schedule.rows.length) return undefined;
  const baseTicks = d.deployment.schedule.rows.reduce((h, r) => lcm(h, BigInt(r.D)), 1n);
  return { baseTicks, seconds: mul(q(baseTicks), base) };
}

/** A swatch on a chart row: a triple that lands there, with its legend key and palette step. */
export interface ChartSwatch {
  triple: Triple;
  key: string;
  step: number;
}
/** A chart row: everything that ticks together, its swatches in palette order and its count. */
export interface ChartRow {
  D: number;
  phi: number;
  /** `D₀ 2 · Φ₀ 1`. */
  label: string;
  swatches: ChartSwatch[];
  count: number;
  /** `1 primitive`, `9 primitives`. */
  countText: string;
  /** Whether base tick `n` (from 0) is due: `n mod D₀ = Φ₀`. */
  due: (n: bigint) => boolean;
}

/** One row per distinct `(D₀, Φ₀)`, fastest first by `D₀` then `Φ₀`; empty for a build or no rows. */
export function chartRows(model: Model): ChartRow[] {
  const bound = boundOf(model), d = model.descriptor, tree = model.tree;
  if (!bound?.base || d.kind !== "deployment" || !tree) return [];
  const steps = stepsOf(model);
  const rows = new Map<string, ChartRow>();
  for (const r of d.deployment.schedule.rows) {
    const n = tree.byPath.get(r.path) as Extract<Node, { class: "primitive" }>;
    const triple: Triple = [n.timing.anchor, n.timing.D, n.timing.phi];
    const k = `${r.D},${r.phi}`;
    if (!rows.has(k)) {
      const D = BigInt(r.D), phi = BigInt(r.phi);
      rows.set(k, { D: r.D, phi: r.phi, label: pairText(r).join(" · "), swatches: [], count: 0, countText: "", due: (n) => n % D === phi });
    }
    const row = rows.get(k)!;
    row.count++;
    if (!row.swatches.some((x) => x.key === tripleKey(triple))) row.swatches.push({ triple, key: tripleKey(triple), step: steps.get(tripleKey(triple))! });
  }
  return [...rows.values()]
    .map((r) => ({ ...r, swatches: r.swatches.sort((a, b) => a.step - b.step), countText: `${r.count} primitive${r.count === 1 ? "" : "s"}` }))
    .sort((a, b) => a.D - b.D || a.phi - b.phi);
}

/**
 * The hyperperiod as the tab states it (§4.2, §4.4), `hyperperiod: 10 base ticks (1/10 s)`, saying so where the timeline
 * is omitted.
 */
export const hyperperiodLine = (h: Hyperperiod, fit: ChartFit): string =>
  `hyperperiod: ${count(h.baseTicks, "base tick", "base ticks")} (${seconds(h.seconds)})${fit.kind === "omitted" ? ", chart omitted" : ""}`;

/** The chart's constants, the look pass's (§4.4; 9.2 and 9.4): the threshold in base ticks, the minimum pitch in px. */
export const CHART_THRESHOLD = 500;
export const CHART_PITCH = 10;

/** How the timeline is drawn: omitted past the threshold, else fitted to the width or scrolled at the minimum pitch. */
export type ChartFit =
  | { kind: "omitted" }
  | {
      kind: "fit" | "scroll";
      /** Pixels per base tick. */
      tickPx: number;
      /** The timeline's width in pixels. */
      width: number;
    };

/**
 * The threshold and pitch decision (§4.4): past `threshold` base ticks the timeline is omitted; else a tick gets
 * `width / baseTicks` pixels when that reaches `pitch`, and `pitch` otherwise, the timeline then scrolling sideways.
 */
export function chartFit({ baseTicks }: Hyperperiod, width: number, threshold = CHART_THRESHOLD, pitch = CHART_PITCH): ChartFit {
  if (baseTicks > BigInt(threshold)) return { kind: "omitted" };
  const ticks = Number(baseTicks), fitted = width / ticks;
  const tickPx = Math.max(fitted, pitch);
  return { kind: fitted >= pitch ? "fit" : "scroll", tickPx, width: tickPx * ticks };
}

/** A timeline the chart draws, fitted or scrolled. */
export type DrawnFit = Exclude<ChartFit, { kind: "omitted" }>;
/** The timeline's margin at each end in px, so a mark at tick 0 is whole. */
export const CHART_PAD = 4;
/** Base tick `n`'s x on a drawn timeline: `n` pitches in from the margin. */
export const tickX = (n: bigint, fit: DrawnFit): number => CHART_PAD + Number(n) * fit.tickPx;
/** The base ticks of the hyperperiod where a chart row is due: `Φ₀`, `Φ₀ + D₀`, and on. */
export function dueTicks(row: ChartRow, { baseTicks }: Hyperperiod): bigint[] {
  const out: bigint[] = [];
  for (let n = BigInt(row.phi); n < baseTicks; n += BigInt(row.D)) out.push(n);
  return out;
}

// --- the pane's timing table (§4.5) ---------------------------------------------

/** One row of the table, a pair of §4.1: its head, its period and phase cells, its unit. */
export interface PairRow {
  pair: "scope" | "anchor" | "base grid" | "seconds";
  /** The scope's or the anchor's name: `fast/outer`, `the root`, `A₂ (fast)`; empty on the last two. */
  name: string;
  /** The anchor's declaring key and scope, its name's tooltip (`anchorTitle`). */
  nameTitle?: string;
  period: string;
  phase: string;
  /** `ticks of fast/outer`, `ticks of A₂`, `base ticks`; empty on seconds. */
  unit: string;
}
export interface TimingTable {
  rows: PairRow[];
}

/** Each row's tooltip: its pair and unit, §4.1's table. */
export const PAIR_TITLES: Record<PairRow["pair"], string> = {
  scope: "Its rate scope: Dₛ and Φₛ in ticks of the enclosing scope, as declared",
  anchor: "Its anchor: Dₐ and Φₐ in ticks of the anchor",
  "base grid": "The base grid: D₀ and Φ₀ in base ticks, the deployment's",
  seconds: "Seconds: Δt and τ",
};

/** The nearest strict ancestor with a scope row, by the tree's parent rule, with its timing; the root at `(1, 0)` on `A₀`. */
function enclosingScope(model: Model, path: string): { path: string; timing: Timing } {
  const s = model.structure!, tree = model.tree!;
  for (let p = tree.parent.get(path); p !== undefined; p = tree.parent.get(p)) {
    const x = s.scopes.find((y) => y.path === p);
    if (x) return { path: p, timing: x.timing };
  }
  return { path: "", timing: { anchor: 0, D: 1, phi: 0 } };
}

function tableOf(model: Model, path: string, t: Timing, counts?: { D: number; phi: number }): TimingTable {
  const s = model.structure!, bound = boundOf(model);
  const enc = enclosingScope(model, path);
  const rows: PairRow[] = [];
  // an anchor other than the scope's is the component's own `Absolute` entry, which has no `(Dₛ, Φₛ)`
  if (t.anchor === enc.timing.anchor) {
    const D = t.D / enc.timing.D, phi = (t.phi - enc.timing.phi) / enc.timing.D;
    rows.push({ pair: "scope", name: scopeName(enc.path), period: `Dₛ = ${D}`, phase: `Φₛ = ${phi}`, unit: enc.path === "" ? "base ticks" : `ticks of ${enc.path}` });
  }
  rows.push({ pair: "anchor", name: anchorLabel(s, t.anchor), nameTitle: anchorTitle(s, t.anchor), period: `Dₐ = ${t.D}`, phase: `Φₐ = ${t.phi}`, unit: t.anchor === 0 ? "base ticks" : `ticks of ${anchorName(t.anchor)}` });
  if (bound && counts) rows.push({ pair: "base grid", name: "", period: `D₀ = ${counts.D}`, phase: `Φ₀ = ${counts.phi}`, unit: "base ticks" });
  const pair = secondsPair(s, t, bound, counts);
  rows.push({ pair: "seconds", name: "", period: `Δt = ${pair.dt}`, phase: `τ = ${pair.tau}`, unit: "" });
  return { rows };
}

/** A discrete primitive's timing table; undefined for any other node. */
export function timingTable(model: Model, path: string): TimingTable | undefined {
  const n = model.tree?.byPath.get(path);
  if (n?.class !== "primitive" || n.tier !== "discrete") return undefined;
  return tableOf(model, path, n.timing, scheduleRows(model).get(path));
}

/**
 * A rate scope's timing table, by the same derivation, from the assembly's one scope row; undefined for any other node
 * and in a model with no discrete primitive.
 */
export function scopeTimingTable(model: Model, path: string): TimingTable | undefined {
  if (!hasDiscrete(model)) return undefined;
  const x = model.structure?.scopes.find((y) => y.path === path);
  return x && tableOf(model, path, x.timing, scopeRowOf(model, path, x.key));
}

/** A rate link as `show` spells it: `outer = Relative(2, 1)`, `fast = Absolute(1//50, 0//1)`. */
export const linkText = (link: RateLink): string =>
  "D" in link ? `${link.key} = Relative(${link.D}, ${link.phi})` : `${link.key} = Absolute(${julia(fromRational(link.dt))}, ${julia(fromRational(link.tau))})`;

/** The chain line under a primitive's timing table, outermost first (ruling 2): one call the drawing can drop. */
export function chainLine(model: Model, path: string): string | undefined {
  const n = model.tree?.byPath.get(path);
  return n?.class === "primitive" && n.rates.length ? n.rates.map(linkText).join(" → ") : undefined;
}

// --- the legend's line (§3.11) -----------------------------------------------------

export interface LegendText {
  /** The line's pair: a deployment's `D₀ 2` and `Φ₀ 1`, as its chart row's label; a build's `Δt`, bare, and `τ 0`. */
  period: string;
  phase: string;
  /** `Δt_base`, `2·Δt_base`, `1/50 s`; a deployment's concrete. A build's is its `period`. */
  dt: string;
  /** The bare anchor, `A₂`: two triples can land on one pair. */
  anchor: string;
  /** The tooltip: the anchor's key and declaring scope, `Dₐ` and `Φₐ`, a deployment's `τ`. */
  title: string;
}

/** A triple's `(D₀, Φ₀)`, a deployment's: the law's base-tick line; undefined for a build. */
export function basePair(model: Model, [anchor, D, phi]: Triple): { D: number; phi: number } | undefined {
  const A = boundOf(model)?.anchors[anchor];
  return A && { D: D * A.D, phi: A.phi + phi * A.D };
}
const pairText = (c: { D: number; phi: number }): [string, string] => [`D₀ ${c.D}`, `Φ₀ ${c.phi}`];

export function legendText(model: Model, t: Triple): LegendText {
  const s = model.structure!, counts = basePair(model, t);
  const [anchor, D, phi] = t;
  const { dt, tau } = secondsPair(s, { anchor, D, phi }, boundOf(model), counts);
  const [period, phase] = counts ? pairText(counts) : [dt, `τ ${tau}`];
  return {
    period, phase, dt, anchor: anchorName(anchor),
    title: `${anchorTitle(s, anchor)}; Dₐ ${D} · Φₐ ${phi}${counts ? ` · τ ${tau}` : ""}`,
  };
}
