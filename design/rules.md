# Rules

The inspector's own rules, read after the core's: `Redstone.jl/design/rules/code_rules.md`, `brief_rules.md` and `increment_rules.md` apply here first, and this file adds the frontend's pipeline, what the frontend's increments taught, the frontend's traps, and how a record is amended. A rule that holds for the core too goes there.

## The pipeline for the frontend

What changes for a frontend increment, and only that; the Julia
increments run the pipeline unchanged.

- **The repo.** All eleven increments land in `RedstoneInspector.jl`, a
  separate repo with the layout of `build_release.md`'s answer 3. A
  prototype runs in a worktree of that repo, with `npm ci` run there and
  the committed fixtures at hand. The core repo gains nothing from stage
  1 beyond the `$id` commit already landed and increment 10's core half.
- **The map.** Increment 2 wrote `frontend/MAP.md`. Every later brief
  routes reading through it, and every increment extends it in its last
  stage. It holds the layout table, the vocabulary, what is built once on
  load, the stores, the DOM contract as tables of selectors, the
  keyboard, the live tab and the generated types. It holds no test
  inventory, since the test names carry what each test pins; no traps,
  which live in this file; no open items, which live in `pending.md`; and
  no changelog preamble, which git holds. It is read whole before a
  frontend change and kept under about 700 lines.
- **The brief's checks.** Beside its bookkeeping a frontend brief lists
  the unit tests and Playwright checks the increment adds, each named
  with the answer it pins, and the screenshots it must produce. The cold
  reviewer runs the checker, the tests and the browser checks, reverts
  each fix alone to show a check goes red, and reads the screenshots
  against the answers; it does not read the code for style.
- **The look-and-adjust pass.** After the review, before the increment is
  called done, the user looks: the screenshots from the CI run, and
  `npm run dev` in `frontend/` on the fixtures, which is the whole of
  the user's own frontend loop. What the user asks to change goes to the
  fixer as findings, with a cap of one pass per increment; what needs
  more is a note in the next brief.
- **Nothing left on one machine.** What a later increment needs from a
  run's scratch, an oracle or a capture script, is committed in the
  increment's folder, with its paths as arguments, before the arc closes.
  The local worktrees and folders are then removed, and no open item points
  at one.
- **Routing for the agent.** The prototype prompt names the records'
  answers, never whole records, and the agent reads the map whole before
  the frontend change; test output goes through `tail`, Vite's and
  Playwright's output being verbose; ELK's bundle and `node_modules/` are
  never read. The notes-file and
  milestone rules of the delegation pipeline apply unchanged.
- **Versions.** The spike's `package.json` fixes the dependency versions
  the first frontend increment starts from: Svelte 5.57, Vite 8.3, ELK
  0.12, Playwright 1.64, TypeScript 6.0, svelte-check 4.7, ajv 8.20.

## Frontend increments

- No reader judges the code, so the pins come from an independent oracle:
  a Python script over the committed fixtures repeating the derivations,
  cross-checked against the core's functions on the same models through
  the inspector's `scripts` project. The reviewer compares oracle, a
  scratch Vitest file and the modules, and writes a third reading of its
  own from the records; a disagreement is a finding. An oracle column is
  computed by the same definition the brief gives the module, and a rule
  over nodes is checked at the root path (a tree row but no block) before
  it enters either, since an oracle and a module written from one brief
  share one slip; the root case is pinned on a synthetic descriptor
  dropped as text.
- Before pinning a property on a fixture, check the fixture exhibits it.
  Where none does, a unit test may build a whole structure inline. A
  copy of a fixture serves only an edit to the fields of one object that
  nothing else in the file follows from; any other case is a model in
  `scripts/synthetic.jl` and the writer's file (`deployment_overlay.md`
  answer 16). A file the core cannot write is pinned nowhere but in the
  loader's tests. A legal file it writes for no model today, a mark
  beside a structure or a deployment's own warning, keeps a copy whose
  tests say so.
- Probe the type generator and `tsc --strict` on a probe file outside the
  tree before the brief: the schema's idioms decide whether a core commit
  must precede launch.
- A mechanism a record calls untested (a layout engine's position hints,
  edge labels) is probed in the worktree before the brief, a scratch
  Vitest file over the real modules; what the probe rules out becomes a
  reading with the evidence, never a shape the builder discovers.
- Before launch, walk each check's narrative against the brief's own
  prose and the oracle's definitions; a builder follows the check.
- A rule on a gesture (a click, a drag, a text selection, focus) is probed
  in Chromium event by event before the brief states it, and walked
  against the same gesture made twice: the selection guard of increment
  8's second look was amended twice after launch, once at the fixer's stop
  and once at the review.
- A geometric pin (nearest block, a pan) is a rule the check recomputes
  from the DOM; the brief states the rule, not numbers. An opacity pin
  reads the effective opacity, the product up to the svg, wherever a
  record says something "never dims" or "always wins": an element's own
  value misses a dim set on an ancestor group.
- A fixed mark, one drawn whenever its data exists, never covers another
  mark. A mark the reader turns on takes a free place where one exists,
  covers another only where none is left, and then draws on top (the look
  pass's checklist, `increments/20261127_look_pass/look_pass.md` 11.3).

## Frontend traps

What the frontend's increments ran into, one bullet each, condensed from
`frontend/MAP.md` on the `increment-8` branch at `bb2511f`, where the
full text stays.

- **The generator's placeholders.** Schema branches spelled `true` came out of
  `json2ts` as `unknown`, so the core's schema spells them (core `778d6ee`);
  the envelope's branches still type `kind?:` optional, and narrowing works
  through the intersection with the top-level `kind`.
- **ajv's strict mode** refuses the schema (`strictRequired` on the `not`
  clauses), so the test runs ajv at default strictness.
- **Node types.** The spike's `tsconfig.json` limits `types` to `vite/client`,
  so `src/lib/fixtures.ts` carries `/// <reference types="node" />`.
- **Narrowing on a literal union.** A discriminant typed `"in" | "out"` does
  not narrow through a ternary chain, so the pins are two types.
- **Vitest's console.** Vitest hides a passing test's console output; a probe
  writes to a file.
- **A route's start.** The chain depends on the face a walk starts from, so a
  route carries its producer, not the chain, or a wire's route and its
  producer face's would differ.
- **The drop in Playwright.** Playwright cannot drop an outside file; a
  `DataTransfer` built in `page.evaluate` and a `DragEvent("drop")` on the
  window reach the shell's handler, and the pick path is checked by hand.
- **The preview server.** The checks run `vite preview` over `dist/`, so a
  stale `dist/` tests old code: build first; outside CI a server already on
  port 4319 is reused.
- **Fonts on Linux.** Text is measured in the system stack, which on the
  Ubuntu runner resolves to whatever Playwright installs, so CI's
  screenshots differ in face from a Mac's.
- **The wheel.** Svelte's `onwheel` may be passive, so the canvas adds its own
  listener with `{passive: false}` for `preventDefault` to stop the page
  scrolling.
- **Unfilled shapes take no click.** A shape with `fill="none"` is hit only on
  its stroke; `.shape` carries `pointer-events: visible`.
- **A double-click selects text.** Without `user-select: none` on the canvas a
  double-click selected the Fit button's label.
- **Counting after a click.** `expect(await locator.count())` can read before
  Svelte flushes; use `await expect(locator).toHaveCount(n)`, which retries.
- **Clicking a wire.** A polyline's bounding-box center is often off the
  line; `wirePoint` finds a point by `getPointAtLength` where
  `elementFromPoint` is the wire's hit path.
- **The hover after a click.** The pointer stays where it clicked, so after
  Escape the block under it still shows its `incident-hover` casings.
- **A newline in a title.** `&#10;` in a `<title>` does not survive Svelte's
  compile; the title is a template literal with `\n`.
- **ELK's components.** ELK packs disconnected components in its own order
  unless `considerModelOrder.components` is `MODEL_ORDER`.
- **ELK's cycle breaking.** `MODEL_ORDER` reverses every edge against
  model order, cycle or not, which put `lqr_controller`'s `tracker` first.
  Probed 2026-12-02: `GREEDY_MODEL_ORDER` reverses the fewest wires, model
  order the tie-break, so on `flight_modes`' root three wires back from
  `selection` turned the chain around. The page ranks the children,
  declaration order within each loop (`forwardRanks`), and hands each
  block its rank as x to `INTERACTIVE` cycle breaking, which reverses an
  edge pointing left by the blocks' centres, so the pins sit a whole step
  outside the children. `SCC_CONNECTIVITY` and `SCC_NODE_TYPE` draw the
  same picture but ran past two minutes on `large`'s root, nine for
  `SCC_CONNECTIVITY` in the review, and ELK runs on the main thread;
  `layerChoiceConstraint` is ignored
  (`increments/20261202_cycle_breaking/notes_cycle_breaking.md`).
- **ELK's weight.** The bundle is one 1.49 MB chunk, mostly ELK, past Vite's
  500 kB warning; not split.
- **Svelte state.** The laid-out level and the session's state are
  `$state.raw`, each change a new value; a deep proxy over hundreds of
  blocks and routes buys nothing.
- **The splitter's pointer capture.** A splitter drag captures the pointer on
  the splitter so moves keep arriving over the panes, and the size is the
  start size plus the travel, never accumulated; an inactive splitter stays
  in the DOM with `pointer-events: none`.
- **Local storage in Playwright.** Each test's context starts with empty
  storage and `page.reload()` keeps it within a test; `drop` navigates to `/`
  itself.
- **Local storage in Vitest.** Node 26's experimental `localStorage` warns
  when touched, so the prefs store reads only when `window` exists.
- **Clipboard permissions.** Headless Chromium reads the clipboard only after
  `context.grantPermissions(["clipboard-read", "clipboard-write"])`.
- **`scrollIntoView` in a hidden pane.** A collapsed tree renders no rows, so
  a selection made while collapsed scrolls nothing then; expanding remounts
  `Tree`, whose effect scrolls the selected row into view on mount (probed
  2026-11-17, both browsers).
- **Narrowing in templates.** An `{:else if}` on a union discriminant does not
  narrow the later branches; the pane narrows with `"signature" in facts` and
  `"id" in facts`.
- **Whitespace in blocks.** Svelte drops a leading space inside `{#if}`, so a
  line built from conditional pieces is a joined string and a separator is
  written `{", "}`.
- **Class collisions.** The canvas's old wrapper `.frame` and the drawer's
  `section.pane.drawer` each made a contract selector match twice; the
  wrapper is `.viewport` and the panes carry only `pane` and `data-pane`.
- **A row's text.** The chevron is a drawn `svg`, no glyph, since 2026-11-17;
  checks still read `.segment`, the row's text holding the name too.
- **A face row's middle.** Playwright clicks an element's centre, which in a
  face row can be a link; the check clicks `.face-name`.
- **Word breaking in the pane.** `overflow-wrap: anywhere` let a cell shrink to
  one character, so the type cell has a `min-width` of `8ch` and only side,
  pinned and stage are `nowrap`; CI's wider fonts overflowed a pane no Mac
  run did, so the check also pins the narrowest pane.
- **ELK's position hints.** Probed 2026-10-30: ELK ignores position hints
  while model order steers the layout, and with model order off it moves
  other blocks too, so a push relays out without hints (`workspace.md`
  answer 9).
- **A pan only on the bare SVG.** The pan starts only when the press's target
  is the `svg` itself, so a press on a block is the block's.
- **The canvas effect and `untrack`.** The path drawing a stored layout runs
  under `untrack`, or `fit` reads the size and the effect refits on every
  resize.
- **A name collision.** The shell's canvas handle is `canvasView`: `canvas`
  collides with `Frame`'s snippet, a svelte-check error.
- **Focus on a canvas press.** A press focuses `.viewport` with no
  `:focus-visible` ring, and a row click lands in the tree region where
  `h j k l` are the tree's; a check wanting the canvas's keys presses Tab
  first.
- **`:focus-visible` and a press.** Chromium keeps `:focus-visible` on an
  element that stays focused, so a press on a Tab-focused canvas keeps the
  ring; `focus()` from a key handler matches `:focus-visible`.
- **`N` in Playwright.** `page.keyboard.press("N")` sends no `shiftKey`, as
  Caps Lock does not; the shell names a letter by Shift (`keyName`), so a
  check presses `Shift+N`.
- **`boundingBox()` of an SVG group.** Playwright's box for a `g.block` reads
  far larger than its client rect; in-view checks read a `.shape`'s client
  rect through `evaluate`.
- **The leave prompt in Playwright.** With a dismissing `dialog` listener
  `page.goBack()` never settles, so the check times out at 2 s and catches;
  Chromium asks only after a real input, which a `page.mouse` or locator
  click is.
- **Reverting a mutant.** `git checkout -- <file>` also drops the uncommitted
  change under the mutant; revert from a copy.
- **Tab from the search field.** The shell handles Tab before it ignores keys
  in text fields, so Tab cycles the regions from the field too.
- **The search's hit rows and focus.** A row click would blur the field and
  hide the list first; the row's `mousedown` is prevented.
- **Under from marks, not node hits.** `levelHits`' `under` counts marked
  nodes, face owners included, where the oracle's table counts node hits, so
  for `face:z` the page shows 1 under, `tracker`, and the table none.
- **`blockBoxes` and the halo.** `getBBox` on a block's group includes its
  halos, 3 to 6 px larger, which barely moves the centers `nearest` reads.
- **The socket against `vite preview`.** The preview server refuses the
  upgrade at once, never `open`, so every check without a route runs the
  hosted copy.
- **`routeWebSocket`.** Route before `page.goto`; without `connectToServer()`
  it is a pure mock, its handler runs once per connection, and messages are
  read with `expect.poll` on the recorded list.
- **A negative frame check.** That a frame is dropped needs a sync point: a
  descriptor sent after it, whose rekeyed selection shows a replacement.
- **The download's bytes.** `download.path()` is compared to
  `Buffer.from(text, "utf8")`, `closed_loop`'s `δ` exercising UTF-8; the
  `Blob` URL is revoked late since some browsers read it after the click.
- **The status bar before a model.** The frame exists only with a model, so
  the live tab's waiting state needs a status bar the shell renders under the
  landing.
- **ELK's trunks and regions, probed 2026-11-02.** The orthogonal router
  already marks a fan-out's splits in `junctionPoints`, and compound nodes
  need `INCLUDE_CHILDREN` with each edge's points in its `container`'s
  coordinates.
- **ELK's pass, 2026-11-02.** Of fourteen option sets measured for crossings
  and bends, thoroughness 20 alone cut `closed_loop`'s root crossings with
  none more elsewhere and landed; no option fixes the tangle, which is the
  model's feedback loops (the table, cited by `src/lib/level.ts`, is in
  `bb2511f`'s map).
- **ELK's in-layer constraints, probed 2026-11-26.** elkjs 0.12.0 registers
  `inLayerSuccOf` and `inLayerPredOf` but no phase reads them, so they
  change nothing. `semiInteractive` with an `elk.position` on each pin keeps
  the pins' declared order, but it switches off the greedy switch:
  crossings go from 60 to 72 on `closed_loop`'s root, 622 to 701 on
  `large`'s and 20 to 30 on `pid_controller`. The declared order stays given
  up, as increment 6 ruled.
- **Arrowheads on thick wires.** A marker in `strokeWidth` units grew with the
  wire, so markers are `userSpaceOnUse`, one per wire color, the struct's on
  its core since `context-stroke` would take the core's color.
- **A label's text.** A type label's or text icon's `textContent` includes its
  `<title>`; checks read the text nodes alone.
- **`Delay`'s `K`.** The core prints `Delay{Float64, 3}` with `K` second, so
  `iconOf` takes the first top-level integer type parameter.
- **Wires above a region.** A wire crossing a frame takes the click there; a
  check clicks the frame's top edge clear of wires, or the caption.
- **A frame's edge band.** The edge takes a click from 5.5 world units above
  to 0.5 below, so `regions.spec.ts` aims 2.5 units above the edge at the
  current scale.
- **ELK's edge labels, probed 2026-11-03.** A label without `text` is ignored,
  no option moves a tail label across the wire, coordinates are in the
  edge's `container`, and a reused output graph gives corrupt routes, so each
  layout takes a fresh `elkGraph`.
- **Glyphs in the text color.** A glyph's `<symbol>` uses `currentColor`, set
  by `.icon`'s `color` and inherited by `<use>`.
- **The rate palette's construction.** A searched palette cleared the bar but
  read as no nameable hues, and eight light fills distinct under every
  simulated vision do not exist; measure in CIEDE2000, since ΔE76 overstated
  the greens.
- **The default pane is narrow.** The detail pane's default 360 px is under the
  420 px container query, so a first load shows the stacked rows.
- **A legend line in a button.** The button wrapped a line beside its `#9`
  number; it is `nowrap`.
- **Firefox on macOS.** Firefox's profile service reads
  `~/Library/Application Support/Firefox` even with `-profile`, and macOS
  walls that folder off from a process launched from a terminal, so
  Firefox stopped with "Could not find profile folder". It was never the
  command sandbox, found 2026-11-16. `playwright.config.ts` gives the
  `firefox` project an empty home through `CFFIXED_USER_HOME` on macOS, and
  a local `npm run e2e` runs both browsers.
- **A text's box in Firefox.** Firefox pads a `<text>`'s `getBBox()` by
  about 2 screen pixels on each side, stroke or none, so the box starts
  left of `x` by an amount that varies with the zoom. A check on where a
  text begins reads `getExtentOfChar(0)`, the same in both browsers,
  found 2026-11-16.
- **A build over a stale `node_modules`.** A dependency added since the
  last `npm ci` is missing, and `vite build` still succeeds, leaving the
  bare import in the bundle (`import "marked"`), so the page dies on load
  in every browser. Run `npm ci` after a pull that changes
  `package-lock.json`.
- **A wire mark on a fixture.** The diagnostics that mark a port or a wire
  are raised before the structure step, so no file holds a mark beside a
  structure. The marks are pinned on a copy of `failure_cycle` given the
  writer's `WireTypeMismatch` row for a wire of its own, a file the core
  does not write today, and its tests say so.
- **An endpoint carries no side.** A port mark names `{path, port}`; the side
  is an input when the node declares one by that name, else an output, and
  on the level's own path the mark lands on the pin's square.
- **The overlay during a layout.** `shown` holds the old level while a new
  one lays out, so `g.overlay` draws only once its level is the `path`.
- **The chain's pins under a focus.** `litBy` and `routeLit` light the
  level's own pins a chain or route runs through, or they dim under lit wires.
- **One `focusKey`.** `data-focus` needs a value for each focus, so it is its
  own prop, apart from `legendFocus`.
- **A right-click fires no click.** A right press gives `contextmenu`, never
  `click`; the pan starts on the left button alone.
- **Escape with the menu open.** The shell's Escape listens in the bubbling
  phase; the canvas closes the menu from a capture-phase window listener and
  stops the event.
- **Checking the browser's menu.** Playwright cannot see the native menu; the
  check dispatches a cancelable `contextmenu` and reads `dispatchEvent`'s
  result.
- **The session in unit tests.** `session.svelte.ts` is module state shared
  across a file, so a test starts from `load(undefined)` and closes the help
  page it opened; Node has no `history`, so `closeHelp`'s back branch is
  `help.spec.ts`'s.
- **The consumers' order.** `terminalConsumers` walks depth-first, the oracle
  breadth-first, so `analysis.test.ts` compares `mode`'s as a set.
- **Pills sharing an edge.** `sizeBlock` reserves nothing for a pill, so two
  on one edge can meet on a narrow block. The rate pill and the order badge
  take the top and the bottom edge at the left and share none (increment
  8's second look). The overlay's pills stack from the bottom edge's right
  end, the diagnostic's text cut so that it and the loop's end short of
  the order badge, and the route's may run over it, drawn above it (the
  look pass, 11.3). A check on a pill's place asserts the rule recomputed
  from the DOM, never a block's outcome that a font's width decides.
- **A selection through a click.** Chromium keeps a text selection through
  a click on the selected text and collapses it only after the `click`
  event, so a guard on a row's click compares the range at the press with
  the range at the click (`rowClick.ts`); reading the click alone blocks a
  plain click, and reading the press alone lets a second drag through.
- **A break after a slash.** Chromium takes no line break after a slash,
  where Firefox does, so a path or an address is one word that
  `overflow-wrap: anywhere` cuts wherever the line ends, inside a line
  number or past a narrow page. A path takes a `<wbr>` after each slash. A
  look in Firefox shows neither fault.
- **A key under the help page.** The frame stays mounted and `inert` under
  the page, and `inert` does not stop the window's `keydown`: the shell's
  own guard keeps every key but its own from the frame.
- **An exact pin by `npm install`.** `npm install pkg@x.y.z` writes a caret;
  remove it and install again so the lock and `package.json` agree.
- **`marked`'s instance and its type.** The renderer is one module-level
  `new Marked(...)` leaving the global untouched, `parse(..., {async:
  false})` types a string, and `rewriteRefs` runs before parsing since the
  glossary form is no CommonMark link.
- **A constant in an e2e check.** A Playwright check cannot import an app
  module cleanly, so `detail.spec.ts` copies the docs URL and `help.spec.ts`
  reads `Project.toml` and the map's keyboard table.
- **A hash link's entry.** A click on `a[href="#help"]` fires `popstate` with
  `state` null in Chromium; `openFromHistory` stamps it one deeper, or the
  close would leave two equal level entries.
- **A hash link inside the help page.** Any hash but `#help` closes the page,
  so its section links prevent their default and call `scrollIntoView`.
- **Keys scrolling a nested scroller.** With `main` at `100vh` the page never
  scrolls; Space and the arrows scroll `article.help` only because it is
  focused and the shell leaves them alone.
- **A drop under the help page.** No canvas or outcome appears, so
  `help.spec.ts`'s `dropUnder` waits on the window's title.
- **A folded constant.** The minifier kept `` `${LIVE_URL}*` `` as a
  template, so the Vimium patterns never appeared in `dist/`; `help.ts`
  writes them out.
- **The map's keyboard table is read by a check.** `help.spec.ts` counts the
  map's keyboard rows against `table.keys`, so a row added to one alone
  turns it red.
- **The drawer's scroller.** The drawer's focused root is its scroller's
  parent, so the browser's arrows scroll nothing there, where they scroll a
  side pane's body by 40 px; the pane keys scroll with `scrollBy`.
- **A root shorter than its pane.** A click in a side pane's body below its
  region root focused the page's body and cleared the region, so the tree's
  and the detail pane's roots fill the body; a pane's head is still outside
  every region.
- **The file chooser in Playwright.** Playwright intercepts a chooser only
  while the page has a `filechooser` listener, and the first listener turns
  the interception on without waiting for the browser. A key pressed right
  after `waitForEvent("filechooser")` can win, and headless Chromium then
  cancels the chooser unseen. A check keeps one listener from its start,
  `page.on("filechooser", () => {})`. No other event's listener changes
  the browser.
- **The view after a resize.** Closing the drawer or a pane resizes the
  canvas, and its `viewBox` follows a frame later; a check comparing views
  polls until the `viewBox`'s aspect matches `.viewport`'s, the svg's own
  client size being no sync point.
- **A layout's sync point.** A layout clears `data-ready` while ELK runs;
  a `MutationObserver` on the attribute shows that no layout ran.
- **A focused node removed.** Chromium fires the same `focusout` for a
  focused node's removal and for a click on a non-focusable place: a null
  related target, the target still connected. A microtask later the removed
  one is disconnected, which is how the shell tells them apart. Firefox
  fires no `focusout` for the removal at all, so the shell also watches the
  region's root for removed nodes. Only the Firefox project shows that path;
  in Chromium the `focusout` covers it.
- **A mutant runner in place.** A runner that swaps source files in place
  shows a mutant in any diff read meanwhile; nothing reads or edits `src/`
  until it has restored the last one.
- **A sticky column beside a wide timeline.** The chart's labels are one
  sticky element in a `width: max-content` flex row, so they stay while the
  tab's body scrolls sideways; the fit measures the labels' `offsetWidth`,
  their gap their own padding so their background covers it.
- **A Playwright probe outside the tree.** A probe config and spec outside the
  tree load the harness only with a `node_modules` symlink beside them
  and a `package.json` of `{"type": "module"}`. A locator's `textContent()`
  waits its whole timeout for an absent element; a probe reads absent ones
  through `evaluate`.
- **A column head as a term of the law.** The check that every timing head is
  a term of the help page's law drops the law's arguments, `(i)` and `(a)`,
  which a table omits, and admits `anchor`.
- **A fit before its legend.** The legend is drawn from the level's state, so
  a fit run in the same turn as the new level measures no legend; a first fit
  waits a `tick()`, and `data-ready` waits for it.
- **The mode across two drops.** The color mode is kept per browser, so a
  check's second drop opens in rate mode already, and `c` then turns it off.
- **A table in the narrow pane.** The frames table beside its `dt` overflowed
  the 240 px pane by 6 px; it stands in a section of the pane's whole
  width, a path takes a `<wbr>`
  after each slash, and only the values are `nowrap`. Even so `staggered`'s
  table and a build's seconds row overflowed it by up to 25 px. Values free
  to wrap wrapped at 360 px too, since an auto table squeezes every column
  that can wrap, so a value is two `nowrap` spans, broken after its equals
  sign only in a container of at most 300 px. Found 2026-11-23.
- **A retired word inside another.** The help check's retired words match
  "leaves" as well as "leaf", so a verb trips it.
- **An inline model in Vitest.** `timing.ts` reads `model.descriptor.kind`, so
  an inline `Model` cast without a descriptor throws in `legendText`; give it
  `descriptor: {kind: "build"}`.
- **An imported name in the fixture script.** A type name imported into the
  fixture script's `Main` prints bare in every `signature`; the script
  qualifies its types.
- **New fixtures on the drift line.** The drift check of `AGENTS.md`,
  `git status --porcelain -- frontend/fixtures frontend/schema`, lists a new
  fixture, staged or untracked; it prints nothing only after the commit.
- **A collapsed section in a check.** A closed `details` keeps its content in
  the DOM, so `toHaveText` and `toHaveCount` pass on it; a check that a
  section is collapsed asserts visibility. `openSection` in
  `e2e/fixtures.ts` opens one by its heading, and returns before the
  `toggle` event reaches the session, up to a frame later. Found 2026-11-24.
- **Uppercase on Greek.** `text-transform: uppercase` draws `Δt` as `ΔT` and
  `τ` as `Τ`, so a symbol beside a heading stands outside the `h3`. Found
  2026-11-24.
- **A focused row moved by a keyed `each`.** A browser blurs a focused
  element that the DOM moves, though it stays connected, so the removal
  rule misses it. The shell notes the focused stop before an update and
  focuses it again after. Found 2026-11-25.
- **`focus()` and a text selection in WebKit.** WebKit clears the selection
  when a button takes the focus, and gives a pressed button's focus to the
  region's root. So a click that left a selection focuses nothing, and the
  menu prevents its `mousedown`. CI runs no WebKit, so no check shows
  either. Found 2026-11-25.
- **Backspace in Playwright's WebKit** goes back in history outside a text
  field, which closes the help page, so `help.spec.ts`'s check of the keys
  under the help page fails there. Safari stopped doing so in version 13.
  Found 2026-11-25.
- **A keyed level in `openPath`.** A keyed container's field, `pods` in
  `pods/a`, is a folder with no block to open, so the harness's `openPath`
  passes over it and opens `pods/a` from its parent's level. Found
  2026-11-27.
- **A stop that stands for a group.** Scrolling a whole group into view by
  `block: "nearest"` aligns its bottom on the way up, which hides the
  button in its first row when the group is taller than its scroller. A
  group that does not fit is scrolled to its top. Found 2026-11-27.
- **A preference before a drop.** The page takes no key before a model
  loads, so a capture or a check that needs a folded pane or a color mode
  at the drop writes `redstone-inspector/prefs` before the page loads.
  Found 2026-11-30.
- **The favicon in headless Chromium.** Headless Chromium requests no
  favicon, so a check of failed requests sees a missing `icon.svg` in
  Firefox alone. Found 2026-11-27.
- **"connected" before the greeting.** The page shows "connected" when the
  socket opens, before the server reads its `hello`. A first push can land
  before the server joins the socket and reach the page as the answer to
  that `hello`. A check that pins a send to a joined socket uses the
  second push. Found 2026-11-27.
- **Firefox's delay on a refused socket.** Firefox delays a socket to a
  host that just refused one and doubles the delay at each failure, to a
  minute. On the hosted copy every load is such a failure, so nothing
  the page shows may wait for the refusal (`workspace.md` answer 10). Playwright's Firefox showed
  no delay until a probe set `network.websocket.delay-failed-reconnects`
  to true in `firefoxUserPrefs`; a check holds the socket undecided with
  a stub in an init script. Found 2026-11-30, after v0.1.2.
- **A missing file on the preview server.** `vite preview` answers a path
  with no file with `index.html` and 200, where Pages answers 404. A
  check on a missing example routes the folder and answers 404 itself.
  Found 2026-11-30.
- **A zoom step past two floors.** The `-` key's factor, 1.25, is wider
  than the 1.17 between the face names' floor and the display names', so
  whether a press stops between them depends on the fit, which the fonts
  decide: `flight_modes`' `actuators` stopped there on a Mac and passed
  both floors on CI's Linux. A check that stops between two floors zooms
  with the wheel in 40 px notches, a factor of about 1.06. Found
  2026-12-02.
- **A path's client box in Firefox** holds its stroke and arrowhead,
  unevenly; Chromium's is the geometry's, so a wire with a jog centred
  1.07 px off in Firefox alone. A check that locates a path reads
  `getBBox()` through `getScreenCTM()`. Found 2026-12-02.

## Pin traps

- **A worktree carried across a pin bump**, as in a rebase, keeps its old
  `Manifest.toml`. `Pkg.instantiate()` does not refresh it and the Julia
  tests pass on it. Delete it and instantiate again before the gate; only
  the fixture script's guard refuses it. Found 2026-11-29.

## Release traps

- **A scratch depot.** `JULIA_DEPOT_PATH="X:"` appends Julia's bundled
  depots and not `~/.julia`, so a depot set that way is clean. Found
  2026-11-27.
- **A bare repo in `Pkg.add`.** `Pkg.add(url = …)` refuses a bare repo's
  plain path and takes its `file://` address. Found 2026-11-27.
- **`inspect` is not exported.** A script imports it by name,
  `import RedstoneInspector: inspect`. Found 2026-11-27.
- **One tree hash per release.** The version is baked into the page, so
  each release's bundle has its own tree hash, and a bundle cannot be
  carried from one release to the next. Found 2026-11-27.

## Amending a record

- An answer's text states the rule as it stands now.
- One trailing italic note per answer, after its text and before its
  *Why* paragraph, collects the amendments in date order, each with its
  date, its source and what changed: *Amended 2026-11-02 (increment 6's
  look pass): the fill was neutral gray.* The reason stays where the
  source gave it.
- No parenthetical amendment sits mid-sentence; the sentence keeps the
  current rule in plain prose.
- The *Why* and *Rejected* paragraphs are the inspector's decision log
  and stay whole.
- Answer numbers never change: code comments, the map and the briefs
  cite them, so an answer is never renumbered, merged or split.
