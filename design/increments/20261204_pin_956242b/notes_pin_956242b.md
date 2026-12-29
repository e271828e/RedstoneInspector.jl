# The pin to the core's `956242b`, notes

The pin moves from the core's `ecf2bb7` to
`956242b2d12f800ebadf4b2b721bcee5ac670ec5`, the core's GitHub master on
2026-12-04. Its last commit to `src/` or `examples/` is `6444fab5`, whose
CI and Examples workflows are green; the commits after it touch `design/`
and `docs/` alone. It meets the core's `pending.md` bullet "The inspector
takes the descriptor's format 3.0", which stays in the core's list until
the user retires it there.

The coordinator ran the unit on 2026-12-04. The user ruled the plan in the
session, then left, asking for the findings and the rulings made while
away to be recorded here. The work ran in the main tree, no worktree.

## What the core changed that reaches the page

- **Format 3.0** (D-500, §8.2, §13.9). A primitive's input face carries
  `no_feedthrough`, true when a `NoFeedthrough` mark withholds it from
  `y_feedthrough`. The schema types it `PrimitiveInputFace`; an output face
  stays `PrimitiveFace` and admits no such field.
- **The kind marker** (D-507). Only an `SArray` the leaf walk opens reads
  `vector`. A static array that is no `SArray`, a `FieldVector` subtype
  among them, takes the struct test like any struct: an isbits one is a
  struct by its fields, any other opaque. No fixture holds one.
- **Named ports** (D-504). A junction's inputs and an unpack's outputs
  take names: `tracker`'s packs read `V, γ, θ, q, h` where they read
  `in1…in5`, its unpack `δe, δt` where it read `out1, out2`. A `Pack`'s
  signature carries the tuple of names in place of the count.
- **The tutorial's model.** `selection` lost `command_δe` and `command_δt`,
  two `UnitDelay`s, with its outputs `δe_prev` and `δt_prev`; the track
  inputs take `selection/δe` and `δt`. The controllers mark `saturation`,
  `engaged` and `v`, the LQR also `z`. `flight_modes` falls from 35
  primitives to 33, `approach_deployment` from 27 to 25.
- **The cycle's message** names the mark as a remedy. No check pins it.

## Rulings

The user's, made in the session before the work, each on the
coordinator's recommendation.

1. **The derivation skips a marked face**, as the core's
   `feedthrough_faces` drops it: `if (f.no_feedthrough) continue;` in
   `feedthrough.ts`, with tests that the marked faces take no edge.
2. **The major moves to 3**: the loader's and the protocol's tests, the
   header, frame and live checks, `PROTOCOL.md`'s example hello. The
   refused older file is now a 2.0 one, "the format before the core's
   D-500", and the newer one 4.0.
3. **The tests' hand-built input faces take `no_feedthrough: false`.**
   `resolve.ts`'s `faceInfo` keeps its type, since an input face is
   assignable to `PrimitiveFace`.
4. **The tests pinned on the old model take the new values from oracles
   over the fixtures**, never from the page's output: each oracle first
   reproduces the old pin on the old fixture, then reads the new one.
5. **The records follow**: `descriptor_design.md` answers 4, 6 and 8,
   `deployment_overlay.md` answer 2, `MAP.md`'s `feedthrough.ts` row,
   `pending.md`, the roadmap.
6. **The detail pane shows the mark, as its own step after the bump.** A
   marked input's stage cell reads `no feedthrough`, titled; its facts
   line reads `no feedthrough · not pinned`; an unmarked input shows
   nothing, its edges being presumed. The canvas and the order tab stay
   out, filed in `pending.md` as "The `NoFeedthrough` mark beyond the
   detail pane".
7. **The help page's "direct feedthrough" row** reads "Simulink marks each
   input that feeds through; Redstone marks the output by its stage, and
   an input no output stage reads with `NoFeedthrough`", where it read
   "Simulink marks the input port; Redstone marks the output".
8. **The closing is a roadmap entry and one cold review of the updated
   tests**, the place a slip could hide. The core's `pending.md` bullet is
   the core's to retire.

The coordinator's, made while the user was away.

9. **The `in1` queries become queries on the new names**, each checked on
   the search oracle first: the table's `face:in1` (0 nodes, 4 faces)
   becomes `face:h` (0, 18); the type label's `type:pack face:in1` becomes
   `type:pack face:y`, the same four packs; its long form
   `type:library.pack face:in2` becomes `type:library.pack face:h`, three
   packs; `path:x_pack in1` becomes `path:x_pack γ`. In the browser,
   `face:in1` becomes `face:z`, the LQR's `z` and `z_ref`, which keeps
   the check's shape: no node group, `tracker` the one closed assembly
   beneath. The type-hit check takes `face:γ`.
10. **Where a pin named a removed element, the check keeps its intent on
    another.** `selection`'s step 0 came from `command_δt`; it now comes
    from `q_ctl`'s wire into `select_δe|in|CASCADE`, which the rates test
    pins. The narrow-pane check's path wider than its line was
    `vehicle/selection/command_δe`; it is `vehicle/actuators/δe_limiter`,
    the same 28 characters. The test titles that counted the old model
    were rewritten to the new counts.
11. **The two browser checks that refuse a 1.0 file stay**
    (`state.spec.ts`, `landing.spec.ts`): the page still refuses it, and
    the 2.0 refusal is pinned in `header.spec.ts` and `live.spec.ts`.
12. **The four new dead links are recorded, not fixed** (finding 2).
    `pending.md`'s item on the bare link's joining owns the fix, at the
    pin bump after the core's export audit.

## Findings

1. **The mark removes 11 edges from `flight_modes` and 2 from
   `library`.** Of `flight_modes`' 16 marked faces, 11 are fed by a
   stage-2 output and 5 by a stage-1 port, which adds no edge anyway
   (`probes/marked_feeds.py`). Two of the 11 matter most:
   `select_δe/y → q_ctl/v` and `select_δt/y → V_ctl/v`, each fed by the
   selector the controller's output drives. Without the skip the page
   would draw both as feedthrough edges closing a loop the core does not
   have, the case the tutorial's dropped delays rely on. With the skip
   the page's edges equal the core's `_feedthrough` on every model the
   script builds, in order (`probes/core_edges.jl`).
2. **Four dead links.** The controllers' docstrings, `PID`,
   `DiscretePID`, `LQRTracker` and `DiscreteLQRTracker`, each gained a
   bare `[`NoFeedthrough`](@ref)`. The page joins a bare link to the
   type's module, `Redstone.Library.NoFeedthrough`, where the core
   documents `Redstone.NoFeedthrough`. `library` now sends 8 of its 105
   bare links to a dead anchor, where it sent 4 of 101.
3. **`selection` ticks on one clock.** With the delays gone its only
   discrete primitive is `latch`, at D 20: in rate mode the assembly takes
   step 2 and the pill `1 clock`, where it was gray with `2 clocks`.
4. **The Julia tests pass unchanged** at the new pin, 131 of 131. The
   server and the driver read no face field.

## The oracles

In `probes/`, each run as its header says:

- `core_edges.jl`, the core's own `_feedthrough` on each model the
  fixture script builds, its output `core_edges.txt`;
- `stage2.py`, the order tab's groups, positions, badges and edges per
  row, the edges from `core_edges.txt`;
- `marked_feeds.py`, each marked face's terminal producer and its stage;
- `lit.py`, what a legend line lights on a level;
- `clocks.py`, each assembly's primitives by triple;
- `search.py`, the search's hits by `workspace.md` answer 5's rules;
- `refs.py`, a fixture's docstring links by class;
- `shape.py` and `marks.py`, the diff of two fixtures' nodes and wires,
  and the marked faces per fixture.

The previous pin's `oracle.py` and `route.py` and the inline copies'
`drawrows.mjs` were rerun from their folders. Every oracle reproduced
the old pins on the old fixtures before giving the new values.

## The mutant

With the skip removed from `feedthrough.ts`, 9 unit tests go red: the
three edge counts, the two "none into its marked faces" tests, the loop
test, the order tab's two edge tests, and the model's edge count. The
coordinator's run counted 8 over two files; the cold review's, over
`src/lib` whole, found the ninth in `model.test.ts`.

## The gate

At the bump's commit, on the new manifest: 906 unit tests, three of them
new; `npm run check` clean; 855 browser checks passed and 4 skipped over
Chromium and Firefox; 2 checks in `npm run live`; 131 Julia tests. The
fixture script run again changes no byte of the fixtures or the schema.

## The detail pane's mark

Ruling 6, landed as its own commit after the bump's `838c796`.
`detail.ts`'s `FaceFacts` gains `noFeedthrough`, set on a primitive input
whose face carries the mark, and `NO_FEEDTHROUGH_TITLE`; `resolve.ts`'s
`faceInfo` returns an input face's type with its mark. `Detail.svelte`
writes the cell and the facts line, and its stacked rows' `stage `
prefix skips the marked cell. The column's head is titled "an output's
stage, or an input's NoFeedthrough mark". `workspace.md` answer 4 and
`MAP.md` record it.

- **The tests.** A unit test on `cascade/h_ctl`: `saturation`, `engaged`
  and `v` flagged, `r`, `y` and the outputs not, nor the port of an
  unmarked input or `cascade`'s own faces. A browser check at 600 and at
  240 px: the three cells' text, class and title, no prefix on them, the
  output `u`'s prefix only where the rows stack, no sideways scroll, and
  the facts line of `v` and of `y`.
- **The mutants.** The flag dropped: the unit test and both widths red.
  The prefix's exception dropped: the 240 px check red, the 600 px one
  green, as it should be. The facts line's word dropped: both widths red.
- **A look item for the user's pass.** In the stacked rows under 420 px,
  "no feedthrough" is wider than a face's name and shares its grid
  column, so on a marked row the kind phrase sits further right. Recorded
  on `pending.md`'s item for the mark beyond the pane, not restyled.
- **The gate.** 907 unit tests, `npm run check` clean, 859 browser checks
  passed and 4 skipped over both browsers, 2 checks in `npm run live`.

## CI

The push's run went red on one Chromium check, `overlay.spec.ts`'s
"tracker's route pill meets its order badge", which passed locally. The
check probed the point midway between the pill's left edge and the
badge's right one, which lies in their overlap only while the badge ends
inside the pill. Tracker's badge now reads "6, 10, 12–13, 15, 17, 21",
and locally the pill, 787.5 to 811.7 px, sat wholly inside the badge's
span, 752.8 to 832.1, the probe at 809.8 two pixels from the pill's edge;
Linux's fonts pushed it past. The check now probes the overlap's middle,
as it already did for the height. The page is unchanged.

## The release

The user reviewed the rulings, the findings and the cold review's fixes,
and asked for the push, a release and the core's bullet retired, on
2026-12-04. Until a release the hosted page read 2.0 and refused every
file the core writes, and so did a live session: without the
`bundle_dir` preference, `inspect` serves the installed bundle, which
`Artifacts.toml` pinned at v0.1.4. The Julia tests greet with the core's
own major, and `npm run live` serves the checkout's `dist/`, so neither
could catch it.

- The push of `1e138c2` ran red on one check, the section "CI" above; the
  fix's `0273430` ran green, its screenshots looked at.
- v0.1.5, `c40a05f`, released: every job green, the Release published
  with its bundle, the bot's `Artifacts.toml` at `fe8cb02`, Pages
  deployed.
- The hosted page, in Chromium and Firefox: the README's three example
  links each loaded and reloaded three times, `autopilot_deployment` at
  the root and at `cascade`, `failure_cycle`; `flight_modes` dropped,
  33 primitives, 9 assemblies, 124 wires; the help page's about reading
  inspector 0.1.5, format major 3; no page error.
- The core's `pending.md` bullet "The inspector takes the descriptor's
  format 3.0" is retired in the core's repo.

## The cold review

One high-tier agent reviewed `838c796` cold, read-only, its probes
outside the tree, rereading every changed expected value from the
fixtures with readers of its own that first reproduced the old pins. It
found no wrong value and no wrong page logic: every number, name and
replacement query of rulings 9 and 10 holds, the page's edges equal the
core's on all eleven models, and no test was dropped. Its seven findings,
each checked at its source and fixed in one commit:

1. The mutant reddens 9 tests, not 8: the model's edge count was missed.
   Fixed above.
2. `timing.spec.ts`'s comment still read "8, 5 and 7 primitives". Now 6.
3. `descriptor_design.md` answer 6 labelled the `vector` row "stored as
   one value", which reads as the opaque case, and called every other
   static array a struct. The row now reads "`T <: SArray` the leaf walk
   opens", as §13.9 has it, and a static array that is no `SArray` takes
   the struct test like any struct. The notes and the roadmap follow.
4. Answer 6 did not say that a `NoFeedthrough` entry unwraps first. It
   does now.
5. Answer 8's amendment said every input of a component with a stage 2
   took an edge; only one fed by a stage-2 port did.
6. The release note named the hosted page alone; a live session refuses
   every push too (above). The roadmap entry says so.
7. `rules.md`'s trap "Under from marks, not node hits" cited `face:in1`,
   which now finds nothing, and its count was already off at the parent.
   It cites `face:z`, the browser check's query: 1 under, `tracker`, and
   none in the table.

## The mark's landing

Moved from the roadmap on 2026-12-29. The `NoFeedthrough` mark in the detail
pane landed on 2026-12-04 at `8ffb060`, and v0.1.5 released it.
