import { describe, expect, it } from "vitest";
import type { PrimitiveFace, StructureSection } from "./descriptor";
import { fixtureModel } from "./fixtures";
import type { Model } from "./model";
import { rekey, sameBlocks, type PerTab } from "./rekey";
import { buildResolution } from "./resolve";
import { buildTree } from "./tree";

const deployment = fixtureModel("flight_modes_deployment");
const rates = fixtureModel("rates");
const view = { x: 10, y: 20, scale: 1.5 };

/** flight_modes's state at `sensing`, `sensing/imu` selected, `actuators` expanded, a view at `sensing`. */
const atSensing = (selection: PerTab["selection"]): PerTab => ({
  level: "sensing", selection, expanded: new Set(["", "sensing", "actuators"]),
  views: new Map([["", view], ["sensing", view]]), query: "h",
});
const imu = { level: "sensing", target: { kind: "block" as const, id: "sensing/imu" } };

describe("rekey", () => {
  it("keeps everything against the deployment of the same structure, with no note", () => {
    const r = rekey(atSensing(imu), deployment);
    expect(r).toEqual({ ...atSensing(imu), note: undefined });
  });

  it("falls back to the root against rates, noting sensing, dropping the selection and the sensing view", () => {
    const r = rekey(atSensing(imu), rates);
    expect(r.level).toBe("");
    expect(r.note).toBe("`sensing` is not in this model; showing the root");
    expect(r.selection).toBeUndefined();
    // the root survives but is the fallback, so it fits too
    expect([...r.views.keys()]).toEqual([]);
    expect([...r.expanded]).toEqual([""]);
    expect(r.query).toBe("h");
  });

  it("keeps a pin on sensing against the deployment and drops it where the level's node lacks the face: rates' fast/outer has out, timing's does not", () => {
    const pin = { level: "sensing", target: { kind: "block" as const, id: "⟨in⟩h" } };
    expect(rekey(atSensing(pin), deployment).selection).toEqual(pin);
    const out = { level: "fast/outer", target: { kind: "block" as const, id: "⟨out⟩out" } };
    const atOuter: PerTab = { level: "fast/outer", selection: out, expanded: new Set([""]), views: new Map(), query: "" };
    expect(rekey(atOuter, fixtureModel("rates_deployment")).selection).toEqual(out);
    const r = rekey(atOuter, fixtureModel("timing"));
    expect(r.level).toBe("fast/outer");
    expect(r.selection).toBeUndefined();
  });

  it("keeps a wire and a port by their keys against the deployment", () => {
    const wire = { level: "sensing", target: { kind: "wire" as const, id: "sensing/air_data|in|h" } };
    expect(rekey(atSensing(wire), deployment).selection).toEqual(wire);
    const port = { level: "sensing", target: { kind: "port" as const, id: "sensing/air_data|in|h" } };
    expect(rekey(atSensing(port), deployment).selection).toEqual(port);
    const gone = { level: "sensing", target: { kind: "wire" as const, id: "sensing/air_data|in|nowhere" } };
    expect(rekey(atSensing(gone), deployment).selection).toBeUndefined();
  });

  it("falls back to the longest prefix still an assembly, the note telling a level that became a primitive from one that is gone", () => {
    const f = (name: string): PrimitiveFace => ({ name, type: "Float64", kind: { kind: "float" }, pinned: false });
    const id = { type: "T", signature: "T", parameters: [] };
    const structure: StructureSection = {
      nodes: [
        { ...id, path: "", class: "assembly", inputs: [], outputs: [], wires: [] },
        { ...id, path: "a", field: "a", class: "assembly", inputs: [], outputs: [], wires: [] },
        { ...id, path: "a/b", field: "b", class: "primitive", tier: "continuous", timing: { anchor: 0, D: 1, phi: 0 }, rates: [], inputs: [{ ...f("e"), no_feedthrough: false }], outputs: [] },
      ],
      root_inputs: [], anchors: [], scopes: [], grid: { pool: [], primes: [] }, types: [],
    };
    const tree = buildTree(structure);
    const model = { tree, resolution: buildResolution(tree, structure) } as Model;
    const r = rekey({
      level: "a/b", selection: { level: "a/b", target: { kind: "block", id: "a/b/c" } },
      expanded: new Set(["", "a", "a/b"]), views: new Map([["a/b", view]]), query: "",
    }, model);
    expect(r.level).toBe("a");
    expect(r.note).toBe("`a/b` is a primitive in this model; showing `a`");
    expect(rekey({ level: "a/c", selection: undefined, expanded: new Set(), views: new Map(), query: "" }, model).note)
      .toBe("`a/c` is not in this model; showing `a`");
    expect(r.selection).toBeUndefined();
    expect([...r.expanded]).toEqual(["", "a", "a/b"]);
    expect(r.views.size).toBe(0);
  });
});

describe("a view kept only for an unchanged level", () => {
  const modes = fixtureModel("flight_modes");
  it("sameBlocks: the deployment's levels draw flight_modes's blocks; descent's root is not aircraft's", () => {
    expect(sameBlocks(modes, deployment, "")).toBe(true);
    expect(sameBlocks(modes, deployment, "sensing")).toBe(true);
    expect(sameBlocks(fixtureModel("aircraft"), fixtureModel("descent"), "")).toBe(false);
    expect(sameBlocks(modes, rates, "")).toBe(false);
  });
  it("rekey given the previous model keeps the deployment's views and drops a changed root's", () => {
    expect(rekey(atSensing(imu), deployment, modes).views).toEqual(new Map([["", view], ["sensing", view]]));
    const r = rekey({ ...atSensing(undefined), level: "" }, fixtureModel("descent"), fixtureModel("aircraft"));
    expect(r.views.has("")).toBe(false);
  });
});
