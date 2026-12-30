import { describe, expect, it } from "vitest";
import { feedthroughEdges } from "./feedthrough";
import { fixtureModel } from "./fixtures";
import { terminalProducer } from "./resolve";

const named = (name: string) =>
  fixtureModel(name).feedthrough!.map((e) => `${e.from.path}/${e.from.port} → ${e.to.path}/${e.to.port}`);

describe("feedthrough edges", () => {
  it.each([
    ["aircraft", 0], ["descent", 0], ["flight_modes", 27], ["flight_modes_deployment", 27], ["containers", 5],
    ["primitive", 0], ["kinds", 0], ["rates", 0], ["large", 0], ["failure_cycle", 0], ["library", 14],
    ["failure_nested", 0], ["failure_probe", 0], ["warning", 1],
  ] as const)("%s: %i edges", (name, n) => {
    expect(fixtureModel(name).feedthrough).toHaveLength(n);
  });

  it("flight_modes: stage-2 producers into stage-2 consumers, no root input", () => {
    const edges = named("flight_modes");
    expect(edges).toContain("sensing/air_data/h_meas/y → cascade/h_ctl/y");
    expect(edges).toContain("tracker/u_unpack/δe → selection/select_δe/TRACKER");
    expect(edges).toContain("selection/select_δt/y → actuators/δt_limiter/u");
    const m = fixtureModel("flight_modes");
    for (const e of m.feedthrough!) {
      expect(e.from.path).not.toBe("");
      expect(m.outputs!.components.find((c) => c.path === e.from.path)!.stage2).toContain(e.from.port);
    }
  });

  // the oracle: design/increments/20261204_pin_956242b/probes/marked_feeds.py
  it.each([
    ["flight_modes", 13, 13], ["library", 2, 2],
  ] as const)("%s: none into its %i faces marked no_feedthrough, %i of them fed by a stage-2 output", (name, marked, fed) => {
    const m = fixtureModel(name);
    const stage2 = new Map(m.outputs!.components.map((c) => [c.path, c.stage2]));
    const faces = m.structure!.nodes.flatMap((n) =>
      n.class === "primitive" ? n.inputs.filter((f) => f.no_feedthrough).map((f) => ({ path: n.path, side: "in" as const, port: f.name })) : []);
    expect(faces).toHaveLength(marked);
    const atStage2 = faces.filter((to) => {
      const t = terminalProducer(m.resolution!, to);
      return t?.end === "primitive-output" && stage2.get(t.face.path)!.includes(t.face.port);
    });
    expect(atStage2).toHaveLength(fed);
    for (const to of faces) expect(m.feedthrough!.some((e) => e.to.path === to.path && e.to.port === to.port), `${to.path}/${to.port}`).toBe(false);
  });

  it("flight_modes: the marked v of q_ctl and V_ctl, fed back from the selectors their output drives, q_ctl's through from_elevator, closes no loop", () => {
    const edges = named("flight_modes");
    for (const e of ["cascade/q_ctl/u → cascade/to_elevator/u", "cascade/to_elevator/y → selection/select_δe/CASCADE", "selection/select_δe/y → cascade/from_elevator/u"]) expect(edges).toContain(e);
    expect(edges).not.toContain("cascade/from_elevator/y → cascade/q_ctl/v");
    expect(edges).toContain("cascade/V_ctl/u → selection/select_δt/CASCADE");
    expect(edges).not.toContain("selection/select_δt/y → cascade/V_ctl/v");
  });

  it("containers: the chain of gains, its root input adding none", () => {
    expect(named("containers")).toEqual([
      "gains/a/out → gains/b/e", "gains/b/out → pair/1/e", "pair/1/out → s1/e", "s1/out → s2/e", "s2/out → scale/taps/c/e",
    ]);
  });

  it("gives none without outputs", () => {
    const m = fixtureModel("failure_cycle");
    expect(m.outputs).toBeUndefined();
    expect(feedthroughEdges(m.tree!, m.resolution!, undefined)).toEqual([]);
  });
});
