# Pending

The work order and the open items, the state of each on its bullet and
nowhere else. The core's `Redstone.jl/design/pending.md` holds what the
spec owes the inspector's later stages and the descriptor changes the core
makes. `roadmap.md` holds the staging and each landed increment's facts.

## The work order

In working order, the first one next. Increments 1 to 11, 8b and 10b, the
keyboard by family, the look pass, the example link with its fetch on
mount and the tests' inline copies have landed (`roadmap.md`).

- **The core's format 2.0, at the next pin bump** (`Redstone.jl/design/log.md`
  D-493, §13.8 and §13.9 of `Redstone.jl/design/spec.md`). The core no
  longer passes a verdict on a refused cycle. From its `75aa0c9f`, pushed
  on 2026-12-02, a failure's `cycle` carries `members` and `wires` alone,
  `classification`, `dead` and `traced` are gone, and the format stands at
  2.0. The hosted page, at 0.1.3, validates the header alone, so it fails
  while drawing a cycle that the new core wrote. The work therefore lands
  soon and before the core's first release, and a release follows it, so
  that the hosted page reads 2.0 and refuses a 1.0 file in words. The bump
  follows `CONTRIBUTING.md`'s "The pin" and takes the schema's copy, the
  generated types and `MAJOR` in `frontend/src/lib/loader.ts`. What goes
  with the tracer:
  - the dead hop's chord and cross in `frontend/src/lib/diagnostics.ts`,
    `frontend/src/canvas/Canvas.svelte` and `frontend/src/canvas/size.ts`,
    and the chord's entry in the help legend;
  - the loop row's tracing modes and its "presumed" mark in
    `frontend/src/frame/Drawer.svelte`;
  - the fixture `failure_dead.json`, which loses its purpose, and the
    other three that carry a cycle, `failure_cycle.json`,
    `failure_nested.json` and `failure_user_types.json`, regenerated;
  - three unit tests of `diagnostics.test.ts`, the chord's test in
    `overlay.spec.ts`, the members' test in `drawer.spec.ts` and two lines
    of `help.spec.ts`;
  - `visual_grammar.md`, `glossary.md`, `failure_descriptor.md`,
    `frontend/MAP.md` and the README's diagnostics screenshot.

  The Order tab's "presumed" feedthrough edges are the structural graph,
  and the `Traced` routes of `routes.ts` are wire routes, so both stay. The
  list is the core's coordinator's, read from this tree and not built, and
  its source is section 5 of
  `Redstone.jl/design/increments/20261202_drop_cycle_classification/notes_drop_cycle_classification.md`.
  The same bump meets the unordered item "The fixture script at the next
  pin bump".
- **After the core's first release.** The bundle's docs constant flips
  from `dev/` to `stable/` (`build_release.md` answer 7). The first pin
  bump to the registered core turns the root's `[sources]` revision into a
  `[compat]` range, and `scripts/`'s exact pin into an equality bound plus
  the release tag (answer 2). The schema's `$id` resolves only once that
  release deploys `stable/`. From then the pin moves only at a core
  release.
- **The inspector's registration**, after the core's and before the core's
  announcement, so that the tutorial installs both by name on that day. The
  registration comment goes on the commit the workflow tagged, which holds
  the new `Artifacts.toml`, and never on the bump commit
  (`build_release.md` answers 1 and 8). The install
  line becomes `Pkg.add("RedstoneInspector")` in the README and in the
  core's tutorial, and the `release` branch leaves the job's push and the
  repo (`increments/inspector_11_release/notes_inspector_11.md`, ruling 7).
  To check then: General's waiting period for a new package, and its rule
  on a first version, the inspector having released several by URL.
- **The later stages**: the bridge, the live inspector and the cockpit
  (`initial_design.md`'s stage 2 to 4 sections, and the core's `pending.md`
  bullet "The inspector, stages 2 to 4"). The records add, for stage 2,
  the per-field markers on a struct marker, the value type schema and the
  connect payload (`descriptor_design.md`), the claim table
  (`visual_grammar.md` answer 3, `workspace.md` answer 6), and a URL token
  and a protocol version (`live_session.md` answers 5 and 6); for stage 3,
  a descriptor for `StepError` (`failure_descriptor.md`).

## Unordered

- **A mark beside a structure** (`visual_grammar.md` answer 8,
  `failure_descriptor.md` answer 2). The four kinds that mark a port or
  a wire are raised before the structure step, so their failures carry
  no structure, and the page draws a port or a wire mark for no file the
  core writes. The checks pin the drawing on one labelled copy
  (`rules.md`, "A wire mark on a fixture"). To raise in the core:
  whether a failure of the wire pass, which runs on a clean walk, should
  carry the structure. Until it does, a wiring error opens with its rows
  in the drawer and no diagram.
- **A bare docstring link's joining** (`deployment_overlay.md` answer 15).
  The page joins one to its type's module, which sends 4 of `library`'s
  101 to a dead anchor. The pin bump that follows the core's export audit
  (D-226) drops the joining and the check that pins it.
- **Names the export audit may change** (the core's `pending.md` bullet
  "The exported-name audit"): `descriptor` and a diagnostic's `kind`. A
  rename reaches the schema, the fixtures and the page.
- **Format changes still open.** Each is ruled in the core first, free
  until the inspector's first release and a minor bump after it
  (`deployment_overlay.md` answer 2).
  - A `string` kind when a `String` port appears, and `min`/`max` on an
    integer marker if stage 4's widgets want bounds.
  - Locations of the stage functions `y_state`, `y_direct`, `x_deriv` and
    `s_update` and of each event's guard and handler, as one change. The
    10b session of 2026-11-27 left the events' half out: the fields are
    additions, which a minor bump can carry after the release.
  - The call that builds an assembly, without which a loop's row links no
    hop that a core `Group` holds
    (`increments/20261117_polish/notes_polish.md` ruling 3).
- **Arranging a level by hand** (the look pass of 2026-11-27,
  `increments/20261127_look_pass/look_pass.md` entry 11.4). The drag was
  removed before the release. ELK lays out a level in one pass and cannot
  keep a block where it was dropped, so a drag handed the touching wires
  to a local router blind to other blocks, and the wires could not be
  dragged to repair the result. A drag comes back only as a real
  solution: one whose drawing is as clean as ELK's and predictable, with
  a way to repair what it leaves. None is chosen. One possibility is a
  drop that moves the block to a slot, ELK's `layerChoiceConstraint` and
  `positionChoiceConstraint` laying the level out again with the block in
  the nearest layer and place; whether elkjs 0.12 reads them under the
  declaration-order steering is unprobed. Hand arrangement saved beside
  the code stays refused (`initial_design.md` answer 12).
- **Hints** (the keyboard session of 2026-11-25). Vimium's `f`, kept
  free: a label on every clickable thing, typed to press it. Wires, port
  squares and the legend's lines have no keyboard path, and on a build no
  key sets the legend's focus.
- **The fixture script at the next pin bump** (`scripts/fixtures.jl`; the
  core's `Redstone.jl/design/increments/20261201_tutorial_tracker/notes_tutorial_tracker.md`).
  The script imports two names the core's examples no longer ship past
  the pin, `ecae8cb`. `closed_loop` left in the core's `847a50ae`: the
  tutorial's last model is `flight_modes(solution, linearization)` with
  the condition `manual(solution)`, under a root input `mode` of the enum
  `FlightMode`, and `lqr_gains` takes its weights by label. `aircraft`
  left earlier, when the first chapters took `Longitudinal()` as the
  model's root. At the bump the fixtures `closed_loop.json` and
  `closed_loop_deployment.json` are rebuilt on the new model or renamed,
  with the tests under `frontend/src/lib/` that name them, the README's
  `inspect(model; name = "closed_loop")` and the same example in
  `src/RedstoneInspector.jl`'s docstring. From the same commit `sensing`
  measures the flight path angle, so `autopilot_deployment.json` gains
  two components on the INS, and the hosted example that the core's
  chapter 5 links shows a sensing without them until the release after
  the bump.

