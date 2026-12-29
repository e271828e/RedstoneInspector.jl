import { describe, expect, it } from "vitest";
import { fixtureJson, fixtureModel } from "../lib/fixtures";
import { parseDescriptor } from "../lib/loader";
import { loadModel } from "../lib/model";
import {
  clearDiagnosticFocus, clearRoute, climb, closeHelp, diagnosticCount, escape, hashOf, isHelpHash, levelOfHash, load, open, openFromHistory, openHelp,
  select, session, setQuery, setSection, setView, toggleDiagnosticFocus, toggleExpanded, toggleHelp, toggleLegendFocus, trace,
} from "./session.svelte";

describe("the drawer's open rule on load", () => {
  it("warning, a build carrying one warning and no diagnostic, loads with the drawer closed, the warning counted", () => {
    const m = fixtureModel("warning");
    load(m);
    expect(session.drawer).toEqual({ open: false, tab: "diagnostics" });
    expect(diagnosticCount(m)).toBe(1);
  });

  it("a deployment's own warning alone leaves the drawer closed and counts on the tab (an inline copy of timing_deployment; the core writes no such file today; §5.8, §5.9)", () => {
    // The core fills no deployment's warnings today (its D-485), so the row is invented, no kind existing to copy.
    const d = fixtureJson("timing_deployment") as any;
    d.deployment.warnings = [{ kind: "EmptyFaceSelection", severity: "warning", path: "", message: "the deployment's own" }];
    const loaded = parseDescriptor(JSON.stringify(d), "timing_deployment.json");
    if (!loaded.ok) throw new Error(loaded.reason);
    const m = loadModel(loaded);
    load(m);
    expect(session.drawer).toEqual({ open: false, tab: "diagnostics" });
    expect(diagnosticCount(m)).toBe(1);
  });

  it("a failure carrying one diagnostic loads with the drawer open on diagnostics", () => {
    load(fixtureModel("failure_cycle"));
    expect(session.drawer).toEqual({ open: true, tab: "diagnostics" });
  });
});

describe("load: a replacement rekeys, a refusal unloads", () => {
  it("rekeys a second model, notes a fallen level and starts fresh after a refusal", () => {
    load(fixtureModel("flight_modes"));
    open("sensing");
    select({ level: "sensing", target: { kind: "block", id: "sensing/imu" } });
    setQuery("h");
    load(fixtureModel("flight_modes_deployment"));
    expect(session.level).toBe("sensing");
    expect(session.selection?.target.id).toBe("sensing/imu");
    expect(session.note).toBeUndefined();
    load(fixtureModel("rates"));
    expect(session.level).toBe("");
    expect(session.note).toBe("`sensing` is not in this model; showing the root");
    expect(session.query).toBe("h");
    open("fast");
    expect(session.note).toBeUndefined();
    load(undefined);
    load(fixtureModel("flight_modes"));
    expect([session.level, session.query, session.note]).toEqual(["", "", undefined]);
    climb();
    expect(session.level).toBe("");
  });

  it("the note of a fallen level holds through a selection on the level shown and goes with one on another", () => {
    load(undefined);
    load(fixtureModel("flight_modes"));
    open("sensing");
    load(fixtureModel("rates"));
    select({ level: "", target: { kind: "block", id: "fast" } });
    expect(session.note).toBeDefined();
    select({ level: "fast", target: { kind: "block", id: "fast/outer" } });
    expect(session.note).toBeUndefined();
  });

  it("the detail pane's sections: events, parameters and faces open at first, each state kept across selections, levels, a push and a refusal (§5.14)", () => {
    expect([...session.sections]).toEqual(["events", "parameters", "faces"]);
    load(fixtureModel("flight_modes"));
    setSection("timing", true);
    setSection("faces", false);
    const open_ = () => [...session.sections].sort();
    expect(open_()).toEqual(["events", "parameters", "timing"]);
    setSection("timing", true);
    select({ level: "", target: { kind: "block", id: "plant" } });
    open("sensing");
    expect(open_()).toEqual(["events", "parameters", "timing"]);
    load(fixtureModel("flight_modes_deployment"));
    expect(open_()).toEqual(["events", "parameters", "timing"]);
    load(undefined);
    load(fixtureModel("rates"));
    expect(open_()).toEqual(["events", "parameters", "timing"]);
    setSection("timing", false);
    setSection("faces", true);
    expect(open_()).toEqual(["events", "faces", "parameters"]);
  });

  it("Escape clears a standing query first, then the selection", () => {
    load(fixtureModel("flight_modes"));
    select({ level: "", target: { kind: "block", id: "plant" } });
    setQuery("h");
    escape();
    expect([session.query, session.selection?.target.id]).toEqual(["", "plant"]);
    escape();
    expect(session.selection).toBeUndefined();
  });

  it("Escape clears the legend's focus before the query and the selection; a second click on the line clears it too", () => {
    load(fixtureModel("flight_modes"));
    select({ level: "", target: { kind: "block", id: "plant" } });
    setQuery("h");
    toggleLegendFocus("0,1,0");
    expect(session.legendFocus).toBe("0,1,0");
    escape();
    expect([session.legendFocus, session.query, session.selection?.target.id]).toEqual([undefined, "h", "plant"]);
    toggleLegendFocus("continuous");
    toggleLegendFocus("0,4,0");
    expect(session.legendFocus).toBe("0,4,0");
    toggleLegendFocus("0,4,0");
    expect(session.legendFocus).toBeUndefined();
  });

  it("the legend's focus holds across levels and a push that keeps the triple, and goes with one that does not or a fresh load", () => {
    load(fixtureModel("flight_modes"));
    toggleLegendFocus("0,4,0");
    open("cascade");
    expect(session.legendFocus).toBe("0,4,0");
    load(fixtureModel("flight_modes_deployment"));
    expect(session.legendFocus).toBe("0,4,0");
    load(fixtureModel("rates"));
    expect(session.legendFocus).toBeUndefined();
    toggleLegendFocus("continuous");
    load(undefined);
    load(fixtureModel("rates"));
    expect(session.legendFocus).toBeUndefined();
  });
});

describe("a push of a failure without a structure", () => {
  const failure = fixtureModel("failure_structure");
  const hRef = { path: "", side: "in" as const, port: "h_ref" };
  const imu = { level: "sensing", target: { kind: "block" as const, id: "sensing/imu" } };
  const view = { x: 10, y: 20, scale: 1.5 };
  /** flight_modes at `sensing`, `imu` selected, `actuators` expanded, a view, a route and a legend line standing. */
  const place = () => {
    load(undefined);
    load(fixtureModel("flight_modes"));
    open("sensing");
    select(imu);
    toggleExpanded("actuators");
    setView("sensing", view);
    trace(hRef);
    toggleLegendFocus("0,4,0");
  };

  it("shows no level, selection, route or legend line, and the next model gets them all back, two failures between", () => {
    place();
    load(failure);
    expect([session.level, session.selection, session.route, session.legendFocus, session.note, session.notice]).toEqual(["", undefined, undefined, undefined, undefined, undefined]);
    expect(session.drawer).toEqual({ open: true, tab: "diagnostics" });
    load(failure);
    load(fixtureModel("flight_modes_deployment"));
    expect([session.level, session.selection, session.route, session.legendFocus]).toEqual(["sensing", imu, hRef, "0,4,0"]);
    expect(session.expanded.has("actuators")).toBe(true);
    expect(session.views.get("sensing")).toEqual(view);
    expect([session.note, session.notice]).toEqual([undefined, undefined]);
  });

  it("compares the next model with the last one that had a structure, saying what it lacks", () => {
    place();
    load(failure);
    load(fixtureModel("rates"));
    expect([session.level, session.selection, session.route, session.legendFocus]).toEqual(["", undefined, undefined, undefined]);
    expect(session.views.size).toBe(0);
    expect(session.note).toBe("`sensing` is not in this model; showing the root");
    expect(session.notice).toBe("the route from `h_ref` no longer resolves in this model; cleared");
  });

  it("finds the legend line's anchor by the last model that had a structure, whatever its number in the next", () => {
    load(undefined);
    load(fixtureModel("rates"));
    toggleLegendFocus("1,1,0");
    load(failure);
    load(fixtureModel("timing"));
    expect(session.legendFocus).toBe("2,1,0");
  });

  it("drops the note of a level lost before it", () => {
    place();
    load(fixtureModel("rates"));
    expect(session.note).toBeDefined();
    load(failure);
    expect(session.note).toBeUndefined();
  });

  it("Escape clears what shows and leaves the hidden place", () => {
    place();
    load(failure);
    toggleDiagnosticFocus(0);
    setQuery("h");
    escape();
    expect([session.diagnosticFocus, session.query]).toEqual([undefined, "h"]);
    escape();
    expect(session.query).toBe("");
    escape();
    load(fixtureModel("flight_modes"));
    expect([session.level, session.selection, session.route, session.legendFocus]).toEqual(["sensing", imu, hRef, "0,4,0"]);
  });

  it("back moves the hidden place, so the next model opens at the level of the address", () => {
    place();
    load(failure);
    openFromHistory("");
    expect([session.level, session.selection]).toEqual(["", undefined]);
    load(fixtureModel("flight_modes"));
    expect([session.level, session.selection?.target.id]).toEqual(["", "sensing"]);
  });

  it("as a first model keeps the text searched meanwhile, and a refusal after it drops the place", () => {
    load(undefined);
    load(failure);
    setQuery("h");
    load(fixtureModel("flight_modes"));
    expect([session.level, session.query, [...session.expanded]]).toEqual(["", "h", [""]]);
    place();
    load(failure);
    load(undefined);
    load(fixtureModel("flight_modes"));
    expect([session.level, session.selection, session.route, session.legendFocus]).toEqual(["", undefined, undefined, undefined]);
  });
});

describe("the focused diagnostic", () => {
  it("is set, toggled off by a second click, replaced by another and cleared", () => {
    load(fixtureModel("failure_probe"));
    expect(session.diagnosticFocus).toBeUndefined();
    toggleDiagnosticFocus(0);
    expect(session.diagnosticFocus).toBe(0);
    toggleDiagnosticFocus(0);
    expect(session.diagnosticFocus).toBeUndefined();
    toggleDiagnosticFocus(0);
    toggleDiagnosticFocus(1);
    expect(session.diagnosticFocus).toBe(1);
    clearDiagnosticFocus();
    expect(session.diagnosticFocus).toBeUndefined();
  });

  it("is cleared by a push and by a fresh load, and holds across a level change", () => {
    load(fixtureModel("failure_probe"));
    toggleDiagnosticFocus(1);
    open("s");
    expect(session.diagnosticFocus).toBe(1);
    load(fixtureModel("failure_probe"));
    expect(session.diagnosticFocus).toBeUndefined();
    toggleDiagnosticFocus(0);
    load(undefined);
    load(fixtureModel("failure_probe"));
    expect(session.diagnosticFocus).toBeUndefined();
  });

  it("Escape clears it ahead of the legend's focus, the query and the selection", () => {
    load(fixtureModel("failure_probe"));
    select({ level: "", target: { kind: "block", id: "t" } });
    setQuery("s");
    toggleLegendFocus("continuous");
    toggleDiagnosticFocus(0);
    escape();
    expect([session.diagnosticFocus, session.legendFocus, session.query, session.selection?.target.id]).toEqual([undefined, "continuous", "s", "t"]);
    escape();
    expect([session.legendFocus, session.query]).toEqual([undefined, "s"]);
  });
});

describe("the standing route", () => {
  const hRef = { path: "", side: "in" as const, port: "h_ref" };
  const plantV = { path: "plant", side: "out" as const, port: "V" };

  it("is set, cleared by the same trace, replaced by another and cleared", () => {
    load(fixtureModel("flight_modes"));
    expect(session.route).toBeUndefined();
    trace(hRef);
    expect(session.route).toEqual(hRef);
    trace({ ...hRef });
    expect(session.route).toBeUndefined();
    trace(hRef);
    trace(plantV);
    expect(session.route).toEqual(plantV);
    clearRoute();
    expect(session.route).toBeUndefined();
  });

  it("holds across a level change, a climb and a selection", () => {
    load(fixtureModel("flight_modes"));
    trace(hRef);
    open("cascade");
    climb();
    select({ level: "", target: { kind: "block", id: "plant" } });
    expect(session.route).toEqual(hRef);
  });

  it("is kept across the deployment, dropped by rates and by a fresh load", () => {
    load(undefined);
    load(fixtureModel("flight_modes"));
    trace(hRef);
    load(fixtureModel("flight_modes_deployment"));
    expect([session.route, session.notice]).toEqual([hRef, undefined]);
    trace(hRef);
    trace(plantV);
    load(fixtureModel("flight_modes_deployment"));
    expect(session.route).toEqual(plantV);
    trace(hRef);
    load(fixtureModel("rates"));
    expect(session.route).toBeUndefined();
    load(fixtureModel("flight_modes"));
    trace(hRef);
    load(undefined);
    load(fixtureModel("flight_modes"));
    expect(session.route).toBeUndefined();
  });

  it("is cleared by a push whose model no longer declares its origin, with a notice a selection clears", () => {
    load(undefined);
    load(fixtureModel("flight_modes"));
    trace(hRef);
    load(fixtureModel("rates"));
    expect([session.route, session.notice]).toEqual([undefined, "the route from `h_ref` no longer resolves in this model; cleared"]);
    select({ level: "", target: { kind: "block", id: "fast" } });
    expect(session.notice).toBeUndefined();
  });

  it("Escape clears it ahead of the focused diagnostic", () => {
    load(fixtureModel("failure_cycle"));
    select({ level: "", target: { kind: "block", id: "plant" } });
    toggleDiagnosticFocus(0);
    trace({ path: "", side: "in", port: "ref" });
    escape();
    expect([session.route, session.diagnosticFocus, session.selection?.target.id]).toEqual([undefined, 0, "plant"]);
    escape();
    expect(session.diagnosticFocus).toBeUndefined();
  });
});

describe("a folder under a non-root node (§5.2, the polish batch)", () => {
  it("expands with its node, by the chevron, by opening and by a selection beneath; a node already expanded leaves a collapsed folder alone", () => {
    load(undefined);
    load(fixtureModel("containers"));
    expect(session.expanded).toEqual(new Set(["", "gains", "pair"]));
    toggleExpanded("scale");
    expect(session.expanded).toEqual(new Set(["", "gains", "pair", "scale", "scale/taps"]));
    toggleExpanded("scale/taps");
    select({ level: "", target: { kind: "block", id: "scale" } });
    expect(session.expanded.has("scale/taps")).toBe(false);
    toggleExpanded("scale");
    expect(session.expanded.has("scale")).toBe(false);
    toggleExpanded("scale");
    expect(session.expanded.has("scale/taps")).toBe(true);
    load(undefined);
    load(fixtureModel("containers"));
    open("scale");
    expect(session.expanded.has("scale/taps")).toBe(true);
    load(undefined);
    load(fixtureModel("containers"));
    select({ level: "scale", target: { kind: "folder", id: "scale/taps" } });
    expect(session.expanded).toEqual(new Set(["", "gains", "pair", "scale", "scale/taps"]));
  });
});

describe("climbing", () => {
  it("a move to an ancestor of the level left selects the ancestor's child on the path, by climb, open and back", () => {
    load(fixtureModel("flight_modes"));
    open("sensing");
    expect(session.selection).toBeUndefined();
    climb();
    expect([session.level, session.selection]).toEqual(["", { level: "", target: { kind: "block", id: "sensing" } }]);
    load(fixtureModel("rates"));
    open("fast");
    open("fast/outer");
    open("");
    expect(session.selection).toEqual({ level: "", target: { kind: "block", id: "fast" } });
    open("fast/outer");
    openFromHistory(hashOf("fast"));
    expect(session.selection).toEqual({ level: "fast", target: { kind: "block", id: "fast/outer" } });
  });

  it("an opening given the level left selects its child on the path, though a click has shown another level since", () => {
    load(fixtureModel("flight_modes"));
    open("sensing/imu");
    select({ level: "", target: { kind: "block", id: "sensing" } });
    open("sensing", "sensing/imu");
    expect([session.level, session.selection]).toEqual(["sensing", { level: "sensing", target: { kind: "block", id: "sensing/imu" } }]);
  });

  it("a move down or across selects nothing", () => {
    load(fixtureModel("rates"));
    open("fast");
    expect(session.selection).toBeUndefined();
    open("slow");
    expect(session.selection).toBeUndefined();
  });
});

describe("the hash", () => {
  it("is empty for the root and names any other level, read back", () => {
    expect(hashOf("")).toBe("");
    expect(hashOf("fast/outer")).toBe("#level=fast/outer");
    expect(levelOfHash(hashOf("selection/select_δe"))).toBe("selection/select_δe");
    expect(levelOfHash("")).toBeUndefined();
    expect(levelOfHash("#level=")).toBeUndefined();
    expect(levelOfHash("#other")).toBeUndefined();
  });
});

describe("the help page", () => {
  it("opens, closes and toggles, the model and the level kept", () => {
    load(fixtureModel("flight_modes"));
    open("sensing");
    select({ level: "sensing", target: { kind: "block", id: "sensing/imu" } });
    openHelp();
    expect(session.help).toBe(true);
    openHelp();
    expect(session.help).toBe(true);
    closeHelp();
    expect([session.help, session.level, session.selection?.target.id]).toEqual([false, "sensing", "sensing/imu"]);
    toggleHelp();
    expect(session.help).toBe(true);
    toggleHelp();
    expect(session.help).toBe(false);
    expect(session.model).toBeDefined();
  });

  it("is Escape's first step, before the route and the selection", () => {
    load(fixtureModel("flight_modes"));
    select({ level: "", target: { kind: "block", id: "plant" } });
    trace({ path: "", side: "in", port: "h_ref" });
    openHelp();
    escape();
    expect([session.help, session.route?.port, session.selection?.target.id]).toEqual([false, "h_ref", "plant"]);
    escape();
    expect(session.route).toBeUndefined();
  });

  it("is the hash `#help` through openFromHistory, any other hash hiding it and naming the level", () => {
    expect([isHelpHash("#help"), isHelpHash(""), isHelpHash("#level=help"), isHelpHash("#helpx")]).toEqual([true, false, false, false]);
    load(fixtureModel("rates"));
    open("fast");
    select({ level: "fast", target: { kind: "block", id: "fast/outer" } });
    openFromHistory("#help");
    expect([session.help, session.level]).toEqual([true, "fast"]);
    openFromHistory(hashOf("fast"));
    expect([session.help, session.level, session.selection?.target.id]).toEqual([false, "fast", "fast/outer"]);
    openFromHistory("#help");
    openFromHistory(hashOf("slow"));
    expect([session.help, session.level]).toEqual([false, "slow"]);
    openFromHistory("#help");
    openFromHistory("");
    expect([session.help, session.level]).toEqual([false, ""]);
  });

  it("stands across a load under it, which rekeys the level as without it", () => {
    load(undefined);
    openHelp();
    load(fixtureModel("flight_modes"));
    expect([session.help, session.level]).toEqual([true, ""]);
    open("sensing");
    load(fixtureModel("flight_modes_deployment"));
    expect([session.help, session.level]).toEqual([true, "sensing"]);
    closeHelp();
    expect([session.help, session.level, session.model?.kind]).toEqual([false, "sensing", "deployment"]);
  });
});
