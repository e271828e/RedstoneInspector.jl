# The inspector: roadmap

The staging of the inspector's stage 1, the static inspector over the
descriptor, into eleven increments on two tracks. Grounded in the core's
tree at `2072d41` and in the seven design records under `design/`, which
hold every ruling; this file restates none and says which answers each
brief draws on. Each increment follows the pipeline as `rules.md` adapts
it for the frontend: a brief in `increments/` written against the landed
tree of its predecessors, a prototype in a worktree, one cold review, a
fixer, push.
The briefs are written one at a time, after the predecessor lands, because
they name files the predecessor creates.

## Origin

Stage 1's design closed on 2026-10-30 with axis 7 (`build_release.md`).
What it specifies is larger than any core increment, and different in
three ways that the pipeline as run for the core does not cover.

- **Size.** The rendering spike is 928 lines of TypeScript and Svelte for
  one canvas with layout and drag, a fifth of the visual grammar and none
  of the workspace. The three frontend records hold 42 answers, most of
  them a component or two with their tests. The static page is several
  thousand lines; the core's largest increments, 83 and 84, were about a
  thousand insertions, and 84's prototype ran its agent's context near
  its limit. The Julia package is one ordinary increment.
- **The review model.** `initial_design.md`'s answer 11 rules that the
  frontend's code is not read line by line: the type checker, the tests
  on validated fixtures and looking in a browser stand in. The brief must
  therefore define the checks, since no reader judges the code.
- **Looking, in a loop.** Layout quality, the palette, the icons and the
  keyboard's feel are "tuned in the browser" by the records' own words,
  and the spike reports the closed loop drawing tangled. These cannot be
  specified to completion in a brief; each needs a look-and-adjust pass
  with the user after the agent's first pass.
- **No map.** The pipeline routes reading through `implementation.md`.
  The frontend has none, and agent-built code nobody reads drifts in
  structure across slices.

## The rulings

All in this repo's `design/`, none normative, the core's spec winning
where they touch it (`Redstone.jl/design/spec.md` §13.9). A brief cites
answers by record and number.

- `initial_design.md`: scope, the eighteen stage-1 answers, the axes.
- `descriptor_design.md`: the format, the writer, the schema of record at
  `Redstone.jl/src/descriptor.json`, the fixtures rule (answer 16).
- `prototypes/render_spike/report.md`: hand-rolled SVG over ELK.js,
  the layout options exercised, what the spike did not test.
- `visual_grammar.md`: how every concept is drawn, answers 1 to 11.
- `workspace.md`: the frame, navigation, selection, the detail pane,
  search, the drawer, the analysis views, routes, view state, files and
  the hosted copy, the help page and the keyboard, answers 1 to 11.
- `live_session.md`: `inspect` and `write_descriptor`, the encoder, the
  server, channels, the protocol, open-in-editor, the development loop,
  the package and its suite, answers 1 to 10.
- `failure_descriptor.md`: the failure body the overlay reads.
- `build_release.md`: the release mechanics, the pin, the repo layout,
  the generated types, the tests, CI, the hosted address, the checklist,
  answers 1 to 8.
- `deployment_overlay.md`: the descriptor at parity with `show`, the
  timing notation, the timing tab, the pane's frames table, the chart,
  the legend, a root input's pin, the docstring links, the fixtures and
  the staging of increments 10 and 10b, answers 1 to 17.
- `rules.md`: the inspector's rules beyond the core's, the frontend's
  pipeline among them.
- `pending.md`: the work order and the open items, first bullet next.

## Staging

Eleven increments, each closer to increment 82's size than 84's, and a
prototype that finds one too large splits it at the brief. Two tracks:
the Julia track is increments 1 and 9, the frontend track 2 to 8, 10 runs
on both after a design session, and 11 closes both. Each entry names what it delivers, what is visible after it,
and the answers its brief draws on.

**Increment 1: the repo and the writing half of the package.** The
workspace with its `test` and `scripts` projects, the pin as two
`[sources]` entries at one core revision, the committed `Artifacts.toml`
naming no bundle, `write_descriptor` over its `IO` primitive with the
JSON.jl encoder at two spaces, the synthetic models in
`scripts/synthetic.jl`, `scripts/fixtures.jl` with its revision check,
the committed fixtures and schema copy, the `julia` and `fixtures` CI
jobs, the README's first form. The package suite covers
`write_descriptor` and the root form's rethrow; the server waits for
increment 9. Visible: `frontend/fixtures/` holding one descriptor per
model, and a green CI. Draws on `live_session.md` answers 2 and 10,
`build_release.md` answers 2, 3 and 6. Ordinary Julia work; it precedes
the frontend because the fixtures are its output, which corrects the
hand-on order of `build_release.md`. *Landed on 2026-10-30 at `f8f7a3b`
of `RedstoneInspector.jl`, pinned at the core's `4e51cbc`; its brief,
`brief_inspector_01_repo_and_writer.md`, records the repo's shape as
built, the review and the two CI runs. Facts the next briefs take from
it: the workspace instantiates from the root, never from a member; the
fixtures are `aircraft`, `descent`, `closed_loop`,
`closed_loop_deployment`, `large`, `containers`, `primitive`, `kinds`,
`rates`, `failure_cycle` and `failure_structure`, every one but
`aircraft` carrying `name`; a fixture's method locations are labels under
`<depot>/` and `<repo>/`; the CI jobs are `julia` and `fixtures`.*

**Increment 2: the foundation, pure half.** The Vite and Svelte project
under `frontend/` with the spike's versions, `npm run types` from the
schema copy with the two checks of `build_release.md`'s pending list,
the loader with the header check and the drop and pick paths, the
resolution modules, the parent rule, every face to its terminal, the
routes, the feedthrough edges, the level's graph, each with unit tests
over the fixtures, ajv over every fixture in the test run, and the map.
No drawing. Visible: `npm test` and `npm run check` green. Draws on
`initial_design.md` answers 17 and 18, `workspace.md` answer 10,
`build_release.md` answers 4 and 5. *Landed on 2026-10-30 at `ccbedf8`
of `RedstoneInspector.jl`, pinned at the core's `abf1d81`, which spells
the schema's node and envelope branches (`778d6ee`) after both generator
checks failed; its brief, `brief_inspector_02_foundation_pure.md`,
records the modules, the review and the first run of the `frontend` CI
job, 32 s. Facts the next briefs take from it: the map is
`frontend/MAP.md`, cited by section; the test helper is
`src/lib/fixtures.ts`; the module names are `loader`, `tree`, `resolve`,
`feedthrough`, `level`, `model`; `elkGraph` takes sizes and runs no
layout; the shell `App.svelte` prints the loader's outcome and is
replaced by increment 3; the `frontend` CI job exists and increment 3
extends it with the build, Playwright and the screenshots.*

**Increment 3: the foundation, canvas.** The SVG canvas ported from the
spike over the resolution modules: ELK per level with the spike's
options, blocks, faces as ports, the level's boundary pins, wires in
their plain form, pan and zoom with fit, open a level, selection as a
halo, the Playwright harness with one screenshot per fixture and level,
the network check of the no-CDN rule, and the `frontend` CI job with
its job outputs. Visible: every fixture drawn, the first look. Draws on
`visual_grammar.md` answers 1 to 4 and 9, the spike's report, `build_release.md`
answers 5 and 6. *Landed on 2026-10-30 at `57eb335` of
`RedstoneInspector.jl`, seven commits above `38b8c8e`, CI green with the
`frontend` job running the build and the browser checks in 85 s; its
brief, `brief_inspector_03_canvas.md`, records the shape, the review, the
look-and-adjust pass and the observations. Facts the next briefs take
from it: DOM-touching code lives under `src/canvas/` (`Canvas.svelte`,
`size.ts`, `layout.ts`, `palette.ts`, the placeholder colors) and
`src/lib/` stays pure, with the viewport math in `src/lib/view.ts`; the
map's "DOM contract" section is what the browser checks select on; the
harness is `frontend/e2e/`, one spec per concern, `e2e/fixtures.ts`
dropping a fixture in the page, screenshots to
`e2e/screenshots/<fixture>__<level>.png`; the shell `App.svelte` carries
the level line, Backspace and Enter, and the loader outcome, all of
which increment 4's frame replaces; `Canvas.svelte` takes `model` and
`path` with `onopen` and `onselect` callbacks and owns the selection and
the view, which increments 4 and 5 lift into stores; ELK runs on the main
thread with `GREEDY_MODEL_ORDER` cycle breaking and components packed in
model order; the fit scale is capped at 2; a primitive root's bold first
line is blank, its segment being empty, for increment 4's labels to
settle.*

**Increment 4: the frame.** Tree, breadcrumb, detail pane with the leaf
and assembly layouts, the drawer's tab strip, selection in sync across
the three, the landing panel with the privacy statement, the status bar,
the window's title. Visible: a page one can navigate. Draws on
`workspace.md` answers 1 to 4 and 10. *Landed on 2026-10-30 at `13d1f4c`
of `RedstoneInspector.jl`, nine commits above the pin bump `d77cf55`,
CI green with the `frontend` job in 91 s; its brief, `brief_inspector_04_frame.md`, records the shape,
the review, the look-and-adjust pass and the observations. Facts the next
briefs take from it: the stores live in `src/state/`, `session.svelte.ts`
for the per-tab state (the model, the open level, the selection as
`{level, target}` with the kinds block, wire, port and folder, the tree's
expansion set by path, the drawer's open state and tab) and
`prefs.svelte.ts` for the per-browser state under the local-storage key
`redstone-inspector/prefs` version 1 (the three splitter sizes and the
collapsed side panes); `select` sets the level for every kind and `open`
clears the selection; the panes live in `src/frame/` (`Frame.svelte` the
grid, `Tree`, `Breadcrumb`, `Detail`, `Drawer`, `StatusBar`, `Landing`),
the pure rows and facts in `src/lib/outline.ts` and `detail.ts`; the
canvas takes `selected` as a prop; `App.svelte` handles Backspace,
Alt-Up, Enter and Escape outside text fields, for increment 5's keyboard
table to absorb; the map's "DOM contract" has a frame section and
`data-level-path` sits on the breadcrumb; the checks are
`landing`, `tree`, `detail` and `frame` beside the earlier six; the
docstring and the signature are disclosures rebuilt on each selection,
the docstring's summary its first line; the drawer opens on load for a
diagnostic only, warnings counted in its tab; a selected node that is the
open level shows the level layout; the core's parameter summary opens
`NamedTuple` fields into dotted entries (D-439), so `DiscretePID` shows
nine `fixed.*` rows. Open items: the chevron glyph reads small; a
selection made while the tree is collapsed does not scroll into view on
expanding; a folder under a non-root node starts collapsed; the favicon
404; `closed_loop`'s root still tangled, ELK on the main thread, and
`large`'s output pins stacked in reverse.*

**Increment 5: interaction.** Search, the keyboard table, focus and Tab
order, view state by path across a push with the previous positions as
ELK hints, drag with the local router, the URL's level hash. Visible: the
keyboard section of the help page works before the page exists. Draws on
`workspace.md` answers 5, 9 and 11, `initial_design.md` answer 12.
*Landed on 2026-11-01 at `bf52830` of `RedstoneInspector.jl`, eleven
commits above `13d1f4c`, with increment 9's frontend piece, CI run 41358849311 green on all four jobs (frontend 119 s);
its brief, `brief_inspector_05_interaction.md`, and
`notes_inspector_05.md` record the shape, the review, the look-and-adjust
pass and the observations. The pass amended `workspace.md` answers 2, 4,
5, 9, 10 and 11 and `initial_design.md` answer 12 (`45c5047`). Facts the
next briefs take from it: ELK takes no position hints, the probe having
shown they work only with the model-order steering off; each level's view
and geometry are kept per path for the session, and a push keeps a view
only for a level whose blocks are unchanged; blocks, pins and root tags
drag with the local router in `src/canvas/router.ts`; the open level is the
URL hash, the root the empty hash, with `history.state` carrying the load
and depth that bound Shift+h and Shift+l; the keyboard table as built is
the map's, the canvas's `h j k l` jumping, the arrows panning, Shift+h/l
back and forward, Shift+j/k open and up, `0`, `z`, `n`, `N`, `d`, `/`, and
`t`, `r`, `y`, `o`, `?` swallowed for increments 6 to 8; the tree has its
own `h j k l` while focused; the four region roots take Tab and the ring
shows under `:focus-visible`; the pure modules gained `navigate`,
`search`, `rekey` and `protocol`, the live store and `src/live/socket.ts`
the socket; the detail pane's top is a `dl.facts` of labelled rows; the
leave prompt stands for a file-loaded model outside DEV. Open items: a
press on a canvas holding keyboard focus keeps the ring; the faces table
squeezes its kind cells at the pane's default width; an unnamed `inspect`
labels the tab `Group`; the Shift+l bound has no check; increment 4's
items stand.*

**Increment 6: the grammar's finish.** Regions for keyed containers, tier
and rate colors with the legend, wire styles by kind, the type-label
toggle, library icons keyed on alias then type, fan-out trunks, the three
text levels. The slice with the most looking; its brief budgets the
look-and-adjust pass largest. Visible: the closed loop reads at a glance.
Draws on `visual_grammar.md` answers 4 to 7 and 10. *Landed on 2026-11-03
at `2824f1f` of `RedstoneInspector.jl`, CI run 41549947096 green on all
four jobs (frontend 3 min 27 s); its brief, `brief_inspector_06_grammar.md`,
and `notes_inspector_06.md` record the shape, the review, the
look-and-adjust pass in two rounds and the type labels' probe. The pass
amended `visual_grammar.md` answers 4, 6, 8 and 9 and `workspace.md`
answers 3, 4 and 11. Facts the next briefs take from it: the fixtures gain
`library`, every shipped block, and `kinds` wired; the color mode is tier
or rate, `r` toggling; the palette in `palette.ts` is constructed, eight
OKLCh steps, four extras and a shared neutral read through `stepPair`; a
wire takes its producer's fill; a closed assembly takes its discrete
leaves' one triple or gray, with a clock badge; the badge straddles a
block's top edge at the right, leaving the top-left for increment 8's
order badge; a legend line focuses its triple through the search's
dimming, and Escape's chain is route, legend focus, search, selection;
type labels are ELK tail labels present in every layout (`sizeLabels`,
`EdgeLabel`, `LABEL_OPTIONS`, `Geometry.labels`), `y` toggling them with no
block moving; ELK runs with `thoroughness: 20`; a move to an ancestor
selects the child left, in `show`; plain `npm run e2e` runs Chromium and
the non-blocking Firefox project. Open items: Firefox fails the two
`leave.spec.ts` checks, its `beforeunload` dialog never reaching Playwright
on `goBack`; `closed_loop`'s root input pins sit out of declared order for
two crossings; the labels widen levels 12% to 42%, lowering every fit
scale; the fit covers neither the legend nor the labels; the router's 12 px
stub after a drag can cross a label.*

**Increment 7: overlays and routes.** The diagnostics overlay on
`failure_cycle.json` and the list alone on `failure_structure.json`,
warnings in amber, face routes across levels with the trace action, the
feedthrough edges drawn. Visible: a failed build explained on the
diagram. Draws on `visual_grammar.md` answer 8, `workspace.md` answers 6
and 8, `failure_descriptor.md`. *Landed on 2026-11-03 at `63bc8b4` of
`RedstoneInspector.jl`, CI run 41724649421 green on all four jobs (frontend 5 min 21 s), the
non-blocking Firefox project failing only increment 6's two `leave.spec.ts`
checks; its brief,
`brief_inspector_07_overlays.md`, `notes_inspector_07.md` and the look
pass's checklist, `look_inspector_07.md`, record the shape, the sixteen
readings the user ratified, the review and the pass. The feedthrough edges
were not drawn (reading 1): they move to increment 8's execution-order tab
as rows labelled presumed, as `workspace.md`'s pending item then said. Facts
the next briefs take from it: the fixtures gain `failure_nested`,
`failure_dead`, `failure_probe` and `warning`, sixteen in all;
`src/lib/diagnostics.ts` holds the drawer's rows, a loop's chain, each
level's overlay, the tree's marks and a row's target; `src/lib/routes.ts`
holds the trace, what a level draws of a route, the tree's route marks
propagated to ancestors and the origin kept across a push; the session
holds `diagnosticFocus` and `route`, and Escape's chain is route, focused
diagnostic, legend focus, search, selection; one dimming focus stands at a
time, route before diagnostic before legend, at a shared `palette.dim` of
0.35; `g.overlay` is the canvas's last child and never dims; the
diagnostic and route pills straddle a block's bottom edge at the right, a
root tag's slot staying stage 2's; the trace action is `t`, the pane's
button or the one-entry right-click menu; `effectiveOpacity` in
`e2e/fixtures.ts` reads opacity through the ancestors. Open items: a
loop's drawer row shows no location until the core's descriptor locates
`y_direct` (`pending.md`); the drawer's rows and filter, the right-click
menu, and the tree's and pane's face rows have no keyboard path; the
status bar clips a long route line; a kept origin that no longer resolves
stands undrawn.*

**Increment 8: analysis views and the help page.** The drawer's tabs,
execution order with the badges and the feedthrough edges as rows
labelled presumed (increment 7's reading 1), root inputs, the anchor and
component tables, and the help page's five sections with the docstring
link rule and the bundled Markdown renderer; the schedule and hyperperiod
chart moved to increment 10 on 2026-11-04. Visible: the static page
complete. Draws on `workspace.md` answers 7 and 11, `build_release.md`
answer 7. *Landed on 2026-11-12 at `af55fe5` of `RedstoneInspector.jl`,
pushed with its records at `4cb4c64`, CI run 43201633564 green on all four
jobs (frontend 6 min 12 s): 511 unit tests, 210 browser checks in
Chromium, and the non-blocking Firefox project failing only increment 6's
two `leave.spec.ts` checks, 205 passing. Its folder,
`increments/inspector_08_analysis_help/`, records the shape, the nineteen
readings, the reviews and two looks, the second at the user's request:
`brief_inspector_08_analysis_help.md`, `notes_inspector_08.md`, the
checklists `look_inspector_08.md` and `look2_inspector_08.md` with the
rulings under their entries, and the two fix briefs. The looks amended
`workspace.md` answers 4, 6, 7 and 11, `visual_grammar.md` answers 4 and 6
and `initial_design.md` answer 15, and added increment 8b. The help page
has four sections, the refusals having moved to the README's "By design".
Facts the next briefs take from it: the frame stays mounted and `inert`
in `div.under` beneath the help page, the shell noting the focused element
and its region at the open and returning focus at the close, and the
shell's own guard keeps every key but `?` and Escape from the frame, since
`inert` does not stop the window's `keydown`; `src/lib/help.ts` holds the
page's text as data, its `KEYS` mirroring the map's keyboard table, whose
row count `help.spec.ts` checks, so a key is added to both;
`src/lib/analysis.ts` holds the drawer's rows, `orderGroups` with the
stage 1 group and the numbered stage 2 group, `orderBadge` and
`rowTarget`; a click anywhere on an analysis row selects, through
`src/frame/tabs/rowClick.ts`, which blocks a click whose text selection
differs from its press's; the prefs gain `order`, `o` toggling the badges;
the rate pill straddles a component's top edge at the left, the order
badge its bottom edge at the left, the overlay's pills stack from the
bottom edge's right end and draw over a badge they meet, and nothing
yields; the open level's pane is the closed assembly's layout with the
mark "open level" for the Open button, and the pane states pinning on a
primitive's own face alone; a docstring renders through
`src/lib/docstring.ts`, `marked` pinned exactly, `DOCS_URL` the one
constant naming the core's docs; the build defines `__INSPECTOR_VERSION__`
and `__FORMAT_MAJOR__`; a reader's text says "component" and "primitive"
while the code keeps `block` and `leaf` until the pin. Open items, each in
`pending.md`: a root input's seedability; a primitive root's pane without
the "open level" mark; Firefox's two `leave.spec.ts` checks.*

**Increment 8b: the keyboard by region.** Added 2026-11-11 from increment
8's look pass (its 4.7 and additional comment), lettered so the eleven keep
their numbers. It follows increment 8's merge, since it builds on the frame
kept mounted under the help page, and precedes the pin. `m` toggles the
model tree and `i` the detail pane, over the frame's collapse buttons and
their prefs; Cmd-O and Ctrl-O open a file. The keys follow the focused
region: in the tree the arrows follow `h j k l`; in the detail pane and the
drawer `j`, `k` and the vertical arrows scroll, and `h` and `l` scroll
sideways or do nothing; on the help page `j` and `k` scroll; on the canvas,
or with nothing focused, the keys act as before. A pane's focused state
shows clearly. Added 2026-11-12 by the user's ruling: `u` puts the last
dragged component or pin of the open level back in its computed place, the
one dragged before it on the next press, and `U` puts back every one. The
view stays where it is, as after a push, `0` fitting when wanted, and a
button beside Fit, shown while the level holds a drag, does what `U` does.
A drag is otherwise kept through a push and a second drop of the file, so
only a reload undid one. The session already holds a level's dragged ids
in drag order, and a push already relays the level out and puts a list of
them back, so `u` is that path with the list less its last id and `U` with
none. A component's computed place does not depend on the other drags,
ELK reading none of them. Rejected: an undo per gesture, back to the place
before the last drag, which needs a history of positions per level, its
rule across a push and a redo, for the one case of a component dragged
twice, which a new drag covers. Its docs commit amends `workspace.md`
answer 11's key table and answer 9's sentence on a drag's lifetime.
Visible: a page one can drive from the keyboard pane by pane. Draws on
`workspace.md` answers 9 and 11. *Landed on 2026-11-15 at `ca5d342` of
`RedstoneInspector.jl`, pushed that day, CI run 43763489314 green on all four jobs (frontend 5
min 6 s): 511 unit tests, 230 browser checks in Chromium, and the
non-blocking Firefox project failing increment 6's two `leave.spec.ts`
checks and two of the review's focus checks, 223 passing. Its folder,
`increments/inspector_08b_keyboard/`, holds the brief with the ten
readings and the review's record, and the look's checklist
`look_inspector_08b.md` with the rulings under their entries. The look
kept every reading and amended `workspace.md` answer 11 for Shift with an
arrow, which acts as the arrow, and for the canvas's ring after a click,
which the first key turns on. Facts the next briefs take from it:
`App.svelte` dispatches `h j k l` and the arrows on `session.focus`,
`treeMove` in the tree, `scrollBy` by `SCROLL_STEP` (40 px) on
`.pane[data-pane="detail"] .body` or `.tab-body`, the jump and the pan
elsewhere; the help page's guard takes `?`, Escape, `j` and `k`; Cmd-O
and Ctrl-O, without Shift or Alt, click `main > input.pick`, outside
`div.under`; `m`, `i` or `d` hiding the focused region focus
`.viewport`; a tree row takes no focus, a row's click focusing
`nav.tree`, and `nav.tree` and `aside.detail` fill their pane's body; a
focused element removed, with the body holding the focus a microtask
later, gives the focus back to its region's root; the ring is
`.pane:has(.focused[tabindex="0"])` on the three panes and
`.viewport.focused:focus-visible` on the canvas; the canvas's `undrag(all)`
lays the level out again through `relayout` with a shorter list of
dragged ids and the view kept, a `run` counter dropping a layout that a
level change supersedes; `button.undo-drags` sits before `button.fit` in
`.tools`; `help.ts`'s `KEYS` has 25 rows. Open items, each in
`pending.md`: "Keyboard paths and buttons", amended. The four Firefox
failures were fixed the same day at `fbd6ef9`, CI run 43766529507 on the
branch passing every check in both browsers, Firefox 227 with its three
clipboard skips: Firefox fires no `focusout` when the focused element is
removed, so a `MutationObserver` on the region's root takes over the
removal rule while an element inside the root holds the focus, at no cost
measured on `large`; and Firefox replaces the initial `about:blank` with
the first page, so the leave checks open a page before the inspector.*

**Increment 9: the server.** On the Julia track after increment 1, in
parallel with 2 to 8: the module slot, HTTP.jl on the fixed port and
loopback, channels, the four `inspect` methods, the protocol's stage 1
half and `frontend/PROTOCOL.md`, open-in-editor and the `Origin` check,
the three preferences, `stop!`, the suite of `live_session.md`'s answer
10 with the stub bundle, the Zed check. Its one frontend piece, the
page's socket client with the status bar's connection state and the
download, lands once increment 4 has the status bar and is the only
point where the tracks touch. Visible: `inspect(model)` opens the page.
Draws on `live_session.md` answers 1 and 3 to 8. *Landed on 2026-10-30 at
`38b8c8e` of `RedstoneInspector.jl`, four commits on the Julia side only;
its brief, `brief_inspector_09_server.md`, records the review and the
readings, and `notes_inspector_09.md` their reasons. The review added a
fifth `inspect` method, on a `Base.ExceptionStack`, since the REPL's
`err` is the stack (reading 14). Facts the frontend takes from it, all
in `frontend/PROTOCOL.md`: the page greets with
`{"type": "hello", "channel": "<name>", "major": 1}` and asks for an
editor with `{"type": "open_location", "file": "<path>", "line": <n>}`;
the descriptor arrives as the pretty-printed envelope text in one text
frame, told from a control message by `format_version` against `type`;
binary frames are dropped; a second `hello` moves the socket to the new
channel; the handshake is accepted only from `http://localhost:<port>`
or `http://127.0.0.1:<port>`, the port 8601 or the next nine; the
socket client, the connection state and the download wait for increment
4's status bar. The frontend piece landed with increment 5 at `bf52830`,
the reviewer driving the live tab against the real server.*

**The pin to the core's `6afd6fb`.** Added from `pending.md`'s work order
after increment 8b. The pin on the core moves from `035aa95` to `6afd6fb`.
The descriptor's class value reads `"primitive"` (the core's `c894949`),
the library is the module `Redstone.Library` in `src/library.jl` (D-453),
and `Deployment` and `Simulation` take `Δt_frame` (D-443). By the user's
ruling the repo takes one vocabulary with it: "primitive" for a node with
no children, "component" for a library's component, and "block" for a box
on the level alone. *Landed on 2026-11-16 at `61f40f8` of
`RedstoneInspector.jl`, three commits; its brief,
`increments/20261116_pin_library/brief_pin_library.md`, records the
review, and `notes_pin_library.md` the rulings. Facts the next briefs
take: the code, the map and the DOM contract say "primitive", as
`g.block.primitive`, the tree row's `.primitive` and
`aside.detail[data-kind="primitive"]`; a node's `type` reads
`Redstone.Library.<name>` and its API anchor
`api/#Redstone.Library.<name>`; `large`'s synthetic types are
`ContinuousPrimitive` and `DiscretePrimitive`; `descriptor`'s methods sit
at `src/descriptor.jl:43` to `46`, where the list below gives them as of
`2072d41`. The library's seven components added since `035aa95` have no
icon yet, the work order's first bullet.*

**The icons for the library's new components.** Added from `pending.md`'s
work order after the pin, by the user's ruling of 2026-11-16 that it comes
before increment 10. `visual_grammar.md` answer 7's roster takes `Backlash`,
`Comparator`, `Fields`, `Fn`, `LimitedDoubleIntegrator`, `Select` and
`Sequence`, and the fixture script's `library` model gains one instance of
each, with two `Constant`s feeding `Fields` and `Select`. *Landed on
2026-11-16, without a brief, the user approving at the look pass, which
turned `Switch`'s lever and `Select`'s to face their inputs and chose
`u≥c` for `Comparator`. Facts the next briefs take: the roster holds 38
keys over 34 ids, of which `library` draws 33 as 40 icons, `constant-opaque`
being `kinds`' alone; `library` has 42 nodes, 41 primitives, 25 with a
stage 1 output and 18 with a stage 2 one, 2 in both, 48 wires, 16
feedthrough edges and 13 discrete primitives; the new `Constant`s are
`pair`, a `NamedTuple`, and `gear`, the `Gear` enum's `up`; a `Junction`
over a user function stays `fn`, and `Fn` is `apply`.*

**The polish batch.** Added from `pending.md`'s work order after the
icons, by the user's ruling of 2026-11-17 that it comes before increment
10: sixteen frontend items the landed increments left, each ruled on its
bullet. Among them, a loop's drawer row lists each wire pair's declared
hops with a link to the declaring method; a pin a loop's chain leaves
through takes a `loop` badge; a route that no longer resolves after a
push clears with a notice; a level on which a focus lights nothing does
not dim; a folder expands with its node; and the page gains a favicon.
It amends `workspace.md` answers 2, 4 and 8 and `visual_grammar.md`
answers 8 and 9. *Landed on 2026-11-17 at `ef670cc` of
`RedstoneInspector.jl`, five commits, without a brief: the loop row's
contract is in `frontend/MAP.md` and the rulings, the cold review's and
the look's included, in `increments/20261117_polish/notes_polish.md`.
Facts the next briefs take: a hop whose holder's qualified type is
`Redstone` or under `Redstone.` has no link, so no fixture's loop row
links anything, every holder being a `Group`; the status bar's one-off
notice is `session.notice`, set by `say` and cleared by the next push,
open, selection or trace; `containers`' `scale` is now the assembly
`Scale` holding the keyed container `taps = (c = Gain(10.0),)`, so the
model has 8 nodes, 2 assemblies and 6 root children, the outline 11 rows
of which 9 show at load, and `s2/out` feeds `scale/taps/c/e`; the pane's
"fed by" line reads "nothing" on an input face with no producer. The
gate stood at 128 Julia tests, 526 unit tests, and 500 browser checks
passed and 4 skipped, the Firefox clipboard checks.*

**Increment 10: the deployment overlay.** On both tracks, after the
design session of 2026-11-19 and 2026-11-20 that wrote the eighth record,
`design/deployment_overlay.md` (added 2026-11-04, the user's ruling after
increment 8's reading 1; rewritten 2026-11-20 to the record's scope, which
replaced a `schedule` section "and nothing else" and a bump of the format
with the parity rule and the format at 1.0). The core half came first, in
four parts, landed and pushed as the core's D-464, D-466, D-467, D-468 and
D-471 (the record's answers 1 to 8, 12, 14, 15 and 17). The inspector half
ran in three steps, by the user's ruling of 2026-11-22: the pin bump, the
record brought to the new pin, and the implementation. Visible:
`library_deployment`'s chart of four rows on the timing tab. Draws on the
record, and on `workspace.md` answers 4, 6, 7 and 10, `visual_grammar.md`
answer 6, `descriptor_design.md` answers 2, 4, 7, 9 and 10 and
`build_release.md` answer 7 as the record amends them. *The pin bump
landed on 2026-11-23 at `fb8da65` of `RedstoneInspector.jl`, six commits,
without a brief, the pin moving from the core's `6afd6fb` to `7ea3600`;
its notes are `increments/20261123_pin_7ea3600/notes_pin_7ea3600.md`. The
record was brought to the pin the same day, fifteen answers amended, its
rulings in `increments/inspector_10_deployment_overlay/notes_record_at_pin.md`.
Both are on `master`. The implementation was built on
2026-11-23, with the user away, on the branch `increment-10`, and merged on
2026-11-24 at `7b2e050`. It holds a docs commit, four stage commits taken from a prototype in three
parts on `increment-10-proto`, the cold review's fixes at `52524d1` with
the delta check green, and the closing docs commit. The user's look of
2026-11-24 followed, its rulings in `look_inspector_10.md` and its fixes at
`c4ddea3`, the delta check green, and a second look's after it. It draws the timing
tab in the notation with the chart, the pane's frames table with the
chain line, the legend's short line with room in the fit, a deployment's
own warnings, the root inputs' pinned mark and its causes, the loader's
refusal of an older core's file and the link rule that reads a target.
The four pairs kept as patches are ruled as built. The user's diff check is done. `notes_implementation.md` and
`brief_inspector_10_implementation.md`, beside it, hold the rulings, the
39 readings and the reviews. Facts 10b's brief takes: the gate stands at
128 Julia tests, 611 unit tests, and 620 browser checks passed and 4
skipped; the 21 fixtures hold 1,378,469 bytes over 20 structures, the new
ones `timing`, `timing_deployment`, `library_deployment`,
`rates_deployment` and `approach_deployment`; `src/lib/timing.ts` holds
every derivation as a pure function over exact fractions, `Q` over
`BigInt`, joins the schedule's rows by path and never by position, and
reads no float from the file and multiplies none, the palette's order
included; the timing tab runs the head list, the chart, the anchors, the base
grid's section with the coarsest line and the grid report, the rate scopes, and the components sorted on request "by Δt"; the chart in
`Chart.svelte` has a row per `(D, Φ)` with swatch buttons holding the
legend's focus, is omitted past `CHART_THRESHOLD`, 1000, and fits the
tab or scrolls its body at `CHART_PITCH`, 6 px, the frame counting toward both only
where frame tops are drawn; the pane's six collapsible sections are `details.section[data-section]`,
their state in `session.sections`, one for every node; `table.frames` and
`p.chain` sit in TIMING and fit the 240 px pane; a
legend line sets its marks, `legendText`'s text and its `Δt` in three
aligned columns, `D`, `Φ`, `τ` and the declaring scope in its title, and
the fit is `view.ts`'s `fitBeside` around the legend's measured box, the
first fit waiting a tick, at a cost to `large` alone; the readings a mark
or a legend line of 10b meets are the legend's 10, 26, 27 and 28, the
swatch's 11 and the pane's 25 and 36; `frontend/MAP.md` stands at 759
lines, past its 700 by ruling 8; the `events` section and the three event
parameters are read and not shown. The pin then moved to the core's
`fcd3660` for its timing notation (D-478 and D-479), built on 2026-11-24
with the user away and merged on 2026-11-25 after their review; its notes
are `increments/20261124_pin_fcd3660/notes_pin_fcd3660.md`. It moved
again to the core's `318859d` on 2026-11-27, the first of increment 11's
bumps, built and reviewed with the user away and pushed on 2026-11-28
after their review; the page needed no change, and its notes are
`increments/20261127_pin_318859d/notes_pin_318859d.md`. The second moved
it to the core's `08c38aa` the same day, for the tutorial's reworked
rates and sensing, with the fixture `autopilot_deployment` for the
README's pictures; its notes are
`increments/20261128_pin_08c38aa/notes_pin_08c38aa.md`. The third moved
it to the core's `ecae8cb` on 2026-11-29, for how a deployment binds
`Δt_base` (D-484 to D-486), and was pushed with the second that day; its
notes are `increments/20261129_pin_ecae8cb/notes_pin_ecae8cb.md`. A
deployment's `dt_base` is optional and its `warnings` stay empty, the
`GridUtilization` advisory being retired. Where the model has no
discrete primitive, `hasDiscrete` in `timing.ts` gives the timing tab the
head list and one sentence and no table (`deployment_overlay.md` answers
9, 10 and 16). The fixtures `continuous_deployment` and
`anchored_continuous_deployment` are new. A timing is
`{anchor, D, phi}` and a `Relative` link `{D, phi}`, the page prints `Dₛ`,
`Dₐ`, `D₀` and their phases, a chart row is a `(D₀, Φ₀)`, its base ticks
are indexed by `n` and its frame tops by `k`, and the loader also refuses a
timing under the old keys. The gate stands at 131 Julia tests, 834 unit
tests, and 794 browser checks passed and 4 skipped, and the 25 fixtures
hold 1,561,703 bytes.*

**The keyboard by family and the legend's line.** Added 2026-11-25 by the
user's rulings of that day, before increment 10b. It takes the keyboard
sweep, which the ruling of 2026-11-17 had put after the release, because
it moves keys that the help page and the README document. Two stages, a
commit each. The first is the legend: a build's line gives `Δt`, `τ` and
the anchor, a deployment's `D₀`, `Φ₀`, `Δt` and the anchor in the order
of `(D₀, Φ₀)`, and a tall legend scrolls. The second is the keyboard:
every region has a cursor, the detail pane's and the drawer's a focused
stop; the keys fall in four families, the cursor's, the level's, the
view's under `z` and go's under `g`; `q w e s` focus the regions and fold
them with Shift; and the help page lists the search's prefixes. It
displaces `z`, `d`, `u`, `U`, `m`, `i` and `r`. Visible: a page one can
drive from the home row, and a deployment's legend that reads as its
chart does. Draws on `workspace.md` answers 5, 7, 9 and 11,
`deployment_overlay.md` answer 13 and `visual_grammar.md` answer 6; its
notes are `increments/20261125_keyboard_legend/notes_keyboard_legend.md`.
*Landed on 2026-11-26 at `d191c9c` of `RedstoneInspector.jl`, a merge of
the branch `keyboard-legend-proto`, unpushed. Built on 2026-11-25 and 26
with the user away, by two builders and a cold review in Playwright's
Chromium, Firefox and WebKit, then the user's review and look. The notes
hold the probes, rulings 1 to 56, the review's record and the Safari hand
run. The README names no key but `?`, so it needed no change. Facts the
next briefs take: the gate stands at 629 unit tests and 698 browser checks
passed with 4 skipped; `src/lib/prefix.ts` is the `z` and `g` state
machine, `navigate.ts`'s `stopStep` the panes' outline, and `App.svelte`'s
`stopsOf` the one DOM read of a pane's stops, every visible summary,
button and link; a stop moved by a keyed `each` is focused again after the
update; the regions' keys are `q w e s` and `Q E S`, `r` and `R` free, and
Cmd-K and Ctrl-K act from a text field; a legend line's text is
`LegendText`'s `period`, `phase`, `dt` and `anchor`, a deployment's pair
shared with the chart's label through `pairText`; `frontend/MAP.md`
stands at 786 lines; in Playwright's WebKit, outside CI, 7 checks fail
for WebKit's own reasons (`design/rules.md`'s traps). Open items, each in
`pending.md`: keys that resize the panes, hints, and MAP.md's size.*

**Increment 10b: the events.** After a short design session of its own,
and before the look pass (the record's answers 7 and 12, the user's
ruling of 2026-11-20). The session decides how a state event is drawn, a
mark on a block, rows in the pane, a legend line; where `firing_budget`,
`localization_tol` and `localization_budget` show; and whether the
drawing wants more from the format, the guard and handler locations
among it, which is a free change until the release. Its look-and-adjust
pass may open the look pass. Visible: `approach_deployment`'s `touchdown`
on `gear`. *Landed on 2026-11-27 at `d623151` of `RedstoneInspector.jl`, a
merge of the branch `increment-10b`. Designed that day in a session with
the user, then built with the user away: a prototype that was the
implementation, a cold review in Chromium and Firefox, two fix commits
and the user's check. The notes,
`increments/inspector_10b_events/notes_inspector_10b.md`, hold the user's
rulings 1 to 14, the coordinator's C1 to C11, the readings R1 to R9 and
the review's record. It draws a count pill on a block's top edge at the
right, a seventh pane section, EVENTS, a fifth drawer tab with a row per
event and the three event parameters at its head, and a sixteenth legend
term on the help page. The format and the pin did not move. The rules are
`visual_grammar.md` answer 11, `workspace.md` answers 4, 6 and 11 and
`deployment_overlay.md` answers 7 and 9. Facts the next briefs take: the
gate stands at 131 Julia tests, 792 unit tests, and 752 browser checks
passed and 4 skipped; the 22 fixtures hold 1,409,625 bytes, the new one
`events_deployment`; `src/lib/events.ts` holds every derivation from the
`events` section; `sizeBlock` reserves the width of the top edge's pills
for a block with the events pill, in every mode, and no committed layout
moved; an events group, a `tbody.group`, is one stop, which the shell's
click finds and `focusStop` scrolls; the head list is `HeadList.svelte`,
the timing tab's too, and the rate pill's text is `rates.ts`'s `ratePill`;
`frontend/MAP.md` stands at 675 lines; nobody checked WebKit or a push
over the live socket. Open, each in `pending.md` under the look pass: the
two pills on a narrow assembly and the tolerance's form.*

**The look pass before the release.** The canvas's open look items,
judged by eye in one session after 10b and before 11 captures the
README's images, by the user's rulings of 2026-11-17 and 2026-11-20.
*Landed on 2026-11-27 at `782eb72` of `RedstoneInspector.jl`, a merge of
the branch `look-pass`. The user ruled each item on a checklist, then a
builder, a cold review in Chromium and Firefox, two fix rounds and three
delta checks ran with the user away. After trying the branch the user
ruled again: the route and loop pills back on the bottom edge, a pin's
at its inner end; a policy that a fixed mark never covers another and a
mark the reader turns on takes a free place first; and the drag removed
whole, with Shift, `x`, `X`, the dragged positions and the local router.
The user checked a second list and asked for no change. The record is
`increments/20261127_look_pass/`: `look_pass.md` and `look2_pass.md`,
the two checklists, `notes_look_pass.md`, the rulings, readings and
reviews, and `tools/`, the mutant runners and probes. Landed besides:
the pane header's path breaks after its slashes; a stacked parameter's
name takes the lighter color; the text levels' floors are 0.7, 0.6 and
0.4; a diagnostic pill is cut to leave room for the loop's, its title
opening with the whole text; the dead hop's cross is ±4; the tolerance
reads `2.5e-5 × Δt_frame`; the chart's threshold is 500 base ticks and
its pitch 10 px, its base ticks 6 px strokes in the lighter color; and a
search prefix standing alone applies to the next word. The rules are
`visual_grammar.md` answers 8 and 9, `workspace.md` answers 5, 6, 7, 9
and 11, `deployment_overlay.md` answer 11, `initial_design.md` answer 12
and the policy in `design/rules.md`. Facts the next briefs take: the
gate stands at 131 Julia tests, untouched, 793 unit tests in 31 files,
and 752 browser checks passed and 4 skipped; the fixtures did not
change; the order badges draw in `g.order-badges` after `g.overlay` and
the route's pills last in `g.route-pills`; a push lays every level out
again, the session holding no dragged layout; `frontend/MAP.md` stands
at 672 lines; nobody checked WebKit or a push over the live socket.
Open in `pending.md`: arranging a level by hand.*

**Increment 11: the release.** `scripts/release.jl`, the `release` job
with the tag-absent rule, Pages, the `base` path, the version baked into
the page, the Vimium patterns, the docs address constant and the
README's images, captured by the `frontend` job and deployed with Pages,
then the first release by the checklist. Folded in on 2026-11-17 from
`pending.md`'s open items, by the user's ruling: a check that runs the
real server, `inspect` serving the built bundle, where until then the live
tab is looked at by hand through `inspect` with `bundle_dir` at
`frontend/dist`. Visible: the hosted copy, the
README's images, and `Pkg.add` by URL at the tag serving the bundle. Draws on
`build_release.md` answers 1, 6, 7 and 8. *Landed on 2026-11-30 as v0.1.0.
The user fast-forwarded master to the branch `release-mechanics` and pushed
`873f9c7`. Run `46333330355` released it with its seven jobs green and
published the Release 12 minutes after the push. The workflow's commit
`eda7cd6` binds the bundle in `Artifacts.toml` and carries the tag `v0.1.0`
and the branch `release`. The Release holds `bundle.tar.gz`, 520,348 bytes,
and Pages serves the hosted copy and the README's three images. The work ran
from 2026-11-27: three pin bumps, the mechanics on a branch of their own, two
rehearsals and a cold review. The notes,
`increments/inspector_11_release/notes_inspector_11.md`, hold the user's
rulings 1 to 7, the coordinator's C1 to C25, the prototype's answers, the
rehearsals and the review. Landed: the `base` line, `scripts/release.jl`, the
jobs `live`, `release` and `pages`, the README's released form with its
images, and `CONTRIBUTING.md`. The rules are `build_release.md` answers 1, 2,
5, 6 and 8. Facts the next briefs take: the gate stands at 131 Julia tests,
834 unit tests, 799 browser checks passed and 4 skipped, and 2 checks in
`npm run live`; the 25 fixtures hold 1,561,703 bytes; `frontend/MAP.md`
stands at 690 lines; after each release, master on GitHub is one commit
ahead of a clone. Checked by hand after the run: the tarball's sha256
against `Artifacts.toml`, and a fixture dropped on the hosted page in
Chromium. v0.1.1 followed that day, run `46336742549` and the tag's commit
`d9194da`: Pages serves `examples/autopilot.json`, the fixture
`autopilot_deployment` byte for byte, and the README links it
(`build_release.md` answer 6).*

**The example link.** Added from `pending.md`'s open items on 2026-11-30
and released that day as v0.1.2, run `46426680791`, the tag's commit
`9041db9`. The hosted copy opens `?example=<name>`, fetching
`examples/<name>.json` beside the page (`workspace.md` answer 10). Pages
serves the fixtures `autopilot_deployment` and `failure_cycle` under their
own names, byte for byte, and no longer `examples/autopilot.json`. The
README opens with three images that link them, and the release checklist
opens the three links (`build_release.md` answers 6 and 8). The notes,
`increments/20261130_example_link/notes_example_link.md`, hold the user's
rulings 1 to 11, the cold review's seven findings and its delta check;
`probes/` beside them holds the review's probe and mutants. Facts the next
briefs take: the gate stands at 836 unit tests, 823 browser checks passed
and 4 skipped, and 2 checks in `npm run live`, the Julia suite untouched;
`frontend/MAP.md` stands at 694 lines. Checked after the run with
`probes/hosted.mjs`, a headless Chromium and Firefox on the hosted page:
each of the README's three links draws its example with no request to
another origin, the second at `cascade`, the third with the drawer on its
diagnostics; a dropped fixture draws; the about section reads 0.1.2. The
tarball's sha256 equals `Artifacts.toml`'s. The page asked for the example
0.2 to 0.7 s after the navigation began and had drawn it by 1.4 s at the
latest, in Playwright's browsers. A user's Firefox was another matter:
see v0.1.3 below.

**The example's fetch on mount.** The user found on the day of v0.1.2 that
the README's link opened the bare landing in Firefox. The page asked for
the example only once its socket was refused, and Firefox delays a socket
to a host that just refused one, doubling to a minute; Playwright's
Firefox shows no delay unless a preference is set, so the gate, the
review and the look had passed (`rules.md`, "Firefox's delay on a refused
socket"). Released that day as v0.1.3, run `46441890636`, the tag's
commit `7c633da`. The page asks on mount and takes the answer, the
example or a refusal, unless a model or a file's refusal stands, and
reads the socket's state for it no more (`workspace.md` answer 10). The
release checklist's look names Chrome and Firefox with reloads past the
cache (`build_release.md` answer 8). The same notes hold rulings 12 to 14
and a second cold review with its two delta checks; `probes/ws.mjs` and
`probes/order.mjs` time a good and a bad link under Firefox's delay.
Facts the next briefs take: the gate stands at 836 unit tests, 833
browser checks passed and 4 skipped, and 2 checks in `npm run live`;
`frontend/MAP.md` stands at 694 lines. Checked after the run on the
hosted page, Firefox's delay on: ten loads of the good link drew it
within 0.2 s after the first, at 1.4 s; ten of a bad link showed its
sentence within 0.36 s; a refused file kept its words. `probes/hosted.mjs`
passed in both browsers with the about section reading 0.1.3, and the
tarball's sha256 equals `Artifacts.toml`'s. Left for the user: the look
in a real Firefox.

**The tests' inline copies.** Added from `pending.md`'s open items on
2026-11-30, after the audit of 2026-11-29
(`increments/20261129_inline_copies/audit.md`). The user took the
coordinator's recommendations as the rulings: past the loader a file the
core cannot write has no ruled behaviour, and an inline copy edits the
fields of one object (`deployment_overlay.md` answer 16). The page lost
its response to a face with no producer (`workspace.md` answer 8) and
the clamp on a proposing method's upper step count
(`deployment_overlay.md` answer 9); it draws every file the core writes
as before, so the unit took no look. Five fixtures the writer builds
replaced the copies that reached past one object: `anchors`,
`whole_seconds_deployment`, `discrete_root_deployment`, `event_root` and
`failure_user_types`. Two copies of a legal file the core writes for no
model today stay, labelled: a deployment's own warning, and the marks'
copy, now a `WireTypeMismatch` on a wire of `failure_cycle` (`rules.md`,
"A wire mark on a fixture"). `pending.md` took the question the second
leaves, "A mark beside a structure". The notes,
`increments/20261129_inline_copies/notes_inline_copies.md`, hold the
rulings, each audited site's remedy, the mutants and the cold review;
`probes/` beside them holds the audit's and the unit's probes. Facts the
next briefs take: the gate stands at 887 unit tests, 845 browser checks
passed and 4 skipped, 2 checks in `npm run live` and 131 Julia tests;
the 30 fixtures hold 1,624,091 bytes over 29 structures;
`frontend/MAP.md` stands at 694 lines; a test that needs a case no
fixture shows adds it to a model in `scripts/synthetic.jl`, and the
draw table of `e2e/draw.spec.ts` takes a row per new fixture, from
`probes/drawrows.mjs`.

**The pin to the core's `8f25b20`.** Added from `pending.md`'s work order
on 2026-12-02, with its unordered item on the fixture script. The core's
D-493 drops the cycle's verdict and moves the descriptor format to 2.0:
a failure's `cycle` carries `members` and `wires` alone. The page lost
the dead hop's chord and cross, the help legend's entry for it and the
loop row's tracing modes, and a 1.0 file is now refused by the header's
major alone, the loader's checks by structure retired. `closed_loop`
left the core's examples, so by the user's ruling the fixtures
`flight_modes` and `flight_modes_deployment` replace `closed_loop` and
its deployment, built on the tutorial's last model, and the tests moved
with them; `aircraft` is built in the script beside `descent`,
`failure_dead` is gone, and `fine_base_deployment`, a small model of its
own, holds the base grid's first line where `Δt_base` is finer than the
coarsest admissible. *Landed on 2026-12-02 at `4405783` of
`RedstoneInspector.jl` and pushed. The notes,
`increments/20261202_pin_8f25b20/notes_pin_8f25b20.md`, hold the
fourteen rulings, the shape built, where each of `closed_loop`'s pins
went, the mutants and the cold review; `probes/` beside them holds the
oracles they rest on. Facts the next briefs take: the gate stands at 878
unit tests, 855 browser checks passed and 4 skipped, 2 checks in `npm run
live` and 131 Julia tests; the 30 fixtures hold 1,698,478 bytes over 29
structures; `frontend/MAP.md` stands at 692 lines; `flight_modes` is the
fixtures' largest example model, 35 primitives in 9 assemblies two
levels deep, with five root inputs and `mode` an enum, and its
deployment runs at `Δt_frame = 1//400` and `Δt_base = 1//200` on one
anchor. v0.1.4 released it on 2026-12-02, at `baf4465` with the
bot's `e761186`, and the hosted page reads 2.0 from then.*

**The pin to the core's `ecf2bb7`, for its two renames.** Asked by the
user on 2026-12-02, after the core renamed the stage `y_direct` to
`y_feedthrough` (D-495) and the integral term `q` of `PID`,
`DiscretePID` and `DiscreteLQRTracker` to `u_int`. The driver, the tests
and `scripts/synthetic.jl` define their stages by the new name, and the
drawer's comment and `pending.md`'s open format item follow. The
descriptor's format carries no stage name and stays at 2.0. The
fixtures were rebuilt: the depot paths and source lines, the controllers'
docstrings, and the cycle's message, which the core's `18958a5e` reworded
between the two pins. The pin was resolved and the fixtures built from
the core's local checkout at the same revision, since the core's commits
were not yet pushed. A checkout resolves the pin once the core is pushed,
so the core is pushed first. *Landed on 2026-12-02 at `f83a9af` and
pushed. The gate stands as the last pin left it: 878 unit tests, 855 browser checks
passed and 4 skipped, 2 checks in `npm run live` and 131 Julia tests. No
release.*

**Cycle breaking that counts block pairs, not wires.** Filed from the
user's look at `flight_modes`' root on 2026-12-02, where ELK's
`GREEDY_MODEL_ORDER` reversed the fewest wires and three wires back from
`selection` turned the chain around. The page now ranks each level's
children, `forwardRanks` in `src/lib/level.ts`: declaration order within
each feedback loop, every pair between loops forward. Each block gets its
rank as x, a whole step apart with the pins outside the children, and
ELK's `INTERACTIVE` cycle breaking reverses an edge pointing left. A
probe of twelve settings over five models ruled out ELK's other
strategies. `SCC_CONNECTIVITY` and `SCC_NODE_TYPE` drew the same picture
but ran past two minutes on `large`'s root. Crossings summed over every
level fell from 142 to 106 on `flight_modes` and from 622 to 411 on
`large`, and every level with no loop draws as before. The legend check
that wants the fit at the left moved to `whole_seconds_deployment`, and
"zz centres" measures a path's geometry box, since Firefox's client box
holds its arrowhead. *Landed on 2026-12-02 at `c0bc829` and `e62c515` of
`RedstoneInspector.jl`, not pushed. The notes,
`increments/20261202_cycle_breaking/notes_cycle_breaking.md`, hold the
four rulings, the probe's table, the mutants and the cold review; its
`probes/` folder holds the oracle and the probes the record rests on.
Facts the next briefs take: the gate stands at 903 unit tests, 855
browser checks passed and 4 skipped, 2 checks in `npm run live` and 131
Julia tests; `flight_modes`' root draws `plant`, `sensing`, `[cascade,
tracker]`, `selection`, `actuators`, and its rate-mode fit scale is 0.729;
`large`'s root fits with the legend below the drawing; the root input
pins keep ELK's order, which the user's look accepted. No release.*

**The pin to the core's `956242b`, for format 3.0.** Asked by the user on
2026-12-04, after the core's D-500 moved the descriptor to 3.0: a
primitive's input face carries `no_feedthrough`, typed
`PrimitiveInputFace`. The page's feedthrough edges skip a marked face, as
the core's `feedthrough_faces` does, and equal the core's `_feedthrough`
on every model the fixture script builds; without the skip, two of
`flight_modes`' controllers would close a loop the core does not have.
The pin also brings the junctions' named ports (D-504), a static array
that is no `SArray` marked by the struct test (D-507), and the tutorial's model
without its two command delays, so `flight_modes` falls to 33
primitives and `selection` ticks on one clock. The tests pinned on the
old model took their new values from oracles that first reproduce the
old pins. The help page's "direct feedthrough" row names the mark. *Landed
on 2026-12-04 at `838c796`, its review's fixes at `1e138c2` and a check's
probe point at `0273430`, and pushed. The notes,
`increments/20261204_pin_956242b/notes_pin_956242b.md`, hold the
rulings, the user's eight and the coordinator's four made while the user
was away, the findings, the mutant and the gate; `probes/` beside them
holds the oracles. Facts the next briefs take: the gate stands at 906
unit tests, 855 browser checks passed and 4 skipped, 2 checks in `npm run
live` and 131 Julia tests; the 30 fixtures hold 1,716,295 bytes;
`flight_modes` has 33 primitives in 9 assemblies and 25 feedthrough
edges, and 16 faces marked `no_feedthrough`; `library` sends 8 of its 105
bare docstring links to a dead anchor. v0.1.5 released it on
2026-12-04, at `c40a05f` with the bot's `fe8cb02`, and the hosted page and
the installed bundle read 3.0 from then; before it both read 2.0 and
refused every file the core wrote.*

**The `NoFeedthrough` mark in the detail pane.** Ruled by the user on
2026-12-04 with the pin bump to `956242b` (its notes, ruling 6). A marked
input's row in the faces table reads "no feedthrough" in the stage cell,
which an input's row leaves empty, titled with what the mark means, and a
selected marked input's facts line reads "no feedthrough · not pinned".
An unmarked input shows nothing, its edges being presumed. The stacked
rows' `stage ` prefix stays on an output's cell. `workspace.md` answer 4
records it; the canvas and the order tab stay out, in `pending.md`. *Landed
on 2026-12-04 at `8ffb060`, pushed, and released in v0.1.5. Facts the next briefs take: the gate stands at
907 unit tests, 859 browser checks passed and 4 skipped, 2 checks in `npm
run live` and 131 Julia tests; three mutants, the flag, the prefix's
exception and the facts line's word, each turn a check red.*

**The pin to the core's `ecc8e52`, for format 4.0.** Asked by the user on
2026-12-07, after the core's D-512 moved the descriptor to 4.0: a tuple
the leaf walk opens is marked `{"kind": "tuple", "length": N}`, where it
was a `struct` whose fields were its positions. A tuple's wire draws as a
struct's, the double line, ruled by the user on 2026-12-06, and the help
page's wire term says the double line stands for a struct, a NamedTuple
or a tuple. The detail pane and the root inputs' table read `tuple of 2`.
`kinds` gains `tup`, a `Constant` of `(1.0, 2.0)`, so the page's checks
meet the new kind. Its counts moved by one child, one wire, one output pin
and one struct wire. Each new value came from
`increments/20261207_pin_ecc8e52/probes/kinds_oracle.py`, which first
reproduces the old pins on the old fixture. The refused older file is now
a 3.0 one, the format before the core's D-512, and the newer one 5.0.
The core's commits between the two pins add nothing else the page reads.
*Landed on 2026-12-07 at `48dde9d` and pushed, its CI green. Facts the
next briefs take: the gate stands at 909 unit tests, 859 browser checks
passed and 4 skipped, 2 checks in `npm run live` and 131 Julia tests; the
30 fixtures hold 1,717,703 bytes; `kinds` has 10 children, 11 root wires
and two struct wires. v0.1.6 released it on 2026-12-07, at `daa71c1` with
the bot's `34d24db`. The run's Pages job failed fetching its artifact, and
a re-run of that job alone deployed it. On the hosted page, in Chromium and
Firefox, the README's five example links each loaded and reloaded three
times with no page error, the about section read 0.1.6 and major 4, and a
dropped `kinds` drew its tuple's double line; the check is
`increments/20261207_pin_ecc8e52/probes/hosted.spec.ts`. The hosted page
and the installed bundle read 4.0 from then.*

**The pin to the core's `d53fb02`, and the tutorial's models hosted.**
From `pending.md`'s work order on 2026-12-10, after the user ruled that
the core's tutorial shows the inspector from chapter 1 and that each
release hosts the chapter-end model of chapters 1, 4, 5, 6, 7 and 9 as
one example and one image (`build_release.md` answer 6). The pin moves
101 commits to the core's pushed master. Its one change the page meets
is the discrete controllers publishing `saturated` from stage 2 (the
core's `5acb3040`): each leaves the order tab's first group, which falls
from 16 to 11 on `flight_modes` and from 25 to 23 on `library`, and only
`primitive`'s root stands in both groups now. The schema copy changes a
description (D-513), the library's locations move to `src/library/`, and
the page's code is unchanged. Three examples join the hosted four,
`longitudinal_deployment`, `pitch_hold_deployment` and
`piloted_deployment`, each deployed as its chapter deploys it, and
`readme.spec.ts` draws five images beside the README's three:
`longitudinal.png` in tier colors with the detail pane open,
`pitch_hold.png`, `piloted.png`, `approach.png` and `flight_modes.png` in
rate colors, each at the root. The names, levels and color modes were
ruled while the user was away and wait for the user's look. *Landed on
2026-12-10, the pin at `6e1cb25` and the examples and images at
`333ef4f`. The notes, `increments/20261210_pin_d53fb02/notes_pin_d53fb02.md`,
hold the nine rulings, the findings and the gate; `probes/` beside them
holds the hosted check. Facts the next briefs take: the gate stands at
942 unit tests, 886 browser checks passed and 4 skipped, 2 checks in `npm
run live` and 131 Julia tests; the 33 fixtures hold 1,870,385 bytes over
32 structures; `frontend/MAP.md` stands at 695 lines; `flight_modes` has
11 primitives with a stage 1 port and 22 with a stage 2 one, and 13 of
its 16 marked faces are fed at stage 2. v0.1.7 released it on 2026-12-10, at `a78f427` with
the bot's `6256534`, every job of run 48568870002 green. On the hosted
page, in Chromium and Firefox, the README's five example links and the
three new ones each loaded and reloaded three times with no page error,
the eight images answered 200 as PNGs, the about section read 0.1.7 and
major 4, and a dropped `flight_modes` listed 11 primitives in the order's
first group; the check is
`increments/20261210_pin_d53fb02/probes/hosted.spec.ts`.*

**The tutorial's images, after the user's look.** From `pending.md`'s
first bullet on 2026-12-10: the user looked at v0.1.7's images and gave
seven rulings. `longitudinal.png` folds the tree and its example is
labelled `Longitudinal`, `flight_modes.png` folds the tree so that its
face names show in CI's fonts, `approach.png` is drawn in tier colors,
`approach_deployment` runs at chapter 7's frame of `1/400 s`, the release
checklist counts no links, and the script's trim baseline stays. Every
image's capture now checks that the level's path is whole and that no
drawer tab wraps, so CI's fonts are checked where they draw. The page's
code is unchanged. The notes,
`increments/20261210_tutorial_images/notes_tutorial_images.md`, hold the
rulings and the gate; `probes/` beside them draws the images in CI's fonts
on a Mac. *Landed on 2026-12-10 at `6659a47`, after which the user looked
at the six images and approved them. v0.1.8 released it the same day, at
`a763708` with the bot's `5571375`, every job of run 48625978860 green.
Facts the next briefs take: the counts stand at 942 unit tests, 886
browser checks passed and 4 skipped, 2 checks in `npm run live` and 131
Julia tests; `longitudinal_deployment` alone is labelled by another name
than its file's. On the hosted page, in Chromium and Firefox, the eight
example links each loaded and reloaded three times with no page error,
the eight images answered 200 as PNGs and the about section read 0.1.8
and major 4; the check is
`increments/20261210_tutorial_images/probes/hosted.spec.ts`.*

**The pin to the core's `c200f37`, for format 5.0.** From `pending.md`'s
work order on 2026-12-24, after the core's D-518 moved the descriptor to
5.0. The kind marker loses `symbol` and `opaque` and gains `abstract`,
which a build holds on an input entry alone, and `refused`, which a
failure's structure alone holds. Both draw the dotted line, in the wire
class `invalid`. `constant-opaque` and its glyph leave the page. The core
holds one `Discretized` over a continuous system, and the page draws the
icon of that system's discrete twin. `kinds` trades `fn`, `s` and `p` for
`any`, a discrete reader of a vector of any length, and the new
`failure_refused` takes the three. The tutorial's models lose the constants
that fed the controllers' `saturation` and `engaged`, now parameters, and a
`Group`'s pane has no signature section. The refused older file is now a
4.0 one and the newer one 6.0. The bump found two faults that the core
fixed before the pin settled, the empty parameters of a `Discretized`
(D-565) and two docstring links. *Landed on 2026-12-25, the pin at
`40fe7d6` and its review's fixes at `610e0cb`. The notes,
`increments/20261224_pin_c200f37/notes_pin_c200f37.md`, hold the rulings,
the findings, the mutants and the review; `probes/pins.py` beside them
counts what the tests pin. Facts the next briefs take: the gate stands at
952 unit tests, 890 browser checks passed and 4 skipped, 2 checks in `npm
run live` and 131 Julia tests; the 34 fixtures hold 1,779,739 bytes over
33 structures; `flight_modes` has 31 primitives in 9 assemblies, 121 wires
and 25 feedthrough edges, 9 primitives with a stage 1 port and 22 with a
stage 2 one, and 13 faces marked `no_feedthrough`, all fed at stage 2;
`kinds` has 8 children and 10 wires; the icon roster holds 33 ids;
`library` sends 8 of its 102 bare docstring links to a dead anchor. v0.1.9
released it the same day, at `7646f91` with the bot's `3a832f7`, every job
of run 51691570041 green. On the hosted page, in Chromium and Firefox, the
eight example links each loaded and reloaded three times with no page
error, the eight images answered 200 as PNGs, the about section read 0.1.9
and major 5, and a dropped `failure_refused` drew its two dotted wires; the
check is `increments/20261224_pin_c200f37/probes/hosted.spec.ts`. The
hosted page and the installed bundle read 5.0 from then.*

**The inspector without the core's frame, for format 6.0.** Part 4 of the
core's `Redstone.jl/design/increments/roadmap_frame_removal.md`, after its
D-585 made the loop run by steps. The deployment's body loses `dt_frame`,
and holds `localization_reltol` or `localization_abstol` in place of
`localization_tol`. The timing tab loses the steps per frame, the chart's
frame tops and the joint period, so the chart spans the hyperperiod. Its
head puts the method's quantities on one line and `Δt_base` below them.
The events tab shows the tolerance that the deployment holds, as a
fraction of the step's length or in seconds. The refused older file is now
a 5.0 one. The unit found one fault in the core's schema, fixed before the
pin settled: a `oneOf` that gave the generated deployment type an index
signature. *Landed on 2026-12-27, the pin at `e170dbc` and the user's look
at `9b2f37d`. The notes,
`increments/20261227_step_loop/notes_step_loop.md`, hold the decisions, the
readings and the look. Facts the next briefs take: the gate stands at 939
unit tests, 890 browser checks passed and 4 skipped, 2 checks in `npm run
live` and 131 Julia tests; the 34 fixtures hold 1,778,808 bytes;
`library_deployment` alone holds `localization_abstol`. v0.1.10 released it
the same day, at `ee16d0c` with the bot's `8496d56`, every job of run
52164872393 green. On the hosted page, in Chromium and Firefox, the eight
example links each loaded and reloaded three times with no page error, the
eight images answered 200 as PNGs, the about section read 0.1.10 and major
6, and a dropped `library_deployment` and `events_deployment` showed the
timing tab's head and the two forms of the tolerance; the check is
`increments/20261227_step_loop/probes/hosted.spec.ts`. The hosted page and
the installed bundle read 6.0 from then.*

**Parallelism.** The Julia track runs beside the frontend track by
default: different language, files and suite, no merge risk, and it fills
the agents' time while the user looks. Inside the frontend the chain is 2,
3, 4, 5 strictly; 6, 7 and 8 are independent in what they do but share
the canvas, the stores and the drawer, so two of them run at once only
when their briefs name disjoint file sets from the map, each in its own
worktree and branch, merged serially with the second rebased on the
first. The help page half of 8 is the clean case; 6 and 7 both edit the
canvas and are the risky pair. The user's look-and-adjust passes are
serial whatever the agents do.

## Facts the briefs will cite

As of `2072d41` and the spike as committed. Every one is re-checked before
it enters a brief.

- The schema of record: `src/descriptor.json`, version 1.0 with the
  `alias` and `name` fields, 28 definitions, `$id` naming the core's docs
  site. `descriptor` has three methods, `src/descriptor.jl:40` to `43`.
- The examples' constructors, `examples/src/longitudinal.jl`:
  `aircraft`, `descent` and `closed_loop(solution, gains)`; `trimmed` is
  a condition, not a model (corrected by increment 1's brief);
  `level_flight` and `lqr_gains` give the closed loop's arguments. The
  package reaches Redstone by qualified import only.
- The pin check of 2026-10-29: a workspace root's `[sources]` entry for
  Redstone and a `scripts` project's entry for the examples with
  `subdir = "examples"`, both at one revision, resolve into one manifest;
  without the root's entry instantiation fails from both projects.
- The spike's files, `design/prototypes/render_spike/src/lib/`:
  `layout.ts` (129 lines, `levelOf`, `sizeBlock`, the ELK options),
  `descriptor.ts` (85, `parentOf`, `typeLabel`), `SvgCanvas.svelte` (77,
  `orthoRoute`), `BlockNode.svelte` (46); `scripts/validate.mjs` is the
  ajv call at default strictness; `scripts/synthetic.mjs` generated the
  150-component fixture the Julia synthetic replaces. `vite.config.ts` turns
  CSS code splitting off, the lazy-CSS trap.
- The docstrings' `@ref` forms over `src/`: 986 glossary links
  `(@ref g-term)`, 676 bare `[\`name\`](@ref)`, two others. Documenter's
  anchors in the local build: `Redstone.x_init`,
  `Redstone.Blocks.Junction` on the API page, `g-assembly` on the
  glossary page.
- The core's CI, `.github/workflows/CI.yml`: Julia 1.13 on Ubuntu and
  Windows, the gate line with `JULIA_LOAD_PATH="@"`, the concurrency
  group; the inspector's workflow copies its shape.
