import { describe, expect, it } from "vitest";
import { orderBadge, orderGroups, pinCause, ranges, rootInputRows, rowTarget } from "./analysis";
import { fixtureModel } from "./fixtures";
import type { Model } from "./model";
import type { Face } from "./resolve";

// Counts from the oracles over the committed fixtures: `scratchpad/oracle/analysis.py`, and `stage2.py` for the two
// groups and the badges (design/increments/20261204_pin_956242b/probes/, the edges from the core's own `_feedthrough`).
const cl = fixtureModel("flight_modes");
const rates = fixtureModel("rates");
const lib = fixtureModel("library");
const prim = fixtureModel("primitive");
const text = (f: Face) => `${f.path}/${f.port}`;
const groups = (m: Model) => orderGroups(m)!;
/** The group sizes: the order, the first group, the second, and the paths in both. */
const sizes = (m: Model) => {
  const g = groups(m), one = new Set(g.stage1.map((r) => r.path));
  return [m.outputs!.order.length, g.stage1.length, g.stage2.length, g.stage2.filter((r) => one.has(r.path)).length];
};

describe("orderGroups", () => {
  it("splits flight_modes's 33 into 16 with a stage 1 port and 22 with a stage 2 port, 5 in both, in outputs.order's order", () => {
    expect(sizes(cl)).toEqual([33, 16, 22, 5]);
    const g = groups(cl);
    const order = cl.outputs!.order;
    for (const rows of [g.stage1, g.stage2]) {
      const at = rows.map((r) => order.indexOf(r.path));
      expect(at).toEqual([...at].sort((a, b) => a - b));
    }
    expect(g.stage1[0]).toEqual({ kind: "order", stage: 1, path: "plant", ports: ["V", "γ", "θ", "q", "h", "α"] });
  });

  it("numbers flight_modes's second group from 1 in outputs.order's order", () => {
    const g = groups(cl);
    expect(g.stage2.map((r) => r.path)).toEqual([
      "sensing/imu/q_meas", "sensing/ins/θ_meas", "sensing/ins/γ_meas", "sensing/air_data/h_meas", "sensing/air_data/V_meas",
      "tracker/z_ref_pack", "selection/cascade_engaged", "selection/tracker_engaged", "cascade/h_ctl", "tracker/z_pack",
      "cascade/V_ctl", "tracker/x_pack", "tracker/engaged_pair", "cascade/θ_ctl", "tracker/lqr", "cascade/q_ctl",
      "tracker/u_unpack", "selection/select_δt", "selection/select_δe", "actuators/δt_limiter", "tracker/track_pack", "actuators/δe_limiter",
    ]);
    expect(g.stage2.map((r) => r.position)).toEqual(Array.from({ length: 22 }, (_, i) => i + 1));
  });

  it("shows a row in both groups with that group's ports alone: h_ctl's saturated first, its u and u_raw at 9", () => {
    const g = groups(cl);
    expect(g.stage1.find((r) => r.path === "cascade/h_ctl")).toEqual({ kind: "order", stage: 1, path: "cascade/h_ctl", ports: ["saturated"] });
    expect(g.stage2.find((r) => r.path === "cascade/h_ctl")).toMatchObject({ position: 9, ports: ["u", "u_raw"] });
  });

  it("puts flight_modes's 25 feedthrough edges under their consumers' stage 2 rows, two under the tracker's at 15, θ_ctl's marked faces adding none", () => {
    const rows = groups(cl).stage2;
    expect(rows.flatMap((r) => r.edges)).toHaveLength(25);
    const tracker = rows.find((r) => r.path === "tracker/lqr")!;
    expect([tracker.position, tracker.edges.length]).toEqual([15, 2]);
    expect(rows[13].edges.map((e) => [text(e.from), text(e.to)])).toEqual([
      ["cascade/h_ctl/u", "cascade/θ_ctl/r"], ["sensing/ins/θ_meas/y", "cascade/θ_ctl/y"],
    ]);
    // every edge ends at its row's primitive, in feedthroughEdges' order
    for (const r of rows) for (const e of r.edges) expect(e.to.path).toBe(r.path);
    expect(rows.flatMap((r) => r.edges).map((e) => [e.from, e.to])).toEqual(cl.feedthrough!.map((e) => [e.from, e.to]));
    // a first-group row carries no edges
    for (const r of groups(cl).stage1) expect(r).not.toHaveProperty("edges");
  });

  it("gives library 41 as 25 and 18 with 2 in both and its 14 edges, two under d_lqr and lqr at 12 and 13, their marked z adding none, three under switch at 16", () => {
    expect(sizes(lib)).toEqual([41, 25, 18, 2]);
    const rows = groups(lib).stage2;
    expect(rows.flatMap((r) => r.edges)).toHaveLength(14);
    expect([12, 13, 16].map((p) => [rows[p - 1].path, rows[p - 1].edges.length])).toEqual([["d_lqr", 2], ["lqr", 2], ["switch", 3]]);
  });

  it("gives rates 4 as 1 and 3, containers 6 as 0 and 6, large 160 as 160 and 0, primitive's root in both", () => {
    expect(sizes(rates)).toEqual([4, 1, 3, 0]);
    expect(groups(rates).stage2.map((r) => [r.position, r.path])).toEqual([[1, "fast/inner"], [2, "fast/outer/hold"], [3, "slow/hold"]]);
    expect(sizes(fixtureModel("containers"))).toEqual([6, 0, 6, 0]);
    expect(sizes(fixtureModel("large"))).toEqual([160, 160, 0, 0]);
    expect(groups(prim)).toEqual({
      stage1: [{ kind: "order", stage: 1, path: "", ports: ["y"] }],
      stage2: [{ kind: "order", stage: 2, position: 1, path: "", ports: ["power"], edges: [] }],
    });
  });

  it("leaves a primitive with no output port out of both groups and out of the numbering: anchors' sink, first in the order", () => {
    const m = fixtureModel("anchors");
    expect(m.outputs!.order[0]).toBe("sink");
    expect(sizes(m)).toEqual([6, 0, 5, 0]);
    expect(groups(m).stage2.map((r) => [r.path, r.position])).toEqual([
      ["staggered/once", 1], ["staggered/thrice", 2], ["tenths", 3], ["fast/outer/hold", 4], ["big", 5],
    ]);
    expect(orderBadge(m, "sink")).toBeUndefined();
    expect(orderBadge(m, "staggered")).toBe("1–2");
  });

  it("gives a model without outputs no groups", () => {
    expect(orderGroups(fixtureModel("failure_cycle"))).toBeUndefined();
  });
});

describe("orderBadge", () => {
  it("reads runs with an en dash: 3–5, 8; a run of two 2–3; a single 3", () => {
    expect(ranges([8, 3, 4, 5])).toBe("3–5, 8");
    expect(ranges([2, 3])).toBe("2–3");
    expect(ranges([3])).toBe("3");
  });

  it("badges flight_modes's root assemblies by their stage 2 primitives' positions, and plant, with stage 1 alone, not at all", () => {
    expect(Object.fromEntries(["sensing", "cascade", "tracker", "selection", "actuators", "plant"].map((p) => [p, orderBadge(cl, p)]))).toEqual({
      sensing: "1–5", cascade: "9, 11, 14, 16", tracker: "6, 10, 12–13, 15, 17, 21", selection: "7–8, 18–19", actuators: "20, 22", plant: undefined,
    });
  });

  it("badges cascade's primitives by their own positions and free, with stage 1 alone, not at all", () => {
    expect(Object.fromEntries(["V_ctl", "h_ctl", "θ_ctl", "q_ctl", "free"].map((p) => [p, orderBadge(cl, `cascade/${p}`)]))).toEqual({
      V_ctl: "11", h_ctl: "9", θ_ctl: "14", q_ctl: "16", free: undefined,
    });
  });

  it("badges rates' nested assemblies and none on src, primitive's root, and nothing in large", () => {
    expect(["fast", "fast/outer", "slow", "src"].map((p) => orderBadge(rates, p))).toEqual(["1–2", "2", "3", undefined]);
    expect(orderBadge(prim, "")).toBe("1");
    const large = fixtureModel("large");
    for (const n of large.structure!.nodes) expect(orderBadge(large, n.path), n.path).toBeUndefined();
  });

  it("gives no badge in a model without outputs", () => {
    const fc = fixtureModel("failure_cycle");
    for (const n of fc.structure!.nodes) expect(orderBadge(fc, n.path), n.path).toBeUndefined();
  });
});

describe("rootInputRows", () => {
  it("lists flight_modes's five with their kind phrases and terminal consumers", () => {
    const rows = rootInputRows(cl);
    expect(rows.map((r) => [r.name, r.type, r.phrase, r.consumers.length])).toEqual([
      ["h_ref", "Float64", "float", 2], ["V_ref", "Float64", "float", 2], ["δe_pilot", "Float64", "float", 1], ["δt_pilot", "Float64", "float", 1],
      ["mode", "RedstoneExamples.FlightMode", "enum {MANUAL, CASCADE, TRACKER}", 1],
    ]);
    expect(rows[0].consumers.map(text)).toEqual(["cascade/h_ctl/r", "tracker/z_ref_pack/h"]);
    expect(rows[4].consumers.map(text)).toEqual(["selection/latch/u"]);
  });

  it("gives kinds none and primitive two on its primitive, which consume nothing beyond it", () => {
    expect(rootInputRows(fixtureModel("kinds"))).toEqual([]);
    expect(rootInputRows(prim).map((r) => [r.name, r.consumers])).toEqual([["u", []], ["d", []]]);
  });
  // deployment_overlay.md answer 14, from the oracle's root inputs
  it("flight_modes: h_ref and V_ref pinned by tier through their PID consumers, the LQR's not pinning; mode not pinned", () => {
    const rows = rootInputRows(cl);
    expect(rows.map((r) => [r.name, r.pinned])).toEqual([["h_ref", true], ["V_ref", true], ["δe_pilot", false], ["δt_pilot", false], ["mode", false]]);
    expect(rows[0].consumers.map((c) => [text(c), pinCause(rows[0], c)])).toEqual([
      ["cascade/h_ctl/r", "tier"], ["tracker/z_ref_pack/h", undefined],
    ]);
    expect(rows[4].pins).toEqual([]);
  });

  it("timing: u pinned by tier through five consumers, ref by declaration through its Pinned entry", () => {
    const [u, ref] = rootInputRows(fixtureModel("timing"));
    expect(u.consumers.map((c) => pinCause(u, c))).toEqual(["tier", "tier", "tier", "tier", "tier"]);
    expect(ref.consumers.map((c) => [text(c), pinCause(ref, c)])).toEqual([["frozen/in", "declaration"]]);
  });

  it("a primitive root's own input pins with its tier's cause though it lists no consumer: discrete_root_deployment", () => {
    const [input] = rootInputRows(fixtureModel("discrete_root_deployment"));
    expect([input.name, input.pinned, input.consumers, input.pins]).toEqual(["in", true, [], [{ path: "", port: "in", cause: "tier" }]]);
  });
});

describe("rowTarget", () => {
  it("selects each row kind's element on its level, as a tree click does", () => {
    const g = groups(cl);
    expect(rowTarget(cl, g.stage2[21])).toEqual({ level: "actuators", target: { kind: "block", id: "actuators/δe_limiter" } });
    expect(rowTarget(cl, g.stage1[0])).toEqual({ level: "", target: { kind: "block", id: "plant" } });
    expect(rowTarget(cl, g.stage2[13].edges[0])).toEqual({ level: "cascade", target: { kind: "port", id: "cascade/θ_ctl|in|r" } });
    expect(rowTarget(cl, rootInputRows(cl)[0])).toEqual({ level: "", target: { kind: "block", id: "⟨in⟩h_ref" } });
    expect(rowTarget(cl, { kind: "anchor" })).toBeUndefined();
    expect(rowTarget(cl, { kind: "anchor", scope: "sensing" })).toEqual({ level: "", target: { kind: "block", id: "sensing" } });
    expect(rowTarget(rates, { kind: "anchor", scope: "" })).toBeUndefined();
    expect(rowTarget(rates, { kind: "scope", path: "fast/outer" })).toEqual({ level: "fast", target: { kind: "block", id: "fast/outer" } });
    expect(rowTarget(rates, { kind: "scope", path: "" })).toBeUndefined();
    expect(rowTarget(cl, { kind: "component", path: "sensing/imu/q_noise" })).toEqual({ level: "sensing/imu", target: { kind: "block", id: "sensing/imu/q_noise" } });
  });

  it("selects a primitive root on the root level, and its root input's tag there", () => {
    expect(rowTarget(prim, groups(prim).stage1[0])).toEqual({ level: "", target: { kind: "block", id: "" } });
    expect(rowTarget(prim, groups(prim).stage2[0])).toEqual({ level: "", target: { kind: "block", id: "" } });
    expect(rowTarget(prim, rootInputRows(prim)[0])).toEqual({ level: "", target: { kind: "block", id: "⟨in⟩u" } });
  });
});

describe("a structureless model", () => {
  it("gives every function its empty result", () => {
    const m = fixtureModel("failure_structure");
    expect(orderGroups(m)).toBeUndefined();
    expect(rootInputRows(m)).toEqual([]);
    expect(orderBadge(m, "")).toBeUndefined();
    expect(rowTarget(m, { kind: "order", stage: 2, position: 1, path: "", ports: [], edges: [] })).toBeUndefined();
  });
});
