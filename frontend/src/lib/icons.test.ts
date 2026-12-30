import { describe, expect, it } from "vitest";
import type { KindMarker, Node, PrimitiveNode } from "./descriptor";
import { fixtureModel } from "./fixtures";
import { iconOf } from "./icons";

/** An inline primitive of a type, its one output of a kind. */
function primitive(type: string, extra: Partial<PrimitiveNode> = {}, kind: KindMarker = { kind: "float" }): Node {
  return {
    path: "x", type, signature: type, parameters: [], class: "primitive", tier: "continuous",
    timing: { anchor: 0, D: 1, phi: 0 }, rates: [], inputs: [], outputs: [{ name: "y", type: "Float64", kind, pinned: false }], ...extra,
  };
}
const B = "Redstone.Library.";
const node = (fixture: string, path: string) => fixtureModel(fixture).tree!.byPath.get(path)!;

describe("iconOf", () => {
  it("maps every roster key to its id and kind", () => {
    const roster: [string, string, "text" | "glyph"][] = [
      ["SumJunction", "sum", "glyph"], ["Or", "or", "glyph"], ["And", "and", "glyph"],
      ["Pack", "pack", "glyph"], ["Unpack", "unpack", "glyph"],
      ["Integrator", "integrator", "text"], ["LimitedIntegrator", "limited-integrator", "glyph"],
      ["DiscreteIntegrator", "discrete-integrator", "glyph"],
      ["DiscreteLimitedIntegrator", "discrete-limited-integrator", "glyph"],
      ["UnitDelay", "unit-delay", "text"], ["Delay", "delay", "text"], ["FirstOrderLag", "lag", "text"],
      ["StateSpace", "state-space", "text"], ["DiscreteStateSpace", "state-space", "text"],
      ["TransferFunction", "transfer-function", "text"],
      ["DiscreteTransferFunction", "transfer-function-z", "text"],
      ["Constant", "constant", "text"], ["Step", "step", "glyph"], ["Source", "source", "text"],
      ["GaussianWhiteNoise", "noise", "glyph"], ["Switch", "switch", "glyph"], ["Relay", "relay", "glyph"],
      ["RateLimiter", "rate-limiter", "glyph"], ["Freeze", "freeze", "glyph"], ["StopRequest", "stop", "glyph"],
      ["PID", "pid", "text"], ["DiscretePID", "pid", "text"], ["LQRTracker", "lqr", "text"],
      ["DiscreteLQRTracker", "lqr", "text"],
      ["Fn", "fn", "text"], ["Fields", "fields", "glyph"], ["LimitedDoubleIntegrator", "limited-double-integrator", "glyph"],
      ["Sequence", "sequence", "glyph"], ["Select", "select", "glyph"], ["Backlash", "backlash", "glyph"],
      ["Comparator", "comparator", "text"],
    ];
    expect(roster).toHaveLength(36);
    for (const [key, id, kind] of roster) {
      const i = iconOf(primitive(B + key, { parameters: [{ name: "value", value: "1.0" }] }));
      expect([key, i?.id, i?.kind]).toEqual([key, id, kind]);
    }
    const texts = ["Integrator", "UnitDelay", "FirstOrderLag", "StateSpace", "TransferFunction", "DiscreteTransferFunction", "Source", "PID", "LQRTracker", "Fn", "Comparator"]
      .map((k) => iconOf(primitive(B + k))!.text);
    expect(texts).toEqual(["1/s", "z⁻¹", "1/(τs+1)", "ẋ=Ax+Bu", "N(s)/D(s)", "N(z)/D(z)", "f(t)", "PID", "LQR", "f(u)", "u≥c"]);
  });

  it("keys on the alias before the type, and gives a user type or an unaliased Junction none", () => {
    expect(iconOf(node("flight_modes", "tracker/x_pack"))?.id).toBe("pack");
    expect(node("flight_modes", "tracker/x_pack").type).toBe(`${B}Junction`);
    expect(iconOf(node("flight_modes", "plant"))).toBeUndefined();
    expect(iconOf(primitive(`${B}Group`))).toBeUndefined();
    expect(iconOf(primitive("Main.Synthetic.Pack"))).toBeUndefined();
    expect(iconOf(node("library", "fn"))).toBeUndefined();
  });

  it("writes a Constant's value, its opened entries joined", () => {
    expect(iconOf(node("kinds", "i"))).toMatchObject({ id: "constant", kind: "text", text: "0" });
    expect(iconOf(node("kinds", "v"))?.text).toBe("[1.0, 2.0]");
    expect(iconOf(node("kinds", "nt"))?.text).toBe("a=1.0, b=2.0");
  });

  it("writes an Fn's call where f is a prefix operator or a name, the whole in the title", () => {
    expect(iconOf(node("flight_modes", "cascade/to_elevator"))).toEqual({ id: "fn", kind: "text", text: "-u", cut: true, title: "Fn -u" });
    expect(iconOf(node("library", "apply"))).toEqual({ id: "fn", kind: "text", text: "half(u)", cut: true, title: "Fn half(u)" });
    const text = (f: string) => iconOf(primitive(`${B}Fn`, { parameters: [{ name: "f", value: f }] }))?.text;
    expect(["+", "!", "~", "sin", "Float64", "_g2", "Δ!", "f′", "∂f₁"].map(text)).toEqual(["+u", "!u", "~u", "sin(u)", "Float64(u)", "_g2(u)", "Δ!(u)", "f′(u)", "∂f₁(u)"]);
  });

  it("keeps f(u) for an Fn over an anonymous function, another expression, an infix operator or a cut summary", () => {
    for (const path of ["tracker/engaged_pair", "selection/cascade_engaged", "selection/tracker_engaged"])
      expect(iconOf(node("flight_modes", path)), path).toEqual({ id: "fn", kind: "text", text: "f(u)", title: "Fn" });
    for (const f of ["#2", "sin ∘ half", "Gain(2.0)", "*", "!=", "Vector{Float64}", `${"a".repeat(80)}…`])
      expect(iconOf(primitive(`${B}Fn`, { parameters: [{ name: "f", value: f }] }))?.text, f).toBe("f(u)");
  });

  it("reads Delay's K from the signature's integer type parameter", () => {
    expect(iconOf(primitive(`${B}Delay`, { signature: `${B}Delay{3, Float64}` }))?.text).toBe("z⁻³");
    expect(iconOf(primitive(`${B}Delay`, { signature: `${B}Delay{Float64, 12}` }))?.text).toBe("z⁻¹²");
    expect(iconOf(primitive(`${B}Delay`, { signature: `${B}Delay{Float64, K}` }))?.text).toBe("z⁻ᴷ");
    expect(iconOf(primitive(`${B}Delay`, { signature: `${B}Delay{StaticArraysCore.SVector{2, Float64}, 4}` }))?.text).toBe("z⁻⁴");
    expect(iconOf(node("library", "delay"))?.text).toBe("z⁻³");
  });

  it("gives a Discretized its wrapped system's discrete icon, the system's name qualified or bare in the signature, and none for any other system", () => {
    expect(iconOf(node("library", "zoh_ss"))).toMatchObject({ id: "state-space", text: "ẋ=Ax+Bu", title: "Discretized" });
    expect(iconOf(node("library", "zoh_tf"))).toMatchObject({ id: "transfer-function-z", text: "N(z)/D(z)", title: "Discretized" });
    expect(iconOf(primitive(`${B}Discretized`, { signature: "Discretized{false, TransferFunction{1, false, 1, 2, 1}}" }))?.id).toBe("transfer-function-z");
    for (const system of ["Main.MySystem", "Main.Integrator", "Integrator{2}", "Main.TransferFunction{1}", "Main.Redstone.Library.StateSpace"])
      expect(iconOf(primitive(`${B}Discretized`, { signature: `${B}Discretized{true, ${system}}` })), system).toBeUndefined();
  });

  it("keys library's seven components added at the pin to 6afd6fb", () => {
    const paths = ["apply", "fields", "ld_integrator", "sequence", "select", "backlash", "comparator"];
    expect(paths.map((p) => iconOf(node("library", p))?.id)).toEqual(
      ["fn", "fields", "limited-double-integrator", "sequence", "select", "backlash", "comparator"]);
  });

  it("gives descent's stop request its octagon", () => {
    expect(iconOf(node("descent", "stop"))).toMatchObject({ id: "stop", kind: "glyph" });
  });
});
