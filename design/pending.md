# Pending

The work order and the open items, the state of each on its bullet and
nowhere else. The core's `Redstone.jl/design/pending.md` holds what the
spec owes the inspector's later stages and the descriptor changes the core
makes. `roadmap.md` holds the staging and each landed increment's facts.

## The work order

In working order, the first one next. Increments 1 to 11, 8b and 10b, the
keyboard by family, the look pass, the example link with its fetch on
mount, the tests' inline copies and the pin bumps to the core's
`8f25b20` and `ecf2bb7` have landed (`roadmap.md`).

- **Cycle breaking that counts block pairs, not wires** (the user's look
  at `flight_modes` on 2026-12-02, after the pin bump to `8f25b20`).
  `GREEDY_MODEL_ORDER` reverses the fewest wires, model order only
  breaking ties (`rules.md`, "ELK's cycle breaking"). In `closed_loop`
  each controller and `selection` exchanged two wires each way, a tie, so
  model order drew plant, sensing, the controllers, selection, actuators
  from left to right. In `flight_modes` `selection` sends each controller
  three, the two delayed commands and `engaged`, against two forward, so
  ELK reverses the forward pair and draws `[selection, sensing]`,
  `[cascade, tracker, actuators]`, `[plant]`, with `plant → sensing`'s
  five wires backward (Chromium at 1600 px). The options, none probed:
  decide the reversals on the block graph, one edge per direction of a
  pair, and hand them to ELK; ELK's `SCC_CONNECTIVITY` or `SCC_NODE_TYPE`,
  which apply model order within a strongly connected component alone, if
  elkjs 0.12 has them; or each block's layer fixed by the page through a
  layer constraint. The unit starts with a probe in a worktree over
  `flight_modes`, a copy of `f52bba2`'s `closed_loop` at major 2,
  `autopilot_deployment`, `large` and `library`, comparing layers,
  crossings and bends (`rules.md`, "Frontend increments"). Browser checks
  that read the current layout move with it, `keys.spec`'s `h` after a
  `z` hold among them, and it closes with a look pass.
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
  - Locations of the stage functions `y_state`, `y_feedthrough`, `x_deriv`
    and `s_update` and of each event's guard and handler, as one change.
    The 10b session of 2026-11-27 left the events' half out: the fields are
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
