# The pin to the core's `ecae8cb`, notes

The third of increment 11's three bumps
(`../inspector_11_release/notes_inspector_11.md`, ruling 6). The pin moves
from the core's `08c38aa` to `ecae8cb9a9860028223a9c3827692d7bbd738e19`,
on the core's GitHub master with its four workflows green, the hash sent
by the core's session `redstone-jl-2c` on 2026-11-29. The arc holds the
core's D-484 (`Δt_base` from the keyword or the anchors, never from the
frame; `dt_base` absent where no base tick binds), D-485 (`GridUtilization`
retired) and D-486 (a refusal's wording, which reaches no descriptor).

The coordinator ran the unit on 2026-11-29, the user reachable. One
high-tier agent built it in the worktree
`~/.julia/dev/RedstoneInspector.jl-worktrees/pin_ecae8cb`, branch
`pin-ecae8cb`, from `2dd5671`; an independent one reviewed it in
`pin_ecae8cb_review`; a fixer landed the findings; and a third agent
audited the tests' inline copies, its record in
`../20261129_inline_copies/audit.md`. The prototype is the implementation,
so this file is the record and there is no brief.

## Rulings

The user's, made in the session before the build and after the review.

1. **The page keys on the model having a discrete primitive**, not on a
   missing `dt_base` (`deployment_overlay.md` answers 1, 9 and 10). Where
   nothing is discrete the timing tab holds no table and no Base grid
   section, under the head list on a deployment and alone otherwise, and
   no node's pane has a TIMING section. The head list omits `Δt_base`
   where the file has none. A draft of 2026-11-28 that followed `show`'s
   rows, with a dash under a scope's seconds, is superseded. The core's
   `pending.md` holds the same question for `show(::Deployment)`'s block
   (its `a1649857`).
2. **Four fixtures take an explicit `Δt_base`** at the value the frame gave
   them: `library_deployment` and `approach_deployment`, which D-484
   refuses without it, and `closed_loop_deployment` and
   `events_deployment`, which would derive `1//50`. `timing_deployment`
   drops `:derive` and still derives `1//300`.
3. **`continuous_deployment` is `descent` as `craft` under
   `Relative(2, 1)`**, deployed with no keyword (the review's F1). The
   builder's plain `descent` and its checks on copies of `containers`
   with a hand-written scope row are replaced, since the writer also gives
   the primitives beneath the key its timing and a rate link and shows the
   key in the parent's `sample_times`, and the copies disagreed with
   themselves.
4. **`anchored_continuous_deployment` joins**, `descent` under
   `Absolute(1//50)` with no keyword, deriving `Δt_base = 1//50` with
   nothing discrete (F2). It pins that the anchors table and the Base grid
   section stay hidden; answers 1, 6 and 9 say so.
5. **The README's deployment example passes `Δt_base = 1//100`** (F4).
6. **A 10 px margin** between the head list and "No discrete primitives.",
   equal to the gap a discrete deployment leaves before its first heading.
7. **The audit's findings stay out of the bump**, but for the two copies of
   a discrete deployment with no rows, which it drops. The rest is a unit
   of its own in `pending.md`, not gating the release.

The builder's readings, which the reviewer tested and the coordinator
kept:

- The checks on a deployment's own warning run on copies of
  `timing_deployment` with a borrowed `EmptyFaceSelection`, since no
  fixture carries a deployment warning after D-485.
- `boundOf` returns a bound for every deployment, its base tick optional,
  and seven readers guard on it.
- The pane reads the key inside `scopeFramesTable`, a primitive's table
  already implying a discrete primitive.
- The browser check for console errors ignores lines naming `/ws`, the
  preview server refusing the socket.
- The help row reads "A deployment takes it from its keyword or from the
  anchors, and has none where neither gives one; a build writes it as a
  symbol."
- The fixer's `look_reading.py` follows the page's rule beyond the guard
  the finding asked for, and increment 10's `oracle.py` and
  `crosscheck.jl` follow answer 10.

## The shape built

Seven commits on `pin-ecae8cb`:

| commit | what |
|---|---|
| `1931147` | the pin, the four keywords, the regenerated fixtures and schema, `Bound.base` optional, the checks on a deployment's own warning moved onto copies |
| `5cab808` | answer 6 without the retired derivation line and advisory; the oracle's check that `timing_deployment` carries no warning |
| `35e44a3` | `hasDiscrete` in `timing.ts`, read by `Timing.svelte` and `scopeFramesTable`; the help row |
| `e0a2e8c` | `continuous_deployment` and its checks |
| `5f21af2` | answers 4, 5 and 16, `frontend/MAP.md`, the earlier bumps' tools |
| `5799ac4` | the review's fixes: rulings 3 to 6, answers 1, 6, 9 and 16, `look_reading.py` |
| `437fe5c` | the two copies with no schedule rows dropped |

## The fixtures' difference

Compared as values against `2dd5671`:

- 457 differences in a location's `file`, the hashed package folder of the
  new pin. No line number moved.
- `timing_deployment`: its `GridUtilization` warning gone (D-485).
- The four fixtures given a keyword keep their `dt_base`, rows, anchors'
  counts and scopes.
- `continuous_deployment`, new: no `dt_base`, empty `anchors` and `rows`,
  one scope row `(craft, craft, 2, 1)`. 20,673 bytes.
- `anchored_continuous_deployment`, new: `dt_base` 1/50, one anchor, a
  grid report, no row, one scope row `(craft, craft, 1, 0)`. 22,009 bytes.
- The schema: `dt_base` leaves `DeploymentBody`'s `required`, and two
  descriptions change.

With the keyword removed, at the pin: `closed_loop_deployment`,
`events_deployment` and `rates_deployment` derive `1//50`,
`timing_deployment` `1//300`; `library_deployment`, `approach_deployment`
and `autopilot_deployment` are refused `:unanchored`. Both the builder and
the reviewer ran this.

## The gate

At `437fe5c`: Julia 131 of 131; the fixture script and the drift line
empty; `npm test` 834; `npm run check` 0 errors; `npm run e2e` 794 passed
and 4 skipped in both browsers. Increment 10's tools over the 25 fixtures:
the oracle 730 checks, none failed; `look_compare.py` 2349 facts, none
disagreeing.

## What the tests pin

Each pin with the mutant that turns it red, from the builder's, the
reviewer's and the fixer's runs:

| property | mutant |
|---|---|
| the tab's one sentence and no table where nothing is discrete | the key switched off; the key on "is a deployment"; on "has `dt_base`"; on "has an anchor"; on "some timing is not `(0, 1, 0)`"; on "some primitive has a rate link"; on "any primitive" |
| no Base grid section where nothing is discrete | the section shown (M22) |
| no TIMING on a keyed assembly over continuous parts | `scopeFramesTable`'s guard removed |
| the head list's `Δt_base` where the file holds one, and only there | the item always shown; never shown |
| `boundOf` reads a file without `dt_base` | `dt_base` read as required |
| no build sentence beside the one sentence; the head list kept | each removed or added |
| the margin | removed |
| a deployment's own warning after the build's | dropped; order swapped |
| `dt_base` optional in the schema | put back into `required` |
| the console filter | the `/ws` exception removed |

Accepted survivors: the base tick's guards in `secondsPair`, `timingRow`,
`anchorTable`, `coarsestLine`, `stepsPerFrame`, `jointPeriod`,
`frameLines` and `chartRows`, which the type checker forces and no file
the core writes reaches; and the help row's wording, which the look
covers.

## Out of scope

- The tests' inline copies, beyond the two dropped: `pending.md`, "The
  tests' inline copies".
- `TimingRow.splits`, computed for scope rows where nothing draws it.
- The timing tab's screenshots show a blank canvas under the 640 px
  drawer, as before this unit.
- Answer 16's "cost accepted" of about 300 kB of fixtures, which the two
  new deployments pass by about 25 kB.

## The review's record

The cold review at `5f21af2` found no defect in the page's behaviour, and
six findings: F1, the keyed copies of `containers` inconsistent (ruling
3); F2, answers 6 and 9 silent on an anchored model with nothing discrete
and no pin (ruling 4); F3, `look_reading.py` failing on a deployment
without `dt_base` (fixed); F4, the README's example refused for an
unanchored model (ruling 5); F5, a 2026-11-24 note naming `GridUtilization`
as live, kept as written since a note keeps its source's reason; F6, the
help row unpinned, accepted.

The delta check of `5f21af2..437fe5c`, by the same reviewer: every ruling
carried out and nothing else changed; only `continuous_deployment`
changed among the fixtures and `anchored_continuous_deployment` is new;
the gate as above, from its own runs; the copy given a `dt_base` checked
against the writer both ways; and every named mutant red, M22 among them.
One records note: the margin of ruling 6 stands only here, in the CSS's
comment and in its check's name, and no answer carries it. It is a look
detail, and this record holds it.

## The probes

The probes and mutant runners are in `probes/`, one folder per role,
with their paths as arguments:

- `build/probe_keywords.jl` and `review/probe_nokw.jl` deploy each
  fixture's model with no `Δt_base` keyword, and the builder's also with
  it. Both print: `julia --project=<repo>/scripts <probe> <repo>`.
- `build/probe_keyed_continuous.jl` and `review/probe_keyed.jl` write the
  writer's files for a keyed assembly over continuous parts:
  `julia --project=<repo>/scripts <probe> <repo> <out_dir>`.
- `fix/probe_given_base.jl` writes `continuous_deployment`'s model with
  and without `Δt_base = 1//100`:
  `julia --project=<repo>/scripts probe_given_base.jl <out_dir>`.
- `review/jdiff.py` diffs two folders of descriptors as values, and
  `review/jdiff2.py` also normalizes the package folders' hashes:
  `python3 -I <script> <old_dir> <new_dir>`.
- `review/vprobe.test.ts` prints the timing and detail functions' results
  on given files. From the frontend:
  `FRONTEND=$PWD FILES=<a.json>:<b.json> DUMP=<probes>/review/vprobe.test.ts npx vitest run --config <repo>/design/increments/inspector_10_deployment_overlay/tools/vitest.config.mjs`.
- `fix/gap.spec.ts` measures the gap under the head list after
  `npm run build`:
  `FRONTEND=<worktree>/frontend OUT=<out_dir> npx playwright test --config <probes>/fix/probe.config.ts`.
- `build/mutants.py` with `mutants.json`, and `review/run.py` and
  `fix/run.py` each with its `defs.py`, run the mutants of "What the tests
  pin". Each edits the frontend it is given and restores it from copies
  in `<out_dir>`: `python3 -I <runner> <worktree>/frontend <out_dir> [name ...]`.
  Never pass the main checkout.

## The close

Done on 2026-11-29. The probes and mutant runners the record rests on
are in `probes/` ("The probes"), from `pin_ecae8cb_scratch`,
`pin_ecae8cb_review_scratch` and `pin_ecae8cb_fix_scratch`. The worktrees
`pin_ecae8cb`, `pin_ecae8cb_review` and `pin_ecae8cb_audit` are removed,
with the branch `pin-ecae8cb`. The screenshots stay in
`pin_ecae8cb_scratch/screenshots/` until the user's look, and the three
scratch folders with them. The user looked at them that day, and the
folders were removed.
