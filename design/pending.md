# Pending

The work order and the open items, the state of each on its bullet and
nowhere else. The core's `Redstone.jl/design/pending.md` holds what the
spec owes the inspector's later stages and the descriptor changes the core
makes. `roadmap.md` holds the staging and each landed increment's facts.

## The work order

In working order, the first one next. Increments 1 to 11, 8b and 10b, the
keyboard by family, the look pass, the example link with its fetch on
mount, the tests' inline copies, the pin bumps to the core's `8f25b20`,
`ecf2bb7`, `956242b`, `ecc8e52`, `d53fb02` and `c200f37`, the cycle
breaking by block pairs, the `NoFeedthrough` mark in the detail pane, the
tutorial's models, hosted, with their images as the user approved them, and
the inspector without the core's frame have landed (`roadmap.md`).

- **The design documentation's restructuring**, on the branch
  `design-docs`. One spec, one log and `design/rules/` replace the eight
  records, the glossary, the roadmap, `rules.md`, `frontend/MAP.md`,
  `frontend/PROTOCOL.md` and `CONTRIBUTING.md`. Stage reached: the outline
  and the pilot chapter, timing, are approved, and the seven writers of the
  other chapters are next. The branch's
  `design/increments/20261229_design_docs/notes_design_docs.md` holds the
  rulings and the stages. Until it merges, the old files stand, and a change
  to one of them on master is carried to the branch.
- **After the core's first release.** The bundle's docs constant flips
  from `dev/` to `stable/` (`DOCS_URL` in `frontend/src/lib/docstring.ts`).
  The first pin bump to the registered core turns the root's `[sources]`
  revision into a `[compat]` range, and `scripts/`'s exact pin into an
  equality bound plus the release tag (`rules/release_rules.md`, "The pin
  after the core's first release"). The schema's `$id` resolves only once
  that release deploys `stable/`. From then master's pin moves only at a
  core release, and a branch prepares for one.
- **The inspector's registration**, after the core's and before the core's
  announcement, so that the tutorial installs both by name on that day. The
  registration comment goes on the commit the workflow tagged, which holds
  the new `Artifacts.toml`, and never on the bump commit
  (`rules/release_rules.md`). The install line becomes
  `Pkg.add("RedstoneInspector")` in the README, in §8.1 and in the core's
  tutorial, and the `release` branch leaves the job's push and the repo, so
  I-090 changes with it
  (`increments/inspector_11_release/notes_inspector_11.md`, ruling 7).
  To check then: General's waiting period for a new package, and its rule
  on a first version, the inspector having released several by URL.
- **The later stages**: the bridge, the live inspector and the cockpit
  (`increments/roadmap_later_stages.md`, and the core's `pending.md`
  bullet "The inspector, stages 2 to 4"). The file holds what each stage
  has settled, its pending questions and what stage 1 keeps free for it.
  One question waits on the core, the acknowledgement of a staged write,
  which needs a read that the handle lacks.

## Unordered

- **At the next pin bump: format 6.1.** The core's D-590 adds `h_max_start`
  to a deployment. To settle: whether the head list of the timing tab shows
  it (§4.3). Until the bump the page opens a 6.1 file with its note on a
  newer format (§2.2).
- **A mark beside a structure** (§2.7, §3.13). The four kinds that mark a port or
  a wire are raised before the structure step, so their failures carry
  no structure, and the page draws a port or a wire mark for no file the
  core writes. The checks pin the drawing on one labelled copy
  (`rules/code_rules.md`, "The fixtures"). To raise in the core:
  whether a failure of the wire pass, which runs on a clean walk, should
  carry the structure. Until it does, a wiring error opens with its rows
  in the drawer and no diagram.
- **A bare docstring link's joining** (§5.6, I-052).
  The page joins one to its type's module, which sends 8 of `library`'s
  102 to a dead anchor: the core's `956242b` added four links to
  `NoFeedthrough` in the controllers' docstrings, which the page joins to
  `Redstone.Library` where the core documents `Redstone.NoFeedthrough`. The pin bump that follows the core's export audit
  (D-226) drops the joining and the check that pins it.
- **Names the export audit may change** (the core's `pending.md` bullet
  "The exported-name audit"): `descriptor` and a diagnostic's `kind`. A
  rename reaches the schema, the fixtures and the page.
- **Format changes still open.** Each is ruled in the core first, and an
  added field is a minor bump of the format (the core's D-483).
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
  the nearest layer and place. elkjs 0.12.0 ignores the first of the two
  (`increments/20261202_cycle_breaking/notes_cycle_breaking.md`), and the
  second is unprobed. Hand arrangement saved beside
  the code stays refused (I-009).
- **Folding a parameter's derived rows** (the pin bump to `c200f37`,
  finding 1). A transfer function lists five `realization` rows computed
  from its `num` and `den`, and a `Discretized` over one lists seven rows
  in all. The pane could fold the rows under one dotted name. A look
  decision for a pass with the user.
- **Hints** (the keyboard session of 2026-11-25). Vimium's `f`, kept
  free: a label on every clickable thing, typed to press it. Wires, port
  squares and the legend's lines have no keyboard path, and on a build no
  key sets the legend's focus.
- **A difference of two builds on the diagram**, deferred and not refused.
- **A general view of what feeds an output instantaneously**, deferred and
  not refused. The presumed edges of §2.5 come from the wiring. This view
  needs dependence maps, which only the tracing of a failed loop produces
  today, or a tracer activation (the core's §9.4) run on request.
- **A standalone HTML export**, deferred whole. One `.html` file would hold
  the page and one descriptor, to open by a double-click and read offline.
  Vite's single-file plugin emits the page as one file, a new function
  inserts the descriptor's text in a `<script type="application/json">`,
  and the loader gains a source beside drop, pick, push and example. It
  costs a second build, about 1.5 MB a file and a third public function.
  Sharing works in two steps today, `write_descriptor` and a drop on the
  hosted copy (§8.2), so this waits for a user who asks for a file to mail.
- **Faults found while the spec was written**, on 2026-12-29. The user ruled
  that they are a task of their own. An item that cites
  a section is stated there as the page behaves, so its fix changes the spec
  too.
  - A port's hover title gives `u` and not its path, and a wire's writes
    `motor speed` for `motor/speed` (§3.9).
  - A double-click on an ancestor's tree row selects the child on the path for
    the root alone (§5.3).
  - An output of a closed assembly has a filled square even where a stage 1
    output feeds it (§3.3), and a filled square elsewhere means stage 2.
  - A search dims a level that has no hit, and the status bar gives no reason
    (§3.14). The rule was that a level on which nothing lights does not dim, as
    the three focuses follow.
  - `write_descriptor(path, root)` opens the file before it builds, so an
    interrupted build leaves the old file empty
    (`src/RedstoneInspector.jl`).
  - On a connected tab that shows a dropped file, a click on a source location
    does nothing. The page asks the server, which refuses a file that nobody
    pushed (`App.svelte`, `editor`). Read in the code, not reproduced.
  - With `face:` alone in the search field the tree goes blank, with neither
    the outline nor a result (`Search.svelte`, `listing`).
  - The note of a lost level (§5.14) stays when a selection shows another
    level. It is false where the path still exists and became a primitive.
  - A push of a failure without a structure, such as a wiring mistake, drops the
    open level, the views, the expansion, the selection and the route, and the
    push that corrects it opens at the root (§5.14). This works against what
    that section is for.
  - On a failure without a structure the root inputs tab reads "No root
    inputs.", which the page cannot know. `Q` and `E` lose the focus there, and
    `/` then Escape leaves it in the search field.
  - The page never shows a failure's `policy`, so a reader cannot tell whether
    the list of diagnostics is complete.
  - `Copy` at the root copies an empty text, where the path reads `/`
    (`Detail.svelte`).
  - The help page's line on the root input's tag names the "claim badge" of
    stage 2. Its line on dimming leaves out the legend's line, and its line on
    a wire says gray, which holds in tier mode alone (`lib/help.ts`).
  - The README says that a local process "could read your files anyway", which
    is false of another user of the machine. §7.8 does not say it.
