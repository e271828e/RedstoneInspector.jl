import { describe, expect, it } from "vitest";
import type { KindMarker, PrimitiveNode } from "./descriptor";
import { fixtureModel } from "./fixtures";
import { levelOf } from "./level";
import type { Model } from "./model";
import { fanouts, labelledPorts, levelWireClasses, shortType, wireClass, type WireClass } from "./wires";

const level = (m: Model, path: string) => levelOf(m.tree!, m.resolution!, path);
/** The classes' counts on a level, as the oracle prints them. */
function tally(m: Model, path: string): Record<string, number> {
  const out: Record<string, number> = {};
  for (const c of levelWireClasses(m, level(m, path)).values()) out[c] = (out[c] ?? 0) + 1;
  return out;
}
const cl = fixtureModel("flight_modes");

describe("wireClass", () => {
  it("maps kinds' ten faces by the outer kind, a tuple as a struct, the abstract entry as invalid", () => {
    const k = fixtureModel("kinds");
    const got: [string, WireClass][] = [];
    for (const n of k.structure!.nodes) {
      if (n.class !== "primitive") continue;
      for (const f of [...(n as PrimitiveNode).inputs, ...(n as PrimitiveNode).outputs]) got.push([`${n.path}.${f.name}`, wireClass(f.kind)]);
    }
    expect(Object.fromEntries(got)).toEqual({
      "i.y": "scalar", "r.y": "scalar", "v.y": "vector", "mat.y": "vector", "nt.y": "struct", "tup.y": "struct",
      "g.gear": "flag", "g.y": "scalar", "any.v": "invalid", "any.positive": "flag",
    });
  });

  it("reads a vector of structs as a vector", () => {
    const k: KindMarker = { kind: "vector", shape: [3], element: { kind: "struct", fields: ["a", "b"] } };
    expect(wireClass(k)).toBe("vector");
  });
});

describe("levelWireClasses", () => {
  it("counts flight_modes's root and tracker as the oracle does", () => {
    expect(tally(cl, "")).toEqual({ scalar: 32, flag: 3 });
    expect(tally(cl, "tracker")).toEqual({ scalar: 13, flag: 1, vector: 6 });
  });

  it("gives descent's one flag wire, gear's Bool into stop; the StopFlag enum reads flag", () => {
    const d = fixtureModel("descent");
    expect(tally(d, "")).toEqual({ scalar: 3, flag: 1 });
    expect(levelWireClasses(d, level(d, "")).get("stop|in|u")).toBe("flag");
    const stop = d.tree!.byPath.get("stop") as PrimitiveNode;
    expect([stop.outputs[0].type, wireClass(stop.outputs[0].kind)]).toEqual(["Redstone.StopFlag", "flag"]);
  });

  it("gives kinds' root a wire of every class a build draws, v's into the abstract entry a vector", () => {
    const k = fixtureModel("kinds");
    expect(tally(k, "")).toEqual({ scalar: 3, flag: 2, vector: 3, struct: 2 });
    expect(levelWireClasses(k, level(k, "")).get("⟨out⟩nt|in|nt")).toBe("struct");
    expect(levelWireClasses(k, level(k, "")).get("⟨out⟩tup|in|tup")).toBe("struct");
    expect(levelWireClasses(k, level(k, "")).get("any|in|v")).toBe("vector");
  });

  it("gives failure_refused's two wires from refused outputs the invalid class", () => {
    const f = fixtureModel("failure_refused");
    expect(Object.fromEntries(levelWireClasses(f, level(f, "")))).toEqual({ "p|in|phase": "invalid", "⟨out⟩fn|in|fn": "invalid", "⟨out⟩armed|in|armed": "flag" });
  });
});

describe("labelledPorts and fanouts", () => {
  it("labels flight_modes's root 25 ports and tracker 18, once per port", () => {
    expect(labelledPorts(cl, level(cl, ""))).toHaveLength(25);
    expect(labelledPorts(cl, level(cl, "tracker"))).toHaveLength(18);
    const ports = labelledPorts(cl, level(cl, ""));
    expect(ports.find((p) => p.port === "⟨in⟩h_ref|out|h_ref")).toEqual({ port: "⟨in⟩h_ref|out|h_ref", type: "Float64", wires: ["cascade|in|h_ref", "tracker|in|h_ref"] });
    expect(ports.find((p) => p.port === "⟨in⟩mode|out|mode")).toEqual({ port: "⟨in⟩mode|out|mode", type: "RedstoneExamples.FlightMode", wires: ["selection|in|mode"] });
  });

  it("types a label by the producer face, through an assembly's face to its terminal producer", () => {
    const sensing = labelledPorts(cl, level(cl, "")).find((p) => p.port === "sensing|out|h_meas");
    expect(sensing?.type).toBe("Float64");
    const k = fixtureModel("kinds");
    expect(labelledPorts(k, level(k, "")).find((p) => p.port === "nt|out|y")?.type).toBe("@NamedTuple{a::Float64, b::Float64}");
  });

  it("finds flight_modes's eight root fan-outs and cascade's engaged at 4, and kinds' v at 2", () => {
    const f = fanouts(level(cl, ""));
    expect(f.size).toBe(8);
    expect(f.get("⟨in⟩h_ref|out|h_ref")).toBe(2);
    expect(f.get("sensing|out|h_meas")).toBe(2);
    expect(f.has("⟨in⟩mode|out|mode")).toBe(false);
    expect(fanouts(level(cl, "cascade")).get("⟨in⟩engaged|out|engaged")).toBe(4);
    expect([...fanouts(level(fixtureModel("kinds"), ""))]).toEqual([["v|out|y", 2]]);
  });
});

describe("shortType", () => {
  it.each([
    ["StaticArraysCore.SVector{5, Float64}", "SVector{5, Float64}"],
    ["Redstone.Library.Junction{Float64, Float64, 2, typeof(+)}", "Junction{Float64, Float64, 2, typeof(+)}"],
    ["Main.Synthetic.Pt", "Pt"],
    ["@NamedTuple{a::Float64, b::Main.M.T}", "@NamedTuple{a::Float64, b::T}"],
    ["Tuple{Core.Int64, Base.RefValue{Main.δ.Ω}}", "Tuple{Int64, RefValue{Ω}}"],
    ["typeof(Main.var\"#f#3\")", "typeof(var\"#f#3\")"],
    ["Main.var\"#a.b\"", "var\"#a.b\""],
    ["Val{\"x.y\"}", "Val{\"x.y\"}"],
    ["Val{1.5}", "Val{1.5}"],
    ["Float64", "Float64"],
    ["Vector{Bool}", "Vector{Bool}"],
  ])("reads %s as %s", (full, short) => {
    expect(shortType(full)).toBe(short);
  });

  it("leaves no qualifier in any flight_modes or kinds label", () => {
    for (const m of [cl, fixtureModel("kinds")]) {
      for (const p of labelledPorts(m, level(m, ""))) expect(shortType(p.type), p.type).not.toMatch(/[\p{L}_][\p{L}\p{N}_]*\.[\p{L}_]/u);
    }
  });
});
