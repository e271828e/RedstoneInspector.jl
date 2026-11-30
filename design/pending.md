# Pending

The work order and the open items, the state of each on its bullet and
nowhere else. The core's `Redstone.jl/design/pending.md` holds what the
spec owes the inspector's later stages and the descriptor changes the core
makes. `roadmap.md` holds the staging and each landed increment's facts.

## The work order

In working order, the first one next. Increments 1 to 10, 8b and 10b, the
keyboard by family and the look pass have landed (`roadmap.md`).

- **Increment 11, the release** (`roadmap.md`). Stage reached: designed
  on 2026-11-27, and steps 1 to 3 of its order of the work done. The
  three pin bumps are pushed: to the core's `318859d`
  (`increments/20261127_pin_318859d/notes_pin_318859d.md`); to `08c38aa`
  with the fixture `autopilot_deployment`
  (`increments/20261128_pin_08c38aa/notes_pin_08c38aa.md`); and to
  `ecae8cb`, with D-484 to D-486 and the page's reading of a deployment
  with no base tick (`deployment_overlay.md` answers 9, 10 and 16,
  `increments/20261129_pin_ecae8cb/notes_pin_ecae8cb.md`). The last push
  was on 2026-11-29, master at `7f56b56`. The mechanics are built on the
  branch `release-mechanics`, rehearsed on disk and in
  `e271828e/RedstoneInspector-rehearsal`, reviewed, and rebased onto the
  third bump with the gate green; they stay off master, on one machine,
  until the landing push, and rebase onto each bump. Steps 4 and 5 are
  done: the README's images and its released form are on the branch,
  and Pages' source is set. The branch is rebased onto master and its
  gate green, ready to land. Next: the user's fast-forward of master and
  push, which is v0.1.0, then the steps the notes' "The landing is
  ready" lists. The rulings, the order of
  the work, the prototype's answers and the state of the run are
  `increments/inspector_11_release/notes_inspector_11.md`. The README's
  pictures follow the third bump and show the core's reworked
  `autopilot`. No image of `closed_loop`'s root: its tangle is the
  model's feedback loops (`rules.md`, ELK's pass), and with the drag
  gone it cannot be tidied by hand.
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
  the new `Artifacts.toml`, and never on the bump commit: answer 1 of
  `build_release.md` is right and answer 8's wording is not. The install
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

- **The tests' inline copies** (`deployment_overlay.md` answer 16). An
  audit of 2026-11-29 checked every test that edits a committed fixture
  in memory against answer 16's rule, and its report and probes are in
  `increments/20261129_inline_copies/`. Most copies are sound. Two pin a
  value no real file holds, `focus.test.ts:109` and `timing.test.ts:488`;
  several pin cases the core never writes, without saying so; about
  twenty leave a dependent field stale that the pinned function does not
  read. The third pin bump took the two copies of a discrete deployment
  with no rows. To rule first, with the user: whether "a face with no
  producer" (`workspace.md` answer 9) stays a ruled case when no file
  reaches it; whether each other unreachable case is dropped or labelled
  a malformed file; and whether a copy that edits several sections may
  stay when a probe shows it equals the writer's file. It does not gate
  the release.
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
