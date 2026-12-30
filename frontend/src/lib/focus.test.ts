// The lit sets and marks from the look fixer's oracle (`continuous.py <fixtures> <key> <fixture>`); those the
// assembly rule of 2026-11-02 changed, read by hand off the fixtures' timings.
import { describe, expect, it } from "vitest";
import { fixtureModel } from "./fixtures";
import { legendLit, legendMarks, rekeyFocus } from "./focus";
import type { PrimitiveFace, StructureSection } from "./descriptor";
import type { Model } from "./model";
import { CONTINUOUS } from "./rates";
import { buildResolution } from "./resolve";
import { buildTree } from "./tree";

const cl = fixtureModel("flight_modes");
const rates = fixtureModel("rates");
const lit = (m: Model, level: string, key: string) => {
  const l = legendLit(m, level, key);
  return { blocks: [...l.blocks].sort(), wires: [...l.wires].sort() };
};

describe("legendLit", () => {
  it("lights the mixed sensing and cascade by the INS rate beneath at the root, with the wires its tint draws, no pin", () => {
    expect(lit(cl, "", "0,4,0")).toEqual({ blocks: ["cascade", "sensing"], wires: ["cascade|in|θ_meas", "tracker|in|γ_meas", "tracker|in|θ_meas"] });
    expect(lit(cl, "sensing", "0,4,0")).toEqual({ blocks: ["sensing/ins"], wires: ["⟨out⟩γ_meas|in|γ_meas", "⟨out⟩θ_meas|in|θ_meas"] });
    expect(lit(cl, "tracker", "0,4,0")).toEqual({ blocks: [], wires: ["tracker/x_pack|in|γ", "tracker/x_pack|in|θ"] });
  });

  it("lights an assembly's primitive of D 1 and the wires its tint draws, nothing on selection, and the continuous color on sensing, which holds no block of it, its five wires alone", () => {
    expect(lit(cl, "cascade", "0,1,0")).toEqual({
      blocks: ["cascade/q_ctl"],
      wires: ["cascade/q_ctl|in|y", "cascade/to_elevator|in|u", "cascade/θ_ctl|in|saturation", "cascade/θ_ctl|in|v"],
    });
    expect(lit(cl, "selection", "0,1,0")).toEqual({ blocks: [], wires: [] });
    expect(lit(cl, "sensing", CONTINUOUS)).toEqual({
      blocks: [], wires: ["sensing/air_data|in|V", "sensing/air_data|in|h", "sensing/imu|in|q", "sensing/ins|in|γ", "sensing/ins|in|θ"],
    });
  });

  it("lights timing's fast by the triple of hold beneath, which has a phase, and by none without it", () => {
    const timing = fixtureModel("timing");
    expect(lit(timing, "", "2,6,3").blocks).toEqual(["fast"]);
    expect(lit(timing, "", "2,6,0").blocks).toEqual([]);
  });

  it("lights the limiters and actuators above them, a single clock beside continuous lags", () => {
    expect(lit(cl, "", "0,1,0").blocks).toEqual(["actuators", "cascade", "sensing", "tracker"]);
    expect(lit(cl, "actuators", "0,1,0")).toEqual({
      blocks: ["actuators/δe_limiter", "actuators/δt_limiter"], wires: ["actuators/δe_lag|in|u", "actuators/δt_lag|in|u"],
    });
  });

  it("lights the continuous color: plant, every assembly with a continuous primitive beneath, the 18 wires continuous producers tint", () => {
    const l = lit(cl, "", CONTINUOUS);
    expect(l.blocks).toEqual(["actuators", "cascade", "plant", "selection", "tracker"]);
    expect(l.wires).toHaveLength(18);
    expect(l.wires).toContain("sensing|in|h");
    expect(l.wires).not.toContain("cascade|in|V_ref");
    expect(lit(cl, "actuators", CONTINUOUS)).toEqual({
      blocks: ["actuators/δe_lag", "actuators/δt_lag"],
      wires: ["actuators/δe_limiter|in|u", "actuators/δt_limiter|in|u", "⟨out⟩δe|in|δe", "⟨out⟩δt|in|δt"],
    });
  });

  it("on rates lights the mixed fast by its primitives beneath, never by the continuous color, and the continuous wires on levels with no continuous block", () => {
    expect(lit(rates, "", "1,1,0")).toEqual({ blocks: ["fast"], wires: ["⟨out⟩inner|in|inner"] });
    expect(lit(rates, "", "1,2,0")).toEqual({ blocks: ["fast"], wires: ["⟨out⟩outer|in|outer"] });
    expect(lit(rates, "fast", "1,2,0")).toEqual({ blocks: ["fast/outer"], wires: ["⟨out⟩outer|in|outer"] });
    expect(lit(rates, "", "2,1,0")).toEqual({ blocks: ["slow"], wires: ["⟨out⟩slow|in|slow"] });
    expect(lit(rates, "fast", CONTINUOUS)).toEqual({ blocks: [], wires: ["fast/inner|in|in", "fast/outer|in|in"] });
    expect(lit(rates, "", CONTINUOUS)).toEqual({ blocks: ["src"], wires: ["fast|in|in", "slow|in|in"] });
  });
});

describe("legendMarks", () => {
  it("marks the rows whose dot takes the color", () => {
    expect([...legendMarks(cl, "0,4,0")].sort()).toEqual([
      "cascade/θ_ctl", "sensing/ins", "sensing/ins/γ_meas", "sensing/ins/γ_noise", "sensing/ins/θ_meas", "sensing/ins/θ_noise",
    ]);
    expect(legendMarks(cl, "0,1,0").has("tracker")).toBe(true);
    expect(legendMarks(cl, "0,1,0").has("cascade")).toBe(false);
    expect([...legendMarks(rates, "1,1,0")]).toEqual(["fast/inner"]);
    expect(legendMarks(cl, CONTINUOUS).size).toBe(15);
    expect(legendMarks(cl, CONTINUOUS).has("plant")).toBe(true);
    expect(legendMarks(cl, CONTINUOUS).has("sensing")).toBe(false);
    expect([...legendMarks(rates, "1,2,0")].sort()).toEqual(["fast/outer", "fast/outer/hold"]);
    expect([...legendMarks(rates, CONTINUOUS)]).toEqual(["src"]);
  });
});

describe("rekeyFocus", () => {
  it("keeps a triple and the continuous color across flight_modes_deployment, drops a triple rates lacks", () => {
    const dep = fixtureModel("flight_modes_deployment");
    expect(rekeyFocus("0,4,0", cl, dep)).toBe("0,4,0");
    expect(rekeyFocus(CONTINUOUS, cl, dep)).toBe(CONTINUOUS);
    expect(rekeyFocus("0,4,0", cl, rates)).toBeUndefined();
    // a triple with a phase keeps it
    expect(rekeyFocus("2,6,3", fixtureModel("timing"), fixtureModel("timing_deployment"))).toBe("2,6,3");
  });

  it("drops the continuous color when the one node without a triple is a mixed assembly", () => {
    const f = (name: string): PrimitiveFace => ({ name, type: "Float64", kind: { kind: "float" }, pinned: false });
    const id = { type: "T", signature: "T", parameters: [] };
    const primitive = (name: string, D: number) =>
      ({ ...id, path: `A/${name}`, field: name, class: "primitive" as const, tier: "discrete" as const, timing: { anchor: 0, D, phi: 0 }, rates: [], inputs: [{ ...f("u"), no_feedthrough: false }], outputs: [f("v")] });
    // an assembly `A` of the discrete primitives `D1` and `D2` on two clocks, alone under the root
    const structure: StructureSection = {
      nodes: [
        { ...id, path: "", class: "assembly", inputs: [], outputs: [], wires: [] },
        { ...id, path: "A", field: "A", class: "assembly", inputs: [], outputs: [], wires: [{ from: { path: "A/D1", port: "v" }, to: { path: "A/D2", port: "u" } }] },
        primitive("D1", 1), primitive("D2", 2),
      ],
      root_inputs: [], anchors: [], scopes: [], grid: { pool: [], primes: [] }, types: [],
    };
    const tree = buildTree(structure);
    const next = { tree, structure, resolution: buildResolution(tree, structure) } as Model;
    expect(rekeyFocus(CONTINUOUS, cl, next)).toBeUndefined();
    expect(rekeyFocus("0,2,0", cl, next)).toBe("0,2,0");
  });

  it("follows an anchor by its key, not its index: fast is rates' A₁ and timing's A₂, where A₁ is staggered", () => {
    const timing = fixtureModel("timing");
    expect(rekeyFocus("1,1,0", rates, timing)).toBe("2,1,0");
    expect(rekeyFocus("2,1,0", timing, rates)).toBe("1,1,0");
    expect(rekeyFocus("2,1,0", rates, timing)).toBeUndefined();
  });
});
