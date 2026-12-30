// Every fixture draws each level with the oracle's counts (§3.2 to
// §3.6, `design/rules/code_rules.md`, "Tests"); a primitive root's block labelled
// with the model's label (the polish batch).
import { readdirSync } from "node:fs";
import { test } from "@playwright/test";
import { counts, drop, expect, fixtureText, openPath, readyLevel, shot } from "./fixtures";

interface Pins { blocks: number; wires: number; inPins: number; outPins: number; closed: number; stage1: number; pinned: number }
const row = (blocks: number, wires: number, inPins: number, outPins: number, closed: number, stage1: number, pinned: number): Pins =>
  ({ blocks, wires, inPins, outPins, closed, stage1, pinned });

// From the per-level oracle over the committed fixtures; blocks count pins plus children, the pinned marks a pinned
// root input's tag with a primitive's pinned faces (§3.3, §3.4).
const FLIGHT_MODES: Record<string, Pins> = {
  "": row(11, 35, 5, 0, 5, 8, 2),
  sensing: row(13, 10, 5, 5, 3, 0, 0),
  "sensing/imu": row(4, 3, 1, 1, 0, 1, 0),
  "sensing/ins": row(8, 6, 2, 2, 0, 2, 0),
  "sensing/air_data": row(8, 6, 2, 2, 0, 2, 0),
  cascade: row(17, 22, 9, 2, 0, 0, 0),
  tracker: row(19, 20, 10, 2, 0, 0, 0),
  selection: row(16, 15, 7, 4, 0, 1, 0),
  actuators: row(8, 6, 2, 2, 0, 2, 0),
};
// large's root draws its two output pins in reverse declaration order. Increment 6's ELK pass found one option
// that fixes it, forceNodeModelOrder, and it raises large's crossings (663 to 699), so the option stays off, the
// reversed order is accepted and no check pins the pins' order.
const RATES: Record<string, Pins> = {
  "": row(6, 5, 0, 3, 2, 1, 0),
  fast: row(5, 4, 1, 2, 1, 0, 0),
  "fast/outer": row(3, 2, 1, 1, 0, 0, 0),
  slow: row(3, 2, 1, 1, 0, 0, 0),
};
const LIBRARY: Record<string, Pins> = { "": row(43, 48, 2, 0, 0, 27, 8) };
const TIMING: Record<string, Pins> = {
  "": row(11, 9, 2, 6, 1, 0, 3),
  fast: row(7, 6, 1, 4, 1, 0, 0),
  "fast/outer": row(7, 6, 1, 3, 1, 0, 0),
  "fast/outer/deep": row(3, 2, 1, 1, 0, 0, 0),
};
// descent as the keyed child craft, its key relative in continuous_deployment and absolute in the anchored one.
const KEYED_DESCENT: Record<string, Pins> = { "": row(3, 2, 2, 0, 1, 0, 0), craft: row(5, 4, 2, 0, 0, 7, 0) };
const LARGE_INNER = ["b008", "b023", "b038", "b053", "b068", "b083", "b098", "b113", "b128", "b143"];
const TABLE: Record<string, Record<string, Pins>> = {
  aircraft: { "": row(3, 2, 2, 0, 0, 6, 0) },
  descent: { "": row(5, 4, 2, 0, 0, 7, 0) },
  continuous_deployment: KEYED_DESCENT,
  anchored_continuous_deployment: KEYED_DESCENT,
  flight_modes: FLIGHT_MODES,
  flight_modes_deployment: FLIGHT_MODES,
  containers: { "": row(8, 7, 1, 1, 1, 0, 0), scale: row(3, 2, 1, 1, 0, 0, 0) },
  primitive: { "": row(5, 4, 2, 2, 0, 1, 0) },
  kinds: { "": row(17, 10, 0, 9, 0, 8, 6) },
  rates: RATES,
  rates_deployment: RATES,
  large: { "": row(156, 323, 4, 2, 10, 304, 4), ...Object.fromEntries(LARGE_INNER.map((p) => [p, row(4, 3, 1, 1, 0, 2, 0)])) },
  failure_cycle: { "": row(5, 5, 2, 1, 0, 0, 1) },
  library: LIBRARY,
  library_deployment: LIBRARY,
  timing: TIMING,
  timing_deployment: TIMING,
  approach_deployment: {
    "": row(8, 7, 5, 0, 1, 2, 2),
    vehicle: row(11, 24, 5, 1, 4, 9, 0),
    "vehicle/actuators": row(8, 6, 2, 2, 0, 2, 0),
    "vehicle/cascade": row(17, 22, 9, 2, 0, 0, 0),
    "vehicle/selection": row(11, 10, 5, 3, 0, 1, 0),
    "vehicle/sensing": row(13, 10, 5, 5, 3, 0, 0),
    "vehicle/sensing/imu": row(4, 3, 1, 1, 0, 1, 0),
    "vehicle/sensing/ins": row(8, 6, 2, 2, 0, 2, 0),
    "vehicle/sensing/air_data": row(8, 6, 2, 2, 0, 2, 0),
  },
  autopilot_deployment: {
    "": row(6, 15, 2, 0, 3, 8, 2),
    actuators: row(8, 6, 2, 2, 0, 2, 0),
    cascade: row(13, 13, 6, 2, 0, 0, 0),
    sensing: row(13, 10, 5, 5, 3, 0, 0),
    "sensing/imu": row(4, 3, 1, 1, 0, 1, 0),
    "sensing/ins": row(8, 6, 2, 2, 0, 2, 0),
    "sensing/air_data": row(8, 6, 2, 2, 0, 2, 0),
  },
  // the core tutorial's chapter-end models of chapters 1, 4 and 6
  longitudinal_deployment: { "": row(9, 8, 2, 6, 0, 6, 0) },
  pitch_hold_deployment: { "": row(4, 4, 2, 0, 0, 6, 1) },
  piloted_deployment: {
    "": row(11, 24, 5, 1, 4, 9, 2),
    actuators: row(8, 6, 2, 2, 0, 2, 0),
    cascade: row(17, 22, 9, 2, 0, 0, 0),
    selection: row(11, 10, 5, 3, 0, 1, 0),
    sensing: row(13, 10, 5, 5, 3, 0, 0),
    "sensing/imu": row(4, 3, 1, 1, 0, 1, 0),
    "sensing/ins": row(8, 6, 2, 2, 0, 2, 0),
    "sensing/air_data": row(8, 6, 2, 2, 0, 2, 0),
  },
  events_deployment: {
    "": row(11, 7, 1, 6, 3, 4, 0),
    "pods/a": row(3, 2, 0, 1, 0, 1, 0),
    "pods/b": row(3, 2, 0, 1, 0, 1, 0),
    nest: row(4, 2, 0, 2, 1, 2, 1),
    "nest/deep": row(2, 1, 0, 1, 0, 1, 0),
  },
  failure_nested: { "": row(5, 5, 2, 1, 1, 0, 1), ctl: row(4, 3, 2, 1, 0, 0, 0) },
  failure_probe: { "": row(3, 1, 1, 0, 1, 0, 0), s: row(4, 3, 1, 1, 0, 0, 0) },
  warning: { "": row(4, 3, 1, 1, 0, 0, 0) },
  anchors: {
    "": row(11, 10, 1, 5, 2, 0, 1), staggered: row(5, 4, 1, 2, 0, 0, 0), fast: row(3, 2, 1, 1, 1, 0, 0), "fast/outer": row(3, 2, 1, 1, 0, 0, 0),
  },
  whole_seconds_deployment: { "": row(13, 12, 1, 6, 0, 0, 1) },
  discrete_root_deployment: { "": row(3, 2, 1, 1, 0, 0, 1) },
  event_root: { "": row(2, 1, 0, 1, 0, 1, 0) },
  fine_base_deployment: { "": row(3, 2, 1, 1, 0, 0, 1) },
  adaptive_deployment: { "": row(3, 2, 1, 1, 0, 0, 1) },
  failure_refused: { "": row(5, 3, 0, 2, 0, 0, 1) },
  failure_user_types: { "": row(5, 5, 2, 1, 1, 0, 1), ctl: row(4, 3, 2, 1, 0, 0, 0) },
};

test("the table holds every fixture with a structure, failure_structure aside, a row per assembly's level, the root's alone for a primitive root", () => {
  const names = readdirSync(new URL("../fixtures/", import.meta.url)).filter((f) => f.endsWith(".json")).map((f) => f.slice(0, -5));
  for (const name of names.filter((n) => n !== "failure_structure").sort()) {
    const d = JSON.parse(fixtureText(name));
    const s = (d.kind === "deployment" ? d.deployment.build : d[d.kind]).structure as { nodes: { path: string; class: string }[] } | undefined;
    if (!s) continue;
    const levels = s.nodes.filter((n) => n.class === "assembly").map((n) => n.path);
    expect(Object.keys(TABLE[name] ?? {}).sort(), name).toEqual((levels.length ? levels : [""]).sort());
  }
});

for (const [fixture, levels] of Object.entries(TABLE)) {
  for (const [level, pins] of Object.entries(levels)) {
    test(`${fixture} at ${level || "the root"}: the oracle's blocks, wires, pins, closed assemblies, open squares and pinned marks, each root input a tag`, async ({ page }) => {
      const t0 = Date.now();
      await drop(page, fixture);
      await page.locator(readyLevel("")).waitFor();
      if (fixture === "large" && level === "") console.log(`large root: dropped to drawn in ${Date.now() - t0} ms`);
      if (level !== "") await openPath(page, level);
      await expect(page.locator(readyLevel(level))).toHaveCount(1);
      const c = await counts(page);
      const { rootInputs, tags, capsules, ...drawn } = c;
      expect(drawn).toEqual(pins);
      // every `in` pin of the root is a root input drawn as the pointed tag, every other pin a capsule
      expect(rootInputs).toBe(level === "" ? pins.inPins : 0);
      expect(tags).toBe(rootInputs);
      expect(capsules).toBe(pins.inPins + pins.outPins - rootInputs);
      await shot(page, fixture, level);
    });
  }
}

test("approach_deployment's vehicle: a closed assembly's output is open where a stage 1 output inside feeds it, some of selection's alone", async ({ page }) => {
  await drop(page, "approach_deployment");
  await expect(page.locator('rect.port.stage1[data-port="vehicle|out|h"]')).toHaveCount(1);
  await openPath(page, "vehicle");
  const open = await page.locator('g.block.assembly rect.port.stage1').evaluateAll((ps) => ps.map((p) => p.getAttribute("data-port")).sort());
  expect(open).toEqual(["vehicle/actuators|out|δe", "vehicle/actuators|out|δt", "vehicle/selection|out|engaged"]);
  expect(await page.locator('rect.port:not(.stage1)[data-port^="vehicle/selection|out|"]').count()).toBeGreaterThan(0);
});

test("failure_structure draws nothing and says so", async ({ page }) => {
  await drop(page, "failure_structure");
  await expect(page.locator("pre.outcome")).toContainText("no structure to draw");
  await expect(page.locator("svg.canvas")).toHaveCount(0);
  await shot(page, "failure_structure", "");
});

test("primitive: the root's block draws the model's label on its bold first line", async ({ page }) => {
  await drop(page, "primitive");
  const segment = page.locator('g.block[data-id=""] text.segment');
  await expect(segment).toHaveText("primitive");
  expect(await segment.evaluate((t) => getComputedStyle(t).fontWeight)).toBe("600");
  // the first line fits the block
  const [text, shape] = await Promise.all([segment.evaluate((t: SVGTextElement) => t.getComputedTextLength()), page.locator('g.block[data-id=""] > .shape').evaluate((r: SVGRectElement) => r.width.baseVal.value)]);
  expect(text).toBeLessThan(shape);
  await shot(page, "primitive", "", "root-label");
});
