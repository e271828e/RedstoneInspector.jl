# Pending

The work order and the open items, the state of each on its bullet and
nowhere else. The core's `Redstone.jl/design/pending.md` holds what the
spec owes the inspector's later stages and the descriptor changes the core
makes. `roadmap.md` holds the staging and each landed increment's facts.

## The work order

In working order, the first one next. Increments 1 to 11, 8b and 10b, the
keyboard by family, the look pass, the example link with its fetch on
mount, the tests' inline copies, the pin bumps to the core's `8f25b20`,
`ecf2bb7`, `956242b`, `ecc8e52` and `d53fb02`, the cycle breaking by
block pairs, the `NoFeedthrough` mark in the detail pane, and the
tutorial's models, hosted, with their images as the user approved them,
have landed (`roadmap.md`).

- **The pin bump to format 5.0** (the core's D-518; `descriptor_design.md`
  answer 6, `visual_grammar.md` answers 4 and 7). The core's D-518 makes
  every leaf of a port value isbits and moves the descriptor to 5.0. The
  kind marker gains `abstract` and `refused` and loses `symbol` and
  `opaque`. A 4.0 reader knows neither new kind, so the bump is major.
  Stage reached: the core's docs landed at `c9897a50` and the records here
  follow them; the core's code has not changed yet. When the core's commit
  that implements D-518 lands, the pin moves to it by `CONTRIBUTING.md`'s
  "The pin". The core is unreleased, so a release follows the bump at
  once, and until it does the released page refuses every file the core
  writes. The core's announcement waits for that release (the core's
  `AGENTS.md`). The bump owes these changes.
  - The reader. `abstract` and `refused` take the thin dotted line
    `opaque` had, `symbol` leaves the dashed one, and the kind phrase
    reads `abstract` or `refused`.
  - The icon. `constant-opaque` and its glyph go, and every `Constant`
    shows its value.
  - The schema copy under `frontend/schema/` and the generated types.
  - The fixtures under `frontend/fixtures/`, regenerated. Only `kinds`
    holds the two old kinds today. Its `fn` is a `Constant` of a function,
    and its `s` feeds `p` through a `Symbol` port (`scripts/synthetic.jl`).
    5.0 refuses both. The brief rules what replaces them, a face declared
    abstract so the page meets `abstract`, and a failure fixture whose
    structure holds a `refused` face. The counts pinned on `kinds` move.
  - The header checks. The refused older file becomes a 4.0 one and the
    newer one 6.0 (`roadmap.md`, the pin to `ecc8e52`).
  - `frontend/MAP.md`'s wire classes and DOM contract table, with the
    code.

  The look pass sees the dotted line on the failure fixture.
- **After the core's first release.** The bundle's docs constant flips
  from `dev/` to `stable/` (`build_release.md` answer 7). The first pin
  bump to the registered core turns the root's `[sources]` revision into a
  `[compat]` range, and `scripts/`'s exact pin into an equality bound plus
  the release tag (answer 2). The schema's `$id` resolves only once that
  release deploys `stable/`. From then master's pin moves only at a core
  release, and a branch prepares for one (`CONTRIBUTING.md`, "The pin").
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
  the per-field markers on a struct marker and a tuple marker's elements,
  the value type schema and the connect payload (`descriptor_design.md`),
  the claim table
  (`visual_grammar.md` answer 3, `workspace.md` answer 6), a URL token
  and a protocol version (`live_session.md` answers 5 and 6), and the
  acknowledgement of a staged write, which waits on a read the core's
  handle lacks (`initial_design.md`, stage 2's pending questions); for
  stage 3,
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
  The page joins one to its type's module, which sends 8 of `library`'s
  105 to a dead anchor: the core's `956242b` added four links to
  `NoFeedthrough` in the controllers' docstrings, which the page joins to
  `Redstone.Library` where the core documents `Redstone.NoFeedthrough`. The pin bump that follows the core's export audit
  (D-226) drops the joining and the check that pins it.
- **Names the export audit may change** (the core's `pending.md` bullet
  "The exported-name audit"): `descriptor` and a diagnostic's `kind`. A
  rename reaches the schema, the fixtures and the page.
- **Format changes still open.** Each is ruled in the core first, free
  until the inspector's first release and a minor bump after it
  (`deployment_overlay.md` answer 2).
  - `min`/`max` on an integer marker if stage 4's widgets want bounds. The
    core's D-518 refuses a `String` port, so no `string` kind comes.
  - Locations of the stage functions `y_state`, `y_feedthrough`, `x_deriv`
    and `s_update` and of each event's guard and handler, as one change.
    The 10b session of 2026-11-27 left the events' half out: the fields are
    additions, which a minor bump can carry after the release.
  - The call that builds an assembly, without which a loop's row links no
    hop that a core `Group` holds
    (`increments/20261117_polish/notes_polish.md` ruling 3).
- **The `NoFeedthrough` mark beyond the detail pane** (the pin bump to
  `956242b`, ruling 6). Two places could show it, each a look decision for
  a pass with the user. The canvas could draw a marked input's port
  square in a style of its own, as an open square tells a stage 1 output,
  with a sample on the help page's legend. The order tab could list a
  stage 2 row's marked inputs under its edges, which answers "why no edge
  here" where the question comes up, at the cost of a new kind of row.
  The pane's own look is open too: in the stacked rows under 420 px,
  "no feedthrough" is wider than a face's name and shares its grid
  column, so on a marked row the kind phrase sits further right.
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
