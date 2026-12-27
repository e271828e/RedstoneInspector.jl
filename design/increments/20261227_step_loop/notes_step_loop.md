# The inspector without the frame: notes

Part 4 of the core's `Redstone.jl/design/increments/roadmap_frame_removal.md`. The core's loop
runs by steps, and the descriptor's format goes to 6.0. The core's part is on its branch
`step_loop`. Both are reported together, and one clearance covers both pushes.

## Decisions

Settled with the user on 2026-12-26, as item 25 of
`Redstone.jl/design/increments/20261226_frame_removal/notes_frame_removal.md`.

1. **The deployment's body loses `dt_frame`,** and holds `localization_reltol` or
   `localization_abstol`, whichever the deployment holds, in place of `localization_tol`.
2. **The page loses the steps per frame, the chart's frame lines and the joint period** of the
   timing tab.
3. **The events tab shows the tolerance that the deployment holds,** the relative one as a
   fraction of the step's length and the absolute one in seconds.
4. **The help, the fixtures and the tests follow.** The page reads format 6.0 alone, as it reads one
   major today.
5. **The core is pushed first.** The inspector is then pinned to that commit and released.

## Readings

Each is the builder's, and the user's look can change it.

1. **The head list has two lines,** the step's bounds with the base tick, then the algorithm. They
   stand in the order of `show(::Deployment)`. `h_min` ends the first line and `attempt_budget` the
   second, under a proposing method alone. *Rejected:* `Δt_base` alone on the first line, as the
   removal left it. A deployment with no base tick would then have an empty line.
2. **An omitted chart is said on the hyperperiod's line,** `hyperperiod: … (… s), chart omitted`, as
   `show(::Schedule)` says it. *Rejected:* the line of its own, which would give the hyperperiod's
   length a second time now that the joint period is gone.
3. **The relative tolerance reads `2.5e-5 × step length`,** in one code span as the look pass ruled
   (8.2), and the absolute one `5e-7 s`. *Rejected:* `2.5e-5 × h`, a symbol that the page defines
   nowhere; the bare number, which decision 3 rules out.
4. **A chart row says nothing in the place of "splits frames".** Its label, swatches and count stay.
   *Rejected:* a note where a period is no multiple of `h_max`, which says nothing of an adaptive
   method and which the core does not print either.
5. **`library_deployment` takes `localization_abstol = 5e-7`,** so that one committed file holds the
   absolute form, written by the core and checked against the schema. *Rejected:* an inline copy,
   which the core never writes; a fixture of its own.
6. **The help page defines no step,** since its notation is a discrete component's. The row of
   `Δt_frame` goes and none takes its place. Two sentences that used "step" otherwise change: a
   localized event divides the step, where it cut the integration step, and `Δt_base` is no longer
   "the finest step of the discrete schedule".
7. **The title of the `localized` head keeps "step boundaries",** the words of the core's §10.4.

## Found in the core

The schema's `oneOf` on the tolerance has branches with a `required` alone. `json2ts` turns them into
an index signature on `DeploymentBody`, so the checker accepts any misspelled or retired field of a
deployment, `dt_frame` among them. Branches that name the property, as the envelope's do, give an
exact union.

## Checks

Run on 2026-12-27 against the core's `07057c5f`, under `[sources]` entries that no commit holds: 131
Julia tests, 939 unit tests, the checker clean, 890 browser checks passed and 4 skipped, the
clipboard's under Firefox, 2 checks in `npm run live`, and the fixtures written again without a
change. The fixtures' method locations hold the core's package slug and line numbers, so a core
commit with another tree rewrites them.
