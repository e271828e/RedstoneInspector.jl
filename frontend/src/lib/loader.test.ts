import { describe, expect, it } from "vitest";
import { exampleOf, examplePath, outputsOf, parseDescriptor, structureOf, type Loaded } from "./loader";
import { fixtureJson, fixtureNames, fixtureText } from "./fixtures";

const edit = (name: string, change: (d: any) => void): string => {
  const d = fixtureJson(name) as any;
  change(d);
  return JSON.stringify(d);
};
const loaded = (text: string, fileName?: string): Loaded => {
  const r = parseDescriptor(text, fileName);
  if (!r.ok) throw new Error(r.reason);
  return r;
};
const refusal = (text: string): string => {
  const r = parseDescriptor(text);
  if (r.ok) throw new Error("loaded");
  return r.reason;
};

describe("the fixtures", () => {
  it.each(fixtureNames())("%s loads with no note", (name) => {
    const r = loaded(fixtureText(name), `${name}.json`);
    expect(r.note).toBeUndefined();
    expect(r.descriptor.format_version).toEqual({ major: 6, minor: 1 });
  });

  it("labels aircraft by its file name, else by the root's display name", () => {
    expect(loaded(fixtureText("aircraft"), "aircraft.json").label).toBe("aircraft");
    expect(loaded(fixtureText("aircraft")).label).toBe("Group");
  });

  it.each(fixtureNames().filter((n) => n !== "aircraft" && n !== "longitudinal_deployment"))("labels %s by its envelope name ahead of the file name", (name) => {
    expect(loaded(fixtureText(name), "renamed.json").label).toBe(name);
    expect(loaded(fixtureText(name)).label).toBe(name);
  });

  it("labels longitudinal_deployment Longitudinal, as it would a reader's own with no name, the root's display name (§8.3)", () => {
    expect(loaded(fixtureText("longitudinal_deployment"), "longitudinal_deployment.json").label).toBe("Longitudinal");
    expect(loaded(edit("longitudinal_deployment", (d) => delete d.name)).label).toBe("Longitudinal");
  });

  it("labels a nameless structureless failure by its kind with no file name", () => {
    const text = edit("failure_structure", (d) => delete d.name);
    expect(loaded(text).label).toBe("failure");
    expect(loaded(text, "f.json").label).toBe("f");
  });

  it("loads failure_structure with no structure and no outputs", () => {
    const d = loaded(fixtureText("failure_structure")).descriptor;
    expect(d.kind).toBe("failure");
    expect(structureOf(d)).toBeUndefined();
    expect(outputsOf(d)).toBeUndefined();
  });

  it("reads the sections of a build, a deployment and a failure", () => {
    for (const name of ["flight_modes", "flight_modes_deployment"]) {
      const d = loaded(fixtureText(name)).descriptor;
      expect(structureOf(d)?.nodes).toHaveLength(42);
      expect(outputsOf(d)?.order.length).toBeGreaterThan(0);
    }
    for (const [name, n] of [["failure_cycle", 3], ["failure_nested", 4], ["failure_probe", 5]] as const) {
      const f = loaded(fixtureText(name)).descriptor;
      expect(structureOf(f)?.nodes).toHaveLength(n);
      expect(outputsOf(f)).toBeUndefined();
    }
  });
});

describe("the header check", () => {
  it("refuses another major version, naming both: a 5.0 file, the format before the core's D-585, and a 7.0 one", () => {
    const reason = refusal(edit("descent", (d) => (d.format_version = { major: 5, minor: 0 })));
    expect(reason).toBe("This file is in descriptor format 5.0, which this page cannot read; it reads format 6.1.");
    expect(refusal(edit("descent", (d) => (d.format_version.major = 7)))).toMatch(/format 7\.1\b.*format 6\.1\b/);
  });

  it("refuses a file with no format_version", () => {
    expect(refusal(edit("descent", (d) => delete d.format_version))).toMatch(/format_version/);
  });

  it("loads a newer minor version with a note", () => {
    const r = loaded(edit("descent", (d) => (d.format_version.minor = 2)));
    expect(r.note).toBe("format 6.2, newer than this page's 6.1; unknown fields ignored");
  });

  it("loads an older minor version with no note", () => {
    expect(loaded(edit("descent", (d) => (d.format_version.minor = 0))).note).toBeUndefined();
  });

  // the core's exact-arithmetic report, section 2.8: JSON.parse reads an integer into a float
  const ROUNDED = "an integer past 2⁵³; timing values may show rounded";
  // the digits go in as text, since JSON.stringify would write the float's
  const period = (den: string, minor = 0): string =>
    edit("rates", (d) => {
      d.format_version.minor = minor;
      d.build.structure.anchors[0].dt.den = "DEN";
    }).replace('"DEN"', den);
  it("loads an integer JSON.parse may round, 2^53 and up or its negative, with a note", () => {
    expect(period("2305843009213693951")).toContain('"den":2305843009213693951}');
    expect(loaded(period("2305843009213693951")).note).toBe(ROUNDED);
    expect(loaded(period("9007199254740992")).note).toBe(ROUNDED);
    expect(loaded(period("-9007199254740992")).note).toBe(ROUNDED);
  });

  it("loads 2^53 - 1, the last integer every neighbor of which is exact, with no note", () => {
    expect(loaded(period("9007199254740991")).note).toBeUndefined();
    expect(loaded(period("-9007199254740991")).note).toBeUndefined();
  });

  it("joins the newer minor version's note and the rounded integer's", () => {
    expect(loaded(period("2305843009213693951", 2)).note).toBe(`format 6.2, newer than this page's 6.1; unknown fields ignored · ${ROUNDED}`);
  });

  it("refuses text that is not JSON", () => {
    expect(refusal("{ not json")).toMatch(/not JSON/);
  });

  it("refuses an unknown kind, naming it", () => {
    expect(refusal(edit("descent", (d) => (d.kind = "simulation")))).toMatch(/"simulation"/);
  });

  it("refuses a missing body, naming its key", () => {
    expect(refusal(edit("descent", (d) => delete d.build))).toMatch(/no build body/);
  });

  it("refuses a null body as a missing one", () => {
    expect(refusal(edit("descent", (d) => (d.build = null)))).toMatch(/no build body/);
    expect(refusal(edit("flight_modes_deployment", (d) => (d.deployment = null)))).toMatch(/no deployment body/);
    expect(refusal(edit("failure_cycle", (d) => (d.failure = null)))).toMatch(/no failure body/);
  });

  it("refuses a build or a deployment without structure.nodes, and a failure whose structure lacks it, naming it", () => {
    expect(refusal(edit("descent", (d) => delete d.build.structure))).toMatch(/build\.structure\.nodes/);
    expect(refusal(edit("descent", (d) => delete d.build.structure.nodes))).toMatch(/build\.structure\.nodes/);
    expect(refusal(edit("flight_modes_deployment", (d) => delete d.deployment.build.structure)))
      .toMatch(/deployment\.build\.structure\.nodes/);
    expect(refusal(edit("failure_cycle", (d) => (d.failure.structure = {})))).toMatch(/failure\.structure\.nodes/);
  });

  it("accepts a failure with or without structure", () => {
    expect(loaded(edit("failure_cycle", (d) => delete d.failure.structure)).descriptor.kind).toBe("failure");
  });
});

describe("the example a link names", () => {
  it("reads the example a search text names, none without the parameter, beside a tab's", () => {
    expect(exampleOf("")).toBeUndefined();
    expect(exampleOf("?tab=variant")).toBeUndefined();
    expect(exampleOf("?example=autopilot")).toBe("autopilot");
    expect(exampleOf("?tab=variant&example=algebraic_loop")).toBe("algebraic_loop");
    expect(exampleOf("?example=")).toBe("");
    expect(exampleOf("?example=..%2Fx")).toBe("../x");
  });

  it("gives an example's file under the page's folder, and none for a name that could leave it", () => {
    expect(examplePath("autopilot")).toBe("examples/autopilot.json");
    expect(examplePath("algebraic_loop-2")).toBe("examples/algebraic_loop-2.json");
    for (const name of ["", "../x", "a/b", "a.b", "//example.org/x", "https://example.org/x", "a b", "a?b", "a#b", "a%2Fb", "a\\b", "é"]) {
      expect(examplePath(name)).toBeUndefined();
    }
  });
});
