# The inspector: initial design

One browser client over a Redstone model, grown in four stages. It starts
as a static page that explains a model from serialized descriptors of a
`Build` or a `Deployment`, gains a bridge to a running simulation, shows the
run on the diagram, and ends as an interactive cockpit with panels over
the bridge. This document records the questions that narrow the solution
space, the answers, and the axes left for later sessions, stage by stage.
It is not normative. Rulings that touch the framework land in `spec.md` and
`log.md` first, and the spec wins wherever the two disagree.

Two sessions on 2026-09-28 fed it: one on the inspector alone, whose
answers stage 1 keeps whole, and one on the whole graphical layer, whose
bridge and panel material stages 2 to 4 keep. A third, on 2026-10-07, read
the artifacts against the diagram's needs: it amended answer 16, added
answers 17 and 18, renamed `describe` to `descriptor`, and gave stage 1's
working order its step zero, the `Structure` refactor of increment 67. A
fourth, on 2026-10-12, absorbed the framework changes that landed between
the third session and it: the refactor itself (D-315), the structural stop
requests (D-316), the `Model` split (D-317 to D-320) and the library
(D-311 to D-313). The split leaves the descriptor's sources as they were: a
`Model` is a mutable materialization of a `Deployment`, not an artifact of
its own. A fifth, on 2026-10-26, read the record against the 254 commits
since the fourth, D-321 to D-431 among them: the artifacts, `show`, the
carrier exception and every cited section stand as the record has them, no
answer moved, and the facts worth carrying were added to the axes and the
stages' lists, each marked with that date. An earlier inspector proposal,
deleted in commit 084d6f0, was left out of all five. The built-in
Julia GUI the second session designed was parked on 2026-10-05 (D-310).
Its reasons are in that entry, and its record last stands at commit
b6f08b1.

## Scope

- **One client, two sources.** The descriptor, a serialized projection of
  an immutable artifact, and the bridge, an ordinary device serving
  the handle over a socket. Everything the client knows comes from one of
  the two.
- **Four stages, in working order.** The static inspector, the
  bridge, the live inspector, the cockpit. Each is a visible result, and
  nothing built for one is discarded by the next.
- **No graphical authoring; independence.** Answers 2 and 3 hold for
  every stage: Julia source stays the only model, and the core never
  depends on the client.
- **The handle-only rule.** The bridge reaches the framework through
  the device handle and nothing else, so what it needs is what every client
  needs. A feature any front end needs that the handle lacks is added to
  the handle first.
- **Parked.** The built-in Julia GUI (D-310). The plots view, plots over
  the log after a run with trace scrubbing and run comparison, is open and
  not scheduled, and Makie stays the right tool for it. It was called the
  analysis view until 2026-11-04; that name now belongs to answer 9's
  analysis tier alone.

## Stage 1: the static inspector

### Answered questions

1. **Scope: the static page.** A browser inspector that reads serialized
   `Build` and `Deployment` descriptors and helps a user understand a model,
   with no runtime data. Stages 2 to 4 add the runtime data over the bridge;
   nothing in this stage depends on them.
2. **No graphical authoring, ever.** The inspector never writes model
   structure, whether by one-way code generation or by round-trip editing.
   Julia source stays the only model, as §8.1 requires.
3. **Independence.** The core never depends on the inspector. This was agreed
   before the scope split, and question 8 revisits the package boundaries.
4. **Descriptor constraints owed to the bridge.** The bridge reuses the
   descriptor as its connect payload, so the descriptor keeps three
   properties:
   - canonical addressing, with components named by slash path and faces by
     face name (§8.6);
   - transport independence, as a self-contained document that works as a
     file or as a message;
   - additive versioning, so that later stages can add a value type schema
     without breaking the inspector.
5. **Descriptor content: the artifacts' facts plus instance context.** A
   descriptor carries, as data, everything `show` prints for its artifact:
   the component tree, faces with value types and tiers, wires, root inputs,
   the execution order with port classes, and the timing tables. It also
   carries the requester roster of D-316, each `StopFlag` port with its
   path and reason, which `show` does not print. Each component adds three
   things: its type's docstring, the source location of
   its declaration methods, and a parameter summary. Internals such as
   initial states, cell layouts and compiled forms stay out.
   There are two kinds. A build descriptor projects a `Build`. A deployment
   descriptor projects a `Deployment` and embeds the build descriptor it
   deploys, as answer 7 requires. With a build descriptor alone the
   inspector shows anchor-relative timing; a deployment descriptor adds
   concrete `Δt` values and the hyperperiod chart.
   *Why:* understanding a model means knowing what its parts are, how they
   are configured and where they are defined, not only how they are wired.
   Parameter summaries stay display text, so the descriptor never promises a
   serialization of arbitrary Julia values. Internals would turn every
   implementation change into a descriptor change.
6. **Failed builds: the last complete step's artifact plus the
   diagnostics.** When the structure step passes and the nominal evaluation
   fails, the failure carries the complete `Structure` beside the
   diagnostics. The inspector then draws the whole diagram and marks the
   error on it: an algebraic loop's wires, or the component whose code threw
   while being probed. When the structure step fails, only the diagnostics
   remain, shown as a list grouped by path. The core change this needs is
   that the build's carrier exception holds the last clean artifact.
   *Why:* it covers the failures a picture explains best, and it carries a
   complete artifact from an earlier step, never a partial one, so it keeps
   §13.1's rule. Drawing structure-step failures would mean carrying a
   partial `Structure` past the barrier, which §13.1 rejects. Revisiting that
   is a separate decision against §13.1.
7. **Format: JSON under a published schema, versioned on its own.**
   - *Encoding.* Descriptors are JSON. They hold structure, not runtime data,
     so size never pushes toward binary. A `git diff` of two descriptors reads
     as a structural diff of two builds.
   - *Schema.* A JSON Schema is published with the format. The writer's tests
     validate against it, and every reader shares it as the contract.
   - *Versioning.* Each descriptor carries a `format_version` independent of
     Redstone's version, plus `redstone_version` for information only. A minor
     bump only adds fields, and readers ignore fields they do not know. A major
     bump may break readers, and a reader refuses a major version it does not
     know.
   - *Self-containment.* A deployment descriptor embeds its build descriptor
     whole, and a failure descriptor embeds its `Structure` projection. One
     file always opens on its own.

   *Why:* the browser reads JSON natively and people can read it. The schema
   is cheap now and becomes the bridge's contract later. Tying the format
   version to Redstone's would force bumps on releases that leave descriptors
   untouched.
8. **Delivery: files and a live session.** A file is the format of record:
   one call writes a descriptor, and the inspector opens it by picker or
   drag-and-drop. The inspector's Julia package also runs a local web server.
   An explicit call such as `inspect(world)` builds, opens a tab, and on a
   build error sends the failure descriptor. Later calls push the new
   descriptor to the same tab. The tab keeps its view across updates, meaning
   the open subsystem, the zoom and the selection, matched by path. Nothing
   updates without an explicit call.
   *Why:* the live session serves the code-first edit loop, and files serve
   sharing, CI and archiving. An automatic trigger would need a callback hook
   in the core, against answer 3. Keeping the view by path stops every
   rebuild from throwing the user back to the root.
9. **Workspace and views: diagram-centered, first release by data at hand.**
   The diagram sits at the center. A model tree on the left stays in sync
   with it, and a breadcrumb shows the open subsystem's path. A detail pane on
   the right shows the selection: a component's type, class, docstring,
   source location, parameter summary and faces; a wire's endpoints and value
   type; a face's route. A bottom drawer holds diagnostics and warnings, each
   linked to its location, plus the root inputs and the timing tables. The
   views come in four tiers:
   - *Core:* the hierarchical diagram, the tree, search by path, type or face
     name, the detail pane, the diagnostics overlay of answer 6, and block
     coloring by tier or by rate with a legend.
   - *Analysis:* execution-order badges with port classes, the anchor and
     component tables, the schedule and hyperperiod chart for a deployment
     descriptor, and the root-input surface.
   - *Face routes:* an explicit trace action on a face or a wire highlights
     its route through every level; `workspace.md` answer 8 names the
     action. `face_routes` derives the chain from the declared wires
     (D-315), so the data is at hand.
   - *Later, deferred and not refused:* a diff of two builds drawn on the
     diagram, a general view of what feeds an output instantaneously, and
     answer 10's standalone HTML export.

   The first release carries the core, analysis and face-route tiers.
   *Amended 2026-10-27 (`workspace.md` answer 8): a route started by
   selecting a root face. Amended 2026-10-28 (`live_session.md` answer 9):
   the standalone export, deferred whole there, joined the deferred tier.
   Amended 2026-12-02 (the pin bump to `8f25b20`, the core's D-493): the
   overlay marked a loop's dead hops.*
   *Why:* the first two tiers need no new data from the core. They turn what
   `show` prints today into something to navigate. The general feedthrough
   view needs dependence maps that only a failed loop's tracing produces, or
   a §9.4 tracer activation run on request.
10. **Distribution: one static bundle, fetched by Julia, also hosted.**
    The inspector is a static bundle: HTML, JavaScript and CSS that run
    entirely in the browser. Its sources live in their own repo, and CI
    builds the bundle and attaches it to each GitHub Release. Node and npm
    are needed only to build it, never to use it.
    - *Through Julia.* The inspector's Julia package lists the bundle as an
      artifact, so the package manager downloads and caches it on install.
      `inspect` starts a server on `localhost` that serves the bundle and
      pushes descriptors to the page over a WebSocket. It opens the browser
      itself. The page always matches the package version.
    - *Hosted.* The same bundle is published to GitHub Pages. Anyone can open
      it and drop a descriptor file in. The browser reads the file locally,
      and the model is never uploaded. The page says so.
    - *Offline.* Nothing loads from a CDN at runtime, so the inspector works
      air-gapped.
    - *Candidate, not committed:* a standalone HTML export that inlines the
      bundle and one descriptor into a single file anyone can double-click.

    *Why:* a page cannot accept incoming connections, so the REPL side must
    be the server. Serving the bundle from that same server keeps the page
    and the data in step, with no manual download. The hosted copy serves
    people without Julia.
11. **Stack: TypeScript, Svelte, ELK.js; rendering by spike.** The bundle is
    written in TypeScript with Svelte as the UI framework, and ELK.js
    computes diagram layout. The canvas is either hand-rolled SVG or Svelte
    Flow, chosen by a small prototype. That choice stays inside the canvas.
    *Review model:* agents write most of this code, and the user does not
    review it line by line as with the core. Verification rests on three
    checks: the type checker, tests of the front end against example
    descriptors that the JSON Schema validates, and looking at the result in
    a browser.
    *Why:* the type checker is the cheapest reviewer for code read rarely.
    Svelte components read close to plain HTML. ELK has no serious rival for
    layered diagrams with ports and right-angle wires.
12. **Layout: computed, steered by declaration order, stable, never saved.**
    ELK lays out one subsystem level at a time, with child assemblies drawn
    as closed blocks. Ties break by declaration order, the order of the
    struct's fields and of each connection list, so the code steers the
    picture. When `inspect` pushes a new descriptor, surviving blocks keep
    their places by ELK's determinism; ELK takes no position hints. A
    level's drawing is ELK's alone, and no block moves by hand. Hand
    arrangement saved beside the code is refused for now. It
    could be added on top later, as a sidecar file keyed by path,
    presentation state and never model state.
    *Amended 2026-11-01 (`workspace.md` answer 9): after a push the previous
    positions went to ELK as hints, and only a block could be dragged.
    Amended 2026-11-02 (increment 6's look pass): Shift's one-axis drag
    joined. Amended 2026-11-27 (the look pass, 11.4): a user could drag a
    block or a pin to untangle a view, Shift keeping the move to one axis,
    until the page reloaded. ELK cannot keep a dropped block in place, so
    the drag's wires came from a local router blind to other blocks, and
    the user removed it; `pending.md` holds the item.*
    *Why:* a saved arrangement is a second file to version that drifts from
    the code, and it would bring back through layout the second source of
    truth that answer 2 removed. Computed layout works the same in the live
    session and in the hosted copy.
13. **Framework hooks: the core renders descriptors.** The core gains
    `descriptor(x)` for a `Build`, a `Deployment` and a failed build. It
    returns plain Julia data in the descriptor's shape: dictionaries,
    vectors, strings and numbers. `format_version` and the JSON Schema live
    in the core repo, and the core's suite checks `descriptor`'s output against
    the schema. The core takes no JSON dependency. Encoding to text is the
    inspector package's job. The build's carrier exception holds the last
    clean artifact, as answer 6 requires.
    *Why:* the artifacts' fields are internal under D-257, and the core
    reshapes them freely. Keeping the writer beside them lets the core's own
    suite catch a refactor that would break descriptors. It extends D-257's
    idea that an artifact renders itself: `show` renders to text and
    `descriptor` to data. The bridge later calls the same function. The
    name was `describe` until 2026-10-07; DataFrames exports `describe`,
    and a simulation user is likely to have it loaded.
    *Cost:* the descriptor format becomes core API. It needs its own spec
    section, an explicit ruling that a rendering to data is not an accessor
    in D-257's sense, and the carrier change.
14. **Packaging: one inspector repo, apart from the core.** The inspector
    repo holds the Julia package at its root and the TypeScript sources in
    `frontend/`. One tag releases both, so a package version and its bundle
    always match. The core repo stays Julia-only. The schema keeps one home,
    the core repo, and the inspector reads it from the installed Redstone.
    The inspector's CI pins a Redstone version, builds fixture models, runs
    `descriptor` on them, validates the output against the schema, and runs
    the front-end tests on those descriptors.
    *Why:* the core keeps its strict review, apart from code reviewed under
    answer 11's lighter model. The version match holds by construction. A
    format change in the core fails the inspector's CI when the pin moves,
    never silently.
15. **The Simulink pitch: familiar where cheap, refusals stated openly.**
    Beyond what earlier answers already give (subsystems by double-click,
    the model tree, rate colors, execution-order badges, loop highlighting,
    face routes), four additions:
    - a toggle labeling wires with their value types;
    - wire styles by the kind of value: thin for a scalar, thicker for a
      vector, a triple line for a NamedTuple, the way Simulink draws a bus;
    - icons for §13.7's standard library, matched by type name: `Junction`
      as a circle with its signs, `UnitDelay` as z⁻¹, `Constant` as its
      value; the roster is `companions/library_inventory.md`;
    - a "Coming from Simulink" help page mapping the vocabulary (assembly ≈
      subsystem, face ≈ port, root input ≈ inport). The interface itself keeps
      Redstone's terms everywhere.

    The README states the refusals: editing (answer 2), saved hand layout
    (answer 12), and author-supplied icons or masks, for now. A Run button,
    scopes and runtime data are stage 3's and stage 4's, and the README
    says so until they arrive.
    *Amended 2026-11-11 (increment 8's look pass, 4.6): the help page
    stated them. The help page explains how to read and operate the page,
    and the refusals are positioning, which a reader wants before choosing
    the tool.*
    *Why:* the additions are front-end work on data the descriptor already
    carries. Redstone's terms stay because diagnostics, the spec and
    descriptors all use them. Stating the refusals spares a Simulink user from
    hunting for a Run button.
16. **The kind marker is a requirement, not a question.** Every primitive
    face carries a kind marker beside its printed Julia type: an object, not
    a word, so that stage 2 extends it additively. Its kinds are boolean,
    enum with its instance names, integer, float, number for the other
    `Real`s, vector with its `shape` and its element's marker, tuple with
    its `length`, struct with its `fields`, abstract for a declaration that
    is not a concrete type, and refused for a type no port can hold;
    `descriptor_design.md` answer 6 gives the rule that assigns a kind.
    Without the vector kind a static vector reads as a struct with one
    field named `data`, which is what `fieldnames` returns for it, and
    answer 15's thicker line has nothing to key on. A struct marker carries
    its field names now and its per-field markers in stage 2. A `Pinned`
    entry unwraps to its leaf for the marker and sets a separate `pinned`
    flag, since pinning is a contract fact and not a value kind. The marker
    is computed in the core, inside `descriptor`, beside the contract
    readers that already walk these types. Answer 15's wire styles need
    it, and stage 4's generic panels need it to choose a widget with no
    Julia at hand. The value type schema for struct faces stays with stage
    2.
    *Amended 2026-10-07 (the third session): the marker was a word, so it
    carried no vector length, element marker, field names or `pinned`
    flag. Amended 2026-10-26 (`descriptor_design.md` answer 6): `number`
    split into `integer`, `float` and `number`, `symbol` joined, an enum
    gained its `values`, and the vector's length became its `shape`.
    Amended 2026-12-14 (the core's D-518, format 5.0): the kinds held
    symbol and opaque, function-valued signals of §4.4 were opaque, and the
    list left out the tuple kind of the core's D-512.*
17. **Nodes are components, in walk order; containers are attributes.** A
    descriptor's node list is the tree's pre-order walk with assemblies
    included, one entry per component keyed by its path, the parent implied
    by the path. Each node carries its class, assembly or primitive, its
    tier when a primitive, the field that contributed it and, for a
    container element, its key. A container is not a node: it has no
    faces, no instance and no docstring of its own, and a name-transparent
    one has no path to key it by. The vocabulary is the spec's: *class* for
    assembly against primitive, *tier* for continuous against discrete, and
    *kind* stays reserved for the value marker.
    *Amended 2026-11-16 (the pin to the core's `6afd6fb`, its `c894949`):
    the class was assembly or leaf.*
    *Why:* this is a rendering of what the `Structure` holds after
    increment 67, a level table in walk order with each child's segment
    and field, so `descriptor` projects it with no reconstruction. The
    walk order is what answer 12 wants ELK's tie-breaks to follow. How the
    siblings of one container field are drawn, as a labelled group or not,
    stays with axis 3.
18. **Wires verbatim; the client resolves.** A descriptor carries the
    one-level wires as the author declared them, per level and in
    declaration order, and nothing resolved: no terminal producers, no face
    tables, no routes. A primitive's faces carry type, kind marker and
    pinned flag; an assembly's faces appear by name only, as the wire
    endpoints at that level. The client resolves every face to its terminal
    once on load, a walk of a few hundred lookups, and that one resolution
    serves the type and marker of an assembly face, the face-route tier of
    answer 9 and, from stage 2, the bridge's subscriptions.
    *Why:* the artifact's resolved tables were derived from the declared
    wires by the structure step, and increment 67 makes that derivation a
    function. Carrying both forms in the descriptor would be the format's
    own redundancy, with a consistency obligation on every validator, and
    carrying only the resolved form loses the sibling-to-sibling wire into
    a nested assembly under aliasing, which no reconstruction recovers.
    The hosted copy and the bridge then compute the same thing from the
    same source.

### Design axes

Each axis can be designed in its own session. The answers it builds on are
cited by number. Couplings are named where they exist.

1. **Descriptor schema.** The exact data model of the build, deployment and
   failure descriptors: field names, nesting, how types, paths, faces, kind
   markers, routes, timing tables, diagnostics and parameter summaries are
   encoded. It also covers the JSON Schema, the minor and major bump rules,
   and a set of fixture descriptors. Three details to absorb: the requester
   roster, the anchor and component tables in rational form, and state
   events among the derived facts. A fourth, added 2026-10-26: a face name
   is any string without `/`, so it may hold `.` or `[`, and every reader
   matches a name against the face list rather than parsing it (§8.6,
   D-418); the schema treats names as opaque strings, and so must the
   client when it composes a selector. *Builds on* answers 4 to 7, 13, 16, 17
   and 18. *Coupled to* axis 3, which says what the drawing needs, and to
   stage 2, which extends the schema.
2. **Core integration.** The spec work answer 13 calls for: a section for
   `descriptor`, the D-257 ruling that a rendering to data is not an accessor,
   and the carrier exception holding the last clean artifact (§13.1, §13.2).
   It also covers collecting instance context: docstrings, source locations,
   and the truncation rule for parameter summaries. One fact to carry in:
   the `Structure` holds no face types except the root inputs'; a
   primitive's declared types live in the nominal activation's declaration
   tables, `build.activations[Float64].decls`. Corrected 2026-10-26:
   `descriptor` reads them off the instance through the tier reader at
   `Float64` instead, so a failure descriptor has them too
   (`descriptor_design.md`, answer 2). The requester roster of D-316 lives
   in the activation's layout, not in the `Structure` (added 2026-10-26).
   *Builds on* answers 5, 6 and 13. *Coupled to* axis 1.
3. **Visual grammar.** How each model concept is drawn. This covers blocks;
   faces as ports; an opened assembly's boundary faces inside the subsystem;
   fan-out; container children and name-transparent containers; root inputs;
   tier and rate colors, or rate scopes drawn as regions; wire styles and
   type labels; library icons; and the diagnostics overlay with loop wires
   and dead hops. One fact added 2026-10-26: a bulk-data handle enters a
   model through a `Constant` and is an opaque leaf (D-344, D-364), so
   answer 15's `Constant` icon shows the value only where the marker is not
   opaque. Amended 2026-12-14 (the core's D-518): bulk data now lives on
   the components that query it, no marker is opaque, and the icon always
   shows the value (`visual_grammar.md` answer 7). Ran on 2026-10-27; its
   record is `visual_grammar.md`. *Builds on*
   answers 6, 9 and 15. *Coupled to* axis 4.
4. **Layout and rendering.** ELK configuration: one level at a time, model
   order, port constraints and right-angle routing; ELK takes no position
   hints (`workspace.md` answer 9, 2026-11-01). It also covers the
   rendering spike, hand-rolled SVG against Svelte Flow, and performance on
   the largest expected subsystem. Ran on 2026-10-26; its record is
   `design/prototypes/render_spike/report.md`. *Builds on* answers 11 and
   12.
5. **Workspace and interaction.** The tree, canvas, detail pane and drawer;
   search; selection; view state kept by path across pushes; the analysis
   views (execution order, anchor and component tables, schedule and
   hyperperiod chart, root inputs); face-route highlighting; the help page.
   Ran on 2026-10-27; its record is `workspace.md`. *Builds on* answers 8, 9
   and 15.
6. **Julia package and live session.** The `inspect` and `write_descriptor`
   API, and the server's life in the REPL: a background task, port choice,
   opening the browser, binding to `localhost` only. It also covers the page
   protocol (a greeting that checks `format_version`, then descriptor
   pushes), the failure path of answer 6, and the standalone export
   candidate. Ran on 2026-10-28; its record is `live_session.md`. *Builds
   on* answers 8, 10 and 13. *Coupled to* stage 2, which gives the same
   server a device side.
7. **Build, release and verification.** The repo layout, and a CI that
   builds the bundle, attaches it to the release, updates `Artifacts.toml`
   and publishes to GitHub Pages. It also covers the fixture pipeline against
   a pinned Redstone, front-end tests, the no-CDN rule and the privacy
   statement. The fixture source is the examples package at `examples/` in
   the core repo, with the longitudinal aircraft, so the pin covers it
   (added 2026-10-26). Ran on 2026-10-29 and 30; its record is
   `build_release.md`. *Builds on* answers 10, 11 and 14.

**Working order.** Step zero, the `Structure` refactor, landed as
increment 67 on 2026-10-08 (D-315): the artifact keeps the declared wiring
per level and a level table in walk order, every resolved table is a
function over them, and the layout stays the one home for addresses. After
it `descriptor` is a projection of
the artifact, section by section, and the schema's sections map onto its
fields. Then axes 1 and 2, in one session, scoped to a first
`format_version` that carries what the core tier draws: the component tree
with class and path, faces with type, tier and kind marker, wires, root
inputs, the execution order with port classes, and the three pieces of
instance context. The deployment overlay, the timing tables, state events
and the failure descriptor follow as minor bumps, each its own short
session. That session ran on 2026-10-26 and its record is
`descriptor_design.md`, which widens the scope in one place, carrying the
`Structure`'s own timing rows in version one, and hands on the bumps in
order. Axis 4's rendering spike runs beside the first session, on a
hand-written fixture descriptor, so the drawing's needs reach the schema
before version one is frozen and the canvas choice is made before anything
depends on it. Then axes 3 and 5 over the real schema, both run on
2026-10-27, axis 6 on 2026-10-28, designed with the bridge's device side
in view, its record `live_session.md`, and axis 7 last, on 2026-10-29 and
30, its record `build_release.md`, which closes the stage's design.

## Stage 2: the bridge

An ordinary device that serves the handle over a socket, so that the page
stage 1 built can follow a running simulation and, in stage 4, command it.

### Settled

- **An ordinary device.** It subtypes `AbstractDevice`, attaches under a
  binding like any other, and runs its loop on a spawned task. It reads
  `latest(handle)` or waits on the next snapshot, writes through `stage!`,
  and touches nothing else. The handle-only rule is literal.
- **The greedy binding, `should_abort` clear.** It declares `is_input` and
  `is_greedy`, stakes the computed claim over everything unclaimed, and
  declares no `reads`, since its read set changes as clients subscribe. A
  dropped connection is a client reconnecting, not a run ending. The same
  device attaches with explicit claims beside other front ends.
- **Session-level server, per-simulation attach.** The inspector's server
  and tab exist before any simulation and outlive runs and rebuilds. A
  simulation joins the session by one `attach!` of the device, which the
  roster keeps across that simulation's runs, and `inspect(sim)` is the
  sugar that attaches and pushes the deployment descriptor in one call.
  `gui = true` is withdrawn (D-310).
- **What goes over the bridge on connect.** The descriptor, the run-start
  facts (the port-view table with each port's liveness verdict and
  incumbent, and the claim partition) and the format version. The port
  view and the orphan fact are D-270's values, consumed by the device
  instead of a drawing context. The client composes the peek, as below.
  *Amended 2026-12-21 (the core's ruling that `peek` and `pending` are
  removed before its first release,
  `Redstone.jl/design/increments/20261221_exact_staging/notes_exact_staging.md`
  ruling 3, which its spec and log do not carry yet): the peek was the
  third of D-270's values the device consumed.*
- **Newest wins.** Values go at each subscription's rate, coalesced to the
  latest snapshot, the same rule the snapshot already follows. A slow
  client skips frames and never queues.
- **The peek rule crosses the bridge intact.** The client keeps one pending
  map keyed by root-input face, the mirror of the staging cell, and a
  widget shows its own pending value if any, else the latest received. Two
  ports resolving to one face read the same entry. How the client learns
  that the loop has taken a write, and drops its entry, is a pending
  question below.
  *Amended 2026-12-21 (the same ruling of the core): the device could echo
  `pending(handle, slot)` so that the client needed no acknowledgements,
  and the drain window grew by one round trip, which the levels doctrine
  made harmless.*
- **Physical inputs stay in-process.** A joystick is a device of its own,
  never routed through the browser.

### Pending questions

- The message set, one per handle primitive: descriptor and run-start facts
  on connect, subscribe and unsubscribe, values, stage, report, control,
  history query over the log tail.
- The subscription rate model: per-subscription rate, latest-snapshot
  sampling against log-tail delivery.
- Serialization of snapshot values. The candidate: binary frames for
  values, a `Float64` array in the order fixed at subscription so decoding
  is free, and JSON for structure. The field walk for custom structs, the
  value type schema that answer 4 left additive, opaque leaves, the eltype.
  Added 2026-12-14: under the core's D-518 every leaf is an isbits `Real`
  or an enum, so no opaque leaf remains, and a snapshot can cross a
  process boundary as bytes.
- The log-tail view: a per-step copy of the reference vector, or a bounded
  tail accessor, with its torn-free guarantee against the loop's append and
  compaction (§11.2). Whether the compiled `Reader` of §14.4 is the right
  per-snapshot extractor, and what it costs to hold one per subscribed
  path. The spec home is §11.2. Added 2026-10-26: every reader now resolves
  through one resolver, and `series(sim, read_set)` reads the log as typed
  columns, a mask over `t` standing in for a window (D-406, D-407, D-414);
  §14.4 names snapshot inspection and log extraction among the readers. A
  subscription is then a read set resolved once at subscription time, the
  inspection route D-409 keeps open, and the history message is the bridge's
  form of `series`.
- The index the value and history messages key on. §11.2 names a post-run
  inspector among the holders that index a snapshot by its
  published-boundary ordinal, reset per trajectory, and the log is bounded
  by count with a doubling stride and kept endpoints (D-368, D-377). Added
  2026-10-26.
- Control from a device. §12.1 rules that the handle carries no pause, and
  the device must issue pause, resume, pace and margin from a client
  message. Either the handle gains the four verbs, a few lines since it
  holds the control block by reference, or the device holds the
  simulation, against the handle-only rule. Stop is already an operator
  channel from a handle. Added 2026-10-26: `overlay!(sim, condition)`
  writes a condition onto a stopped run and continues it (D-429), a fifth
  verb on the simulation and not the handle, for the same question.
- `inspect(sim)` called twice. Identity is the instance and a second
  `attach!` is `AlreadyAttached` (D-375), so the sugar reads the roster
  before attaching; while stopped, `attach!` only registers, and the task
  appears at the next `run!` (D-389). Added 2026-10-26.
- `inspect(sim)` on an open run. The core fixes a run's roster from its
  door to the next and refuses `attach!` in `initialized` (D-522), so
  `inspect(sim)` is legal while `built` or `stopped`. On an open run the
  way round is `stop!(sim)` and `step!(sim)`, which close the run with no
  step taken, then `inspect(sim)` and a door, `init!` again or
  `restore!` of a checkpoint taken first. Whether the sugar names that
  sequence itself or passes the core's refusal on is open. Added
  2026-12-14.
- The acknowledgement of a staged write. Added 2026-12-21, with the core's
  ruling that removes `pending`. The client holds the value it sent, so the
  bridge owes it one fact: that the loop has taken its writes, after which
  the client drops its pending entries. A candidate, sketched in the core's
  session of that day and unverified:
  1. The client numbers its writes, and the bridge stages them.
  2. The bridge later reads its staging cell empty. Every write so far was
     drained at some step's start.
  3. The next snapshot the bridge receives was published after that drain,
     so it carries those writes.
  4. With that snapshot the bridge names the last number applied, and the
     client drops its entries up to it.

  A loop that orders its two reads has no window between a drain and the
  publication that follows it, at that step's first boundary, which §11.7
  admits for an in-process peek. For a device that stages from one task
  the fact is one atomic load of the cell's word, with no allocation.
  Open in it:
  - An empty cell is not always an applied write. A door drops a pending
    batch and replay discards it, and the candidate does not say what the
    bridge tells the client across a door.
  - It assumes one staging task. With a second one a busy word is a drain
    or a merge, and one load cannot tell which.
  - The handle has no such read today. By the handle-only rule the core
    adds it first, ruled when this stage reaches it
    (`Redstone.jl/design/pending.md`, "The inspector, stages 2 to 4").
  - A rival needs nothing from the core. The device is the only writer of
    its claimed faces, so a face's value in a snapshot is the device's last
    drained write, and the client compares. It fails on a quick change from
    A to B and back to A.
- Several clients at once with disjoint claims (§11.6), and one client with
  several tabs. D-370 makes several front ends with explicit disjoint claims
  legal at the framework level; what remains is the bridge's own
  multiplexing (added 2026-10-26).
- Transport and security assumptions: `localhost` first, nothing else
  promised.
- The protocol document's home and its versioning against the descriptor's.
- What proves it works: the stage 3 client is the reference client, and
  whether a conformance suite is wanted beside it.

### Precedents

Simulink's external mode and Simulink Real-Time keep the engine and the
instrumentation in separate processes over a subscription-and-tune
protocol, even on the desktop. Foxglove's WebSocket protocol is the model
for subscriptions and schemas, FlightGear's Phi for an aircraft cockpit in
a browser, and NASA's Open MCT and OpenC3 COSMOS for commanding from a
page. In Julia, Pluto, Bonito and Stipple already run a process serving a
reactive page over WebSocket.

## Stage 3: the live inspector

The stage 1 page connected to the stage 2 device: the diagram stays, and
the run appears on it.

### Pending questions

- Values on wires and faces, at subscription rate, with the kind marker
  choosing the rendering.
- Boundary highlighting: which blocks ran at the last boundary, by rate
  scope.
- The status marks on the tree: orphaned inputs, dead device tasks, build
  and deployment warnings, diagnostic counters (§11.8). An orphan reads its
  label from the incumbent's writer record, as §11.7 rules. A dead device
  stays rostered to run end with its claims, an `init!` failure included
  (D-374, D-396), and the heartbeat is advisory, never a kill trigger
  (D-395). Added 2026-10-26.
- The roster panel with liveness: each writer's heartbeat, task state and
  claim. The published status carries, per writer, `recent`, `suppressed`,
  `totals` and `heartbeat` (D-369); a device id is monotonic per
  `Simulation` (D-375); liveness is run-scoped (D-389). Added 2026-10-26.
- The run-control panel: pause, resume, stop, pace, margin; whether partial
  advance (§12.6) is exposed as a step control. It waits on stage 2's
  control question.
- Stop requests (D-316): the requesters marked on the diagram, the
  ignored ones of the current advance shown as such, and the requester a
  `ModelRequestedStop` names shown with its reason when the run ends.
- The diagnostics drawer going live: the per-writer accounts of §11.8 as
  they change.
- Click-to-open from the diagram to the component's panel, which stage 4
  fills.

## Stage 4: the cockpit

Panels over the bridge, so that the page commands the model it shows.

### Settled

- **Three panel sources, by how much the author writes.** A generic panel
  derived from the descriptor's faces and kind markers, shown for every
  component with nothing authored. A declarative panel authored in Julia as
  data, a method on the component type that returns a description the
  descriptor carries, such as `panel(::Type{LowPassFilter}) =
  Column(Slider(:cutoff), Readout(:y), Plot(:y))`. A custom panel in
  TypeScript, keyed by component type name, for what data cannot express:
  instruments drawn on a canvas, maps, 3D views. The declarative form is
  §11.7's per-type method with its drawing replaced by data, and that
  amendment is this stage's spec work (D-310).
- **The widget rules, enforced once in the client.** A widget is live
  exactly when its port's view says so, read-only otherwise with its source
  labelled, and an orphaned incumbent is shown in the label. Value widgets
  stage the new level on edit, edge widgets stage a level computed from the
  peek on activation, and held buttons do not re-stage. The generic
  renderer is written against the same widget layer, so authored and
  generic panels share one look and one liveness handling.
- **Plots read the log.** A plot walks the log's tail through stage 2's
  history message, at boundary-rate fidelity, and says so when the log is
  off or the window is sparse. In process the same read is `series`
  (D-407). uPlot on a canvas is the candidate renderer.
- **Workspace.** A docking layout over the stage 1 page, the model tree as
  the navigator, and the fixed framework panels of stage 3. Authored panels
  are content inside a dock node the client owns.

### Pending questions

- The panel description's vocabulary: the widget set, layout primitives,
  ranges and units, how a panel embeds the generic panel or a child's.
  §11.7 says assembly panels compose children by path, a constraint no
  decision entry rules yet.
- Discovery of the panel method: its name and signature on the component
  type, subject to the exported-name audit in `pending.md`, and how the
  description reaches the descriptor.
- The generic panel's editable-type set (numbers, Booleans, enums, ranged
  values) and the recursive field walk for struct faces, with text for
  leaves it does not understand.
- Per-node view state, keyed by path, for what outlives a tick: plot
  windows, a map's zoom. Its lifetime: per run, per session, or persisted.
- The raw-view affordance: the generic panel for a component that has an
  authored one, as an entry in the tree or a toggle on the panel.
- Browser input devices through the gamepad API, for teleoperation-grade
  latency only, never in place of an in-process device.
- Whether FlightApps panels are worth porting as a test of the convention.
  Migration is not a priority (memory, 2026-09-23).

## Glossary

Terms are defined in `glossary.md`.
