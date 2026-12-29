// The header check and the label rule (§2.2). The page
// validates nothing else at runtime. The example a link names is read as a file is.
import type { OutputsSection, RedstoneDescriptor, StructureSection } from "./descriptor";
import { MAJOR, MINOR } from "./protocol";
import { displayName } from "./tree";

export interface Loaded {
  ok: true;
  descriptor: RedstoneDescriptor;
  label: string;
  /** Set when the file's minor version is newer than the page's, or when it holds an integer `JSON.parse` may round. */
  note?: string;
}
export interface Refusal {
  ok: false;
  reason: string;
}

const KINDS = ["build", "deployment", "failure"];

export function parseDescriptor(text: string, fileName?: string): Loaded | Refusal {
  const refuse = (reason: string): Refusal => ({ ok: false, reason });
  let d: any;
  // JSON.parse reads an integer into a float, exact only below 2^53 (Redstone.jl/design/reports/20261113_exact_arithmetic/report.md section 2.8).
  let rounded = false;
  try {
    d = JSON.parse(text, (_key, value) => {
      if (Number.isInteger(value) && !Number.isSafeInteger(value)) rounded = true;
      return value;
    });
  } catch (e) {
    return refuse(`This file is not JSON: ${(e as Error).message}.`);
  }
  const fv = d?.format_version;
  if (typeof fv?.major !== "number") return refuse(`This file carries no format_version; this page reads format ${MAJOR}.${MINOR}.`);
  const minor = typeof fv.minor === "number" ? fv.minor : 0;
  if (fv.major !== MAJOR) {
    return refuse(`This file is in descriptor format ${fv.major}.${minor}, which this page cannot read; it reads format ${MAJOR}.${MINOR}.`);
  }
  if (!KINDS.includes(d.kind)) {
    return refuse(`This file's kind is ${JSON.stringify(d.kind)}, none of build, deployment and failure.`);
  }
  if (typeof d[d.kind] !== "object" || d[d.kind] === null) return refuse(`This ${d.kind} descriptor has no ${d.kind} body.`);
  if (d.kind === "build" && !Array.isArray(d.build.structure?.nodes)) {
    return refuse("This build descriptor has no build.structure.nodes.");
  }
  if (d.kind === "deployment" && !Array.isArray(d.deployment.build?.structure?.nodes)) {
    return refuse("This deployment descriptor has no deployment.build.structure.nodes.");
  }
  if (d.kind === "failure" && d.failure.structure !== undefined && !Array.isArray(d.failure.structure?.nodes)) {
    return refuse("This failure descriptor has no failure.structure.nodes.");
  }
  const descriptor = d as RedstoneDescriptor;
  const loaded: Loaded = { ok: true, descriptor, label: labelOf(descriptor, fileName) };
  const notes: string[] = [];
  if (minor > MINOR) notes.push(`format ${MAJOR}.${minor}, newer than this page's ${MAJOR}.${MINOR}; unknown fields ignored`);
  if (rounded) notes.push("an integer past 2⁵³; timing values may show rounded");
  if (notes.length > 0) loaded.note = notes.join(" · ");
  return loaded;
}

/** The envelope name, else the file's base name, else the root's display name, else the kind word. */
function labelOf(d: RedstoneDescriptor, fileName?: string): string {
  if (typeof d.name === "string") return d.name;
  if (fileName !== undefined) return fileName.replace(/\.json$/, "");
  const root = structureOf(d)?.nodes.find((n) => n.path === "");
  return root ? displayName(root) : d.kind;
}

export async function fromFile(file: File): Promise<Loaded | Refusal> {
  return parseDescriptor(await file.text(), file.name);
}

/** The example a URL's search text names in its `example` parameter, undefined without one. */
export const exampleOf = (search: string): string | undefined => new URLSearchParams(search).get("example") ?? undefined;

/** An example's file under the page's own folder; none unless the name is ASCII letters, digits, `_` and `-`, so no name reaches another folder or site. */
export const examplePath = (name: string): string | undefined => (/^[A-Za-z0-9_-]+$/.test(name) ? `examples/${name}.json` : undefined);

/** The example fetched from the page's folder and read as a file of its name; a name with no file is refused, one with no path unasked. */
export async function fromExample(name: string): Promise<Loaded | Refusal> {
  const path = examplePath(name);
  const response = path === undefined ? undefined : await fetch(path).catch(() => undefined);
  if (!response?.ok) return { ok: false, reason: `This page serves no example named ${JSON.stringify(name)}.` };
  return parseDescriptor(await response.text(), `${name}.json`);
}

/** The structure section, undefined for a structureless failure. */
export function structureOf(d: RedstoneDescriptor): StructureSection | undefined {
  if (d.kind === "build") return d.build.structure;
  if (d.kind === "deployment") return d.deployment.build.structure;
  return d.failure.structure;
}

/** The outputs section, undefined for any failure. */
export function outputsOf(d: RedstoneDescriptor): OutputsSection | undefined {
  if (d.kind === "build") return d.build.outputs;
  if (d.kind === "deployment") return d.deployment.build.outputs;
  return undefined;
}
