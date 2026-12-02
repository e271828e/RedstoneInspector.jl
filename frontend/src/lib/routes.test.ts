// Face routes from the oracle (`overlay.py`'s `routes`, brief 7's scratchpad, over the committed fixtures).
import { describe, expect, it } from "vitest";
import { fixtureModel } from "./fixtures";
import type { Face } from "./resolve";
import { originOf, rekeyRoute, routeDrawing, routeLevels, routeLit, routeOf, routeStatus, type Traced } from "./routes";

const sorted = (s: Iterable<string>) => [...s].sort();
const face = (path: string, side: "in" | "out", port: string): Face => ({ path, side, port });
function traced(name: string, origin: Face): Traced {
  const r = routeOf(fixtureModel(name), origin);
  if (!r) throw new Error("no route");
  return r;
}
/** A level's drawing with its sets sorted, for `toEqual`. */
/** The tree's route marks, sorted by path. */
const marks = (name: string, r: Traced) => Object.fromEntries([...routeLevels(fixtureModel(name).tree!, r)].sort());
const drawing = (name: string, r: Traced, level: string) => {
  const d = routeDrawing(fixtureModel(name), r, level);
  return { wires: sorted(d.wires), entered: sorted(d.entered), pins: sorted(d.pins), terminals: sorted(d.terminals), origin: d.origin };
};

describe("originOf", () => {
  const m = fixtureModel("flight_modes");
  it("a pin's and a port's own face, a wire's producer face, none for a block or a folder", () => {
    expect(originOf(m, { level: "", target: { kind: "block", id: "⟨in⟩h_ref" } })).toEqual(face("", "in", "h_ref"));
    expect(originOf(m, { level: "", target: { kind: "port", id: "⟨in⟩h_ref|out|h_ref" } })).toEqual(face("", "in", "h_ref"));
    expect(originOf(m, { level: "", target: { kind: "port", id: "plant|out|V" } })).toEqual(face("plant", "out", "V"));
    expect(originOf(m, { level: "cascade", target: { kind: "block", id: "⟨in⟩h_ref" } })).toEqual(face("cascade", "in", "h_ref"));
    expect(originOf(m, { level: "", target: { kind: "wire", id: "sensing|in|h" } })).toEqual(face("plant", "out", "h"));
    expect(originOf(m, { level: "", target: { kind: "block", id: "plant" } })).toBeUndefined();
    expect(originOf(m, undefined)).toBeUndefined();
  });
  it("a wire's route is its producer face's: sensing|in|h traces plant/h", () => {
    const o = originOf(m, { level: "", target: { kind: "wire", id: "sensing|in|h" } })!;
    expect(routeStatus(o, routeOf(m, o)!)).toMatch(/^tracing `plant\/h`: /);
  });
});

describe("flight_modes's routes", () => {
  it("h_ref: 2 consumers across 3 levels, both controllers entered, the tag the origin", () => {
    const r = traced("flight_modes", face("", "in", "h_ref"));
    expect(routeStatus(r.origin, r)).toBe("tracing `h_ref`: 2 consumers across 3 levels");
    expect(marks("flight_modes", r)).toEqual({ "": true, cascade: true, tracker: true });
    expect(drawing("flight_modes", r, "")).toEqual({
      wires: ["cascade|in|h_ref", "tracker|in|h_ref"], entered: ["cascade", "tracker"],
      pins: ["⟨in⟩h_ref"], terminals: ["⟨in⟩h_ref|out|h_ref"], origin: "⟨in⟩h_ref|out|h_ref",
    });
    expect(drawing("flight_modes", r, "cascade")).toEqual({
      wires: ["cascade/h_ctl|in|r"], entered: [], pins: ["⟨in⟩h_ref"], terminals: ["cascade/h_ctl|in|r"], origin: undefined,
    });
    expect(drawing("flight_modes", r, "tracker")).toEqual({
      wires: ["tracker/z_ref_pack|in|in1"], entered: [], pins: ["⟨in⟩h_ref"], terminals: ["tracker/z_ref_pack|in|in1"], origin: undefined,
    });
    expect(drawing("flight_modes", r, "sensing")).toEqual({ wires: [], entered: [], pins: [], terminals: [], origin: undefined });
  });
  it("mode: 1 consumer across 2 levels, the latch", () => {
    const r = traced("flight_modes", face("", "in", "mode"));
    expect(routeStatus(r.origin, r)).toBe("tracing `mode`: 1 consumer across 2 levels");
    expect(drawing("flight_modes", r, "selection").terminals).toEqual(["selection/latch|in|u"]);
  });
  it("selection/cascade_engaged/y: 4 consumers across 3 levels, selection and cascade entered at the root, out by selection's pin", () => {
    const r = traced("flight_modes", face("selection/cascade_engaged", "out", "y"));
    expect(routeStatus(r.origin, r)).toBe("tracing `selection/cascade_engaged/y`: 4 consumers across 3 levels");
    expect(marks("flight_modes", r)).toEqual({ "": true, cascade: true, selection: true });
    expect(drawing("flight_modes", r, "").entered).toEqual(["cascade", "selection"]);
    expect(drawing("flight_modes", r, "selection").pins).toEqual(["⟨out⟩cascade_engaged"]);
    expect(drawing("flight_modes", r, "cascade").terminals).toEqual([
      "cascade/V_ctl|in|engaged", "cascade/h_ctl|in|engaged", "cascade/q_ctl|in|engaged", "cascade/θ_ctl|in|engaged",
    ]);
  });
  it("plant/V: 1 consumer across 3 levels, the origin plant's port square", () => {
    const r = traced("flight_modes", face("plant", "out", "V"));
    expect(routeStatus(r.origin, r)).toBe("tracing `plant/V`: 1 consumer across 3 levels");
    expect(drawing("flight_modes", r, "")).toEqual({
      wires: ["sensing|in|V"], entered: ["sensing"], pins: [], terminals: ["plant|out|V"], origin: "plant|out|V",
    });
    expect(drawing("flight_modes", r, "sensing/air_data").terminals).toEqual(["sensing/air_data/V_meas|in|truth"]);
  });
  it("cascade/h_ctl/u: 1 consumer on 1 level, the root marked as its ancestor", () => {
    const r = traced("flight_modes", face("cascade/h_ctl", "out", "u"));
    expect(routeStatus(r.origin, r)).toBe("tracing `cascade/h_ctl/u`: 1 consumer across 1 level");
    expect(marks("flight_modes", r)).toEqual({ "": false, cascade: true });
  });
  it("a route traced from cascade's h_ref input is h_ref's, its origin that face's square on each level", () => {
    const r = traced("flight_modes", face("cascade", "in", "h_ref"));
    expect(routeStatus(r.origin, r)).toBe("tracing `cascade/h_ref`: 2 consumers across 3 levels");
    expect(drawing("flight_modes", r, "").origin).toBe("cascade|in|h_ref");
    expect(drawing("flight_modes", r, "").terminals).toEqual(["⟨in⟩h_ref|out|h_ref"]);
    expect(drawing("flight_modes", r, "cascade").origin).toBe("⟨in⟩h_ref|out|h_ref");
    expect(drawing("flight_modes", r, "tracker").origin).toBeUndefined();
  });
  it("lights the blocks and pins touched, the wires and the terminal ports", () => {
    const m = fixtureModel("flight_modes");
    const r = traced("flight_modes", face("", "in", "h_ref"));
    const lit = routeLit(m, r, "");
    expect(sorted(lit.blocks)).toEqual(["cascade", "tracker", "⟨in⟩h_ref"]);
    expect(sorted(lit.wires)).toEqual(["cascade|in|h_ref", "tracker|in|h_ref"]);
    expect(sorted(lit.ports)).toEqual(["⟨in⟩h_ref|out|h_ref"]);
    expect(sorted(routeLit(m, r, "cascade").blocks)).toEqual(["cascade/h_ctl", "⟨in⟩h_ref"]);
    const v = routeLit(m, traced("flight_modes", face("plant", "out", "V")), "");
    expect(sorted(v.blocks)).toEqual(["plant", "sensing"]);
  });
});

describe("rates' and the other fixtures' routes", () => {
  it("src/out: 3 consumers across 4 levels, fast and slow entered at the root, fast/outer at fast", () => {
    const r = traced("rates", face("src", "out", "out"));
    expect(routeStatus(r.origin, r)).toBe("tracing `src/out`: 3 consumers across 4 levels");
    expect(drawing("rates", r, "")).toEqual({
      wires: ["fast|in|in", "slow|in|in"], entered: ["fast", "slow"], pins: [], terminals: ["src|out|out"], origin: "src|out|out",
    });
    expect(drawing("rates", r, "fast")).toEqual({
      wires: ["fast/inner|in|in", "fast/outer|in|in"], entered: ["fast/outer"], pins: ["⟨in⟩in"], terminals: ["fast/inner|in|in"], origin: undefined,
    });
    expect(drawing("rates", r, "fast/outer").terminals).toEqual(["fast/outer/hold|in|in"]);
  });
  it("the root output outer: 1 consumer across 3 levels, the pins crossed", () => {
    const r = traced("rates", face("", "out", "outer"));
    expect(routeStatus(r.origin, r)).toBe("tracing `outer`: 1 consumer across 3 levels");
    expect(drawing("rates", r, "")).toEqual({
      wires: ["⟨out⟩outer|in|outer"], entered: ["fast"], pins: ["⟨out⟩outer"], terminals: ["⟨out⟩outer|in|outer"], origin: "⟨out⟩outer|in|outer",
    });
    expect(drawing("rates", r, "fast")).toEqual({ wires: ["⟨out⟩outer|in|outer"], entered: ["fast/outer"], pins: ["⟨out⟩outer"], terminals: [], origin: undefined });
    expect(drawing("rates", r, "fast/outer")).toEqual({
      wires: ["⟨out⟩out|in|out"], entered: [], pins: ["⟨out⟩out"], terminals: ["fast/outer/hold|out|out"], origin: undefined,
    });
  });
  it("large's b102/out1: 6 consumers across 1 level", () => {
    const r = traced("large", face("b102", "out", "out1"));
    expect(routeStatus(r.origin, r)).toBe("tracing `b102/out1`: 6 consumers across 1 level");
    expect(drawing("large", r, "").wires).toHaveLength(6);
  });
  it("primitive's u: no wire, 0 consumers across 0 levels, the tag still the origin", () => {
    const r = traced("primitive", face("", "in", "u"));
    expect(routeStatus(r.origin, r)).toBe("tracing `u`: 0 consumers across 0 levels");
    expect(drawing("primitive", r, "")).toEqual({ wires: [], entered: [], pins: [], terminals: [], origin: "⟨in⟩u|out|u" });
  });
});

describe("rekeyRoute", () => {
  it("keeps h_ref and plant/V across the deployment, drops h_ref against rates", () => {
    const next = fixtureModel("flight_modes_deployment");
    expect(rekeyRoute(face("", "in", "h_ref"), next)).toEqual(face("", "in", "h_ref"));
    expect(rekeyRoute(face("plant", "out", "V"), next)).toEqual(face("plant", "out", "V"));
    expect(rekeyRoute(face("plant", "in", "V"), next)).toBeUndefined();
    expect(rekeyRoute(face("", "in", "h_ref"), fixtureModel("rates"))).toBeUndefined();
    expect(rekeyRoute(face("", "in", "h_ref"), fixtureModel("failure_structure"))).toBeUndefined();
  });
});
