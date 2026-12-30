import { describe, expect, it } from "vitest";
import type { AssemblyNode, PrimitiveNode } from "./descriptor";
import { fixtureModel } from "./fixtures";
import { regionsOf } from "./regions";
import { labelledPorts } from "./wires";
import { elkGraph, forwardRanks, inPinId, levelOf, outPinId, parsePortId, portId, type Block, type BlockSize, type Level } from "./level";

const level = (name: string, path = ""): Level => {
  const m = fixtureModel(name);
  return levelOf(m.tree!, m.resolution!, path);
};
const STRUCTURES = ["aircraft", "descent", "flight_modes", "flight_modes_deployment", "containers", "primitive", "kinds", "rates", "large", "failure_cycle", "library",
  "failure_nested", "failure_probe", "warning"];

describe("the root level", () => {
  it.each([
    ["aircraft", 3, 2], ["descent", 5, 4], ["flight_modes", 11, 35], ["flight_modes_deployment", 11, 35], ["containers", 8, 7],
    ["kinds", 17, 10], ["rates", 6, 5], ["large", 156, 323], ["failure_cycle", 5, 5], ["library", 43, 48],
    ["failure_nested", 5, 5], ["failure_probe", 3, 1], ["warning", 4, 3],
  ] as const)("%s: %i blocks, %i wires", (name, blocks, wires) => {
    const l = level(name);
    expect(l.blocks).toHaveLength(blocks);
    expect(l.wires).toHaveLength(wires);
  });

  it("orders input pins, children in walk order, output pins", () => {
    const m = fixtureModel("rates");
    expect(levelOf(m.tree!, m.resolution!, "").blocks.map((b) => b.id))
      .toEqual(["src", "fast", "slow", outPinId("inner"), outPinId("outer"), outPinId("slow")]);
    expect(level("descent").blocks.map((b) => b.role)).toEqual(["in", "in", "primitive", "primitive", "primitive"]);
  });

  it("flags the root's input pins, and no inner level's; a root input pinned as its root_inputs row says, an inner pin fed by one never", () => {
    const pins = level("flight_modes").blocks.filter((b) => b.role === "in");
    expect(pins.map((b) => b.role === "in" && [b.name, b.rootInput, b.pinned])).toEqual([
      ["h_ref", true, true], ["V_ref", true, true], ["δe_pilot", true, false], ["δt_pilot", true, false], ["mode", true, false],
    ]);
    const inner = level("flight_modes", "sensing").blocks.filter((b) => b.role === "in");
    expect(inner.map((b) => b.role === "in" && b.rootInput)).toEqual([false, false, false, false, false]);
    const fed = level("flight_modes", "cascade").blocks.find((b) => b.id === inPinId("h_ref"));
    expect(fed?.role === "in" && fed.pinned).toBe(false);
  });

  it("gives a child its segment, display name, class, tier and face names", () => {
    const b = level("flight_modes", "tracker").blocks.find((x) => x.id === "tracker/x_pack")!;
    expect(b).toMatchObject({ role: "primitive", path: "tracker/x_pack", segment: "x_pack", displayName: "Pack", tier: "continuous" });
    const g = level("containers").blocks.find((x) => x.id === "gains/a")!;
    expect(g).toMatchObject({ segment: "gains/a", inputs: ["e"], outputs: ["out"] });
    expect(level("flight_modes").blocks.find((x) => x.id === "sensing")).toMatchObject({
      role: "assembly", inputs: ["q", "θ", "γ", "h", "V"], outputs: ["q_meas", "θ_meas", "γ_meas", "h_meas", "V_meas"],
    });
  });

  it("maps a boundary endpoint to its pin", () => {
    const l = level("containers");
    expect(l.wires.find((w) => w.from.block === inPinId("u"))).toEqual({
      id: portId("gains/a", "in", "e"), from: { block: inPinId("u"), port: "u" }, to: { block: "gains/a", port: "e" },
    });
    expect(l.wires.find((w) => w.to.block === outPinId("y"))!.from).toEqual({ block: "scale", port: "out" });
  });
});

describe("every level", () => {
  it.each(STRUCTURES)("%s: wire keys are unique and every end is a block's port", (name) => {
    const m = fixtureModel(name);
    for (const n of m.structure!.nodes) {
      if (n.class !== "assembly") continue;
      const l = levelOf(m.tree!, m.resolution!, n.path);
      expect(new Set(l.wires.map((w) => w.id)).size).toBe(l.wires.length);
      const ports = new Set(l.blocks.flatMap((b) => b.role === "in" ? [portId(b.id, "out", b.name)]
        : b.role === "out" ? [portId(b.id, "in", b.name)]
        : [...b.inputs.map((p) => portId(b.id, "in", p)), ...b.outputs.map((p) => portId(b.id, "out", p))]));
      for (const w of l.wires) {
        expect(ports).toContain(portId(w.from.block, "out", w.from.port));
        expect(ports).toContain(portId(w.to.block, "in", w.to.port));
        expect(w.id).toBe(portId(w.to.block, "in", w.to.port));
      }
    }
  });

  it("flight_modes: cascade 17 blocks and 22 wires, tracker 19 and 20", () => {
    expect([level("flight_modes", "cascade").blocks.length, level("flight_modes", "cascade").wires.length]).toEqual([17, 22]);
    expect([level("flight_modes", "tracker").blocks.length, level("flight_modes", "tracker").wires.length]).toEqual([19, 20]);
  });

  it("large: ten child assemblies of 4 blocks and 3 wires", () => {
    const m = fixtureModel("large");
    const inner = m.structure!.nodes.filter((n): n is AssemblyNode => n.class === "assembly" && n.path !== "");
    expect(inner).toHaveLength(10);
    for (const a of inner) {
      const l = levelOf(m.tree!, m.resolution!, a.path);
      expect([l.blocks.length, l.wires.length]).toEqual([4, 3]);
    }
  });

  it("primitive: the primitive with a pin and a wire per face", () => {
    const m = fixtureModel("primitive");
    const l = levelOf(m.tree!, m.resolution!, "");
    expect(l.blocks).toEqual([
      { id: inPinId("u"), role: "in", name: "u", rootInput: true, pinned: false },
      { id: inPinId("d"), role: "in", name: "d", rootInput: true, pinned: false },
      {
        id: "", role: "primitive", path: "", segment: "", displayName: "Plant", tier: (m.tree!.root as PrimitiveNode).tier,
        inputs: ["u", "d"], outputs: ["y", "power"],
      },
      { id: outPinId("y"), role: "out", name: "y" },
      { id: outPinId("power"), role: "out", name: "power" },
    ]);
    expect(l.wires).toEqual([
      { id: portId("", "in", "u"), from: { block: inPinId("u"), port: "u" }, to: { block: "", port: "u" } },
      { id: portId("", "in", "d"), from: { block: inPinId("d"), port: "d" }, to: { block: "", port: "d" } },
      { id: portId(outPinId("y"), "in", "y"), from: { block: "", port: "y" }, to: { block: outPinId("y"), port: "y" } },
      { id: portId(outPinId("power"), "in", "power"), from: { block: "", port: "power" }, to: { block: outPinId("power"), port: "power" } },
    ]);
  });

  it("refuses a path that is no level", () => {
    const m = fixtureModel("descent");
    const primitive = m.structure!.nodes.find((n) => n.class === "primitive")!.path;
    expect(() => levelOf(m.tree!, m.resolution!, primitive)).toThrow(/primitive/);
    expect(() => levelOf(m.tree!, m.resolution!, "nowhere")).toThrow(/no node/);
  });
});

describe("forwardRanks", () => {
  const order = (l: Level) => {
    const r = forwardRanks(l);
    return [...r.keys()].sort((a, b) => r.get(a)! - r.get(b)!);
  };

  it("flight_modes' root: declaration order, though selection sends each controller three wires and takes two back", () => {
    expect(order(level("flight_modes"))).toEqual(["plant", "sensing", "cascade", "tracker", "selection", "actuators"]);
  });

  it("autopilot_deployment's cascade: declaration order, though q_ctl feeds θ_ctl back and θ_ctl h_ctl", () => {
    expect(order(level("autopilot_deployment", "cascade"))).toEqual(["cascade/h_ctl", "cascade/θ_ctl", "cascade/q_ctl", "cascade/V_ctl", "cascade/to_elevator"]);
  });

  it("flight_modes' cascade: from_elevator, declared last, ahead of q_ctl, which it feeds from outside the loop", () => {
    expect(order(level("flight_modes", "cascade"))).toEqual([
      "cascade/h_ctl", "cascade/θ_ctl", "cascade/V_ctl", "cascade/from_elevator", "cascade/q_ctl", "cascade/to_elevator",
    ]);
  });

  // no fixture holds the case since the pin to c200f37, which took the tutorial's `engaged` constants
  it("a block outside a loop and declared last goes before the loop's member it feeds", () => {
    const child = (id: string): Block => ({ id, role: "primitive", path: id, segment: id, displayName: id, inputs: ["u", "engaged"], outputs: ["y"] });
    const wire = (from: string, to: string, port: string) => ({ id: portId(to, "in", port), from: { block: from, port: "y" }, to: { block: to, port } });
    expect(order({
      path: "", blocks: ["plant", "ctl", "act", "engaged"].map(child),
      wires: [wire("plant", "ctl", "u"), wire("ctl", "act", "u"), wire("act", "plant", "u"), wire("engaged", "ctl", "engaged")],
    })).toEqual(["plant", "engaged", "ctl", "act"]);
  });

  it("primitive: the primitive root's one block ranked first, its pins none", () => {
    expect([...forwardRanks(level("primitive"))]).toEqual([["", 0]]);
  });

  it.each(STRUCTURES)("%s: on every level each child ranked once, a pair backward exactly when it closes a loop against declaration order", (name) => {
    const m = fixtureModel(name);
    for (const n of m.structure!.nodes) {
      if (n.class !== "assembly") continue;
      const l = levelOf(m.tree!, m.resolution!, n.path);
      const kids = l.blocks.filter((b) => b.role !== "in" && b.role !== "out").map((b) => b.id);
      const r = forwardRanks(l);
      expect([...r.values()].sort((a, b) => a - b), n.path).toEqual(kids.map((_, i) => i));
      const next = new Map(kids.map((k) => [k, new Set<string>()]));
      for (const w of l.wires) if (next.has(w.from.block) && next.has(w.to.block)) next.get(w.from.block)!.add(w.to.block);
      const reaches = (a: string, b: string) => {
        const seen = new Set([a]), todo = [a];
        while (todo.length) for (const c of next.get(todo.pop()!)!) if (!seen.has(c)) { seen.add(c); todo.push(c); }
        return seen.has(b);
      };
      for (const [a, bs] of next) for (const b of bs) {
        const loopBack = reaches(b, a) && kids.indexOf(a) > kids.indexOf(b);
        expect(r.get(a)! > r.get(b)!, `${n.path}: ${a} → ${b}`).toBe(loopBack);
      }
    }
  });
});

describe("elkGraph", () => {
  const l = level("descent");
  // Sizes as the canvas will measure them; any numbers do here.
  const sizes = new Map<string, BlockSize>(l.blocks.map((b, i): [string, BlockSize] => [b.id, {
    width: 80 + i, height: 40,
    ports: b.role === "in" ? [{ side: "out", name: b.name, x: 80 + i, y: 20 }]
      : b.role === "out" ? [{ side: "in", name: b.name, x: 0, y: 20 }]
      : [...b.inputs.map((name, k) => ({ side: "in" as const, name, x: 0, y: 30 + 16 * k })),
         ...b.outputs.map((name, k) => ({ side: "out" as const, name, x: 80 + i, y: 30 + 16 * k }))],
  }]));
  const g = elkGraph(l, sizes);

  it("has one child per block, sized from the map", () => {
    expect(g.children).toHaveLength(5);
    expect(g.children!.map((c) => [c.id, c.width, c.height])).toEqual(l.blocks.map((b, i) => [b.id, 80 + i, 40]));
  });

  it("pins input pins first and output pins last", () => {
    for (const c of g.children!) {
      const role = l.blocks.find((b) => b.id === c.id)!.role;
      const constraint = c.layoutOptions!["elk.layered.layering.layerConstraint"];
      expect(constraint).toBe(role === "in" ? "FIRST_SEPARATE" : role === "out" ? "LAST_SEPARATE" : undefined);
    }
    expect(g.children!.filter((c) => c.layoutOptions!["elk.layered.layering.layerConstraint"] === "FIRST_SEPARATE")).toHaveLength(2);
  });

  it("fixes every port with its side", () => {
    for (const c of g.children!) {
      expect(c.layoutOptions!["elk.portConstraints"]).toBe("FIXED_POS");
      const expected = sizes.get(c.id)!.ports.map((p) => [portId(c.id, p.side, p.name), p.x, p.y, p.side === "in" ? "WEST" : "EAST"]);
      expect(c.ports!.map((p) => [p.id, p.x, p.y, p.layoutOptions!["elk.port.side"]])).toEqual(expected);
    }
  });

  it("joins 4 edges port to port", () => {
    const ports = new Set(g.children!.flatMap((c) => c.ports!.map((p) => p.id)));
    expect(g.edges).toHaveLength(4);
    for (const e of g.edges!) {
      expect(e.sources).toHaveLength(1);
      expect(ports).toContain(e.sources[0]);
      expect(ports).toContain(e.targets[0]);
    }
    expect(g.edges!.map((e) => e.id)).toEqual(l.wires.map((w) => w.id));
  });

  it("keeps the spike's root options, packs components in model order and breaks cycles by the positions it hands ELK", () => {
    expect(g.layoutOptions).toMatchObject({
      "elk.algorithm": "layered", "elk.direction": "RIGHT", "elk.edgeRouting": "ORTHOGONAL",
      "elk.layered.considerModelOrder.components": "MODEL_ORDER",
      "elk.layered.cycleBreaking.strategy": "INTERACTIVE",
    });
  });

  it("large's root: hands each block an x in rank order, the input pins first, the children by forwardRanks, the output pins last", () => {
    const f = level("large");
    const fg = elkGraph(f, new Map(f.blocks.map((b): [string, BlockSize] => [b.id, { width: 80, height: 40, ports: [] }])));
    const x = new Map(fg.children!.map((c) => [c.id, c.x!]));
    const ranks = forwardRanks(f);
    const children = [...ranks.keys()].sort((a, b) => ranks.get(a)! - ranks.get(b)!);
    const ins = f.blocks.filter((b) => b.role === "in").map((b) => x.get(b.id)!);
    const outs = f.blocks.filter((b) => b.role === "out").map((b) => x.get(b.id)!);
    const xs = children.map((c) => x.get(c)!);
    expect(xs.every((v, i) => i === 0 || v > xs[i - 1])).toBe(true);
    expect([ins.length, outs.length]).toEqual([4, 2]);
    expect(Math.max(...ins)).toBeLessThan(xs[0]);
    expect(Math.min(...outs)).toBeGreaterThan(xs.at(-1)!);
    expect(fg.children!.every((c) => c.y === 0)).toBe(true);
  });

  it("containers: pins its input pin first and its output pin last, every port on its side", () => {
    const c = level("containers");
    const pinSizes = new Map<string, BlockSize>(c.blocks.map((b): [string, BlockSize] => [b.id, {
      width: 80, height: 40,
      ports: b.role === "in" ? [{ side: "out", name: b.name, x: 80, y: 20 }]
        : b.role === "out" ? [{ side: "in", name: b.name, x: 0, y: 20 }]
        : [...b.inputs.map((name) => ({ side: "in" as const, name, x: 0, y: 20 })),
           ...b.outputs.map((name) => ({ side: "out" as const, name, x: 80, y: 20 }))],
    }]));
    const children = elkGraph(c, pinSizes).children!;
    const constraint = (role: string) => children.filter((n) => c.blocks.find((b) => b.id === n.id)!.role === role)
      .map((n) => [n.id, n.layoutOptions!["elk.layered.layering.layerConstraint"]]);
    expect(constraint("in")).toEqual([[inPinId("u"), "FIRST_SEPARATE"]]);
    expect(constraint("out")).toEqual([[outPinId("y"), "LAST_SEPARATE"]]);
    for (const n of children) {
      expect(n.ports!.map((p) => p.layoutOptions!["elk.port.side"]))
        .toEqual(pinSizes.get(n.id)!.ports.map((p) => (p.side === "in" ? "WEST" : "EAST")));
    }
  });
});

describe("elkGraph's regions", () => {
  /** Every block at 80 by 40, its ports on the edges. */
  const sized = (l: Level) => new Map<string, BlockSize>(l.blocks.map((b): [string, BlockSize] => [b.id, {
    width: 80, height: 40,
    ports: b.role === "in" ? [{ side: "out", name: b.name, x: 80, y: 20 }]
      : b.role === "out" ? [{ side: "in", name: b.name, x: 0, y: 20 }]
      : [...b.inputs.map((name) => ({ side: "in" as const, name, x: 0, y: 20 })),
         ...b.outputs.map((name) => ({ side: "out" as const, name, x: 80, y: 20 }))],
  }]));

  it("containers' root nests gains' and pair's members in two compound nodes, across the hierarchy", () => {
    const m = fixtureModel("containers");
    const l = level("containers");
    const g = elkGraph(l, sized(l), regionsOf(m.tree!, ""));
    expect(g.layoutOptions!["elk.hierarchyHandling"]).toBe("INCLUDE_CHILDREN");
    expect(g.children!.map((c) => [c.id, c.children?.map((k) => k.id)])).toEqual([
      [inPinId("u"), undefined], ["region:gains", ["gains/a", "gains/b"]], ["region:pair", ["pair/1"]],
      ["s1", undefined], ["s2", undefined], ["scale", undefined], [outPinId("y"), undefined],
    ]);
    const region = g.children!.find((c) => c.id === "region:gains")!;
    expect(region.layoutOptions).toEqual({ "elk.padding": "[top=28,left=12,bottom=12,right=12]", "elk.layered.cycleBreaking.strategy": "INTERACTIVE" });
    expect(g.edges).toHaveLength(7);
  });

  it("containers' root: a region sits at its first-ranked member's x, each member at its own x less the region's", () => {
    const m = fixtureModel("containers");
    const l = level("containers");
    const flat = new Map(elkGraph(l, sized(l)).children!.map((c) => [c.id, c.x!]));
    const g = elkGraph(l, sized(l), regionsOf(m.tree!, ""));
    for (const r of regionsOf(m.tree!, "")) {
      const node = g.children!.find((c) => c.id === `region:${r.path}`)!;
      expect(node.x).toBe(Math.min(...r.members.map((p) => flat.get(p)!)));
      for (const k of node.children!) expect(node.x! + k.x!, k.id).toBe(flat.get(k.id));
    }
  });

  it("a region whose second-declared member ranks first sits at that member's x", () => {
    const child = (id: string): Block => ({ id, role: "primitive", path: id, segment: id, displayName: "P", inputs: ["in"], outputs: ["out"] });
    const l: Level = {
      path: "", blocks: [child("r/a"), child("r/b")],
      wires: [{ id: portId("r/a", "in", "in"), from: { block: "r/b", port: "out" }, to: { block: "r/a", port: "in" } }],
    };
    expect([...forwardRanks(l)]).toEqual([["r/b", 0], ["r/a", 1]]);
    const flat = new Map(elkGraph(l, sized(l)).children!.map((c) => [c.id, c.x!]));
    const node = elkGraph(l, sized(l), [{ path: "r", field: "r", members: ["r/a", "r/b"] }]).children![0];
    expect(node.x).toBe(flat.get("r/b"));
    expect(node.children!.map((k) => [k.id, node.x! + k.x!])).toEqual([["r/a", flat.get("r/a")], ["r/b", flat.get("r/b")]]);
  });

  it("flight_modes's root, with no region, builds the flat graph with increment 5's options and the ELK pass's thoroughness", () => {
    const m = fixtureModel("flight_modes");
    const l = level("flight_modes");
    const g = elkGraph(l, sized(l), regionsOf(m.tree!, ""));
    expect(g).toEqual(elkGraph(l, sized(l)));
    expect(g.layoutOptions).toEqual({
      "elk.algorithm": "layered",
      "elk.direction": "RIGHT",
      "elk.edgeRouting": "ORTHOGONAL",
      "elk.layered.considerModelOrder.strategy": "NODES_AND_EDGES",
      "elk.layered.considerModelOrder.components": "MODEL_ORDER",
      "elk.layered.cycleBreaking.strategy": "INTERACTIVE",
      "elk.spacing.nodeNode": "24",
      "elk.layered.spacing.nodeNodeBetweenLayers": "40",
      "elk.layered.spacing.edgeNodeBetweenLayers": "14",
      "elk.spacing.edgeEdge": "6",
      "elk.padding": "[top=20,left=20,bottom=20,right=20]",
      "elk.layered.thoroughness": "20",
    });
    expect(g.children!.map((c) => c.id)).toEqual(l.blocks.map((b) => b.id));
    expect(g.children!.every((c) => c.children === undefined)).toBe(true);
  });
});

describe("elkGraph's type labels", () => {
  it("flight_modes's root: each given port's label on its first wire alone, at the wire's tail; a port not given none", () => {
    const m = fixtureModel("flight_modes");
    const l = level("flight_modes");
    const sizes = new Map<string, BlockSize>(l.blocks.map((b): [string, BlockSize] => [b.id, { width: 80, height: 40, ports: [] }]));
    const ports = labelledPorts(m, l);
    const given = ports.filter((p) => p.port !== "sensing|out|h_meas");
    const labels = new Map(given.map((p, i) => [p.port, { text: `T${i}`, width: 20 + i, height: 11 }]));
    const edges = elkGraph(l, sizes, [], labels).edges!;
    const first = new Map(given.map((p) => [p.wires[0], p.port]));
    for (const e of edges) {
      const port = first.get(e.id);
      if (!port) expect(e.labels, e.id).toBeUndefined();
      else expect(e.labels, e.id).toEqual([{ id: `label:${port}`, ...labels.get(port)!, layoutOptions: { "elk.edgeLabels.placement": "TAIL" } }]);
    }
    // h_ref and sensing's h_meas each fan out to two wires: one label on h_ref's first, none on h_meas's
    const href = ports.find((p) => p.port === "⟨in⟩h_ref|out|h_ref")!.wires;
    expect(href.map((w) => edges.find((e) => e.id === w)!.labels?.length ?? 0)).toEqual([1, 0]);
    expect(ports.find((p) => p.port === "sensing|out|h_meas")!.wires.map((w) => edges.find((e) => e.id === w)!.labels)).toEqual([undefined, undefined]);
    expect(edges.filter((e) => e.labels).length).toBe(given.length);
  });
});

describe("parsePortId", () => {
  it("reads a port id's block, side and name back from its end", () => {
    expect(parsePortId(portId("tracker/x_pack", "in", "in1"))).toEqual({ block: "tracker/x_pack", side: "in", name: "in1" });
    expect(parsePortId(portId(inPinId("h_ref"), "out", "h_ref"))).toEqual({ block: "⟨in⟩h_ref", side: "out", name: "h_ref" });
  });
});
