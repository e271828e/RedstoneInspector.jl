// The per-tab state in memory (§5.14's second lifetime): the
// model, the open level and its hash, each visited level's view and layout, the
// selection, the tree's expansion, the query, the legend's focus, the focused
// diagnostic, the standing route, the drawer, the detail pane's open sections, the
// keyboard's region and the help page. Keyed by path and name, never by index; a push rekeys it (`rekey`, the
// route through `rekeyRoute`) and drops the focused diagnostic. A failure without a structure
// hides the state keyed by the model and leaves it for the next one.
// Nothing here touches local storage; the open level is the URL's hash, the help
// page `#help` pushed over it.
import type { Geometry } from "../canvas/layout";
import type { Section, Selection } from "../lib/detail";
import { diagnosticsOf } from "../lib/diagnostics";
import type { Model } from "../lib/model";
import { rekeyFocus } from "../lib/focus";
import { ancestors, defaultExpansion, folderOf, foldersOf } from "../lib/outline";
import { isLevel, rekey } from "../lib/rekey";
import type { Face } from "../lib/resolve";
import { faceText, rekeyRoute, sameFace } from "../lib/routes";
import type { Tree } from "../lib/tree";
import type { View } from "../lib/view";

export type Tab = "diagnostics" | "root-inputs" | "timing" | "order" | "events";
export const TABS: Tab[] = ["diagnostics", "root-inputs", "timing", "order", "events"];
/** The four regions Tab moves between, in order. */
export type Region = "tree" | "canvas" | "detail" | "drawer";

let model = $state.raw<Model | undefined>();
/** The last model with a structure, which `level`, `selection`, `expanded`, `views`, `legendFocus` and `route` are keyed by. */
let placed: Model | undefined;
let level = $state("");
let selection = $state.raw<Selection | undefined>();
let expanded = $state.raw<ReadonlySet<string>>(new Set());
let drawer = $state.raw<{ open: boolean; tab: Tab }>({ open: false, tab: "diagnostics" });
/** Every node shares one state per section, which a load of any model keeps: only a page load resets it. */
let sections = $state.raw<ReadonlySet<Section>>(new Set(["events", "parameters", "faces"]));
let views = $state.raw<ReadonlyMap<string, View>>(new Map());
let layouts = $state.raw<ReadonlyMap<string, Geometry>>(new Map());
let query = $state("");
let legendFocus = $state<string | undefined>();
let diagnosticFocus = $state<number | undefined>();
let route = $state.raw<Face | undefined>();
let focus = $state<Region | undefined>();
let note = $state<string | undefined>();
let notice = $state<string | undefined>();
let help = $state(false);

export const session = {
  get model() { return model; },
  // Under a failure without a structure these four read as at a root with nothing standing (§5.14).
  /** The open level's path. */
  get level() { return model?.tree ? level : ""; },
  get selection() { return model?.tree ? selection : undefined; },
  /** The expanded node and folder rows, by path. */
  get expanded() { return expanded; },
  get drawer() { return drawer; },
  /** The detail pane's open sections, one state for every node. */
  get sections() { return sections; },
  /** Each visited level's zoom and pan, by path. */
  get views() { return views; },
  /** Each visited level's geometry, by path. */
  get layouts() { return layouts; },
  /** The search text. */
  get query() { return query; },
  /** The legend line focused: a triple's key or `continuous`. */
  get legendFocus() { return model?.tree ? legendFocus : undefined; },
  /** The focused diagnostic's index in the drawer's list. */
  get diagnosticFocus() { return diagnosticFocus; },
  /** The standing route's origin, the face traced from. */
  get route() { return model?.tree ? route : undefined; },
  /** The region holding the keyboard's focus. */
  get focus() { return focus; },
  /** The fallback note, while it stands. */
  get note() { return note; },
  /** A one-off status message, until the next push, open, selection or trace: a route a push cleared, nothing to resize. */
  get notice() { return notice; },
  /** The help page shows, in place of the frame or the landing. */
  get help() { return help; },
};

/** The hash naming a level: none for the root, `#level=<path>` otherwise. */
export const hashOf = (path: string): string =>
  path === "" ? "" : `#level=${encodeURIComponent(path).replaceAll("%2F", "/")}`;
/** The level a hash names, undefined when it names none. */
export function levelOfHash(hash: string): string | undefined {
  const m = /^#level=(.+)$/.exec(hash);
  if (!m) return undefined;
  try {
    return decodeURIComponent(m[1]);
  } catch {
    return undefined;
  }
}

/** Whether a hash is the help page's. */
export const isHelpHash = (hash: string): boolean => hash === HELP_HASH;
const HELP_HASH = "#help";

const browser = typeof window !== "undefined";
/** The URL with the hash, the page's own address for none. */
const urlOf = (hash: string) => `${location.pathname}${location.search}${hash}`;

/**
 * The level entries this page load made, each carrying `{load, depth}` in `history.state`: the entry the page
 * loaded on is depth 0, each `open` one deeper; `top` is the deepest reachable forward. Shift-h and Shift-l walk
 * them and never leave the page.
 */
const LOAD = browser ? `${Date.now()}-${Math.random()}` : "";
let depth = 0;
let top = 0;
if (browser) history.replaceState({ load: LOAD, depth }, "");
// A page loaded at `#help` shows the help page over whatever loads under it.
if (browser && isHelpHash(location.hash)) help = true;

function pushHash() {
  if (!browser || location.hash === hashOf(level)) return;
  depth += 1;
  top = depth;
  history.pushState({ load: LOAD, depth }, "", urlOf(hashOf(level)));
}
function replaceHash() {
  if (browser && location.hash !== hashOf(level)) history.replaceState(history.state, "", urlOf(hashOf(level)));
}

/** Shift-h: the previous level entry of this page load; nothing at the first. */
export function back() {
  if (depth > 0) history.back();
}
/** Shift-l: the next level entry of this page load; nothing at the last. */
export function forward() {
  if (depth < top) history.forward();
}

const bodyOf = (m: Model) => {
  const d = m.descriptor;
  return d.kind === "build" ? d.build : d.kind === "deployment" ? d.deployment.build : d.failure;
};

/** The diagnostics and warnings the body carries, a deployment's own included: the diagnostics tab's count. */
export const diagnosticCount = (m: Model): number => diagnosticsOf(m).length;

/** Whether the drawer opens on load: a diagnostic exists, a warning alone does not. */
function opensDrawer(m: Model): boolean {
  const body = bodyOf(m);
  return "diagnostics" in body && body.diagnostics.length > 0;
}

/**
 * A new model. The first, or one after a refusal, resets everything: the root open, its row expanded one level,
 * nothing selected, no route, the drawer open on diagnostics only when one exists. A replacement rekeys the
 * per-tab state, the route kept while the new model declares its origin face and it resolves, a route that no
 * longer resolves cleared with a notice, and notes a fallen level; one without a structure leaves it all as it is,
 * the hash too. The drawer stays, opening on diagnostics when the new model carries one. In both, a hash naming a
 * level of the new model wins and the focused diagnostic is dropped.
 */
export function load(m: Model | undefined) {
  const hashed = browser ? levelOfHash(location.hash) : undefined;
  const replacing = !!model && !!m;
  diagnosticFocus = undefined; // a diagnostic has no key to rekey by
  notice = undefined;
  note = undefined;
  layouts = new Map(); // every level is laid out again
  if (!replacing) {
    placed = undefined;
    level = "";
    selection = undefined;
    expanded = m?.tree ? defaultExpansion(m.tree) : new Set();
    drawer = { open: !!m && opensDrawer(m), tab: "diagnostics" };
    views = new Map();
    query = "";
    legendFocus = undefined;
    route = undefined;
  } else {
    if (opensDrawer(m)) drawer = { open: true, tab: "diagnostics" };
    if (m.tree) {
      const r = rekey({ level, selection, expanded, views, query }, m, placed);
      level = r.level;
      selection = r.selection;
      expanded = r.expanded;
      views = r.views;
      query = r.query;
      legendFocus = legendFocus === undefined ? undefined : rekeyFocus(legendFocus, placed!, m);
      // a route stands while its origin is declared; one dropped clears, said so
      const was = route;
      route = was && rekeyRoute(was, m);
      if (was && !route) notice = `the route from \`${faceText(was)}\` no longer resolves in this model; cleared`;
      note = r.note;
    }
  }
  model = m;
  // a failure without a structure has no levels to check the hash against, so the address stands too
  if (m && !m.tree) return;
  placed = m;
  if (m?.tree) {
    if (hashed !== undefined && hashed !== level && isLevel(m.tree, hashed)) {
      level = hashed;
      note = undefined;
      const v = new Map(views);
      v.delete(hashed);
      views = v;
    }
    expand([...ancestors(m.tree, level), level]);
  }
  // Under the help page the hash stays `#help`; the entry below it is read when the page closes.
  if (!help) replaceHash();
}

/** Rows expanded; a node expanding brings its folders with it (§5.2), a node already expanded does not. */
function expand(paths: string[]) {
  const added = paths.filter((p) => !expanded.has(p));
  if (!added.length) return;
  const tree = placed?.tree;
  expanded = new Set([...expanded, ...added, ...(tree ? added.flatMap((p) => foldersOf(tree, p)) : [])]);
}

/** On a move up to an ancestor of the level left, the ancestor's child on the path, selected so the keyboard continues from it. */
function childOnPath(tree: Tree, ancestor: string, left: string): Selection | undefined {
  for (let p = left, q = tree.parent.get(left); q !== undefined; p = q, q = tree.parent.get(q)) {
    if (q === ancestor) return { level: ancestor, target: { kind: "block", id: p } };
  }
  return undefined;
}

/**
 * Shows a level without touching the history: its row and its ancestors expanded, the note gone; the selection
 * cleared, or, on a move to an ancestor of the level left, its child on the path selected.
 */
function show(path: string): boolean {
  const tree = placed?.tree;
  if (!tree || !isLevel(tree, path)) return false;
  const left = level;
  level = path;
  selection = childOnPath(tree, path, left);
  note = undefined;
  notice = undefined;
  expand([...ancestors(tree, path), path]);
  return true;
}

/**
 * Opens a level, a history entry pushed with its hash. `from` is the level left: a double-click's first click may have
 * shown another, so the level and its entry's hash are put back first.
 */
export function open(path: string, from = level) {
  const tree = model?.tree;
  if (!tree || !isLevel(tree, path)) return;
  if (from !== level && isLevel(tree, from)) {
    level = from;
    replaceHash();
  }
  show(path);
  pushHash();
}

/** Opens the open level's parent. */
export function climb() {
  const p = model?.tree?.parent.get(level);
  if (p !== undefined) open(p);
}

/**
 * Back, forward or a hash link: `#help` shows the help page; any other hash hides it and shows the level it names,
 * the root when it names none, nothing pushed. `state` is the entry's; a hash link's new entry carries none and is
 * stamped one deeper, as `open` would push it. Under a failure without a structure it moves the hidden level.
 */
export function openFromHistory(hash: string, state?: unknown) {
  const s = state as { load?: string; depth?: number } | null | undefined;
  if (browser && s === null) {
    depth += 1;
    top = depth;
    history.replaceState({ load: LOAD, depth }, "");
  } else depth = s?.load === LOAD && typeof s.depth === "number" ? s.depth : 0;
  help = isHelpHash(hash);
  const tree = placed?.tree;
  if (help || !tree) return;
  const path = levelOfHash(hash);
  const to = path !== undefined && isLevel(tree, path) ? path : "";
  if (to !== level) show(to);
  replaceHash();
}

/** The help page shown, a history entry pushed with `#help` over the level's. */
export function openHelp() {
  if (help) return;
  help = true;
  if (!browser) return;
  depth += 1;
  top = depth;
  history.pushState({ load: LOAD, depth }, "", urlOf(HELP_HASH));
}

/** The help page closed: back to the entry below when it is this load's, else the hash replaced with the level's. */
export function closeHelp() {
  if (!help) return;
  help = false;
  if (depth > 0) history.back();
  else replaceHash();
}

/** `?`: the help page shown or closed. */
export function toggleHelp() {
  if (help) closeHelp();
  else openHelp();
}

/** Selects an element on its level, showing that level; a node's or folder's row is revealed. */
export function select(s: Selection | undefined) {
  const tree = model?.tree;
  if (tree) selection = s;
  notice = undefined;
  if (!tree || !s) return;
  const { kind, id } = s.target;
  if ((kind === "block" && tree.byPath.has(id)) || (kind === "folder" && folderOf(tree, id))) expand(ancestors(tree, id));
  if (s.level !== level) {
    level = s.level;
    note = undefined;
    replaceHash();
  }
}

/** A row's chevron: collapses an expanded row, else expands it, a node with its folders. */
export function toggleExpanded(path: string) {
  if (!expanded.has(path)) return expand([path]);
  const next = new Set(expanded);
  next.delete(path);
  expanded = next;
}

export function openDrawer(tab: Tab) {
  drawer = { open: true, tab };
}

/** A click on a tab: opens the drawer on it, or closes the drawer when it is the open tab. */
export function toggleDrawer(tab: Tab) {
  drawer = drawer.open && drawer.tab === tab ? { open: false, tab } : { open: true, tab };
}

/** A section of the detail pane opened or closed, for every node. */
export function setSection(section: Section, open: boolean) {
  if (sections.has(section) === open) return;
  sections = new Set(open ? [...sections, section] : [...sections].filter((s) => s !== section));
}

export function setView(path: string, view: View) {
  views = new Map(views).set(path, view);
}

export function setLayout(path: string, geometry: Geometry) {
  layouts = new Map(layouts).set(path, geometry);
}

export function setQuery(text: string) {
  query = text;
}

export function setFocus(region: Region | undefined) {
  focus = region;
}

/** A click on a legend line: focuses its key, or clears the focus when it is the focused one. */
export function toggleLegendFocus(key: string) {
  legendFocus = legendFocus === key ? undefined : key;
}

export function clearLegendFocus() {
  legendFocus = undefined;
}

/** A click on a drawer row or a badge's: focuses the diagnostic, or clears the focus when it is the focused one. */
export function toggleDiagnosticFocus(index: number) {
  diagnosticFocus = diagnosticFocus === index ? undefined : index;
}

export function clearDiagnosticFocus() {
  diagnosticFocus = undefined;
}

/** The trace action: the route from the face, or none when it is the standing route's origin. */
export function trace(origin: Face) {
  route = sameFace(route, origin) ? undefined : origin;
  notice = undefined;
}

export function clearRoute() {
  route = undefined;
}

/** A one-off status message, shown until the next push, open, selection or trace. */
export function say(text: string) {
  notice = text;
}

/** Escape's chain: the help page, then the route, then the focused diagnostic, then the legend's focus, then a standing query, then the selection. */
export function escape() {
  if (help) closeHelp();
  else if (session.route !== undefined) route = undefined;
  else if (diagnosticFocus !== undefined) diagnosticFocus = undefined;
  else if (session.legendFocus !== undefined) legendFocus = undefined;
  else if (query !== "") query = "";
  else select(undefined);
}
