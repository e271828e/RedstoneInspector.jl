# The inspector without the frame: notes

Part 4 of the core's `Redstone.jl/design/increments/roadmap_frame_removal.md`. The core's loop
runs by steps, and the descriptor's format goes to 6.0. The core's part was
pushed on 2026-12-27, at `bd0dfa7d`. The user looked at the page and cleared this part's
release the same day.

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
   removal left it. A deployment with no base tick would then have an empty line. *Changed by the
   user's look, ruling 1 below.*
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
7. **The title of the `localized` head says "at boundaries only".** The core's §10.4 now says so, since
   a `t*` is a boundary inside a step.

## The user's look

On 2026-12-27.

1. **The method's quantities stand together,** the algorithm, `h_max`, `h_min` and `attempt_budget`
   on the head list's first line. `Δt_base` goes below them or in the "Hyperperiod" section, and the
   REPL conforms. It is built below them: the section is absent where nothing is discrete, and such a
   deployment can still hold a base tick. It then has no second line where it holds none. The core's
   `show(::Deployment)` conforms since its `78b722a1`.
2. **Readings 2 and 3 stand.**
3. **The help page's sentence on `Δt_base` changes.** It now says that every period and phase of the
   discrete schedule is a whole number of base ticks.
4. **`design/initial_design.md` speaks of steps** in the four places of its stage 2 questions that
   spoke of the core's frame.

## Found in the core

The schema's `oneOf` on the tolerance had branches with a `required` alone. `json2ts` turned them
into an index signature on `DeploymentBody`, so the checker accepted any misspelled or retired
field of a deployment. The core's branches now name the property (`cdf0ba3c`), and the generated
type has no index signature.

## Checks

Run on 2026-12-27. 131 Julia tests, 939 unit tests and the checker pass under the pin at the pushed
core, `bd0dfa7d`. The browser suites ran just before it, against the core's `cdf0ba3c`, whose `src/`
is the same: 890 checks passed and 4 skipped, the clipboard's under Firefox, and 2 in `npm run live`.
Since then the fixtures changed in the core's package folder alone, `VpQLt` for `1pytG`.

After the changes of the user's look, the same day: 939 unit tests, the checker and the browser checks
pass, 890 with the same 4 skipped. The whole gate passed again on the release's commit, `ee16d0c`, the
131 Julia tests, the fixtures' drift check and the 2 checks of `npm run live` included.

## The release

Moved from the roadmap on 2026-12-29. v0.1.10 released it the same day, at
`ee16d0c` with the bot's `8496d56`, every job of run 52164872393 green. On the
hosted page, in Chromium and Firefox, the eight example links each loaded and
reloaded three times with no page error, the eight images answered 200 as PNGs,
the about section read 0.1.10 and major 6, and a dropped `library_deployment`
and `events_deployment` showed the timing tab's head and the two forms of the
tolerance; the check is `increments/20261227_step_loop/probes/hosted.spec.ts`.
The hosted page and the installed bundle read 6.0 from then.
