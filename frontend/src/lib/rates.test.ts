import { describe, expect, it } from "vitest";
import { fixtureModel } from "./fixtures";
import { levelOf } from "./level";
import type { Model } from "./model";
import type { PrimitiveFace, StructureSection } from "./descriptor";
import { buildResolution } from "./resolve";
import { buildTree } from "./tree";
import { blockTriple, clockCount, clocksBeneath, CONTINUOUS, fromRootInput, legend, mixed, ratePill, stepsOf, tripleKey, tripleOrder, wireTriple, type Triple } from "./rates";
import { legendText } from "./timing";

const cl = fixtureModel("flight_modes");
const rates = fixtureModel("rates");
/** A level's legend lines as the canvas prints them: the step and the pair with the anchor, or the continuous line's word. */
const line = (m: Model, t: Triple) => {
  const { period, phase, anchor } = legendText(m, t);
  return `${period} · ${phase} ${anchor}`;
};
const texts = (m: Model, level: string) => legend(m, level).map((l) => [l.step, l.triple ? line(m, l.triple) : CONTINUOUS]);
/** flight_modes's three lines on the base grid, by D: 1, 4 and 20. */
const BASE = ["Δt_base · τ 0 A₀", "4·Δt_base · τ 0 A₀", "20·Δt_base · τ 0 A₀"];
const step = (m: Model, path: string) => stepsOf(m).get(tripleKey(blockTriple(m, path)!));
const wire = (m: Model, level: string, id: string) => levelOf(m.tree!, m.resolution!, level).wires.find((w) => w.id === id)!;

describe("tripleOrder", () => {
  it("orders flight_modes's three triples on the base grid by period, D 1, 4 and 20", () => {
    expect(tripleOrder(cl)).toEqual<Triple[]>([[0, 1, 0], [0, 4, 0], [0, 20, 0]]);
  });

  it("orders large's 43 triples by anchor, anchors 9 and 10 the first extras", () => {
    const order = tripleOrder(fixtureModel("large"));
    expect(order).toHaveLength(43);
    expect(order.slice(8, 10)).toEqual<Triple[]>([[9, 1, 0], [10, 1, 0]]);
  });

  it("sorts rates' triples by period: anchor 1, anchor 1 × 2, then anchor 2 at 1/10 s", () => {
    expect(tripleOrder(rates)).toEqual([[1, 1, 0], [1, 2, 0], [2, 1, 0]]);
  });

  it("sorts library's period before the anchor index: anchor 2 at 1/50 s before anchor 1 at 1/10 s", () => {
    const lib = fixtureModel("library");
    expect(tripleOrder(lib)).toEqual([[0, 1, 0], [0, 2, 0], [0, 2, 1], [2, 1, 0], [1, 1, 0]]);
    expect(texts(lib, "")).toEqual([
      [undefined, "continuous"], [0, "Δt_base · τ 0 A₀"], [1, "2·Δt_base · τ 0 A₀"], [2, "2·Δt_base · τ Δt_base A₀"], [3, "1/50 s · τ 0 A₂"],
      [4, "1/10 s · τ 0 A₁"],
    ]);
  });

  it("compares exact periods: anchors' A₁ = 1/10 s at Dₐ 3 ties A₂ = 3/10 s at Dₐ 1, and the tie goes by anchor index", () => {
    expect(tripleOrder(fixtureModel("anchors"))).toEqual([[4, 1, 0], [3, 2, 1], [1, 1, 0], [1, 3, 0], [2, 1, 0]]);
  });

  it("keeps the build's palette order under a deployment: each deployment's steps are its build's (§3.10)", () => {
    for (const f of ["flight_modes", "library", "rates", "timing"]) expect([...stepsOf(fixtureModel(`${f}_deployment`))], f).toEqual([...stepsOf(fixtureModel(f))]);
  });

  it("gives kinds one triple, the base grid, with any at step 0; aircraft and containers none", () => {
    const k = fixtureModel("kinds");
    expect(tripleOrder(k)).toEqual([[0, 1, 0]]);
    expect(step(k, "any")).toBe(0);
    expect(texts(k, "")).toEqual([[undefined, "continuous"], [0, "Δt_base · τ 0 A₀"]]);
    expect(tripleOrder(fixtureModel("aircraft"))).toEqual([]);
    expect(tripleOrder(fixtureModel("containers"))).toEqual([]);
  });
});

describe("blockTriple and the badge", () => {
  it("gives a flight_modes assembly the one triple its primitives share, none when they tick on several, and counts the clocks on each", () => {
    for (const p of ["sensing/imu", "tracker", "actuators"]) expect(blockTriple(cl, p), p).toEqual([0, 1, 0]);
    expect(blockTriple(cl, "sensing/ins")).toEqual([0, 4, 0]);
    expect(blockTriple(cl, "selection")).toEqual([0, 20, 0]);
    for (const a of ["sensing", "cascade"]) {
      expect(blockTriple(cl, a), a).toBeUndefined();
      expect(mixed(cl, a), a).toBe(true);
    }
    for (const p of ["sensing/imu", "tracker", "selection", "actuators", "plant"]) expect(mixed(cl, p), p).toBe(false);
    expect(["sensing", "cascade", "tracker", "selection", "actuators"].map((p) => [p, clockCount(cl, p)]))
      .toEqual([["sensing", 3], ["cascade", 3], ["tracker", 1], ["selection", 1], ["actuators", 1]]);
    expect(clocksBeneath(cl, "sensing")).toEqual([[0, 1, 0], [0, 4, 0], [0, 20, 0]]);
    expect(blockTriple(cl, "plant")).toBeUndefined();
  });

  it("counts clocks that share a D on different anchors or phases apart, pinned at the root since no assembly below a root has them", () => {
    expect(["anchors", "timing", "events_deployment"].map((f) => clockCount(fixtureModel(f), ""))).toEqual([5, 5, 2]);
    expect(mixed(fixtureModel("events_deployment"), "")).toBe(true);
  });

  it("reads flight_modes's root legend as the continuous line, then the three base-grid lines its blocks and wires carry", () => {
    expect(legend(cl, "")[1]).toEqual({ key: "0,1,0", triple: [0, 1, 0], step: 0 });
    expect(legendText(cl, [0, 4, 0])).toEqual({ period: "4·Δt_base", phase: "τ 0", dt: "4·Δt_base", anchor: "A₀", title: "the base grid; Dₐ 4 · Φₐ 0" });
    expect(texts(cl, "")).toEqual([[undefined, "continuous"], ...BASE.map((l, i) => [i, l])]);
  });

  it("lists cascade's controllers on all three lines, after the continuous one its wires carry", () => {
    expect(texts(cl, "cascade")).toEqual([[undefined, "continuous"], ...BASE.map((l, i) => [i, l])]);
  });

  it("colors selection's latch and V_ctl's wire into select_δt at step 2 and to_elevator's into select_δe continuous, no line for another rate; actuators' limiters both step 0", () => {
    expect(texts(cl, "selection")).toEqual([[undefined, "continuous"], [2, BASE[2]]]);
    expect(step(cl, "selection/latch")).toBe(2);
    expect(wireTriple(cl, "selection", wire(cl, "selection", "selection/select_δt|in|CASCADE"))).toEqual([0, 20, 0]);
    expect(wireTriple(cl, "selection", wire(cl, "selection", "selection/select_δe|in|CASCADE"))).toBeUndefined();
    expect([step(cl, "actuators/δe_limiter"), step(cl, "actuators/δt_limiter")]).toEqual([0, 0]);
    expect(blockTriple(cl, "actuators/δe_lag")).toBeUndefined();
  });

  it("leaves rates' fast without a triple and counts two clocks, slow on its primitive's with one, their wires giving each level its lines", () => {
    expect(texts(rates, "")).toEqual([[undefined, "continuous"], [0, "1/50 s · τ 0 A₁"], [1, "1/25 s · τ 0 A₁"], [2, "1/10 s · τ 0 A₂"]]);
    expect(legendText(rates, legend(rates, "")[1].triple!).title).toBe("fast at the root; Dₐ 1 · Φₐ 0");
    expect([blockTriple(rates, "fast"), mixed(rates, "fast"), clockCount(rates, "fast")]).toEqual([undefined, true, 2]);
    expect([blockTriple(rates, "slow"), mixed(rates, "slow"), clockCount(rates, "slow")]).toEqual([[2, 1, 0], false, 1]);
    expect(texts(rates, "fast")).toEqual([[undefined, "continuous"], [0, "1/50 s · τ 0 A₁"], [1, "1/25 s · τ 0 A₁"]]);
    expect(texts(rates, "fast/outer")).toEqual([[undefined, "continuous"], [1, "1/25 s · τ 0 A₁"]]);
  });

  it("reads no scopes row: fast's row names its inner clock, slow's a clock its primitive does not tick on", () => {
    expect(rates.structure!.scopes.find((s) => s.path === "fast")!.timing).toEqual({ anchor: 1, D: 1, phi: 0 });
    const scopes = rates.structure!.scopes.map((s) => (s.path === "slow" ? { ...s, timing: { anchor: 1, D: 1, phi: 0 } } : s));
    const m = { ...rates, structure: { ...rates.structure!, scopes } } as Model;
    expect([blockTriple(m, "fast"), blockTriple(m, "slow")]).toEqual([undefined, [2, 1, 0]]);
  });
});

describe("the continuous line", () => {
  const f = (name: string): PrimitiveFace => ({ name, type: "Float64", kind: { kind: "float" }, pinned: false });
  const id = { type: "T", signature: "T", parameters: [] };
  /** An inline model: the root input `x` into a discrete primitive `D`, and `D` into the root output `y`; `C` a continuous primitive when asked. */
  function inline(withContinuous: boolean): Model {
    const structure: StructureSection = {
      nodes: [
        { ...id, path: "", class: "assembly", inputs: [{ name: "x" }], outputs: [{ name: "y" }],
          wires: [{ from: { path: "", port: "x" }, to: { path: "D", port: "u" } }, { from: { path: "D", port: "v" }, to: { path: "", port: "y" } }] },
        { ...id, path: "D", field: "D", class: "primitive", tier: "discrete", timing: { anchor: 0, D: 1, phi: 0 }, rates: [], inputs: [{ ...f("u"), no_feedthrough: false }], outputs: [f("v")] },
        ...(withContinuous ? [{ ...id, path: "C", field: "C", class: "primitive" as const, tier: "continuous" as const, timing: { anchor: 0, D: 1, phi: 0 }, rates: [], inputs: [], outputs: [] }] : []),
      ],
      root_inputs: [{ ...f("x"), pinned_by: [] }], anchors: [], scopes: [], grid: { pool: [], primes: [] }, types: [],
    };
    const tree = buildTree(structure);
    return { tree, structure, resolution: buildResolution(tree, structure), descriptor: { kind: "build" } } as Model;
  }
  /** An inline model: the root input `x` into an assembly `A` of the discrete primitives `D1` and `D2` on two clocks, `A` into the root output `y`. */
  function mixedOnly(): Model {
    const primitive = (name: string, D: number) =>
      ({ ...id, path: `A/${name}`, field: name, class: "primitive" as const, tier: "discrete" as const, timing: { anchor: 0, D, phi: 0 }, rates: [], inputs: [{ ...f("u"), no_feedthrough: false }], outputs: [f("v")] });
    const structure: StructureSection = {
      nodes: [
        { ...id, path: "", class: "assembly", inputs: [{ name: "x" }], outputs: [{ name: "y" }],
          wires: [{ from: { path: "", port: "x" }, to: { path: "A", port: "x" } }, { from: { path: "A", port: "y" }, to: { path: "", port: "y" } }] },
        { ...id, path: "A", field: "A", class: "assembly", inputs: [{ name: "x" }], outputs: [{ name: "y" }],
          wires: [{ from: { path: "A", port: "x" }, to: { path: "A/D1", port: "u" } }, { from: { path: "A/D1", port: "v" }, to: { path: "A/D2", port: "u" } },
            { from: { path: "A/D2", port: "v" }, to: { path: "A", port: "y" } }] },
        primitive("D1", 1), primitive("D2", 2),
      ],
      root_inputs: [{ ...f("x"), pinned_by: [] }], anchors: [], scopes: [], grid: { pool: [], primes: [] }, types: [],
    };
    const tree = buildTree(structure);
    return { tree, structure, resolution: buildResolution(tree, structure), descriptor: { kind: "build" } } as Model;
  }

  it("is absent when every block has a triple and every other wire leaves a root input", () => {
    expect(texts(inline(false), "")).toEqual([[0, "Δt_base · τ 0 A₀"]]);
  });

  it("is absent when the one block without a triple is a mixed assembly, which takes the assembly gray", () => {
    const m = mixedOnly();
    expect([blockTriple(m, "A"), mixed(m, "A")]).toEqual([undefined, true]);
    expect(texts(m, "")).toEqual([[1, "2·Δt_base · τ 0 A₀"]]);
  });

  it("comes first on a deployment too, its lines then by D₀ and Φ₀, ties in palette order, the steps the build's (§3.11)", () => {
    expect(texts(fixtureModel("library_deployment"), "")).toEqual([
      [undefined, "continuous"], [0, "D₀ 1 · Φ₀ 0 A₀"], [1, "D₀ 2 · Φ₀ 0 A₀"], [3, "D₀ 2 · Φ₀ 0 A₂"], [2, "D₀ 2 · Φ₀ 1 A₀"], [4, "D₀ 10 · Φ₀ 0 A₁"],
    ]);
    expect(texts(fixtureModel("library"), "").map((l) => l[0])).toEqual([undefined, 0, 1, 2, 3, 4]);
  });

  it("comes first, unnumbered, for a continuous primitive on the level", () => {
    expect(legend(inline(true), "")[0]).toEqual({ key: CONTINUOUS });
    expect(texts(inline(true), "")).toEqual([[undefined, "continuous"], [0, "Δt_base · τ 0 A₀"]]);
  });

  it("comes from a continuous producer's wires alone on rates' fast, fast/outer and slow, which draw no continuous block", () => {
    for (const lv of ["fast", "fast/outer", "slow"]) {
      expect(rates.tree!.children.get(lv)!.every((c) => blockTriple(rates, c)), lv).toBe(true);
      expect(legend(rates, lv)[0].key, lv).toBe(CONTINUOUS);
    }
  });

  it("shows on every level of flight_modes, as the oracle reads it, and on a primitive root", () => {
    for (const lv of ["", "sensing", "cascade", "tracker", "selection", "actuators"]) expect(legend(cl, lv)[0].key, lv).toBe(CONTINUOUS);
    expect(texts(fixtureModel("primitive"), "")).toEqual([[undefined, "continuous"]]);
  });
});

describe("wireTriple", () => {
  it("gives flight_modes's root wire into sensing from plant, continuous, no triple", () => {
    const w = wire(cl, "", "sensing|in|h");
    expect([wireTriple(cl, "", w), fromRootInput(cl, "", w)]).toEqual([undefined, false]);
  });

  it("gives cascade's wire out of h_ctl its D 20 on the base grid", () => {
    expect(wireTriple(cl, "cascade", wire(cl, "cascade", "cascade/θ_ctl|in|r"))).toEqual([0, 20, 0]);
  });

  it("gives a root input's wire no triple and marks it from a root input", () => {
    const w = wire(cl, "", "cascade|in|V_ref");
    expect([wireTriple(cl, "", w), fromRootInput(cl, "", w)]).toEqual([undefined, true]);
  });
});

describe("ratePill", () => {
  it("rates: an assembly's clock count, one clock or multi-rate; a continuous primitive none; large: an extra's legend number past the eight colors; approach_deployment: vehicle's three clocks", () => {
    const r = fixtureModel("rates");
    expect(ratePill(r, "fast")).toEqual({ text: "2 clocks", title: "Multi-rate: the discrete primitives inside tick on 2 clocks; open it to see which." });
    expect(ratePill(r, "slow")).toEqual({ text: "1 clock", title: "Every discrete primitive inside ticks on this one clock." });
    expect(ratePill(r, "src")).toBeUndefined();
    expect(ratePill(fixtureModel("large"), "b022")).toEqual({ text: "#9", title: "Rate 9 of the legend, past the palette's 8 colors." });
    expect(ratePill(fixtureModel("approach_deployment"), "vehicle")?.text).toBe("3 clocks");
  });
});
