# The pin to the core's `8f25b20`, notes

The pin moves from the core's `ecae8cb9` to
`8f25b20a883b1bb92c9675a5e5146003a91bc3fb`, the core's GitHub master on
2026-12-02. Its `src/` and `examples/` equal those of `75aa0c9f`, whose
five workflows are green; the three commits after it touch `design/`
alone. The arc holds the core's D-493: the descriptor's `cycle` carries
`members` and `wires` alone, and the format stands at 2.0
(`Redstone.jl/design/spec.md` §13.8 and §13.9). It meets the work order's
first bullet of `../../pending.md`, "The core's format 2.0, at the next
pin bump", and the unordered item "The fixture script at the next pin
bump".

The coordinator runs the unit from 2026-12-02, the user reachable. One
high-tier agent prototypes it in the worktree
`~/.julia/dev/RedstoneInspector.jl-worktrees/pin_8f25b20`, branch
`pin-8f25b20`, from `f52bba2`. The prototype is the implementation, so
this file is the record and there is no brief.

## Rulings

The user's, made in the session before the build.

1. **The fixtures `closed_loop` and `closed_loop_deployment` are rebuilt
   on `flight_modes(solution, linearization)` and take its name**, and
   the tests that name them move with them. `closed_loop` left the core's
   examples in `847a50ae`. The tests use it for its role, the examples'
   largest model, with nested levels, continuous and discrete parts,
   fan-outs and feedback, and a deployment for the timing tab, and
   `flight_modes` is its successor in that role, a model a user can
   build. Rejected: building the old model in the fixture script, as
   `descent` is (`deployment_overlay.md` answer 16), which kept every pin
   on a model no user can build; and keeping the name `closed_loop` on
   the new model, which left every record citing it on the wrong model.

The user's, made on the prototype's readings, each on the coordinator's
recommendation.

2. **`aircraft` is built in the fixture script**, beside `descent`: a
   `Group` around `RedstoneExamples.Longitudinal()` with the inputs `δe`
   and `δt`, written with no name. It is the only fixture with no name
   and a `Group` root, which the label, push, level-facts, tree, level,
   outline and draw checks use, and a user writes it in two lines.
   Rejected: the bare `Longitudinal()` the tutorial now starts from, which
   moved those checks to `descent` or onto a primitive root that
   `primitive` already covers.
3. **`failure_dead` is dropped**, with `Piecewise` in `scripts/synthetic.jl`.
   Its chord and members checks go with D-493, and its chain, overlay,
   tree-mark and target checks repeat those on `failure_cycle`.
4. **`flight_modes_deployment` takes `Δt_frame = 1//400, Δt_base =
   1//200`**, the tutorial's deployment and the core examples'
   `loop_deployment`.
5. **The loader's checks for a file missing `grid`, `schedule` or
   `timing.D` are retired**, with `loader.ts`'s comment that an older
   core's file "says 1.0 too". Only a 1.0 file lacks them, and the major
   check refuses it first.
6. **The citations of `closed_loop` that record a past finding stay as
   history**: the traps of `../../rules.md`, the comment at
   `frontend/src/lib/level.ts:127`, the hand-written boxes of
   `navigate.test.ts`, and the *Why*, *Rejected* and to-check paragraphs
   of `deployment_overlay.md`.
7. **A deployment fixture pins the base grid's first line where
   `Δt_base` is finer than the coarsest admissible**, "Δt_base: 1/100 s,
   coarsest admissible: 1/50 s" in `closed_loop_deployment`'s form, which
   no fixture held after the swap. The build's form stays on
   `failure_cycle`; a deployment draws it by another path. The model is
   one of `scripts/synthetic.jl`'s, deployed at half its coarsest base.
8. **A port with three or more wires is pinned where one exists**, at any
   level of any fixture, since `mode`'s three-wire trunk at the root left
   with `closed_loop` and a third wire adds a junction point. If none
   exists, the case stays unpinned and the record says so.
9. **A chart row of many swatches stays unpinned.** `library_deployment`'s
   two-swatch row takes the same path as ten.
10. **The mutants on the re-derived unit-test pins are the cold review's**,
    which reverts each change on a scratch copy in any case.

The user's, made on the finisher's report, each on the coordinator's
recommendation.

11. **The records that describe the retired check are amended** with
    dated notes: `deployment_overlay.md` answer 2, which the major check
    alone now rules, and `workspace.md` answer 10's clause on a file from
    an older core. An answer's text states the rule as it stands.
    `roadmap.md`'s mention of increment 10's refusal is history and stays.
12. **The fixture of ruling 7 is a small model of its own in
    `scripts/synthetic.jl`**, one discrete component at `Absolute(1//50)`
    deployed at `Δt_base = 1//100`, with `Δt_frame = 1//100` since the
    core refuses a deployment with no frame period. The finisher's `large` at half its
    coarsest base showed the line, but weighed 447 KB and re-drew eleven
    levels that pin nothing new. `deployment_overlay.md` answer 16's table
    gains its row.
13. **Ruling 8 holds on `cascade`'s input pin `engaged`**, four wires, in
    `wires.spec.ts` where `mode`'s trunk was pinned. The earlier readings
    that no port had three wires looked at `flight_modes`' root alone.
    `h_ref`'s one-dot check, a stand-in the e2e agent added and never a
    `closed_loop` pin, stays out.
14. **The finisher's edits beyond the rulings stay**: `loader.ts`'s header
    comment, `wires.spec.ts`'s `rootWires` made `levelWires` to reach a
    port below the root, and its doc comment moved onto it.

## Who built it

Four high-tier agents in the one worktree, none of whom committed. The
prototyper took the pin, the fixture script, the format and the page's
removals, re-derived the unit tests and stopped at its context limit
before the browser checks. An agent it launched re-derived the browser
checks. A finisher applied rulings 5, 7 and 8, and a fourth agent
rulings 11 and 12. Their reports, condensed by the coordinator, are in
`reports/` here: `prototyper_report.md`, `e2e_report.md`,
`finisher_report.md` and `last_changes_report.md`.

## The shape built

The worktree's diff against `f52bba2`, 106 files, landed unchanged as two
commits, the docs commit `b81d1bc` and the code commit `ec442a9`; the
worktree's files equal `ec442a9`'s.

The docs commit, `design/` alone:

- `visual_grammar.md` answer 8: the dead hop's chord and cross leave the
  overlay.
- `glossary.md`: the entry "Chord" goes, and the Cycle section's entry
  follows D-493.
- `failure_descriptor.md` answers 2 and 4: the `cycle` holds `members`
  and `wires` alone, and the drawer's loop row has no tracing modes.
- `deployment_overlay.md` answer 2 (ruling 11) and answer 16: the table's
  `closed_loop_deployment` row becomes `flight_modes_deployment`'s, the
  keyword bullet follows ruling 4, and `fine_base_deployment` joins
  (ruling 12), eleven deployments in the title and ten joining in the
  lead.
- `workspace.md` answer 10 (ruling 11).

The code commit, the rest:

- The pin: both `[sources]` entries at `8f25b20a`.
- `scripts/fixtures.jl`: `aircraft` built in the script (ruling 2); the
  trim and linearization on the qualified `RedstoneExamples.Longitudinal()`;
  `flight_modes` and `flight_modes_deployment` written (rulings 1 and 4);
  `failure_dead` no longer written (ruling 3); `fine_base_deployment`
  written (ruling 12).
- `scripts/synthetic.jl`: `Piecewise` and `failure_dead` out;
  `fine_base()`, a `Group` around one `ZOH` keyed at `Absolute(1//50)`,
  last in the module so no other fixture's locations move.
- `frontend/fixtures/`: `closed_loop`, `closed_loop_deployment` and
  `failure_dead` deleted; `flight_modes`, `flight_modes_deployment` and
  `fine_base_deployment` new; the rest regenerated, and the schema's copy.
- `frontend/src/lib/diagnostics.ts`: no `Chord`, no read of `dead`;
  `LoopFacts.members` is `string[]`.
- `Canvas.svelte`, `size.ts`, `Help.svelte`, `help.ts`: the chord and its
  cross out; the legend holds fifteen terms.
- `Drawer.svelte`: a member is a plain `span.member[data-path]`, with no
  `data-mode` and no "presumed" mark.
- `loader.ts`: the checks by structure out (ruling 5), with their helpers
  and comments. `MAJOR` comes from the schema's copy through the build
  define, so no constant was edited.
- `src/RedstoneInspector.jl`'s docstring and `README.md`: the example
  names `flight_modes`.
- `frontend/MAP.md`: the chord's rows, the members' contract, the
  legend's count and the loader's row follow the code.
- The tests: 24 unit-test files and 32 browser-check files.

## The fixtures' difference

Compared as values against `f52bba2`:

- Every file: the major is 2, and the `Group` docstring changed.
- `failure_cycle`, `failure_nested`, `failure_user_types`: the `cycle`
  loses `classification`, `dead` and `traced`, and the message names
  every exit (D-493).
- `library`, `library_deployment`: the docstrings of `PID`,
  `DiscretePID`, `LQRTracker` and `DiscreteLQRTracker` changed.
- Line numbers in `synthetic.jl` move by −14 in nine fixtures, with
  `Piecewise` gone.
- `autopilot_deployment`, `approach_deployment`: the INS gains `γ_meas`
  and `γ_noise`, `sensing` gains a `γ` input and a `γ_meas` output, a
  `Measurement`'s input is `truth` where it was `signal`, and the lines
  of `longitudinal.jl` moved.
- `aircraft`: the major and the docstring alone.
- `flight_modes`, new: 44 nodes, 9 assemblies, depth 2, five root inputs
  with `mode` of the enum `FlightMode`, 32 feedthrough edges, 35
  primitives.
- `flight_modes_deployment`, new: 20 schedule rows on D 1, 4 and 20, a
  hyperperiod of 20, two frames per base tick, one anchor.
- `fine_base_deployment`, new, 8,263 bytes: one anchor, one row, `hold`
  at D 2 and Φ 0; the grid's pool one entry with factor 1, `admissible`
  1/50.

## The gate

On the final tree: Julia 131 of 131; the fixture script run twice, every
fixture and the schema byte-identical between runs; `npm test` 877 of 877
in 31 files; `npm run check` 0 errors, 0 warnings; `npm run build` ok;
`npm run e2e` 431 passed in Chromium and 424 passed with 4 skipped in
Firefox, none failed; `npm run live` 2 passed. The same counts on the real
tree before `ec442a9`, its `Manifest.toml` deleted and instantiated
again, and the drift line empty after it. The drawer check "large:
with the drawer focused, z with j k" failed once in one partial run and
passed in every full run after.

## What the pins rest on

The re-derived values come from sources independent of the modules:

- `probes/core_facts.jl`: the core's `show` and feedthrough on
  `flight_modes` (32 edges, 35 components, stage groups of 18 and 22, the
  chart rows of 8, 5 and 7 primitives).
- `probes/oracle.py`: a wiring oracle that first reproduces every old
  `closed_loop` pin.
- `probes/levels.py`, `probes/route.py`: a per-level count oracle, checked first on
  every old fixture against the old draw table, and a terminal-consumer
  oracle.
- `probes/fanout3.py`: the ports with three or more wires, checked first
  on `closed_loop`'s `mode`.
- `probes/b_fine.ts`: the base grid's first line through the module,
  run by `probes/run.sh <probe> <frontend>`.

Where `closed_loop`'s pins went:

| pin on `closed_loop` | on the new fixtures |
|---|---|
| `tracker` first under ELK's cycle breaking | holds: `tracker/lqr` right of its six feeders and left of `u_unpack` |
| `δ` in the download's UTF-8 check | holds through `δe_pilot`, and `live.spec` asserts the text holds it |
| `h_ref` pinned by tier | holds, and `V_ref` too |
| the timing tab's ten swatches | three rows of one swatch; the two-swatch row on `library_deployment`; many swatches unpinned (ruling 9) |
| steps past the eighth, `#9` and `#10` | `large`'s `b022` and `b024` |
| the grid's "every factor 1, no sentence" | `large`, `anchored_continuous_deployment` |
| the deployment's first grid line with a finer base | `fine_base_deployment` (rulings 7 and 12) |
| `mode`'s three-wire trunk | `cascade`'s input pin `engaged`, four wires (ruling 13) |
| `mode`'s fan-out of seven | `selection/cascade_engaged/y`, 4 consumers over 3 levels |
| a route across levels from `plant` | `sensing/air_data/h_meas/y`, 3 consumers over 5 levels |
| an own-anchor primitive with no scope row | `failure_nested`'s `ctl/pi` |
| the root's crossings, the root inputs' order | never pinned; about 113 crossings on `flight_modes`' root, unvalidated |

The mutants, each on a scratch copy restored from a saved one, each red:

| property | mutant |
|---|---|
| the order badges' ranges | `analysis.ts`'s `ranges` printing a run of two as "a, b" |
| steps past the eighth | `Canvas.svelte`'s extra class at `> STEPS` |
| `tracker/lqr`'s place | `level.ts` cycle breaking at `MODEL_ORDER` |
| the members' plain row | `Drawer.svelte`'s member given `data-mode` |
| the chart's three rows | `timing.ts`'s `chartRows` keyed by Φ alone |
| the D 4 line's lit wires | `rates.ts`'s `wireTriple` dropping `γ`'s producer |
| a route's level count | `routes.ts` counting one level short |
| the Order tab's positions | `Order.svelte`'s position plus one |
| `ctl/pi`'s frames | `timing.ts`'s `framesOf` always adding the scope row |
| the finer base's first line | `coarsestLine` printing the admissible tick as `Δt_base` where no pool factor exceeds 1; the unit suite stays green, so this pin alone holds it |
| the four-wire trunk | `layout.ts`'s junctions kept only for many-point edges; drawn twice; moved 3 px |

The re-derived unit-test pins ran no mutants (ruling 10).

## Bookkeeping

- `../../pending.md`: the work order's first bullet and the unordered
  item "The fixture script at the next pin bump" retire at the close.
- `../../roadmap.md`: an entry for the bump at the close.
- The probes the record cites are in `probes/` here, their paths as
  arguments.

## Out of scope

- The release, which follows the push on the user's word.
- The hosted example that the core's chapter 5 links shows `sensing`
  without `γ` until that release.
- The citations of `closed_loop` kept as history (ruling 6).
- The root's crossings on `flight_modes`, which no check pins.
- A chart row of many swatches (ruling 9).

## The cold review's charter

An independent high-tier agent over the two commits, with an open mind
and "empty is acceptable", probes outside the tree. It runs the gate on
the Julia floor `Project.toml` declares, and the fixture script with the
drift line, which prints nothing once the commits land. It probes:

- that no reader of `classification`, `dead`, `traced`, `DeadHop` or
  `TracedMember` is left in `frontend/`, `src/`, `scripts/` or `test/`;
- that a 1.0 file and a 3.0 file are refused in words, and a 2.1 file
  loads with its note;
- that each replacement in the table above checks the property the old
  pin checked, reading the old check at `f52bba2`;
- the mutants of the re-derived unit-test pins (ruling 10), a survivor
  being a missing test or an acceptable survivor named with its reason;
- the oracles against the fixtures, and a third reading of its own from
  the records where an oracle and a module could share a slip;
- the amended answers against `../../rules.md`'s "Amending a record";
- the CI run's screenshots, `diagnostics.png` without the chord and the
  members' modes, `hero.png` with `sensing`'s `γ`.

## The review's record

The cold review at `89a0eab`, by an independent high-tier agent in
`~/.julia/dev/RedstoneInspector.jl-worktrees/pin_8f25b20_review`, found
no defect in the page's or the scripts' behaviour. It ran the gate on the
Julia floor, 1.13.3, with the counts of "The gate", and twenty mutants,
each red but one. It found every replacement in "Where `closed_loop`'s
pins went" checking the old property or a stronger one, and its own
readings of the routes, the wire classes, the search counts and the
chart rows agreeing with the tests. Its findings, each adjudicated by the
coordinator and approved by the user:

- **A, a lost pin.** `clocksBeneath` keyed by D alone survived the suite;
  at `f52bba2` two `closed_loop` tests caught it, and `flight_modes` has
  one anchor. No assembly below a root has clocks sharing a D, so a unit
  test pins the count at the roots of `anchors`, `timing` and
  `events_deployment`, and `events_deployment`'s root as mixed.
- **B.** `Help.svelte` kept `--error` and `--dash`, read only by the
  retired chord and cross samples; dropped.
- **C.** `frontend/PROTOCOL.md`'s hello example said major 1; now 2.
- **D, records.** `build_release.md` answer 3 named the fixtures and
  constructors of before; amended, its opening sentence restated and
  "sixteen in all" dropped, since the roster holds thirty files and the
  answer never listed the later ones. `initial_design.md` answer 9 drops
  "with dead hops marked". Two new notes rewrapped.
  `descriptor_design.md` answer 1's `major: 1` example stays as history.
  This record's `coarsestLine` row names the mutant's condition.

The fixer landed them as `23f4aab`, with the gate on it: Julia 131,
`npm test` 878, `npm run check` 0 errors, `npm run e2e` 855 passed and
4 skipped, `npm run live` 2, the drift line empty. The reviewer's delta
check of `89a0eab..23f4aab` verified each fix, m05 red on the new test
alone, and judged the restated sentence and the dropped count of answer 3
right. Its one note: answer 3 does not say that the deployments' roster
is `deployment_overlay.md` answer 16's, a gap older than this unit. The
user had it closed: answer 3 now points there for the rest of the
roster, the fifteen fixtures it does not name, each of which answer 16
holds.

The reports, condensed: `reports/review_report.md` and
`reports/fixer_report.md`.

## The close

- The user diff-checked the arc and pushed master on 2026-12-02,
  `450b95e..4405783`, the version still 0.1.3, so the run released
  nothing.
- The work order's first bullet and the unordered item "The fixture
  script at the next pin bump" retired from `../../pending.md`, and
  `../../roadmap.md` took the entry.
- The scratch is cleared. The prototype's worktree matched `ec442a9` and
  the review's stood clean at `23f4aab`; both went by `git worktree
  remove`, with the branches `pin-8f25b20` and `pin-8f25b20-review`. The
  notes folders went by path, after their reports moved into `reports/`
  and the probes the record cites into `probes/`.
- CI's run on `4405783` failed one browser check on Linux alone,
  `zoom.spec.ts`'s "flight_modes's actuators: the icons drop with the
  display names". The `-` key's factor of 1.25 is wider than the gap
  between the face names' floor and the display names', so whether a
  press stops between them depends on the fit, and CI's fonts gave
  `actuators` a fit from which one press passed both floors. Probed at
  six viewport widths, the old helper failed at two. The helper now zooms
  with the wheel in 40 px notches, a factor of about 1.06, and both checks
  keep their assertions. The mutant hiding the icons at the face names'
  floor turns the check red. `../../rules.md` took the trap.
- On the user's word v0.1.4 was released on 2026-12-02: `baf4465` bumped
  the version, the run published the Release and deployed Pages, and the
  bot's `e761186` bound the bundle in `Artifacts.toml`. The hosted bundle
  reads format 2.0, and its examples `failure_cycle` and
  `autopilot_deployment` are at major 2, the latter with `sensing`'s `γ`.
  The user's look at the root of `flight_modes` filed "Cycle breaking that
  counts block pairs, not wires" in `../../pending.md`.
