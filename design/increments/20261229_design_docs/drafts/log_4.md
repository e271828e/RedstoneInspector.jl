# Draft log entries of chapter 4

### I-one-notation — Name every timing quantity by its symbol

**Status.** ratified

**Position.** The page names each timing quantity by the symbol that the
core's D-478 gives it, and by no word beside it.

- The rule covers the timing tab, the detail pane, the legend and their hover
  titles. The help page defines each symbol in words and states the law.
- The words "period" and "phase" stand only as the heads of the pane's timing table.
- An anchor reads `A₁ (key)`, and the base grid `A₀ (base)`.

**Spec.** §4.1, §4.5, §5.15

**Rationale.** The page once printed one quantity as "phase" in the legend and
as "offset" in the pane, while the core gave "phase" to another. One quantity
had two words, and each word had two quantities. With one set of symbols the
page and the REPL agree. The price is a clash with user names. A parameter
named `τ`, as `FirstOrderLag`'s, shows beside a timing `τ`, and the section
that a letter stands in tells them apart.

**Rejected.**
- *Symbols in the tables and words elsewhere:* the reader translates between
  the legend and the tab.
- *The page renaming alone, without the core:* the core's D-464 rejects it.
- *The grid report in `show`'s words:* it puts "offset" on the tab, and the
  symbols carry the same facts.
- *The bare index in the anchor's column:* the key tells the reader which
  entry declared the anchor.
- *Superseded position — the law's equations as a caption on the timing tab:*
  they repeated the help page.

### I-exact-timing — Derive the seconds and the hyperperiod in the page, as exact fractions

**Status.** ratified

**Position.** The page computes a row's seconds, the pair in scope ticks and
the hyperperiod from the integers of the file, over integers of any size. It
multiplies no float.

**Spec.** §4.2

**Rationale.** Three ticks of `1//10` in floats read `0.30000000000000004`.
Coprime periods take the hyperperiod past `2^53`, where a JavaScript number
stops being exact. The least common multiple is one derivation over integers
that the file holds, and `show` computes it from the same rows. The counts in
base ticks come from the file, since a page that bound the schedule would hold
a second implementation of binding (the core's D-467).

**Rejected.**
- *The hyperperiod as a field of the format:* it would be the format's only
  number in a string.

### I-one-set-of-tables — Let a deployment add columns to a build's tables

**Status.** ratified

**Position.** The timing tab has the same tables for a build and for a
deployment. A deployment adds the columns `D₀` and `Φ₀`, and its seconds
replace the multiples of `Δt_base`.

**Spec.** §4.3

**Rationale.** The build's `2·Δt_base` and the deployment's `1/50 s` are one
cell before and after binding. That relation is what the notation exists to
show.

**Rejected.**
- *A separate table of the schedule's rows:* it parts the two halves of that
  relation, and the reader joins them by path.
- *A drawer tab for the deployment:* one more tab for the keyboard and the
  reader, over the same components.
- *A section in the root's pane:* the pane changes with the open level.

### I-head-list — Show the step's floor and the attempt budget only where the method uses them

**Status.** ratified

**Position.** The timing tab's head list holds the algorithm with `h_max` on
one line and `Δt_base` on the next. `h_min` and `attempt_budget` join the
first line under an algorithm that proposes its steps, and no other.

**Spec.** §4.3

**Rationale.** A fixed-step method uses neither quantity. The core's rule that
the descriptor carries what `show` prints (D-467) binds the file, which still
holds both. The base tick keeps a line of its own, so that a deployment that
binds none loses the line and nothing else.

**Rejected.**
- *Superseded position — both under every algorithm, as `show` prints them:*
  the reader takes a parameter that plays no part for one that does.
- *`Δt_base` in the chart's section:* a model with nothing discrete has no such
  section, and its deployment can still hold a base tick.
- *Superseded position — `h_max`, `Δt_base` and `h_min` on one line, and the
  algorithm with `attempt_budget` on the other:* it separates the method's
  quantities.

### I-base-grid-section — Give the grid report a section of its own, in sentences

**Status.** ratified

**Position.** The grid report stands under the heading "Base grid", after the
anchors. Each entry that refines the grid has a sentence, and an entry that
does not has none. The prime factors stand apart under their own label.

**Spec.** §4.3

**Rationale.** A reader looks here for the entry that forces a fine grid and
for what to declare instead. The factors must show on the page. The core's
only diagnostic with the report is a refusal, and a model that deploys raises
none.

**Rejected.**
- *Superseded position — each entry's factor as `×6` beside its value in the
  anchors table:* the table did not say what the factor counts.
- *Superseded position — the report's lines directly under the anchors table:*
  with no heading, the prime rows read as part of the line above them.
- *The whole number that the base tick divides the coarsest one by, as
  `show(::Deployment)` prints it:* the two values give it.

### I-chart-rows — Give the chart a row for each distinct pair in base ticks

**Status.** ratified

**Position.** A row of the hyperperiod chart is one distinct `(D₀, Φ₀)`, with a
swatch for each triple that lands on it and a count of its primitives.

- The rows run by `D₀` and then by `Φ₀`.
- A swatch is a button with the legend's focus. In tier mode it turns rate
  mode on first. The rest of the row takes no click.

**Spec.** §4.4

**Rationale.** The schedule answers what coincides with what. Two triples on
different anchors have different colors, and whether they tick together is the
deployment's fact. A row for each pair shows it directly. The components' table
keeps a row for each primitive, so nothing is lost.

**Rejected.**
- *A row for each component, as `show` prints:* the components' table has them,
  and many rows would be identical.
- *A row for each triple:* a model with ten anchors at one rate showed ten
  identical rows, where one row with ten swatches states the coincidence.
- *A swatch disabled in tier mode:* a control that does nothing, where the
  press can turn on the mode it needs.

### I-chart-whole — Draw the timeline whole, or omit it past 500 base ticks

**Status.** ratified

**Position.** The chart draws one whole hyperperiod, or none of it. The limit
is 500 base ticks. A tick gets at least 10 px, and a timeline that does not fit
scrolls the tab's body under the rows' labels.

**Spec.** §4.4

**Rationale.** One hyperperiod is the complete pattern. Rows at `D₀ = 7` and
`D₀ = 11` meet again only at tick 77, so a part of the timeline can hide the
coincidence that the chart is there to show. The core's `show` has the same
rule with a limit of 100, which is what a terminal holds. The page scrolls, so
its limit is higher. Ticks closer than 10 px do not read apart.

**Rejected.**
- *A window of the first ticks:* a sample, which the core's D-257 rejects for
  its own chart.
- *A scroller for the timeline alone:* the drawer's keys scroll the tab's body
  and would not reach it.
- *Superseded position — a limit of 1000 base ticks at 6 px each:* the user
  found the ticks too close to read and 1000 of them absurd.

### I-timing-table — State a component's timing in the pane as a table of its four pairs

**Status.** ratified

**Position.** The detail pane states the timing of a discrete primitive or a
rate scope as a table with a row for each pair, and no sentence. The chain of
`sample_times` entries stands under it.

- A component with an `Absolute` entry of its own has no scope row.

**Spec.** §4.5, §4.2

**Rationale.** The seconds row holds everything that a sentence would say, and
the column heads give the words. The scope row and the chain are what the
author wrote, so they link the pane to the source. The chain is needed beside
the table, since an explicit `Relative(1)` changes no value.

**Rejected.**
- *Superseded position — the rate as a phrase, "every 4th base tick, offset
  1":* it gives one pair and hides the others in a hover title.
- *The phrase kept above the table:* the seconds row repeats it.
- *The scope pair inside a sentence:* the pair loses its place beside the
  other three.
- *Superseded position — a scope row that reads "opens `A₁` at the root" under
  an `Absolute` entry:* it filled two columns of numbers with words, and the
  anchor's name gives the same fact.

### I-nothing-discrete — Show no clock in a model with no discrete primitive

**Status.** ratified

**Position.** In a model with no discrete primitive the timing tab holds one
sentence and no table, and no node's pane has the section TIMING. A deployment
keeps its head list. The rule reads the primitives and not `Δt_base`.

**Spec.** §4.6, §1.3

**Rationale.** With nothing discrete the loop reads no base tick, and a rate
scope times only the discrete components beneath it. The tables would say
nothing about the run. They are as idle in a build of continuous parts and in
a deployment of one that was given a base tick, so the missing base tick is
the wrong test. The core's D-496 took the same rule for `show(::Deployment)`.
`show(::Structure)` still prints the anchors and the scopes as declared.

**Rejected.**
- *The tables as they stand, with a dash under a scope's seconds:* rows about
  clocks that nothing runs on.
- *A scope's seconds as `2·Δt_base`:* a symbol whose value never comes.
- *The tables hidden only where the deployment has no `Δt_base`:* a given or
  derived base tick would bring the idle tables back.
