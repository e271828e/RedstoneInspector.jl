import { describe, expect, it } from "vitest";
import type { AssemblyNode, PrimitiveFace, PrimitiveNode, StructureSection } from "./descriptor";
import { fixtureModel } from "./fixtures";
import { buildTree } from "./tree";
import { buildResolution, faceInfo, route, terminalConsumers, terminalProducer, wireFaces, wireRoute, type Face, type Resolution, type Route } from "./resolve";

const res = (name: string): Resolution => fixtureModel(name).resolution!;
const nodes = (r: Resolution) => [...r.tree.byPath.values()];
const assemblies = (r: Resolution) => nodes(r).filter((n): n is AssemblyNode => n.class === "assembly");
const primitives = (r: Resolution) => nodes(r).filter((n): n is PrimitiveNode => n.class === "primitive");
const face = (path: string, side: "in" | "out", port: string): Face => ({ path, side, port });

/** Tallies each face's terminal, by the kind of face and the kind of terminal. */
function tally(r: Resolution): Record<string, number> {
  const t: Record<string, number> = {};
  const add = (k: string) => (t[k] = (t[k] ?? 0) + 1);
  let deepest = 0;
  const resolve = (f: Face, what: string) => {
    const p = terminalProducer(r, f);
    add(`${what}->${p?.end ?? "none"}`);
    deepest = Math.max(deepest, p?.chain.length ?? 0);
  };
  for (const a of assemblies(r)) {
    for (const f of a.inputs) a.path === "" ? add("root-input-face") : resolve(face(a.path, "in", f.name), "asm-in");
    for (const f of a.outputs) resolve(face(a.path, "out", f.name), "asm-out");
  }
  for (const l of primitives(r)) for (const f of l.inputs) resolve(face(l.path, "in", f.name), "primitive-in");
  return { ...t, deepest };
}

describe("the resolution", () => {
  it("flight_modes: 63 assembly faces and every primitive input resolve", () => {
    expect(tally(res("flight_modes"))).toEqual({
      "root-input-face": 5,
      "asm-out->primitive-output": 20,
      "asm-in->primitive-output": 31,
      "asm-in->root-input": 7,
      "primitive-in->primitive-output": 59,
      "primitive-in->root-input": 7,
      deepest: 4,
    });
  });

  it("rates: 7 assembly output faces resolve, the deepest in 4 hops", () => {
    const t = tally(res("rates"));
    expect(t["asm-out->primitive-output"]).toBe(7);
    expect(t.deepest).toBe(4);
    const p = terminalProducer(res("rates"), face("", "out", "outer"))!;
    expect(p.chain).toEqual([face("", "out", "outer"), face("fast", "out", "outer"), face("fast/outer", "out", "out"), face("fast/outer/hold", "out", "out")]);
  });

  it("large: 313 primitive inputs to primitive outputs, 18 to root inputs, 12 assembly outputs", () => {
    const t = tally(res("large"));
    expect(t["primitive-in->primitive-output"]).toBe(313);
    expect(t["primitive-in->root-input"]).toBe(18);
    expect(t["asm-out->primitive-output"]).toBe(12);
    expect(Object.keys(t).filter((k) => k.endsWith("none"))).toEqual([]);
  });

  it("primitive: both inputs resolve to root inputs", () => {
    const r = res("primitive");
    for (const port of ["u", "d"]) {
      expect(terminalProducer(r, face("", "in", port))).toEqual({ face: face("", "in", port), end: "root-input", chain: [face("", "in", port)] });
    }
  });

  it("keeps an assembly's input and output faces of one name apart", () => {
    // A's input face x and output face x share a name; only the side tells them apart.
    const f = (name: string): PrimitiveFace => ({ name, type: "Float64", kind: { kind: "float" }, pinned: false });
    const id = { type: "T", signature: "T", parameters: [] };
    const structure: StructureSection = {
      nodes: [
        { ...id, path: "", class: "assembly", inputs: [{ name: "x" }], outputs: [],
          wires: [{ from: { path: "", port: "x" }, to: { path: "A", port: "x" } }] },
        { ...id, path: "A", field: "A", class: "assembly", inputs: [{ name: "x" }], outputs: [{ name: "x" }],
          wires: [{ from: { path: "A", port: "x" }, to: { path: "A/L", port: "e" } }, { from: { path: "A/L", port: "o" }, to: { path: "A", port: "x" } }] },
        { ...id, path: "A/L", field: "L", class: "primitive", tier: "continuous", timing: { anchor: 0, D: 1, phi: 0 }, rates: [], inputs: [{ ...f("e"), no_feedthrough: false }], outputs: [f("o")] },
      ],
      root_inputs: [{ ...f("x"), pinned_by: [] }], anchors: [], scopes: [], grid: { pool: [], primes: [] }, types: [],
    };
    const r = buildResolution(buildTree(structure), structure);
    expect(terminalProducer(r, face("A", "in", "x"))!.face).toEqual(face("", "in", "x"));
    expect(terminalProducer(r, face("A", "out", "x"))!.face).toEqual(face("A/L", "out", "o"));
    expect(terminalConsumers(r, face("", "in", "x"))).toEqual([face("A/L", "in", "e")]);
  });
});

describe("faceInfo", () => {
  const r = res("flight_modes");
  const measurement = r.tree.byPath.get("sensing/air_data/h_meas") as PrimitiveNode;
  it("types an assembly output face from the primitive output behind it, two levels down", () => {
    const primitiveFace = measurement.outputs.find((f) => f.name === "y")!;
    expect(faceInfo(r, "sensing", "out", "h_meas")).toEqual(primitiveFace);
    expect(primitiveFace).toMatchObject({ type: "Float64", kind: { kind: "float" } });
  });
  it("types an assembly input face from the producer feeding it", () => {
    const plant = r.tree.byPath.get("plant") as PrimitiveNode;
    expect(faceInfo(r, "sensing", "in", "h")).toEqual(plant.outputs.find((f) => f.name === "h"));
  });
  it("types a root input from root_inputs", () => {
    expect(faceInfo(r, "", "in", "mode")).toEqual(r.structure.root_inputs[4]);
    expect(faceInfo(r, "", "in", "mode")).toMatchObject({ name: "mode", kind: { kind: "enum" } });
  });
  it("types a primitive's face from its own entry", () => {
    expect(faceInfo(r, "sensing/air_data/h_meas", "in", "truth")).toEqual(measurement.inputs.find((f) => f.name === "truth"));
  });
});

/** The routes of every primitive output and root input. */
function producerRoutes(r: Resolution): Route[] {
  const starts = [
    ...primitives(r).flatMap((l) => l.outputs.map((f) => face(l.path, "out", f.name))),
    ...r.structure.root_inputs.map((f) => face("", "in", f.name)),
  ];
  return starts.map((f) => route(r, f.path, f.side, f.port)!);
}
const rootInputConsumers = (r: Resolution) =>
  r.structure.root_inputs.reduce((sum, f) => sum + terminalConsumers(r, face("", "in", f.name)).length, 0);

describe("routes", () => {
  // Every terminal consumer is reached once, from its one terminal producer.
  it.each([
    ["aircraft", 2], ["descent", 4], ["flight_modes", 66], ["flight_modes_deployment", 66], ["containers", 7],
    ["primitive", 0], ["kinds", 10], ["rates", 6], ["large", 333], ["failure_cycle", 5], ["library", 48],
    ["failure_nested", 5], ["failure_probe", 2], ["warning", 3],
  ] as const)("%s: the producers' routes reach %i consumers", (name, n) => {
    expect(producerRoutes(res(name)).reduce((sum, rt) => sum + rt.consumers.length, 0)).toBe(n);
  });

  it("flight_modes: the root inputs reach 7 consumers, the largest fan-out is 4", () => {
    const r = res("flight_modes");
    expect(rootInputConsumers(r)).toBe(7);
    expect(Math.max(...producerRoutes(r).map((rt) => rt.consumers.length))).toBe(4);
  });

  it("flight_modes: the measured h reaches three consumers across five levels, up two levels and down into two", () => {
    const rt = route(res("flight_modes"), "sensing/air_data/h_meas", "out", "y")!;
    expect(rt.consumers).toEqual([face("cascade/h_ctl", "in", "y"), face("tracker/x_pack", "in", "h"), face("tracker/z_pack", "in", "h")]);
    expect(rt.wires.map((w) => w.level)).toEqual(["sensing/air_data", "sensing", "", "cascade", "", "tracker", "tracker"]);
    expect(rt.levels).toEqual(new Set(["sensing/air_data", "sensing", "", "cascade", "tracker"]));
  });

  it("containers: u reaches one consumer, the root output's route ends at one primitive output", () => {
    const r = res("containers");
    expect(terminalConsumers(r, face("", "in", "u"))).toEqual([face("gains/a", "in", "e")]);
    const rt = route(r, "", "out", "y")!;
    expect(rt.producer).toEqual(face("scale/taps/c", "out", "out"));
    expect(rt.consumers).toEqual([face("", "out", "y")]);
  });

  it("large: 18 root-input consumers and two root outputs, 20 root-face routes", () => {
    const r = res("large");
    const outs = (r.tree.root as AssemblyNode).outputs;
    expect(rootInputConsumers(r)).toBe(18);
    expect(outs).toHaveLength(2);
    for (const f of outs) expect(terminalProducer(r, face("", "out", f.name))?.end).toBe("primitive-output");
    expect(rootInputConsumers(r) + outs.length).toBe(20);
  });

  it("rates: three root-face routes, the outer one across three levels", () => {
    const r = res("rates");
    const outs = (r.tree.root as AssemblyNode).outputs;
    expect(r.structure.root_inputs).toHaveLength(0);
    expect(outs.map((f) => route(r, "", "out", f.name)?.end)).toEqual(["primitive-output", "primitive-output", "primitive-output"]);
    const rt = route(r, "", "out", "outer")!;
    expect(rt.consumers).toEqual([face("", "out", "outer")]);
    expect(rt.levels).toEqual(new Set(["fast/outer", "fast", ""]));
  });

  it("rates: the source's route fans out through every level", () => {
    const rt = route(res("rates"), "src", "out", "out")!;
    expect(rt.consumers).toEqual([face("fast/inner", "in", "in"), face("fast/outer/hold", "in", "in"), face("slow/hold", "in", "in")]);
    expect(rt.levels.size).toBe(4);
  });

  it.each(["flight_modes", "rates", "containers"])("%s: a wire's route is its producer face's, and its consumer's", (name) => {
    const r = res(name);
    for (const a of assemblies(r)) {
      for (const w of a.wires) {
        const { from, to } = wireFaces(a.path, w);
        const rt = wireRoute(r, a.path, w);
        expect(rt).toEqual(route(r, from.path, from.side, from.port));
        expect(rt).toEqual(route(r, to.path, to.side, to.port));
      }
    }
  });
});
