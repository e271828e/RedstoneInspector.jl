# The deployment overlay: the eighth record of the inspector's stage 1

The record of the design session of 2026-11-19 and 2026-11-20 that fixed
increment 10: what a
descriptor carries beyond version one's build, the notation the page uses
for a discrete component's timing, the timing tab, the detail pane's
timing, the hyperperiod chart, and the core work that comes first. It
builds on `descriptor_design.md`'s answers 2 and 9, on
`visual_grammar.md`'s answer 6 and on `workspace.md`'s answers 4, 6 and 7,
and says where it amends them. Like its parents it is not normative. Its
rulings on the format and the framework land in the core's spec and log
first, and the core's `Redstone.jl/design/pending.md` orders that work in
its first bullet. *Amended 2026-11-22: that work is landed and pushed, and
the core has retired the bullet. Answer 17 names the entries.*

The session widened the increment twice. The roadmap asked for a
`schedule` section "and nothing else", written before the frame period
existed (D-443). The session replaced that scope with a rule, answer 1,
and the rule brought in the deployment's parameters, the events and the
grid report. The user's wish for one notation, answer 3, then reached the
core's spec, its `show` and three of its fields. The second day added
the root input's pin to `show(::Structure)` and to the format, answer 14.

## Pending questions

Open items live in `pending.md`. Two questions the session raised
belonged to the core, whether `Period` and `Hz` retire and whether the
build refuses a pool that admits no deployment. The core has ruled both,
as its D-469 and D-465. *Amended 2026-11-23 (the record at the new pin,
the user away): both stood open in the core's `pending.md`.*

## Answered questions

1. **The rule: parity with `show`.** The descriptor carries every fact
   `show` prints of a `Build` or a `Deployment`, or the facts from which a
   client derives it exactly, and no internals. The second clause covers
   what the client already derives, the feedthrough edges and the routes,
   and now the hyperperiod, each schedule row's exact seconds and the
   chart of the ticks over one hyperperiod. One printed thing
   stays out: the build's activation list, which is the state of a cache.
   The rule replaces §13.9's sentence that version one carries "what a
   client needs to draw and explain the component tree". The rule binds
   the descriptor. The page shows less than `show` in one case: where the
   model has no discrete primitive, the timing tab holds no table and no
   Base grid section, so no grid report, and the pane no timing (answers
   9 and 10).
   *Amended 2026-11-23 (the record at the new pin, the user away): the
   clause named the hyperperiod and the steps per frame alone. The core's
   §13.9 now also names each row's exact seconds and the chart over the
   joint period (its commit 121da1a). Amended 2026-11-29 (the session on
   a deployment with no base tick): the page had no case where it shows
   less than `show`. Amended 2026-11-29 (the review of the pin bump to
   the core's `ecae8cb`): the case named the tables and the pane alone,
   where an anchor over continuous parts also gives a grid report.
   Amended 2026-12-27 (the core's D-585,
   `increments/20261227_step_loop/`): the clause named the steps per
   frame, and the chart ran over the joint period.*
   *Why:* `initial_design.md` answer 5 already titles the content "the
   artifacts' facts plus instance context", and answer 9 has the page
   "turn what `show` prints today into something to navigate", so the
   events and the deployment's parameters were left out by staging and
   never by principle. The rule has a boundary, since initial states,
   cell layouts and compiled forms stay out as before. The core's suite
   can check it. A user who has read `show(deployment)` finds the same
   facts on the page under the same names. *Rejected:* "the `Model` as a
   whole", which has no boundary, a `Model` adding a scalar type, buffers
   and state; a `schedule` section alone, the roadmap's scope.

2. **The format stays at 1.0 until the inspector's first release.** It
   changes freely until then, and version 1.0 is the format as of that
   release. The two bump rules bind from then (the core's D-483). The
   schema requires the new sections. The inspector's first release has
   been made, so the rules bind. The core's D-493 moved the format to 2.0,
   and its D-500 to 3.0, a major bump since a 2.0 reader would draw
   feedthrough edges into the faces 3.0 marks. Its D-512 moved it to 4.0,
   its D-518 to 5.0, whose `abstract` and `refused` kinds a 4.0 reader
   does not know, and its D-585 to 6.0, which drops two fields a 5.0
   reader requires, `dt_frame` and `localization_tol`. The page reads
   6.0. A file that an older core
   wrote states an older major, so the header's major
   alone refuses it, in the words it uses for any other major
   (`workspace.md` answer 10). The page keeps no check by structure and
   no path for an older file. The timing tab's sentence on a deployment
   goes when the tab draws the schedule (answer 9).
   *Amended 2026-11-23 (the record at the new pin, the user away): the
   refusal covered a deployment without `schedule` alone. A build or a
   failure written by the core before `7ea3600` then loaded, and its
   anchors, keyed `T`, broke the readers: the canvas drew, the rate
   colors and the timing tab did not, and the console held the error
   (the pin bump's review). The tab's sentence said that the deployment
   "carries no schedule". The pin bump put a true sentence in its place,
   which the implementation removes. The refusal was to use "the words
   it uses for a body without nodes, telling the reader to write the
   file again", and those words say no such thing. The core added `grid`
   and `schedule` in one commit, its `44d52cc`, after the key `dt`, so
   `grid` alone tells every older file and the `schedule` check is a
   second guard. Amended 2026-11-24 (the pin bump to the core's
   `fcd3660`, the user away): that held until the core renamed the keys
   of a timing and of a `Relative` link (its D-478, commit `7c24c48`). A
   file written between `44d52cc` and that commit has `grid` and the old
   keys. It loaded, and the readers then threw or printed `NaN` and
   `undefined`. Amended 2026-11-25 (the user's review of that bump): the
   check on `timing` joined. Amended 2026-11-27 (increment 11's design
   session, the core's D-483): "the first release" was the core's, as
   D-467 had it. Amended 2026-12-02 (the pin bump to `8f25b20`): the
   header could not tell a file that an older core wrote, both saying
   1.0, so the loader told it by structure. It refused a body whose
   structure had no `grid`, whatever the kind, then a deployment body
   without `schedule`, and then a structure with a primitive whose
   `timing` had no `D`. Each refusal named the missing key and added that
   an older Redstone wrote the file and that the reader should write it
   again with the current one. A failure that carried no structure had
   nothing to check and loaded. At 2.0 the major refuses every such file
   first, and the checks retired (ruling 5 in
   `increments/20261202_pin_8f25b20/`). Amended 2026-12-04 (the pin bump
   to the core's `956242b`, the user away): the format stood at 2.0.
   Amended 2026-12-14 (the core's D-518): the answer named the moves to
   2.0 and 3.0 alone, and said an older file read 1.0 or 2.0. Amended
   2026-12-27 (the core's D-585): the page read 5.0 since the pin bump
   to the core's `c200f37`.*
   *Why:* D-433's annotation, D-434 and D-437 each added to version one
   unbumped, "no reader to protect while unreleased", and a rule replaces
   the repeated exception. A minor bump only adds fields, so a 1.1 schema
   would have had to leave every new section optional. *Rejected:* the
   bump to 1.1 the roadmap named.

3. **One notation: two pairs in two units, and the symbol is the name.**
   A discrete component's timing is a period and a phase, stated in four
   frames:

   ```
   its rate scope   (Dₛ, Φₛ)   ticks of the enclosing scope, as declared
   its anchor       (Dₐ, Φₐ)   ticks of its anchor
   the base grid    (D₀, Φ₀)   base ticks, the deployment's
   seconds          (Δt, τ)
   ```

   A subscript names the lattice a count is in, and an argument the node
   a symbol belongs to, as in `D₀(i)`, `Δt(a)` and `τ(A₁)`. A table leaves
   the argument out, since its row names the node, and so do a legend
   line and a chart label. An anchor has the
   seconds pair and the base grid's, and the base grid is anchor `A₀`,
   with `Δt(A₀) = Δt_base`, `τ(A₀) = 0`, `D₀(A₀) = 1` and `Φ₀(A₀) = 0`.
   One law composes them in each unit, for a component or a scope `i` on
   an anchor `a`:

   ```
   in seconds:      Δt(i) = Dₐ(i) · Δt(a)      τ(i)  = τ(a)  + Φₐ(i) · Δt(a)    a build knows both unless a is A₀
   in base ticks:   D₀(i) = Dₐ(i) · D₀(a)      Φ₀(i) = Φ₀(a) + Φₐ(i) · D₀(a)    the deployment's
   linked by:       Δt(a) = D₀(a) · Δt_base    τ(a)  = Φ₀(a) · Δt_base
   hence:           Δt(i) = D₀(i) · Δt_base    τ(i)  = Φ₀(i) · Δt_base
   ```

   Wherever the page names one of these quantities it uses its symbol:
   the timing tab, the pane, the legend, the tooltips and the status bar.
   The words "phase", "offset" and "multiple" leave those surfaces, and
   the help page defines each symbol once. An anchor reads `A₁ (key)`, by
   its number and the key of the `sample_times` entry that declares it,
   and the base grid reads `A₀ (base)`. The number is the identity, since two
   scopes can declare the same key, and the tooltip gives the declaring
   scope.

   `τ(i)` is a component's phase in seconds, `Φ₀(i)·Δt_base`, the time of
   its first tick after `t₀`, and it lies inside the first hyperperiod
   since `0 ≤ Φ₀ < D₀`. The session coined the letter by extending the `τ`
   that the spec gave to an `Absolute` entry's offset in seconds, and the
   core's §6.3 names the quantity so.

   The core has the same notation, so the page and the REPL agree (its
   D-478, and D-479 for the letters beside it). `show` heads an anchor's
   columns `Δt`, `τ`, `D₀` and `Φ₀`, the fields `Anchor.Δt` and
   `Absolute.Δt` hold the period, and the anchor's JSON key is `dt`.
   `Relative(D, Φ)` takes its child's `Dₛ` and `Φₛ`. A node's and a
   scope's `timing` is `{anchor, D, phi}` in the file, and a `Relative`
   link's pair is `{D, phi}`. `Absolute(Δt, τ)` takes both arguments as
   bare exact numbers of seconds, an integer or a `Rational`, since the
   core retired `Period` and `Hz` (its D-469). `Absolute(1//50)` is a
   50 Hz entry.
   *Amended 2026-11-23 (the record at the new pin, the user away): the
   paragraph listed what the core was to take, from `T`, `q`, `Anchor.T`
   and the JSON key `T`, and kept `Period.T` until the core ruled on
   `Period` and `Hz`. The core took the notation as D-464 and retired
   both types as D-469. A component's `τ` was the page's coinage alone,
   the spec having no letter for it. Anchor 0's `τ₀` and `Φ₀` were
   unstated. Amended 2026-11-24 (the pin bump to the core's `fcd3660`,
   the user away): the answer wrote D-464's letters, which the core's
   D-478 superseded. They were `(K, φ)` in scope ticks, `(m, c)` in anchor
   ticks, a bare `(D, Φ)` in base ticks, and `(Δtₖ, τₖ)` and `(Dₖ, Φₖ)` for
   anchor `k`, which read `Aₖ (key)`. The file's keys were `m`, `c` and
   `K`. The component's `τ` was cited from the core's §9.2. In this record
   the notes, the *Why*, the *Rejected* and the *Cost accepted*, answer 17's
   table and answer 13's report of the roadmap's ruling keep the letters of
   their dates, and there `Dₖ` is anchor `k`'s divisor in base ticks.*
   *Why:* the page printed `c` as "phase" in the legend and as "offset"
   in the pane, while the core gives "phase" to `Φ` and calls `τ` the
   anchor's offset: one quantity under two words, and each word on two
   quantities. With `Δtₖ` the equations hold for every `k` with no special
   case, and `T` stops doubling as the scalar type's letter. An
   `Absolute` entry puts its child at `(Aₖ, 1, 0)`, so `Absolute(Δt, τ)`
   declares exactly the `Δt` and `τ` the child's seconds row shows.
   *Rejected:* symbols in the tables and words elsewhere, which leaves the
   reader translating between the legend and the tab; the page renaming
   alone. *Cost accepted:* a parameter named `τ`, as `FirstOrderLag`'s,
   shows beside a timing `τ`; `c`, `m`, `K` and `D` meet the same clash,
   and the section a letter stands in tells them apart. `φ` and `Φ` look
   alike at small sizes, so the row labels must tell them apart.

4. **The deployment body: flat, in the order of the `Deployment`'s
   fields.**

   ```json
   "deployment": {
     "build":     { … },
     "h_max":     {"num": 1, "den": 100},
     "dt_base":   {"num": 1, "den": 100},
     "h_min":     {"num": 1, "den": 100000},
     "algorithm": {"text": "BS3(reltol = 1.0e-6, abstol = 1.0e-9)", "proposes": true},
     "firing_budget": 4,
     "localization_reltol": 1.0e-6,
     "localization_budget": 8,
     "attempt_budget": 7,
     "schedule":  { … },
     "warnings":  []
   }
   ```

   `h_max` is the longest step, which every deployment gives (the core's
   D-578). `dt_base` is present only where the
   deployment binds a base tick: the core leaves it out when no keyword
   gave one and the structure has no anchor, and then nothing is
   discrete (its D-484). `h_min` is present only when set. A
   proposing method requires one, and a fixed-step method may carry one
   that it does not use. The
   algorithm is the text its `show` prints and one flag, `proposes`, which
   says whether `h_max` sets the steps or only bounds them. The
   localization tolerance stands under the name of the form the
   deployment holds, `localization_reltol`, a fraction of the step's
   length, or `localization_abstol`, in seconds, and never both (the
   core's D-582). `warnings`
   holds the deployment's own, encoded as the build's are, an empty array
   when there are none, as it always is since the core's D-485 retired
   the one kind that filled it. The diagnostics tab lists them after the build's
   warnings and under the same rules: each is a row, the tab's count
   includes it, the tree and the canvas mark its path, and a warning
   alone does not open the drawer. A message shows whole, however many
   lines it has, and the drawer's body scrolls.
   *Amended 2026-11-23 (the record at the new pin, the user away): the
   record gave the deployment's warnings no place on the page, and the
   diagnostics tab read the build's alone (the pin bump's review).
   `show(::Deployment)` prints them, so answer 1 owes them one. This
   amends `workspace.md` answer 6. That a proposing method always
   carries `h_min` was unstated (the core's §9.2, D-460). Amended 2026-11-23 (the implementation, the user away):
   how a long message shows was unstated, and `timing_deployment`'s
   `GridUtilization` has ten lines, the grid report among them. Amended
   2026-11-29 (the pin bump to the core's `ecae8cb`): `dt_base` was
   always present, and `GridUtilization` filled `warnings` on a derived
   base tick. The checks now show a deployment's own warning on an inline
   copy of `timing_deployment` (answer 16). Amended 2026-12-27 (the
   core's D-578, D-582 and D-585, `increments/20261227_step_loop/`): the
   body opened with `dt_frame`, `h_max` was the bound resolved against
   it, `proposes` decided whether the steps per frame were a count or a
   range, and the tolerance was `localization_tol`, a fraction of
   `Δt_frame`.*
   *Why:* the two periods are the `Deployment`'s fields, where the
   `Schedule` holds neither. The frame positions the frame tops against
   the schedule, which the chart draws. The algorithm, the step bounds
   and the budgets decide how the model behaves, so the rule of answer 1
   brings them in. A tolerance inside the text never changes the format
   when a new method arrives. *Rejected:* the schedule and the base tick
   alone; the step's parameters waiting for stage 2's connect payload,
   the session's first recommendation, which the user overruled; the
   parameters grouped under two keys, since the artifact is flat and
   `show` prints one line.

5. **The `schedule` section: the rows as the artifact holds them, and
   the anchors' rows.**

   ```json
   "schedule": {
     "anchors": [{"D": 4, "phi": 0}, {"D": 20, "phi": 0}],
     "rows":    [{"path": "fast/inner", "D": 4, "phi": 0}, … ],
     "scopes":  [{"path": "fast", "key": "fast", "D": 4, "phi": 0}, … ]
   }
   ```

   `anchors` follows the order of `structure.anchors`, anchor 0 without a
   row as everywhere else. `rows` holds the discrete primitives in walk
   order, and `scopes` follows the order of `structure.scopes`. The page
   joins a row to its node by path, and a scope's row to its
   `structure.scopes` row by path and key, so it relies on neither
   order. Where the deployment has no `dt_base`, `anchors` and `rows`
   are empty, and a scope's row holds counts that have no seconds; the
   page then shows no table (answer 9). A component's row has no
   `anchor`, which its node's `timing`
   holds, no chain of `sample_times` links, which its node holds as
   `rates` (answer 10), and no float `Δt`. The page computes `Δt` as `D₀`
   times `dt_base` and `τ` as `Φ₀` times `dt_base`, each as an exact
   fraction over the integers the file holds and never as a product of
   floats. The writer computes each
   anchor's `D₀(a)` and `Φ₀(a)` as `Δt(a) / Δt_base` and
   `τ(a) / Δt_base`. In
   `structure.anchors` the period's key is `dt`, which amends
   `descriptor_design.md` answer 9. That a node holds its chain as
   `rates` amends that record's answer 4.
   *Amended 2026-11-23 (the record at the new pin, the user away): the
   orders of `rows` and `scopes` were unstated, and the core's §13.9 now
   gives them (its commit 7388e28). The chain's home "would be the
   node", and the core carries it there as `rates` since D-467's
   amendment of 2026-11-20. The exact product was stated for `Δt` alone.
   The `Schedule`'s own float `Δt` is `D` times the float of `Δt_base`,
   which is not always the float nearest the period: three ticks of
   `1//10` read `0.30000000000000004`. That is an open item of the
   core's `pending.md`. It does not reach the page, which reads no float
   from the file. Amended 2026-11-23 (the implementation, the user away): the answer
   did not say that it amends `descriptor_design.md` answer 4, whose
   note cites it. Amended 2026-11-24 (the pin bump to the core's
   `fcd3660`, the user away): the counts were written `Dₖ`, `Φₖ`, `D` and
   `Φ` (the core's D-478). The section's keys are unchanged. Amended
   2026-11-29 (the pin bump to the core's `ecae8cb`): the section always
   had a base tick to count in. Under the core's D-484 a deployment with
   no keyword and no anchor binds none.*
   *Why:* `descriptor_design.md` answer 2 has each section project one
   artifact, and §9.2 calls the `Schedule` the single source of truth for
   `Δt`. Binding is exact rational division, and a JavaScript number is
   exact only below `2^53`. The file's rows are also the oracle the
   frontend's checks need. The anchors' rows are what the notation shows
   as the link between `(m, c)` and `(D, Φ)`, and a client cannot solve
   them back from a component row for an anchor with no discrete
   primitive beneath it. *Rejected:* the base tick alone, the client
   resolving, which would put a second implementation of binding in the
   page; the anchors' `Dₖ` and `Φₖ` stored on the `Schedule`, against
   D-261, which keeps derived values out of an artifact.

6. **The grid report: data, in `structure`, derived from the anchors.**

   ```json
   "grid": {
     "admissible": {"num": 1, "den": 50},
     "pool":   [{"anchor": 1, "kind": "period", "factor": 5},
                {"anchor": 2, "kind": "period", "factor": 1}],
     "primes": [{"prime": 2, "power": 1, "suppliers": [1, 2]},
                {"prime": 5, "power": 2, "suppliers": [1]}]
   }
   ```

   A pool entry names its anchor by index and says whether it is the
   period or the offset. Its value, scope and key are that anchor's row.
   A prime's suppliers name pool entries by position, counted from 1 as
   every stored position in the file is.
   `alternatives` appears on an entry that has some, the offsets to
   declare in its place. A prime's row carries `unfactored` when its
   number is a cofactor the core's trial division left unfactored, and
   its suppliers are then the entries that share a factor with it. A
   model with no
   anchors has an empty pool, no primes and no `admissible`. In the core,
   `show(::Structure)` derives the report and prints it under the anchor
   table, and `Deployment` has no `grid` field. The refusal's message
   stays the deployment's and keeps the report in its payload. So a
   build's page shows the report,
   a failure past the structure step shows it, and a deployment adds one
   comparison, its `Δt_base` against the coarsest admissible one. Where
   the model has no discrete primitive the page shows neither (answer
   9). The comparison gives the two values, `Δt_base: 1/100 s, coarsest
   admissible: 1/50 s`, equal or not.
   *Amended 2026-11-21 (the core's D-467, commit 1537538): the example
   counted the suppliers from 0. Amended 2026-11-23 (the record at the
   new pin, the user away): the answer did not name `unfactored`, which
   the core's D-467 added, nor an empty `primes`, and gave the
   comparison no form, which the core's D-471 has since fixed in
   `show`. Amended 2026-11-24 (increment 10's look, 1.8): the comparison
   read as `show(::Deployment)` prints it, the coarsest value and the
   whole number the base tick divides it by, which the two values give.
   Amended 2026-11-29 (the pin bump to the core's `ecae8cb`): the
   derivation line and `GridUtilization` kept the report in their
   payloads beside the refusal. The core's D-484 drops the derivation's
   line and its D-485 retires the advisory. Amended 2026-11-29 (the
   review of the pin bump to the core's `ecae8cb`): the page showed the
   report wherever the model has anchors, a model with nothing discrete
   included.*
   *Why:* the report is a pure function of the anchors, and it answers
   which base ticks a model admits, which a user wants before choosing
   one. With the anchor index the page puts each factor beside the value
   it belongs to. D-261 rules that what follows from an artifact's facts
   is derived where it is used, as the feedthrough line is. *Rejected:*
   the text block `show` prints, which could only sit in a block of its
   own; the report on the deployment body, where D-254 placed it in one
   bundle with the three things that do depend on the deployment; the
   field moved to the `Build`. *Cost accepted:* an unfactored cofactor
   can pass `2^53`, the display-only limit `pending.md` already records.

7. **The events: carried now, drawn in 10b.** The build body gains an
   `events` section that mirrors the `Events` artifact, and `state_events`
   joins the declarations a `types` row locates. The section holds the
   artifact's one field, `components`, one row per primitive in walk
   order, so one index addresses it and `outputs.components` alike. Here
   the one declaring row among the 19 of the core's `approach` example:

   ```json
   "events": {"components": [
     …,
     {"path": "gear",
      "events": [{"name": "touchdown", "policy": "localized"}],
      "bundle": ["m", "u", "y", "t"]}]}
   ```

   A primitive that declares no event has `"events": []` and `"bundle":
   []`. A row's events stand in declaration order, which is their priority
   order. A policy is `localized` or `non_localized`, the artifact's
   symbols as `show` prints them. Increment 10 drew none of it. Increment
   10b draws the events in three places: a pill on the block
   (`visual_grammar.md` answer 11), a section in the pane and a fifth
   drawer tab, whose head holds `firing_budget`, the localization
   tolerance and `localization_budget` (`workspace.md` answers 4 and 6). The drawing
   asks nothing more of the format. The guard and handler locations wait
   with the stage functions' (`pending.md`).
   *Amended 2026-11-27 (increment 10b's design session,
   `increments/inspector_10b_events/notes_inspector_10b.md`): increment
   10b was to draw the events after a short design session of its own,
   and to decide there where the three parameters show.*
   *Why:* one change to the format, one spec edit, one log entry and one
   pin bump serve what answer 1 treats as one gap, and a reader ignores
   fields it does not use. How an event is drawn is a question of the
   visual grammar, a mark on a block, rows in the pane, a legend line,
   and wants its own look. The rows are the artifact's rows, as in every
   other section: `structure.anchors`, `outputs.components` and
   `schedule.rows` each hold what their artifact holds. A missing row is
   then an error a reader can detect, and the empty rows cost about 9 kB
   of `large`'s 368. The section is not a field on the node because a
   policy comes from the nominal probe, which a failure descriptor never
   has, `descriptor_design.md` answer 8's reason for the output stages.
   *Rejected:* the events in a later change to the format with their own
   increment, tidier per increment and twice the pin moves and fixture
   rounds; one row per declaring component, as `show` prints and as the
   session first proposed, the one section whose rows would follow
   `show`'s selection and not the artifact's; the `Events` type itself
   retired for a bare vector, which the session weighed and the user
   declined, the type giving `build.events` its table and its documented
   name. *Cost accepted:* the section is
   designed before its drawing, bounded by mirroring the artifact; what
   the drawing later wants, the guard and handler locations among it, is
   a further change.

8. **The hyperperiod: derived by the client.** The page computes the
   least common multiple of the rows' `D₀` with `BigInt` and shows it in
   base ticks with the seconds in parentheses, `360 base ticks (6/5 s)`.
   Where the timeline is omitted (answer 11) the line ends in "chart
   omitted". A deployment with no discrete primitive
   has no rows, and the page then shows no hyperperiod and no chart.
   *Amended 2026-11-23 (the record at the new pin, the user away): the
   case with no rows was unstated. `show(::Deployment)` prints "no rows"
   there and no chart. Amended 2026-11-24 (increment 10's look, 1.3): the
   seconds followed a comma. Amended 2026-11-24 (the pin bump to the
   core's `fcd3660`, the user away): the rows' `D₀` was written `D`.
   Amended 2026-12-27 (the core's D-585,
   `increments/20261227_step_loop/`): the joint period of answer 11
   showed in the same form, and an omitted timeline had a line of its
   own, which gave the joint period's length.*
   *Why:* the core holds it as a `BigInt`, since coprime periods take it
   past `Int`, and a JSON number is exact in JavaScript only below
   `2^53`. The derivation is one lcm over integers the file holds, and
   `show` itself computes it from the rows and stores it nowhere.
   *Rejected:* a field on `schedule`, the format's only number in a
   string.

9. **The timing tab: the notation's home, a deployment filling the
   tables in.** At the head, for a deployment, a short list on two lines, a colon
   after each name, the method's quantities on the first and the base
   tick on the second:

   ```
   algorithm: BS3(reltol = 1.0e-6, abstol = 1.0e-9)   h_max: 1/100 s   h_min: 1/400 s   attempt_budget: 7
   Δt_base: 1/100 s
   ```

   `h_min` and `attempt_budget` show under an algorithm that proposes its
   steps, and no other, since a fixed-step method uses neither. The three event parameters head the events tab
   (`workspace.md` answer 6). The chart
   of answer 11 stands under the list. The equations of answer 3 are the
   help page's alone. A deployment adds columns to the tables a build has and
   no table of its own:

   ```
   build                                    deployment, Δt_base = 1/100 s
   anchor      Δt        τ                  anchor      Δt        τ    D₀   Φ₀
   A₀ (base)   Δt_base   0                  A₀ (base)   1/100 s   0    1    0
   A₁ (noise)  1/10 s    0                  A₁ (noise)  1/10 s    0    10   0
   A₂ (dss)    1/50 s    0                  A₂ (dss)    1/50 s    0    2    0

   path    anchor  Dₐ  Φₐ  Δt          τ          path    anchor  Dₐ  Φₐ  D₀  Φ₀  Δt       τ
   noise   1       1   0   1/10 s      0          noise   1       1   0   10  0   1/10 s   0
   dss     2       1   0   1/50 s      0          dss     2       1   0   2   0   1/50 s   0
   d_pid   0       2   1   2·Δt_base   Δt_base    d_pid   0       2   1   2   1   1/50 s   1/100 s
   ```

   In all three tables the anchor's cell reads `A₁ (key)`, where the
   sketch has the bare index for a component, so the anchors table has no
   key column of its own.
   The anchors table keeps its "declared in" column. A section "Base
   grid" follows it and holds the grid report, in the order of
   `show(::Structure)`:

   ```
   Base grid
   Δt_base: 1/300 s, coarsest admissible: 1/300 s
   τ(A₁) = 1/300 s (staggered) makes the grid 6× finer. With τ(A₁) = 0 or
   1/50 s, the coarsest admissible Δt_base would be 1/50 s.

   Prime factors of the denominator, 300 = 2²·3·5²
     2²: τ(A₁) (staggered)
     3: τ(A₁) (staggered)
     5²: Δt(A₂) (fast), τ(A₁) (staggered)
   ```

   The first line is answer 6's comparison, and a build's reads
   `coarsest admissible Δt_base: 1/50 s`. A sentence follows for each
   pool entry whose factor is above 1, and an entry with alternatives
   gets a second one, with the offsets to declare in its place and the
   coarsest tick they give, its factor times the present one. An entry
   whose factor is 1 has no line. The prime attribution stands apart
   under a label of its own, a row per prime power with its suppliers,
   each named by its symbol, with its anchor in the argument, and the
   anchor's key, and a row marked
   `unfactored` says so. A grid whose coarsest tick is a whole number of
   seconds has no primes and shows no prime lines. A structure with no
   anchors has no such section. The rate
   scopes' table takes the components' columns, with the key after the
   path. A build's tab ends with a sentence saying that the columns
   in base ticks and the chart need a deployment.

   The components' table sorts on request by `Δt`, by the exact
   value on a deployment and in the palette's order on a build, where an
   `A₀` row's `Δt` is a symbol. This
   amends `workspace.md` answer 6.

   Where the model has no discrete primitive, the tab holds no table and
   no Base grid section. It reads "No discrete primitives.", under the
   head list on a deployment and alone otherwise, without the build's
   closing sentence. The head list has no `Δt_base` line where the file
   holds no `dt_base`. The core leaves it out when no keyword gave a base tick
   and the structure has no anchor, which implies that nothing is
   discrete (its D-484).
   *Amended 2026-11-23 (the record at the new pin, the user away): the
   answer gave the pool's alternatives and the prime attribution no
   place on the page. Whether a deployment shows one line on the
   coarsest tick or two, the scopes' key column, a grid with no primes
   and the build's last sentence were unstated. The steps' upper count
   had no floor at the lower
   one, and the rule for a row that splits frames and the words "per
   unsplit frame" were unstated. Each now follows `show`, which the
   core's suite compares with a client of the descriptor line by line
   (`Redstone.jl/test/test_descriptor.jl`). Amended 2026-11-23 (the implementation, the user away):
   the chart's place, the caption on a build, the `k` cell of the
   components' and the scopes' tables, the factor's form and the item
   that names the splitting rows were unstated. The report under the
   table was to be worded as `show(::Structure)` words it, which puts
   the word "offset" on the tab against answer 3. The symbols carry the
   same facts, and `show`'s words are kept as a patch for the user's
   look (the implementation's notes, reading 3). The name of a splitting
   row at the root path and what the sort "by Δt" orders by were
   unstated, and the sort was the palette's order on a deployment too
   (the cold review's findings 1 and 5). Amended 2026-11-24 (increment
   10's look, 1.1, 1.8 and 1.10): the list ran on, with `attempt_budget`
   and a set `h_min` under any algorithm and the rows that split in the
   steps' item. The equations stood above the tables as their caption,
   which repeats the help page. Each factor, 1 included, stood as `×6`
   beside its value in the anchors table, which did not say what it
   counts. The comparison stood above that table and the rest of the
   report under it with no heading, its primes reading as part of the
   line above them. The factors stay on the tab because
   `GridUtilization`, the only other place that holds them, is raised
   for a derived base tick alone. The closing sentence said "the base
   grid's columns", which the new section's name makes ambiguous.
   Amended 2026-11-24 (the pin bump to the core's `fcd3660`, the user
   away): the heads were `k`, `Δtₖ`, `τₖ`, `Dₖ` and `Φₖ` on the anchors,
   and `k`, `m`, `c`, `D` and `Φ` on the other two tables. The grid report
   named its entries `Δt₂` and `τ₁`. The heads are now `show`'s, and the
   seconds pair takes no subscript (the core's D-478). Amended 2026-11-27
   (increment 10b's design session): the three event parameters were not
   shown until 10b. Amended 2026-11-29 (the session on a deployment with
   no base tick, the core's D-484): a model with no discrete primitive
   showed the anchors table with its lone `A₀` row, the scopes' table or
   its note, and the components' note, and the head list always held
   `Δt_base`. Under D-484 a deployment's file can lack `dt_base`, and
   `show(::Deployment)` then prints `Δt_base` as a symbol on the `A₀` row
   and a dash under a rate scope's `Δt` and `τ`. A draft of 2026-11-28
   followed `show`, with a fixture of `descent` under a `Relative(2, 1)`
   key to provoke the scope's row. The user asked why the rows print at
   all, and ruled the paragraph above. The core's `pending.md` holds the
   same question for `show(::Deployment)`'s block, which the page does
   not wait on. Amended 2026-11-29 (the review of the pin bump to the
   core's `ecae8cb`): the sentence named no table alone, where an
   `Absolute` key over continuous parts also gives an anchor and a grid
   report, which the tab hides too. Amended 2026-11-30 (the inline copies
   unit, `increments/20261129_inline_copies/notes_inline_copies.md`,
   ruling 3): the page held the upper count at the lower one, a guard for
   an `h_min` above half of `h_max`, which no file holds. Amended
   2026-12-27 (the core's D-585, `increments/20261227_step_loop/`): the
   list had three lines, `Δt_frame` and `Δt_base` on the first, `h_max`,
   `h_min` and `attempt_budget` after the algorithm on the second, and on
   the third the steps per frame with the rows that split frames. The
   core has no frame, and gives no count of the steps between ticks in
   its place. Amended 2026-12-27 (the user's look at that increment, its
   ruling 1): the list as first built without the frame had `h_max`,
   `Δt_base` and `h_min` on one line, `show`'s order of that day, and the
   algorithm with `attempt_budget` on the other. `Δt_base` keeps a line in
   the head and does not move to the chart's section, which a model with
   no discrete primitive lacks.*
   *Why:* the build's `2·Δt_base` and the deployment's `1/50 s` are one
   cell before and after binding, which is the relation the notation
   exists to show. The list sits beside what depends on it: `Δt_base` is
   in the caption, `Δt_frame` drives the chart's frame tops, and the
   steps per frame read against the chart. With no schedule row the loop
   reads no base tick, and a rate scope frames only the discrete
   components beneath it, so the tables of a model with no discrete
   primitive say nothing of the run. The same rows are as idle in a
   continuous-only build and in a continuous-only deployment with a
   given `Δt_base`, so the tab keys on the discrete primitive and not on
   the missing base tick. A key declared in such a model stays readable
   in its assembly's `sample_times` parameter, in the pane.
   *Rejected:* a separate table
   of schedule rows; a fifth drawer tab for the deployment, one more
   thing for the keyboard and the map; a section in the root's pane,
   which changes with the open level; for a model with nothing discrete,
   the tables as `show` prints them, with a dash under a scope's seconds;
   a scope's seconds as `2·Δt_base`, a symbol whose value never comes;
   the tables hidden where `dt_base` is missing alone.

10. **The pane's timing: a frames table.** A discrete primitive's timing
    is one small table, a row per frame of answer 3 with the same
    two columns, and no sentence:

    ```
                          period         phase
    scope  fast/outer     Dₛ = 3         Φₛ = 1         ticks of fast/outer
    anchor A₂ (fast)      Dₐ = 6         Φₐ = 3         ticks of A₂
    base grid             D₀ = 36        Φ₀ = 18        base ticks
    seconds               Δt = 3/25 s    τ = 3/50 s
    fast = Absolute(1//50, 0//1) → outer = Relative(2, 1) → hold = Relative(3, 1)
    ```

    The example is `timing_deployment`'s `fast/outer/hold` (answer 16).
    The table stands in the pane's collapsible section TIMING
    (`workspace.md` answer 4), whose heading is the word alone. It fits the narrowest pane, where a value may break after
    its equals sign. Its column heads keep the sketch's words, "period" and
    "phase", and each row's head is titled with answer 3's pair and
    unit.
    A build shows the table without the base grid row, and a component
    on `A₀` shows `Dₐ·Δt_base` and `Φₐ·Δt_base` in the seconds row. The
    scope row of a component `i` is derived against the row of the nearest
    enclosing rate scope `s`: `Dₛ(i) = Dₐ(i) / Dₐ(s)` and
    `Φₛ(i) = (Φₐ(i) − Φₐ(s)) / Dₐ(s)`.
    Where no keyed assembly encloses the component, that scope is the
    root, at `(1, 0)` on `A₀`, and its ticks are base ticks. The row
    then reads "scope the root" and "base ticks". A component
    whose anchor differs from the enclosing scope's has an `Absolute`
    entry of its own and no `(Dₛ, Φₛ)`, so it has no scope row. The anchor's
    name is titled with its declaring key and scope, as on the timing
    tab. The
    derived pair is the component's own `sample_times` entry where it
    has one, the last link of its `rates`, and `(1, 0)` where it has
    none. Under the table one line spells the whole chain from the
    node's `rates`, as `show(::Structure)` prints it, outermost first
    and the component's own link last, an explicit `Relative(1)` as
    `Relative(1, 0)`. A component with an empty chain
    has no line. An assembly that is a rate scope has the same section,
    as the open level and selected as a block, with the same table by the
    same derivation and no chain line, an assembly's node
    carrying no `rates`. In a model with no discrete primitive no node
    has the section, a keyed assembly included (answer 9). This amends
    `workspace.md` answer 4, and
    `visual_grammar.md` answer 6, whose "the authored chain is not shown"
    now holds for color alone.
    *Amended 2026-11-23 (the record at the new pin, the user away): the
    chain was shown nowhere, the root as the outermost scope and the
    test for an `Absolute` entry were unstated, and the example matched
    no fixture. The core carries the chain on the node as `rates`
    (D-467's amendment of 2026-11-20), since an explicit `Relative(1)`
    changes no timing, and `show(::Structure)` prints it, so answer 1
    owes it a place. The check below came back as follows. The core's
    fold gives each child at most one link, its own, composed as
    `m = K·mₛ` and `c = cₛ + φ·mₛ`, and a scope row to every keyed
    assembly (`Redstone.jl/src/structure.jl`, `_child_scope` and
    `_walk!`). So the derived pair is the declared one by construction,
    and it is on every primitive of the 16 fixtures and of the
    deployments built in scratch at the pin. Amended 2026-11-23 (the
    implementation, the user away): the table's place in the pane, the
    words of the root's row and the form of an explicit `Relative(1)`
    were unstated. The heads keep "period" and "phase" as the sketch
    draws them, where answer 3 takes the word "phase" off the pane: a
    head names a column of four quantities, and each row's symbols name
    the quantity. Whether the table fits the narrowest pane was unstated,
    and the tables of `staggered` and of `library`'s `d_pid` overflowed
    the 240 px pane (the cold review's finding 3 and the fixer's
    probes). Amended 2026-11-24 (increment 10's look, 2.5 and 8.1): the
    table was the fact "rate", a small label on a line of its own above
    the table. A component with an `Absolute` entry had a scope row that
    read "opens `A₁` at the root" across both columns. Only the open level
    showed a rate scope's table, under the heading "Rate scopes".
    Amended 2026-11-24 (the pin bump to the core's `fcd3660`, the user
    away): the table's rows read `K` and `φ`, `m` and `c`, `D` and `Φ`
    (the core's D-478). A core `Relative`'s fields were `K` and `φ`.
    Amended 2026-11-29 (the session on a deployment with no base tick):
    a keyed assembly had the section whatever the model held. With no
    base tick its seconds row has no value to print (the core's D-484),
    and with nothing discrete beneath it the table says nothing of the
    run, so the section follows answer 9's key.*
    *Why:* the seconds row holds everything the pane's sentence said, and
    the column heads give the words. The scope pair is what the author
    wrote, so it links the pane to the source, and it needs no change to
    the format. *Rejected:* the sentence kept above the table; the scope
    pair inside the sentence. *To check at the prototype:* in `rates` and
    `closed_loop` a keyed assembly has a scope row and a keyed primitive
    has none, so at most one link lies between a primitive and its
    nearest scope row; the fold's code was not read, and the oracle
    compares against the core's own rate links.

11. **The chart: one row per distinct `(D₀, Φ₀)` over one hyperperiod,
    whole or omitted.** A row is everything that ticks
    together under this deployment: its `D₀` and `Φ₀`, the swatch of every
    triple that lands on it, the count of primitives, and a mark at each
    base tick where it is due. The rows run fastest first, by `D₀` and
    then `Φ₀`. Each swatch is a button with the legend's focus, and the
    row itself takes no click. A press in tier mode turns rate mode on
    first, the legend's focus being rate mode's alone. For `library` at `Δt_base = 1/100 s`:

    ```
    D₀ 1  · Φ₀ 0    ■      9 primitives    ●●●●●●●●●●
    D₀ 2  · Φ₀ 0    ■ ■    2 primitives    ●·●·●·●·●·
    D₀ 2  · Φ₀ 1    ■      1 primitive     ·●·●·●·●·●
    D₀ 10 · Φ₀ 0    ■      1 primitive     ●·········
    ```

    The timeline is drawn whole or not at all. Up to a threshold it fits
    the tab's width when a tick then gets a minimum pitch, and scrolls
    sideways at that pitch otherwise. The tab's own body scrolls then,
    the rows' labels staying in view, so the drawer's keys reach it. Past the threshold it is omitted,
    the hyperperiod's line says so, and the rows
    stay. The threshold is 500 base ticks and the minimum pitch 10 px, so
    the longest timeline drawn is a 5000 px scroll. Each base tick is a
    6 px stroke on the lane in the lighter text color, under the marks.

    A mark sits at its tick's instant, and the timeline spans the
    hyperperiod, whose line stands above the rows (answer 8). This amends
    `workspace.md` answer 7, which had a row per triple.
    *Amended 2026-11-23 (the record at the new pin, the user away): the
    threshold counted base ticks alone, which bounds no frame tops where
    the frame is far finer than the base tick and does not divide it.
    The pitch was a base tick's alone, and the caption covered the
    default alone, not a base tick of several frames. The core's `show(::Deployment)` now charts the same facts (D-471),
    with a row per component, a column per exact unit and a guard at 100
    columns. The page keeps its own rows, pitch and threshold. Amended
    2026-11-23 (the implementation, the user away): a swatch's press in
    tier mode, what scrolls under a long timeline, where a mark sits,
    the closing frame top and the two lines on the periods were
    unstated. The frame counted toward the threshold and the pitch even
    where `Δt_frame` divides `Δt_base` and no line is drawn, so a frame
    of a tenth of a tick spread each tick over 60 px and a finer one
    omitted a chart whose ticks fit (the cold review's finding 7). The
    amendment of the record at the new pin gave its reason for a frame
    that does not divide the tick, and its words reached further.
    Amended 2026-11-24 (the pin bump to the core's `fcd3660`, the user
    away): the counts were written `D` and `Φ` (the core's D-478).
    Amended 2026-11-27 (the look pass, 9.1 to 9.4): the two constants
    were left to the look pass, at 1000 base ticks and 6 px, and the base
    ticks' strokes were 4 px in the border color. Amended 2026-12-27 (the
    core's D-585, `increments/20261227_step_loop/`): the timeline spanned
    the joint period, the least common multiple of the hyperperiod and
    `Δt_frame`, with a line for it where it outlasted the hyperperiod.
    Vertical lines marked the frame tops where some base tick was not
    one, and a caption gave the frames in one base tick elsewhere. The
    threshold and the pitch counted the frame where its tops were drawn.
    Each row said whether its ticks split frames.*
    *Why:* §9.2 has the schedule answer "what coincides with what", and
    `visual_grammar.md` answer 6 keys color on the triple because where
    an anchored clock lands is the deployment's fact, which a row per
    `(D, Φ)` shows directly. `closed_loop` is one row with ten swatches
    where a row per triple gives ten identical rows. The components table
    keeps one row per primitive, so nothing is lost. A partial timeline
    is a sample: rows with `D = 7` and `D = 11` meet again only at tick
    77. The lines show where a frame is cut and into how many spans,
    which the text cannot. *Rejected:* a row per component, as `show`
    prints; a row per triple; a window of the first ticks; a zoomable
    timeline; the frame as text alone; the lines over one hyperperiod
    when the pattern does not close there. *Cost accepted:* the frame
    tops go beyond `show`, the rule of answer 1 setting the minimum.

12. **The staging.** The core's work came first, in four parts: the
    notation; the grid report derived from the structure; the
    descriptor, with the writer's `@ref` targets and the schema's record
    path; and `show(::Deployment)` in the notation. Increment 10 follows
    in three steps: the pin bump, this record brought to the new pin,
    and the implementation, which draws the timing tab, the pane's
    frames table, the chart and the legend. Increment 10b draws the
    events, and runs before the look pass and the release: 10, 10b, the
    look pass, 11.
    *Amended 2026-11-23 (the record at the new pin, the user away): the
    core's parts were still to come, and increment 10 was one step that
    moved the pin and drew. The parts landed as the core's D-464, D-466,
    D-467, D-468 and D-471. The user split the increment in three on
    2026-11-22, and the pin bump landed on 2026-11-23 at the core's
    `7ea3600`.*
    *Why:* the timing tab is rebuilt in this increment and the format is
    free until the release, so the page is built once against the final
    shape. 10b comes before the release because its design session may
    still change the format, which is free only until then (answer 2).
    It comes before the look pass because an event mark changes the
    canvas the pass judges. The release then ships at the parity of
    answer 1, and the README's images show the events. *Rejected:* 10b
    after the release, the soonest release, with a page that omits
    printed facts, a format frozen before its drawing is designed, and a
    second capture and release; 10b between the look pass and the
    release, the same delay with the marks judged twice. *Cost accepted:*
    the release waits for 10b.

13. **The legend: a short line, room in the fit, the peach as step 0.**
    A line keeps what a color needs, how fast its clock runs and which
    clock it is. A build's line gives the seconds pair and the anchor, a
    deployment's the base grid's pair, `Δt` and the anchor:

    ```
    build                                deployment, Δt_base = 1/100 s
    ■ continuous                         ■ continuous
    ■ Δt_base   · τ 0          A₀        ■ D₀ 1  · Φ₀ 0    1/100 s   A₀
    ■ 2·Δt_base · τ 0          A₀        ■ D₀ 2  · Φ₀ 0    1/50 s    A₀
    ■ 2·Δt_base · τ Δt_base    A₀        ■ D₀ 2  · Φ₀ 0    1/50 s    A₂
    ■ 1/50 s    · τ 0          A₂        ■ D₀ 2  · Φ₀ 1    1/50 s    A₀
    ■ 1/10 s    · τ 0          A₁        ■ D₀ 10 · Φ₀ 0    1/10 s    A₁
    ```

    A deployment's line reads as its chart row's label does (answer 11).
    The anchor stays on the line, bare, because two triples can land on
    one `(D₀, Φ₀)` and are still two colors. The tooltip gives the
    anchor's key and declaring scope, `Dₐ`, `Φₐ` and, on a deployment,
    `τ`. The continuous line comes first. A build's lines follow in the
    palette's order, and a deployment's by `D₀` and then `Φ₀`, ties in
    the palette's order, so an extra's number can stand out of order
    there. The legend is no taller than the viewport less its insets and
    scrolls inside past that, and a line focused from elsewhere scrolls
    into view. The fit
    avoids the legend's box: it computes two candidates, one leaving the
    legend's height free at the bottom and one leaving its width free at
    the left, and takes the larger scale, the bottom one on a tie and
    the whole viewport where neither leaves room. It applies while a
    legend shows, and a change of mode does not fit again. What the type labels cost the
    fit scale, and the text levels' floors that depend on it, stay the
    look pass's. The peach is step 0 of the palette and nothing more,
    and the palette order stays a function of the build alone, so a
    model keeps its colors when it is deployed. The palette's comment,
    which calls the peach the base grid's color, is corrected. This
    amends `visual_grammar.md` answer 6 and `workspace.md` answer 7.
    *Amended 2026-11-23 (the implementation, the user away): the
    tooltip's scope, the tie, the fallback and when the fit applies
    were unstated. Of the 16 fixtures' roots the fit costs `large`
    alone, whose 43 lines take its scale from 0.083 to 0.062. The text
    then put `D`, `Φ` and `τ` after the declaring scope, the reverse of
    the page as built (the cold review's finding 6). Amended 2026-11-24
    (the pin bump to the core's `fcd3660`, the user away): a line read
    `m` and `c`, and its tooltip `D` and `Φ` (the core's D-478). Amended
    2026-11-25 (the keyboard session,
    `increments/20261125_keyboard_legend/notes_keyboard_legend.md`): a
    line read its anchor with its key, `Dₐ` and `Φₐ`, then `Δt`, as
    `A₂ (dss) · Dₐ 1 · Φₐ 0` and `1/50 s`, on a build and a deployment
    alike, a deployment changing the `Δt` of the `A₀` lines alone; `D₀`,
    `Φ₀` and `τ` stood in the tooltip; a deployment's lines kept the
    palette's order; the answer amended the roadmap's ruling that a line
    gains the concrete pair, which a deployment's line now follows; and a
    legend taller than the canvas was cut at its top, `large`'s at 714 px
    in a viewport of 1100 by 700 (increment 10's review).*
    *Why:* the full line, `A₁ (fast) · m 2 · c 0 · D 8 · Φ 0 · Δt 1/25 s
    · τ 0`, is too long for a canvas corner, and `closed_loop` has ten
    lines. The timing tab and the chart show `D`, `Φ` and `τ` in full,
    and the chart's swatches carry the legend's focus. Every line names
    its anchor, so a color needs no fixed meaning. *Rejected:* the
    concrete `(D, Φ)` on every line; the legend overlaying the drawing
    and collapsing to a chip; the legend leaving the canvas for the
    frame; the peach reserved for `A₀ · m 1 · c 0`, which costs
    `closed_loop` a color it is already short of.

14. **A root input's `pinned`: the meet's.** The writer computes D-168's
    meet for each root input and writes it in the row's existing `pinned`
    field. It is true when some consumer's entry refuses the root
    input's type walked to a `Dual`: a continuous consumer by its
    `Pinned` marker or by an abstract entry that admits no `Dual`, a
    discrete one by tier. The meet needs no `Dual` activation, since a
    consumer's entry at a scalar is a function of its declaration, its
    tier and the scalar (`Redstone.jl/src/declare.jl`, `contract_at`).
    The row also gains `pinned_by`, the consumers whose entries refuse,
    each an endpoint, an empty array when none:

    ```json
    {"name": "h_ref", "type": "Float64", "kind": {"kind": "float"}, "pinned": true,
     "pinned_by": [{"path": "pid_controller/h_ctl", "port": "r"}]}
    ```

    The cause has no key: a consumer on the discrete tier pins by tier,
    one on the continuous tier by declaration. In the core,
    `show(::Structure)` marks each input route that ends at a pinning
    consumer, "pinned by tier" or "pinned by declaration", from the list
    `linearize`'s refusal already builds. The root-inputs tab shows the
    pinned mark again and marks those consumers among a root input's
    terminal consumers, with the cause. The mark is a column of the tab
    with the cause in its title, and each pinning consumer is followed
    by `show`'s words, "pinned by tier" or "pinned by declaration".
    The mark shows on the root input's tag too, a diamond after its
    name as a primitive's pinned face has, and its pin's and port's pane
    say "pinned" or "not pinned", the root's faces table marking it with
    ◆. The page states no verdict on
    seedability. §14.10's type rule,
    a `Float64` leaf reached by at most one index step, shows in the
    type and kind columns, and the help page states it once. This amends
    `workspace.md` answer 6, whose note of 2026-11-11 dropped the mark,
    and `descriptor_design.md` answer 7, which takes `pinned_by`.
    *Amended 2026-11-23 (the record at the new pin, the user away): the
    example named a consumer that no fixture has, and it is now
    `closed_loop`'s. Where the mark shows beyond the tab was unstated,
    and `pending.md` holds the question for the tag and the pane. The
    check below came back: an `AbstractFloat` entry pins, verified by
    running in the core's descriptor increment
    (`Redstone.jl/design/increments/20261120_descriptor_content/notes_descriptor_content.md`,
    section 4). Amended 2026-11-23 (the implementation, the user away):
    the form of the mark and of the cause was unstated, and the answer
    did not say that it amends `descriptor_design.md` answer 7, whose
    note cites it. Amended 2026-11-26 (the user's ruling): the mark,
    the tab's alone in increment 10, shows on the tag and in the pane.*
    *Why:* the field was `false` in every file, the writer reading the
    type the wire pass had stripped of its marker, so the ruling corrects
    a field. §8.2 gives the word: "the root input pins at every
    activation if any consumer's entry pins". The input routes list each
    terminal consumer of each root input, the set the meet runs over, so
    a mark there names the consumer and the cause where the user already
    reads. The cause decides the remedy (§14.10): a declared pin can be
    promoted, a pin by tier cannot. With the mark in `show`, the parity
    rule brings the consumers into the format, and the page's marks are
    exact. The build refuses a marker below the top of an entry (D-265),
    so a face's flag covers every declared pin, and the one pin a client
    could not see for itself is the abstract entry's, which subtyping
    decides. *Rejected:* the tab silent, the user learning at
    `linearize`'s refusal; the client deriving the pin from the
    consumers' flags and tiers, a second implementation of the meet that
    misses the abstract entry; a `seedable` verdict in the format, which
    would be per tap, a vector input having one per component; `show`
    unchanged, the page alone carrying the fact; the word "pinned" beside
    the name on `show`'s heading, which says the input is frozen and not
    by whom or why; a root-inputs table in `show` with the types, which
    the user wrote. *To check when the core's part is built:* that an `AbstractFloat` entry pins, which
    was read off `_accepts_wire` and not run.

15. **The `@ref` links: the writer adds the target, the page reads it.**
    The writer rewrites each bare link whose name, an identifier or a
    dotted path of identifiers, resolves from the type's module to a
    binding its owner exports. It adds the owner as the target and keeps
    the text, so `` [`Pinned`](@ref) `` in a `Library` docstring becomes
    `` [`Pinned`](@ref Redstone.Pinned) ``. A name that resolves to a
    module takes the module as its target. Any other link stays as
    written, a macro's or an operator's among them. The page links a target under
    `Redstone.` to the core's API page, whatever the type's module. A
    glossary id links only in the docstring of a type under `Redstone.`.
    Until the core's export audit the writer rewrites none of the core's
    own links, so until then a bare link in the docstring of a type
    under `Redstone.` still joins to that type's module, as the page did
    before the pass. Every other link shows as its text. That
    holds for a target that is the module `Redstone` itself, which is
    not under `Redstone.`, and for a target written without a module.
    The pin bump
    that follows the audit drops the joining, and a bare link is then
    text everywhere. This
    amends `descriptor_design.md` answer 10 and `build_release.md`
    answer 7.
    *Amended 2026-11-21 (the core's D-467, commits 81d6b76 and fb4c3dc):
    the rule named neither the form of a name nor a module's target, and
    a module's own name took the target `MyPkg.MyPkg`. The core's run
    counted 124 bare links in 45 component docstrings, where the session
    counted 121 in 42 below. The checks below came back as follows. No
    bare link names an exported binding, since the core exports nothing
    until its export audit (D-226), so the pass rewrites none of them.
    The docs build's check lists `Redstone` alone (`docs/make.jl`,
    `modules = [Redstone]`) and leaves `Redstone.Library` outside it.
    Amended 2026-11-23 (the record at the new pin, the user away): the
    page was to show every bare link as its text at once. At the pin no
    bare link in any fixture has a target, so that rule would turn each
    into plain text. `library` has 101, of which the joining links 97 to
    a name that stands on the API page. The joining stays until the
    audit, at the cost of the four it still sends to a dead anchor, from
    `Redstone.Library` into `Redstone`: `Pinned` twice, `StopFlag` and
    `stop_reason`. The answer also amended a roadmap ruling on the
    joining as a fallback, which the roadmap no longer holds. Amended
    2026-11-23 (the implementation, the user away): the two targets the
    text now names were unstated, and a link written with an unqualified
    target joined to the type's module.*
    *Why:* the page joined a bare name to the type's module, so the 9
    bare links from `Library` into `Redstone` were dead, `Pinned` and
    `Group`'s `local_wires` among them. At the core's tip the 42
    component docstrings hold 277 glossary links, 112 bare links into
    the type's own module, those 9 and 2 links qualified as written, and
    every bare one is a plain identifier that resolves. The core's docs
    build checks that every exported name with a docstring stands on the
    API page (`checkdocs = :exports`), so a link to an exported name has
    its anchor by construction. After the writer's pass a bare link is
    one that did not resolve, and joining it to a module makes a dead
    link. A rule on the target lets a user's docstring reach the core's
    API page. *Rejected:* the module-joining kept as a fallback;
    `which(mod, name)` alone, which also qualifies an internal name with
    no anchor; the text qualified with the target, which changes what the
    author wrote; a glossary id linked from a user's docstring, a user's
    `g-…` id not being the core's. *To check when the core's part is
    built:* that the 121 bare links all name exported bindings, and that
    the docs build's check covers `Redstone.Library`.

16. **The fixtures: eleven more deployments, `descent` rebuilt, and the
    models for the cases that need the writer.** Since the pin bump the
    script builds `descent` itself, the plant with a `GroundContact` and
    a `StopRequest`, the core's examples having dropped it, and the tests
    that read `descent.json` stay as they are. Ten deployments join
    `flight_modes_deployment`:

    | fixture | what it shows |
    |---|---|
    | `flight_modes_deployment`, `h_max = 1//400`, `Δt_base = 1//200` | the tutorial's last model, the examples' largest: 20 rows on the base grid alone, on three periods under three rate scopes, three chart rows of one swatch; two root inputs pinned by tier, and an enum root input |
    | `library_deployment`, `h_max = 1//100`, `Δt_base = 1//100`, `localization_abstol = 5e-7` | 13 rows on 4 distinct `(D₀, Φ₀)`, `(2, 1)` among them and `(2, 0)` from two triples; a grid report with two pool entries; a base tick finer than the coarsest admissible `1//50`; events, localized to a width in seconds |
    | `rates_deployment`, `h_max = 1//100`, `Δt_base = 1//200` | rate scopes on anchors alone: 3 rows, 3 scope rows and a hyperperiod of 40 |
    | `approach_deployment`, `h_max = 1//400`, `Δt_base = 1//200` | chapter 7's model as the chapter deploys it, on the base grid alone: 17 rows on three periods under three rate scopes, and the examples' one event, `gear`'s `touchdown`, which 10b draws |
    | `events_deployment`, `h_max = 1//100`, `Δt_base = 1//100`, `firing_budget = 2`, `localization_reltol = 2.5e-5`, `localization_budget = 16` | the events' cases: 7 events over 5 primitives, localized and not, two keyed members and one nested two deep, a primitive with three; the event parameters off their defaults |
    | `autopilot_deployment`, `h_max = 1//400`, `Δt_base = 1//200` | chapter 5's loop, the README's pictures: 14 rows on three periods under three rate scopes, three rates at `cascade` |
    | `continuous_deployment`, `h_max = 1//100` | `descent` keyed as `craft` at `Relative(2, 1)`, with no `Δt_base`: no `dt_base`, no schedule row and one scope row over continuous parts, so the head list without `Δt_base`, the tab's one sentence and no pane's TIMING |
    | `anchored_continuous_deployment`, `h_max = 1//100` | `descent` keyed as `craft` at `Absolute(1//50)`, with no `Δt_base`: an anchor, a grid report and a derived `Δt_base` of `1//50` with nothing discrete, so the head list with `Δt_base` and the tab's one sentence, no anchors table and no Base grid section |
    | `whole_seconds_deployment`, `h_max = 1//100`, `Δt_base = 1//1` | a grid whose coarsest tick is a whole second, so no prime line; six rows, three of them on anchors of 2147483647, 2147483629 and 2147483587 s, so a hyperperiod past `2^53` and the chart omitted at the default threshold; a component on the base grid slower than one on a 2 s anchor, so the sort by exact `Δt` leaves the palette's order |
    | `discrete_root_deployment`, `h_max = 1//100`, `Δt_base = 1//150` | a discrete primitive as the root: one row, `/`; a hyperperiod of one base tick; the root's own input pinned by tier; the pane's scope row reading "the root" at `(1, 0)` |
    | `fine_base_deployment`, `h_max = 1//100`, `Δt_base = 1//100` | one sample-and-hold keyed at `Absolute(1//50)`, the one anchor and the one row: a base tick finer than the coarsest admissible `1//50` with every pool factor 1, so the base grid's first line names both ticks and no sentence follows it |

    A case no model shows is served in one of two ways. An inline copy,
    a committed fixture edited in the test, serves where the edit
    cannot make the file disagree with itself: it edits the fields of
    one object, and nothing else in the file follows from them.
    A proposing algorithm edits `algorithm` and adds an
    `h_min` of at most half of `h_max`. A warning edits its path and its
    message. The writer's output serves where an edit would reach a
    second object or a second section, whatever a probe says of the
    edited file. A file the core cannot write serves no test but the
    loader's. A legal file it writes for no model today keeps a copy
    whose tests say so: a deployment's own warning, and a wire-pass
    failure given a structure, the only way to draw a port or a wire
    mark (`rules.md`, "A wire mark on a fixture"). A synthetic model,
    `timing`, holds the first cases that need the writer, in the
    pattern of `kinds` and `library`:

    - an anchor with a nonzero `τ(a)` and a pool entry with alternatives,
      which one entry gives: `Absolute(1//10, 1//300)` beside
      `Absolute(1//50)` has an offset of factor 6 with the alternatives
      `0` and `1/50`;
    - a root input pinned by declaration, through a continuous consumer
      whose entry is `Pinned`, beside one pinned by tier;
    - the frames table's cases that no other fixture has, all beneath
      the scope `fast/outer`, itself `Relative(2, 1)` under `fast`: a
      keyed primitive `hold` at `Relative(3, 1)`, answer 10's example;
      an explicit `Relative(1)`; and a nested scope `deep` at
      `Relative(2, 1)`, so that the derivation divides by a `Dₐ(s)` above
      1 and subtracts a `Φₐ(s)` above 0.

    `timing` is committed as a build and as a deployment,
    `timing_deployment`, at `h_max = 1//100` with no `Δt_base`, so
    that the core derives `gcd(pool)`, `1//300`. The deployment adds an
    anchor with `Φ₀(a) = 1`. A deployment's own warning, which no core kind raises
    since the core's D-485, is an inline copy's. The timeline past the threshold needs no file: a
    unit test passes a small threshold.

    The third pin bump, to the core's D-484, adds two deployments and
    keeps the others' files as they are:

    - `continuous_deployment` is `descent` as the child `craft` of a
      `Group` keyed `sample_times = (craft = Relative(2, 1),)`, its two
      inputs wired to `craft/δe` and `craft/δt`, deployed at
      `h_max = 1//100` with no `Δt_base`. Its file has no `dt_base`,
      no anchor and no schedule row, and one scope row, `craft` at
      `(2, 1)`. Each primitive beneath the key takes its timing
      `(0, 2, 1)` and one rate link, and the root's `sample_times`
      parameter shows the key. So it shows the head list without
      `Δt_base`, the tab's one sentence and no pane's TIMING, the rate
      scope's included (answers 9 and 10). An inline copy that adds a
      `dt_base` serves the continuous-only deployment with a given base
      tick, one independent field: given `Δt_base = 1//100` the writer
      writes the same file and that field.
    - `anchored_continuous_deployment` is the same model under
      `sample_times = (craft = Absolute(1//50),)`, deployed the same way.
      It derives `Δt_base = 1//50`, and its file holds one anchor, a grid
      report with `admissible` and one scope row, and no schedule row. So
      the head list holds `Δt_base: 1/50 s` and the tab the one sentence,
      with no anchors table and no Base grid section (answer 9).
    - `library_deployment` and `approach_deployment` hold unanchored
      discrete components, which D-484 refuses without the keyword. They
      take `Δt_base = 1//100` and `Δt_base = 1//200`, the values the
      frame gave them.
    - `events_deployment` is anchored throughout, and an absent keyword
      would derive `1//50` where the frame gave `1//100`. It takes
      `Δt_base = 1//100`.
    - `timing_deployment` drops `Δt_base = :derive`, which retires, and
      derives the same `1//300`. Its file loses the `GridUtilization`
      warning (the core's D-485).

    The inline copies unit of 2026-11-30 adds five fixtures for the
    cases its tests had pinned on copies that reached past one object,
    the two deployments above and three more:

    - `anchors`, a build: a period's pool entry before an offset's, both
      with a factor above 1; an anchor at `1//1099511627791`, whose
      cofactor the report flags unfactored; two triples of one exact
      period on two anchors, a tie the anchor's index breaks;
      `fast/outer/hold` under
      an unkeyed `outer`, so its nearest scope is a grandparent; and a
      primitive with no output port, first in the execution order;
    - `event_root`, a build: a primitive root that declares an event;
    - `failure_user_types`, a failure with its structure: an algebraic
      loop whose every hop a user's assembly type holds, so each hop
      links to its declaring method, where a core `Group` links none.
    *Amended 2026-11-23 (the record at the new pin, the user away): the
    two checks below came back (the pin bump's notes). `closed_loop`'s
    `h_ref` is pinned by tier, and `V_ref` too. A pool entry carries
    alternatives when it is an offset that alone refines the grid, which
    one `Absolute` entry provokes, so the case stays in `timing`.
    `approach_deployment` had no frame and takes the examples' own.
    The inline copy was one field's edit, where the proposing case
    edits two. `timing` was a build alone and held three cases. A nonzero `τₖ`
    reaches a schedule row only through a deployment, and the frames
    table's cases need the node's `timing`, its `rates` and the scopes
    to agree. The three deployments and a candidate `timing` were built
    in scratch at the pin, and the figures above are theirs. Amended
    2026-11-23 (the implementation, the user away): the five new
    fixtures hold 390,350 bytes beside 988,119, where the cost accepted
    below estimates about 300 kB beside 870. Amended 2026-11-24 (the pin
    bump to the core's `fcd3660`, the user away): the counts were written
    `(D, Φ)`, `mₛ`, `cₛ` and `Φₖ` (the core's D-478). Amended 2026-11-28
    (the pin bump to the core's `08c38aa`): `approach_deployment` showed
    11 rows on 11 anchors, two clocks, before the tutorial's increment 1b
    gave the example `Relative` rates. `autopilot_deployment` joined the
    table by increment 11's C4, and `events_deployment`, added by
    increment 10b, joined it then; the lead counted four deployments and
    three joining `closed_loop_deployment`. Amended 2026-11-29 (the
    session on a deployment with no base tick): the paragraph on the
    third bump joined, ahead of the bump, which amends the table and
    the paragraph on `timing_deployment`. Its figures are a probe's, the
    seven deployments built with no `Δt_base` at the core's `78154ef7`.
    The draft of 2026-11-28 had `descent` under a `Relative(2, 1)` key,
    to provoke a scope's row that answer 9 no longer draws. Moving the
    two anchored fixtures to `1//50` would rewrite their checks and show
    nothing new, `autopilot_deployment` having two frames in one base
    tick. Amended 2026-11-29 (the pin bump to the core's `ecae8cb`): the
    table gave `closed_loop_deployment`, `library_deployment`,
    `approach_deployment` and `events_deployment` no `Δt_base`, the
    frame giving it, and had no `continuous_deployment` row. The lead
    counted six deployments and five joining. `timing_deployment` was
    deployed at `Δt_base = :derive`, which the core's D-484 retires, and
    carried the deployment's own warning, a `GridUtilization`, which its
    D-485 retires. The figures came back as the probe gave them. Amended
    2026-11-29 (the review of the pin bump to the core's `ecae8cb`):
    `continuous_deployment` was `descent` itself, and the checks on a
    keyed assembly over continuous parts ran on inline copies of
    `containers` with one hand-written scope row. The writer also gives the primitives beneath the key their
    timing and a rate link, the parent's parameter the key and a
    deployment's schedule the scope's counts, so the copies disagreed
    with themselves, against the rule on inline copies above.
    `anchored_continuous_deployment` did not exist, and no check pinned
    the tab's hiding of the anchors and the grid report. The title
    counted seven deployments, the lead six joining and the third bump
    one. Amended 2026-11-30 (the inline copies unit,
    `increments/20261129_inline_copies/notes_inline_copies.md`, rulings 1,
    4 and 5): an inline copy was a deployment's alone, its rule stopped at
    "cannot make the file disagree with itself", and an audit found about
    twenty copies that left a dependent field stale, three that scaled
    every count of three sections by hand and several of files the core
    cannot write (`increments/20261129_inline_copies/audit.md`). The title
    counted eight deployments and one model, and the lead seven joining.
    Amended 2026-12-02 (the pin bump to `8f25b20`, the user's ruling 1 in
    `increments/20261202_pin_8f25b20/`): `closed_loop_deployment`, the
    core's examples having dropped `closed_loop`, gave way to
    `flight_modes_deployment`; its row read "ten rows on one `(D₀, Φ₀)`:
    one chart row with ten swatches; two root inputs pinned by tier", at
    `Δt_frame = 1//100` and `Δt_base = 1//100`, the keyword's paragraph
    naming it beside `events_deployment`. Amended 2026-12-02 (the same
    unit's rulings 7 and 12): `fine_base_deployment` joined. The title
    counted ten deployments, and the lead nine joining. Amended 2026-12-10
    (the user's ruling, `increments/20261210_tutorial_images/`):
    `approach_deployment` ran at `Δt_frame = 1//200`, the examples' frame,
    and its row called it the tutorial's model on the base grid alone. No
    check rested on its frame equal to its base tick, which
    `library_deployment` and `events_deployment` still show. Amended
    2026-12-27 (the core's D-578, D-582 and D-585,
    `increments/20261227_step_loop/`): each deployment gave a `Δt_frame`,
    which its `h_max` now takes. The table told the frames in a base tick
    and the rows that split frames, an inline copy edited `dt_frame`, and
    `library_deployment` held the default tolerance.*
    *Why:* `descent` has three primitives and about twenty test files
    read it, where `approach` has 19 under a child `vehicle`, so the move
    would rewrite every assertion on a path or a count for nothing. Each
    deployment shows what no other does. A hand edit that must keep two
    sections in agreement tests the test's arithmetic and not the
    writer's, and a hand edit of one independent field cannot make a file
    disagree with itself. *Rejected:* the tests moved to a fixture of
    `approach`; `autopilot` committed, 8 rows on the two clocks
    `approach` already has; an inline copy for a nonzero `τₖ`, which
    moves every row beneath the anchor. *Cost accepted:* about 300 kB of
    new fixtures beside 870. *To check at the pin bump:* that
    `closed_loop`'s `h_ref` is pinned by tier, which gives the tab its
    first pinned root input; and what makes a pool entry carry
    alternatives, the case leaving `timing` for `pending.md` if it is
    costly to provoke.

17. **The core's homes and the order of the work.** Five log entries
    carry the session's rulings on the framework and the format, each
    with its spec edit. They are the core's D-464, D-466, D-467, D-468
    and D-471, in the table's order:

    | entry | position | annotates | spec |
    |---|---|---|---|
    | the notation | an anchor's period is `Δtₖ`; `Anchor.T` and `Absolute.T` become `Δt`; `Absolute(Δt, τ)`; a component's phase in seconds is `τ` | D-261's `(T, τ)` | §9.2, §10.5, the glossary's anchor and phase entries |
    | the grid report's placement | the report is derived from the anchors; `show(::Structure)` prints it; `Deployment` drops `grid` | D-254, under D-261 | §9.2 |
    | the descriptor's content | the parity rule; the format at 1.0 and free until the release; the flat deployment body; `schedule` with the anchors' rows; `events`; `grid` in `structure`; the key `dt`; the `@ref` targets | D-432's third bullet, D-433's docstring bullet | §13.9 |
    | a root input's pin, shown and carried | `show(::Structure)` marks each input route that ends at a pinning consumer; the descriptor's `pinned` is the meet's and `pinned_by` lists the consumers | D-433's bullet on a root input's `pinned`, D-257 | §9.2, §13.9, with a pointer from §14.10 |
    | `show(::Deployment)` in the notation | one row per component with `m`, `c`, `D`, `Φ`, `Δt` and `τ`; the anchors' `Dₖ` and `Φₖ`; the chart with the frame tops | D-257's chart | §9.2 |

    When 10b runs and which fixtures are committed earn no entry. The
    work ran in this order: this record's close, with its parents'
    notes, the roadmap and `pending.md`; the core's `pending.md`; the
    core's four parts, each as a spec and log commit followed by its
    code, the descriptor's part landing two entries; the push, on the
    user's word; increment 10, from the pin bump (answer 12).
    *Amended 2026-11-22: the five entries were to be the next five
    numbers of the core's log. They are not, since D-465, D-469 and
    D-470 landed among them: the build's refusal of a structure no
    deployment binds, the retirement of `Period` and `Hz`, and the
    refusal of a `localization_tol` that is not finite. All four parts
    are landed and pushed, and the core's `pending.md` has retired their
    bullet. Amended 2026-11-23 (the record at the new pin, the user
    away): the text still gave the numbers as the next five and the
    order as work to come, with part four and the tutorial's loose
    change free to run beside increment 10. Both ran first. The note of
    2026-11-22 stood after the Why paragraph. Amended 2026-11-24 (the pin
    bump to the core's `fcd3660`, the user away): the core's D-478
    superseded D-464 and D-479 gave the letters beside it. The table states
    the five entries as they landed, in D-464's letters.*
    *Why:* the core's `design/rules/log_rules.md` gives an entry to a
    design ruling with rejected alternatives and, by D-314 and D-448, to
    a rename, and none to the order of work. The root input's pin stands
    apart from the descriptor's content because it changes `show` and
    rests on §8.2's meet. The record lands before the spec because it is
    the session's minutes and not normative; `AGENTS.md`'s "lands there
    first" binds the page's code, which waits for the pin. The inspector
    reads the descriptor and never `show`'s text, so it needs parts one
    to three alone. *Rejected:* one entry for the descriptor with the
    root input's pin inside it; the record kept a draft until the spec
    lands.

## Design axes

What this record hands on stands in `roadmap.md`'s staging, increments
10 and 10b, and in the first bullet of `Redstone.jl/design/pending.md`,
the core's four parts. *Amended 2026-11-22: the four parts are landed and
pushed, and that bullet is retired.*

## Glossary

Terms are defined in `glossary.md`.
