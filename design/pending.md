# Pending

The work order and the open items, the state of each on its bullet and
nowhere else. The core's `Redstone.jl/design/pending.md` holds what the
spec owes the inspector's later stages and the descriptor changes the core
makes. `roadmap.md` holds the staging and each landed increment's facts.

## The work order

In working order, the first one next. Increments 1 to 10, 8b and 10b, the
keyboard by family and the look pass have landed (`roadmap.md`).

- **The page's reading of a deployment with no base tick**, for
  increment 11's third bump, to be ruled in a session of its own. Under
  the core's D-484 (its §9.2 and §13.9) `dt_base` is absent when the
  keyword was absent and the structure has no anchor; `schedule.anchors`
  and `rows` are then empty, and a scope row's counts have no seconds.
  The page reads the base tick in one place, `boundOf`
  (`frontend/src/lib/timing.ts:77`), which throws on such a file: the
  timing tab stays shut, a scope's assembly cannot be selected, and
  `npm run check` fails once `dt_base` is optional. A draft of
  2026-11-28 proposes two keys, an empty `rows` for "no grid to draw"
  and a present `dt_base` for "a count has seconds"; the tables as `show`
  prints them (D-484's last bullet), with a dash for a scope's seconds
  and the head list's `Δt_base` omitted; the help page's two notation
  rows amended; a fixture `continuous_deployment`, `descent` under a
  `Relative(2, 1)` key; and an explicit `Δt_base` on the four fixtures
  D-484 would refuse or move. Its summary is in
  `increments/inspector_11_release/notes_inspector_11.md`, "The state of
  the run", and its probes in
  `~/.julia/dev/RedstoneInspector.jl-worktrees/no_base_tick_scratch/`,
  on one machine.
- **Increment 11, the release** (`roadmap.md`). Stage reached: designed
  on 2026-11-27, and step 1's two units launched that day with the user
  away. The first pin bump, to the core's `318859d`, is pushed
  (`increments/20261127_pin_318859d/notes_pin_318859d.md`). The second,
  to `08c38aa` with the fixture `autopilot_deployment`, is reviewed and
  on the local master, the core's workflows green at that commit, and
  waits for the user's push
  (`increments/20261128_pin_08c38aa/notes_pin_08c38aa.md`).
  A third, ruled on 2026-11-28, takes the core's D-484 on how a
  deployment binds `Δt_base` before the release, once its code is on
  the core's master. The mechanics are built on the branch
  `release-mechanics`, rehearsed on disk and in
  `e271828e/RedstoneInspector-rehearsal`, and reviewed; they stay off
  master, on one machine, until the landing push, and rebase onto each
  bump. The rulings, the order of the work, the prototype's answers and
  the state of the run are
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
