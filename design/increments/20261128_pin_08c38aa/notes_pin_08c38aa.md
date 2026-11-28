# The pin to the core's `08c38aa`, and `autopilot_deployment`, notes

The second of increment 11's two bumps
(`../inspector_11_release/notes_inspector_11.md`, ruling 6), and after it
C4's fixture. The pin moves from the core's `318859d` to
`08c38aa1c1745c3bb95d0a78d6a5d3cab2481322`. That commit lands the
tutorial's increment 1b, the example's rates and sensing reworked
(`Redstone.jl/design/increments/20261127_tutorial_rates/notes_tutorial_rates.md`),
and one line of the schema's prose that the core corrected at
increment 11's request.

The coordinator of increment 11 ran the unit on 2026-11-28, the user
reachable. One high-tier agent built it in the worktree
`~/.julia/dev/RedstoneInspector.jl-worktrees/pin_c4907c6`, branch
`pin-c4907c6`, from `1eb9c39`, and an independent one reviewed it. The
prototype is the implementation, so this file is the record and there
is no brief. The bump is `ec69b98` and the fixture `762f45c`.

## Rulings

The builder's readings, which the coordinator kept, and the
coordinator's own. All are for the user's review.

1. **The target is `08c38aa`**, the tip of the core's GitHub master,
   ruled mid-run in place of `c4907c6d` (increment 11's C24). Between
   the two the core changed `design/spec.md` and the one line of
   `Diagnostic`'s description, which now names `BundleFieldError` among
   the kinds that write `function`. Since `318859d` nothing else changed
   in `src/`, and in `examples/` four files.
2. **`approach_deployment` keeps its call**, `Δt_frame = 1//200` with no
   `Δt_base`. The base tick then falls to the frame, 1/200 s, which is
   already the tutorial's, so every rate is the tutorial's and the bump
   brings the example's change alone. *Rejected:* the tutorial's
   `loop_deployment`, `(Δt_frame = 1//400, Δt_base = 1//200)`, under
   which the fixture differs in `dt_frame` and `h_max` alone
   (`tools/autopilot_probe.jl`). `autopilot_deployment` now carries the
   two frames in one base tick.
3. **The rate pill's extra is pinned on `closed_loop`.** `rates.test.ts`
   pinned the pill's ninth-rate branch on
   `approach_deployment/vehicle/cascade/h_ctl`, and after 1b that model
   has three rates. The pin moves to `closed_loop`'s
   `actuators/δe_limiter`, which the core's `show` puts at `A₉`, a model
   the rework leaves alone. *Rejected:* `large`, or an inline copy.
4. **The fixture's row goes in `deployment_overlay.md` answer 16**, the
   record of which deployment shows what, with dated notes for
   `approach_deployment`'s row and the new one. *Rejected:*
   `build_release.md` answer 3's roster, stale since increment 10.
5. **The three rates at `cascade` are a committed browser check**, in
   `e2e/colors.spec.ts`, since the README's second picture rests on
   them. It saves `colors.autopilot_deployment__cascade.png`.
6. **The fixture's deployment is the tutorial's**, `Δt_frame = 1//400`
   and `Δt_base = 1//200`, from the core's
   `examples/test/test_longitudinal.jl:68`, `loop_deployment`, which
   deploys chapters 5 to 8. The core's 1b notes (ruling B1, a base tick
   of 5 ms and a frame of 2.5 ms) and `design/companions/time_quantities.md`
   agree.
7. **The earlier bumps' tools are adapted in place**, each in the commit
   it serves: `oracle.py`, `crosscheck.jl` and their `README.md` in
   `../inspector_10_deployment_overlay/tools/`.

## The shape built

**`ec69b98`, the bump.**

- `Project.toml`, `scripts/Project.toml`: both revisions. The manifest
  differs from the old in the two Redstone entries alone.
- `frontend/fixtures/`: 18 of the 22 regenerated. The 22 held 1,409,625
  bytes and hold 1,425,734. `containers`, `failure_structure`, `primitive` and
  `warning` are unchanged.
- `frontend/schema/descriptor.json`: the core's one line.
- `frontend/src/lib/rates.test.ts`: ruling 3, and `vehicle`'s clocks.
- `frontend/e2e/draw.spec.ts`: `approach_deployment`'s levels.
- `design/deployment_overlay.md`: answer 16's row and its note.
- The tools: ruling 7.

No module of the page, no help text and no line of `frontend/MAP.md`
changed. With the pin and the fixtures alone the checker reported no
error and one unit test failed.

**`762f45c`, the fixture.**

- `scripts/fixtures.jl`: `autopilot` imported, and one `write_fixture`
  of `Deployment(build(autopilot(report.solution)); Δt_frame = 1//400,
  Δt_base = 1//200)`, citing C4 and the core's `loop_deployment`.
- `frontend/fixtures/autopilot_deployment.json`: 93,982 bytes, every
  signature qualified, no absolute path.
- `frontend/src/lib/fixtures.test.ts`: 23 fixtures, 22 structures.
- `frontend/e2e/draw.spec.ts`: the fixture's seven levels.
- `frontend/e2e/colors.spec.ts`: ruling 5's check.
- `design/deployment_overlay.md`: answer 16's new row and its note.
- The tools: ruling 7.

## The fixtures' difference

Compared as values (`../20261127_pin_318859d/tools/valuediff.py`) and in
structure (`tools/structdiff.py`).

- **433 package paths** in a location's `file`, in the hashed folders
  alone, 405 of `Redstone` and 28 of `RedstoneExamples`. In every
  fixture but `approach_deployment` nothing else differs. `closed_loop`
  and its deployment are among them, since the rework leaves that model
  alone.
- **`approach_deployment`**, the one change in structure, from the
  core's `675c1ac8`, the three lines also moved by `b5583dd5`:
  - nodes 25 to 34: `vehicle/sensing`'s `noise` and `altimeter` replaced
    by `imu`, `ins` and `air_data`, with a noise and a measurement
    beneath them for each of `q`, `θ`, `h` and `V`;
  - wires 72 to 92 over all levels, `vehicle`'s 20 to 23;
  - `vehicle/cascade`'s inputs `θ`, `q`, `V` became `θ_meas`, `q_meas`,
    `V_meas`, and `vehicle/sensing` has four faces in and four out;
  - the type `RedstoneExamples.Altimeter` became
    `RedstoneExamples.Measurement`;
  - anchors 11 to 0, rate scopes 0 to 3, the grid's pool 11 to 0, primes
    2 to 0, the grid's `admissible` key gone;
  - schedule rows 11 to 17. `D₀` went from 4 to 1 for `q_ctl`, both
    limiters and both `command_δ*` delays. `θ_ctl` stays at 4, and
    `h_ctl`, `V_ctl` and `latch` at 20. The sensors run at 1, 4 and 20.
  - Unchanged: the one event, the root inputs and their pins, `dt_base`
    and `dt_frame` at 1/200, no warning.
- **The schema copy**: the one line of `08c38aa`.

Every change traces by name to `675c1ac8`, `b5583dd5` or `08c38aa`.

## `autopilot_deployment`

The core's `autopilot(solution)`, chapter 5's loop, at the tutorial's
deployment (ruling 6).

- 19 primitives and 7 assemblies with the root, 26 nodes, 59 wires. The
  root's children are `plant`, `sensing`, `cascade`, `actuators` and
  `engaged`. Two root inputs, `h_ref` and `V_ref`, both pinned by tier.
  No event, warning or diagnostic.
- 14 schedule rows, 3 rate scopes (`sensing/imu`, `/ins`,
  `/air_data`), no anchor but `A₀`, a hyperperiod of 20 base ticks or
  1/10 s. RK4 with `h_max` 1/400, two frames in one base tick.
- Three rates, `D₀` 1, 4 and 20, at 200, 50 and 10 Hz. At `cascade`:
  `q_ctl` at 1/200 s, `θ_ctl` at 1/50 s, `h_ctl` and `V_ctl` at 1/10 s,
  and `free` continuous. Rate mode draws three fills and a legend of
  four lines.

Increment 11's facts described the `autopilot` of `318859d`: 13
primitives, 4 assemblies, 39 wires, eight anchors and five rate colors
for two periods. The rework is what ruling 4 waited for.

## Every changed pin, with its source

1. `rates.test.ts`, the pill's extra: `approach_deployment`'s
   `vehicle/cascade/h_ctl` became `closed_loop`'s
   `actuators/δe_limiter`, both `#9`. The core's `show` gives `A₉`, and
   `rates.test.ts:25` and `colors.spec.ts:126` agree.
2. `rates.test.ts`, `vehicle`'s clocks: 11 became 3. The core's `show`
   says "no anchors, 3 rate scopes".
3. `draw.spec.ts`, `approach_deployment`: `vehicle` from 20 wires to 23,
   `vehicle/sensing` from `(4, 3, 1, 1, 0, 1, 0)` to
   `(11, 8, 4, 4, 3, 0, 0)`, and three new levels. The oracle's
   `draw.txt` at the pin, with the structural reading agreeing.
4. `fixtures.test.ts`: 22 to 23 fixtures and 21 to 22 structures, from
   the script's one new `write_fixture`.
5. `draw.spec.ts`, `autopilot_deployment`'s seven levels, from the
   oracle's `draw.txt`. The root's pinned count adds the two pinned
   root inputs, as the other rows do.
6. `colors.spec.ts`, the new check: the periods from the core's `show`,
   the steps by hand from the palette's order by period on one anchor
   (`visual_grammar.md` answers 6 and 13), the rule `legend.spec.ts`
   pins on `library`.
7. `oracle.py`, answer 16's approach figure: "11 rows on 11 anchors"
   became 17 rows on the base grid alone, three periods and three
   scopes, from the core's `show`.
8. `oracle.py`, a new figure for `autopilot_deployment`, from the
   core's `show`.

## Measurements

| | at `1eb9c39` | at `ec69b98` | at `762f45c` |
|---|---|---|---|
| the Julia gate | 131 passed | 131 passed | 131 passed |
| `npm test` | 793 passed in 31 files | 793 passed in 31 files | 804 passed in 31 files |
| `npm run check` | 0 errors, 410 files | 0 errors, 410 files | 0 errors, 410 files |
| `npm run e2e`, both browsers | 752 passed, 4 skipped | 758 passed, 4 skipped | 774 passed, 4 skipped |
| the drift check | | empty after the commit | empty after the commit |
| the oracle | 616 checks | 621, none failed | 701, none failed |
| the look's reading | 2100 facts | 2151, none disagreeing | 2296 over 23 fixtures, none disagreeing |

With the pin and the fixtures alone, one unit test failed and, by the
oracle, four browser checks would have: `approach_deployment` at
`vehicle` and `vehicle/sensing`, in both browsers.

## What the tests pin

Each mutant ran alone on a scratch copy and was restored from a copy.

- **The bump.** `rates.test.ts` reverted: 1 red. `ratePill` letting a
  ninth rate past its steps, or dropping its pill: the moved assertion
  red. `draw.spec.ts` reverted: 4 red. The oracle's old figure fails at
  the pin.
- **The fixture.** `fixtures.test.ts` reverted: 2 red. The fixture
  built without `Δt_base`: the cascade check red in both browsers, on
  the period's text. `θ_ctl` at `D` 20 in a copy of the fixture: red on
  its step. `cascade`'s wires pinned at 17: red.
- **Survivors, both closed by the review.** The fixture's entry removed
  from the drawing table turned nothing red, since no check tied the
  table to the fixtures (finding 2). The fixture built at `Δt_frame =
  1//200` alone passed the whole gate: it differs in `dt_frame` and
  `h_max` alone, the drift check sees only a committed file that
  disagrees with the script, and the oracle is not part of the gate.

## Findings

1. **The core's CI and Coverage at `08c38aa`** were still queued when
   the builder reported; Examples and Documenter were green. They must
   be green before the push.
2. **No check tied the drawing table to the fixtures.** A fixture with a
   structure could lack a row in `draw.spec.ts` with nothing red. Closed
   by the review's finding 2.
3. **The frame's two-in-one-tick case has a real fixture now.** Only an
   inline copy showed it before (`timing.test.ts:286`), and no test
   read it on the fixture, which is the one fact the fixture shows that
   no other does. Closed by the review's finding 1.
4. **Answer 16's *Why* and *Rejected*** still say `approach` has 19
   components under `vehicle` and reject committing `autopilot`. They
   stay whole by `rules.md`, and the answer's dated note says what
   changed.

## Bookkeeping

- `roadmap.md`: the pin's sentence, at the merge.
- `pending.md` and increment 11's notes: the state of the run and the
  old `autopilot` facts, kept by the coordinator.
- `../20261127_pin_318859d/notes_pin_318859d.md` finding 1: resolved by
  the core's `08c38aa`.

## Out of scope

The core, read only. The captures and the README's pictures, increment
11's step 4. The mechanics' rebase onto these commits.

## The cold review

One independent high-tier agent, over `ec69b98` and `762f45c` with
this record, in a worktree of its own, by
`Redstone.jl/design/rules/increment_rules.md` step 5. It runs the whole
gate, regenerates the fixtures, repeats the comparison with a reading
of its own, checks every changed pin against a source of its own, reads
`autopilot_deployment` against the core's `autopilot` and the
tutorial's deployment, looks for text the rework left stale, and tries
mutants. An empty review is acceptable.

## The review's record

One high-tier agent reviewed `ec69b98`, `762f45c` and this record at
`1b156bf`, in a worktree of its own. Its gate was green at this file's
counts, and at `ec69b98` alone `npm test` passed 793. It confirmed all
eight changed pins from sources of its own: the core's `show` at the
pin in a scratch environment, its own count of each level over the
fixtures, and `write_descriptor` at the pin. It walked the fixtures as
values with a reading of its own and found the same 433 paths and the
one change in structure, every figure of it right. `autopilot_deployment`
is the core's `autopilot` at `loop_deployment` byte for byte, the
depot's path aside, as the core's own test builds it. It disputed no
ruling; on ruling 2 it confirmed that the tutorial's deployment would
change `approach_deployment` in `dt_frame` and `h_max` alone. Nothing
was a must-fix. The findings, as the coordinator adjudicated them:

- **1, the fixture's one unique fact went untested**, and this file
  claimed the drift check caught its mutant. Taken: `timing.test.ts`
  checks `autopilot_deployment`'s two frames in one base tick, red on
  the mutant, and the survivors' text is corrected.
- **2, no check tied the drawing table to the fixtures**, this file's
  own finding. Taken: a check in `draw.spec.ts` that needs no browser
  compares each fixture's assembly paths with its rows, red with the
  new fixture's row removed and with one level of `large` removed.
- **3, answer 16's lead counted three deployments**, and its table
  lacked `events_deployment`, a gap from increment 10b. Taken: the lead
  states the table as it stands, with a row for `events_deployment`.
  This file's finding 4 is closed as the rules keep that text.
- **4, the checks' screenshots of `cascade` draw a hover's casing**,
  the pointer left where the level was opened, and a root fitted before
  the pane folds draws at half the canvas. Taken into increment 11's
  C2, for the captures.
- **5, the new note said the user was away.** Fixed.
- **6, the byte figure** read as the changed files'. Fixed.
- **7, the tools' README** left out `oracle.py`'s new figure. Fixed.
- **8, the `approach_deployment` call** said nothing of its missing
  `Δt_base`. A comment added.

The code's fixes are one commit, `b76e846`, with 804 unit tests and 776
browser checks passing and the drift line empty.

It checked the fixes' delta at `0602336`: each fix against its finding,
the new table check red with `autopilot_deployment`'s row removed and
with `failure_nested`'s `ctl` removed, `events_deployment`'s row against
the script and the fixture, and this section figure by figure. It left
one nit, the findings above written as open, closed with this file.
