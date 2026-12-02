import { describe, expect, it } from "vitest";
import { fixtureModel } from "./fixtures";
import { beneath, CAP, hitSelection, levelHits, marked, parseQuery, ranges, searchModel, stepHit } from "./search";

const modes = fixtureModel("flight_modes");
const find = (fixture: string, q: string) => searchModel(fixture === "flight_modes" ? modes : fixtureModel(fixture), parseQuery(q));
const faceTriple = (f: { path: string; side: string; name: string }) => [f.path, f.side, f.name];

describe("parseQuery", () => {
  it("takes the three prefixes spelled exactly, lower-cases, and reads anything else as a bare term", () => {
    expect(parseQuery("  path:Sensing  H ")).toEqual([{ field: "path", text: "sensing" }, { field: undefined, text: "h" }]);
    expect(parseQuery("TYPE:junction")).toEqual([{ field: undefined, text: "type:junction" }]);
    expect(parseQuery("doc:x face:in1")).toEqual([{ field: undefined, text: "doc:x" }, { field: "face", text: "in1" }]);
    expect(parseQuery("")).toEqual([]);
  });

  it("reads a prefix with no text after it as no term, so a query of bare prefixes is the empty query", () => {
    expect(parseQuery("face:")).toEqual([]);
    expect(parseQuery("path: type: face:")).toEqual([]);
    expect(find("flight_modes", "face:").total).toBe(0);
    expect(find("flight_modes", "type:").total).toBe(0);
  });
});

describe("a prefix standing alone (workspace.md answer 5 as amended by the look pass, 2.1)", () => {
  it("applies to the next word when that word is bare, so face: out reads as face:out", () => {
    expect(parseQuery("face: out")).toEqual(parseQuery("face:out"));
    expect(parseQuery("face:  H path:x")).toEqual([{ field: "face", text: "h" }, { field: "path", text: "x" }]);
    expect(parseQuery("face: out in")).toEqual([{ field: "face", text: "out" }, { field: undefined, text: "in" }]);
  });
  it("is no term before a prefixed word or at the end, the nearer prefix taking the word", () => {
    expect(parseQuery("face: path:x")).toEqual([{ field: "path", text: "x" }]);
    expect(parseQuery("x face:")).toEqual([{ field: undefined, text: "x" }]);
    expect(parseQuery("path: face: out")).toEqual([{ field: "face", text: "out" }]);
  });
  it("on rates, face: out lists the faces named out alone, where the bare out also matched fast/outer's path", () => {
    const lone = find("rates", "face: out"), bare = find("rates", "out");
    expect(lone).toEqual(find("rates", "face:out"));
    expect(lone.nodes).toEqual([]);
    expect(bare.nodes.map((n) => n.path)).toContain("fast/outer");
  });
});

describe("stepHit, n and N", () => {
  const tree = modes.tree!;
  it("walks the full order from the first or the last, after a selected hit, and wraps both ways", () => {
    const f = find("flight_modes", "h");
    const all = [...f.nodes, ...f.faces].map((h) => hitSelection(tree, "", h));
    expect(stepHit(tree, "", f, undefined, 1)).toEqual(all[0]);
    expect(stepHit(tree, "", f, undefined, -1)).toEqual(all[22]);
    expect(stepHit(tree, "", f, all[3], 1)).toEqual(all[4]);
    expect(stepHit(tree, "", f, all[4], -1)).toEqual(all[3]);
    expect(stepHit(tree, "", f, all[22], 1)).toEqual(all[0]);
    expect(stepHit(tree, "", f, all[0], -1)).toEqual(all[22]);
    // a selection that is no hit starts the walk afresh
    expect(stepHit(tree, "", f, { level: "", target: { kind: "block", id: "plant" } }, 1)).toEqual(all[0]);
    expect(stepHit(tree, "", find("flight_modes", "zzz"), undefined, 1)).toBeUndefined();
  });

  it("walks past the cap: on large's b, N from nothing selects the 171st hit, not the 100th row", () => {
    const large = fixtureModel("large");
    const f = searchModel(large, parseQuery("b"));
    expect(f.total).toBeGreaterThan(CAP);
    const last = [...f.nodes, ...f.faces].at(-1)!;
    expect(stepHit(large.tree!, "", f, undefined, -1)).toEqual(hitSelection(large.tree!, "", last));
    expect(stepHit(large.tree!, "", f, hitSelection(large.tree!, "", f.rows[CAP - 1]), 1))
      .toEqual(hitSelection(large.tree!, "", [...f.nodes, ...f.faces][CAP]));
  });
});

describe("searchModel, the oracle's table", () => {
  it("flight_modes h: 8 nodes and 15 faces, the root's h_ref first", () => {
    const f = find("flight_modes", "h");
    expect(f.nodes.map((h) => h.path)).toEqual([
      "sensing/imu/q_noise", "sensing/ins/θ_noise", "sensing/ins/γ_noise", "sensing/air_data/h_noise", "sensing/air_data/h_meas",
      "sensing/air_data/V_noise", "cascade/h_ctl", "selection/latch",
    ]);
    expect(f.faces).toHaveLength(15);
    expect(faceTriple(f.faces[0])).toEqual(["", "in", "h_ref"]);
    expect(f.total).toBe(23);
    expect(f.rows).toHaveLength(23);
    // the rows: the nodes group, then the faces group
    expect(f.rows.slice(0, 8)).toEqual(f.nodes);
    expect(f.rows.slice(8)).toEqual(f.faces);
  });

  it.each([
    ["type:Junction", 4, 15], ["face:in1", 0, 4], ["path:sensing", 14, 40], ["plant", 1, 0], ["zzz", 0, 0],
    ["δ", 8, 26], ["type:junction face:y", 0, 4],
  ])("flight_modes %s: %i nodes and %i faces", (q, nodes, faces) => {
    const f = find("flight_modes", q);
    expect([f.nodes.length, f.faces.length]).toEqual([nodes, faces]);
  });

  it("flight_modes: path:plant face:h is plant's h alone, plant is the one node", () => {
    const f = find("flight_modes", "path:plant face:h");
    expect(f.nodes).toEqual([]);
    expect(f.faces.map(faceTriple)).toEqual([["plant", "out", "h"]]);
    expect(find("flight_modes", "plant").nodes.map((h) => h.path)).toEqual(["plant"]);
  });

  it("TYPE:junction reads as a bare term", () => {
    expect(find("flight_modes", "TYPE:junction").total).toBe(0);
  });

  it("a face: term disqualifies node hits", () => {
    expect(find("flight_modes", "face:sensing").nodes).toEqual([]);
  });

  it("large b: 170 nodes, 100 rows, total 170", () => {
    const f = find("large", "b");
    expect(f.nodes).toHaveLength(170);
    expect(f.rows).toHaveLength(CAP);
    expect(CAP).toBe(100);
    expect(f.total).toBe(170);
  });

  it("emphasises the matched text per field", () => {
    const f = find("flight_modes", "path:plant face:h");
    expect(f.faces[0].match).toEqual({ path: [[0, 5]], name: [[0, 1]], type: [] });
    expect(f.faces[0].type).toBeUndefined();
    const n = find("flight_modes", "cascade h").nodes[0];
    expect(n.path).toBe("cascade/h_ctl");
    expect(n.match.path).toEqual([[0, 7], [8, 9]]);
    expect(ranges("aXa", ["a", "xa"])).toEqual([[0, 3]]);
  });
});

describe("a face hit's type", () => {
  it("a type: term shows the owner's type on each face hit, the display name holding the match, else the qualified alias, the match marked", () => {
    const short = find("flight_modes", "type:pack face:in1").faces;
    expect(short.map((h) => [h.path, h.name, h.type, h.match.type])).toEqual(
      ["x_pack", "z_pack", "z_ref_pack", "track_pack"].map((p) => [`tracker/${p}`, "in1", "Pack", [[0, 4]]]));
    const long = find("flight_modes", "type:library.pack face:in2").faces;
    expect(long.map((h) => [h.type, h.match.type])).toEqual(Array(4).fill(["Redstone.Library.Pack", [[9, 21]]]));
  });

  it("a face hit found without a type: term shows no type", () => {
    const f = find("flight_modes", "path:x_pack in1").faces;
    expect(f.map((h) => [h.name, h.type])).toEqual([["in1", undefined]]);
  });
});

describe("marked and beneath", () => {
  it("rates hold: marked at fast/outer/hold and slow/hold, 1 beneath fast, fast/outer and slow", () => {
    const m = fixtureModel("rates");
    const marks = marked(searchModel(m, parseQuery("hold")));
    expect([...marks].sort()).toEqual(["fast/outer/hold", "slow/hold"]);
    const b = beneath(m.tree!, marks);
    expect([b.get("fast"), b.get("fast/outer"), b.get("slow")]).toEqual([1, 1, 1]);
  });

  it("flight_modes h: beneath sensing 11, cascade 1, selection 1, tracker and actuators 0", () => {
    const f = find("flight_modes", "h");
    const b = beneath(modes.tree!, marked(f));
    expect(["sensing", "cascade", "selection", "tracker", "actuators"].map((p) => b.get(p) ?? 0)).toEqual([11, 1, 1, 0, 0]);
  });

  it("counts a node owning several face hits once", () => {
    const f = find("flight_modes", "type:Junction");
    const marks = marked(f);
    expect(marks.size).toBe(4);
    expect(beneath(modes.tree!, marks).get("tracker")).toBe(4);
  });
});

describe("levelHits", () => {
  it("flight_modes h on the root: no block hits, three closed assemblies beneath, seven port squares, the h_ref pin", () => {
    const h = levelHits(modes.tree!, "", find("flight_modes", "h"));
    expect([...h.blocks]).toEqual(["⟨in⟩h_ref"]);
    expect([...h.under].sort()).toEqual(["cascade", "selection", "sensing"]);
    expect(h.ports.size).toBe(7);
  });

  it("flight_modes path:sensing on the root: sensing a hit, not beneath, its ten ports", () => {
    const h = levelHits(modes.tree!, "", find("flight_modes", "path:sensing"));
    expect([...h.blocks]).toEqual(["sensing"]);
    expect([...h.under]).toEqual([]);
    expect([...h.ports].sort()).toEqual([
      ...["V", "h", "q", "γ", "θ"].map((n) => `sensing|in|${n}`), ...["V_meas", "h_meas", "q_meas", "γ_meas", "θ_meas"].map((n) => `sensing|out|${n}`),
    ]);
  });
});
