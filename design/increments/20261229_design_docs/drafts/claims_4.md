# Claims of chapter 4

Sources: `do` is `deployment_overlay.md`, `ws` is `workspace.md`, `map` is
`frontend/MAP.md`, "The frame", each with its answer. Evidence: `ut` is
`src/lib/timing.test.ts`, `e2e` is `e2e/timing.spec.ts`, `fr` is
`e2e/frames.spec.ts`, `an` is `e2e/analysis.spec.ts`, `ts` is
`src/lib/timing.ts`, all under `frontend/`, with line numbers at `856ec79`.
"Read" marks a rule checked in the code and pinned by no test I found.

## The notation

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 1 | four pairs, their references and units | do 3 | 4.1 | fr 34, `ts` `FRAME_TITLES` |
| 2 | a subscript names the ticks, an argument the node, left out in a table, a legend line and a chart label | do 3 | 4.1 | ut 72, 265; `e2e/help.spec.ts` 151 |
| 3 | the law, four lines, with `A₀` as an anchor | do 3 | 4.1 | `e2e/help.spec.ts` 151; ut 128, 389 |
| 4 | the symbol is the name on the tab, the pane, the legend, the hover titles | do 3 | 4.1 | e2e 208; `e2e/legend.spec.ts` 47 |
| 5 | the same on the status bar | do 3 | dropped: the status bar names no timing quantity | read, `App.svelte` 109 |
| 6 | the equations stand on the help page alone | do 9 | 4.1, the rest is 5.15 | e2e 57, 107 |
| 7 | an anchor reads `A₁ (key)`, the base grid `A₀ (base)`; the number is the identity | do 3, 9 | 4.1 | ut 49, 56 |
| 8 | the hover title gives the declaring key and scope | do 3, 10 | 4.1 | ut 157; fr 34 |
| 9 | `τ(i)` is the time from `t₀` to the first tick | do 3 | 4.1 | the core's §6.3 |
| 10 | `0 ≤ Φ < D` against every reference | do 3 | dropped: the core's §6.3 rules it | |
| 11 | `Absolute(Δt, τ)` takes exact numbers of seconds; the JSON keys `dt`, `D`, `phi` | do 3 | dropped: the core's §8.7 and §13.9 | |

## Derived quantities

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 12 | `Δt` and `τ` are exact fractions over integers, never products of floats | do 5 | 4.2 | ut 39, 119 |
| 13 | the page joins a schedule row by path, a scope's by path and key, and relies on no order | do 5 | dropped: a mechanism; for the source's comment, which has it | ut 163 |
| 14 | a build's row on `A₀` has multiples of `Δt_base`; on another anchor exact seconds | do 9, 10 | 4.2, 4.3 | ut 39, 113, 128 |
| 15 | a value prints in lowest terms, `0` with no unit | do 9 by example | 4.2 | ut 39 |
| 16 | an integer past 2⁵³ is noted | none, see the report | 4.2, home 2.2 | `loader.ts` 28, 57; `loader.test.ts` |
| 17 | `(Dₛ, Φₛ)` is derived against the nearest enclosing rate scope | do 10 | 4.2 | ut 345, 362 |
| 18 | with no keyed assembly above, the scope is the root at `(1, 0)`, in base ticks | do 10 | 4.2, 4.5 | ut 354, 365; fr 87 |
| 19 | another anchor than the scope's means an `Absolute` entry of its own and no scope pair | do 10 | 4.2, 4.5 | ut 335, 349 |
| 20 | the derived pair is the declared entry, `(1, 0)` with none | do 10 | 4.2 | ut 318, 327 |
| 21 | the hyperperiod is the least common multiple of the rows' `D₀`, exact at any size | do 8 | 4.2 | ut 246, 252 |
| 22 | it shows as `360 base ticks (6/5 s)` | do 8 | 4.2 | ut 255; e2e 220 |
| 23 | no discrete primitive, no hyperperiod and no chart | do 8 | 4.6 | ut 195, 209 |

## The timing tab

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 24 | a deployment adds columns to the build's tables | do 9, ws 6 | 4.3 | e2e 107, 180; ut 113 |
| 25 | the order of the parts | do 9 | 4.3 | e2e 57, 107 |
| 26 | the head list: a colon after each name, the method's line then `Δt_base`'s | do 9 | 4.3 | e2e 57; ut 217 |
| 27 | `h_min` and `attempt_budget` under a proposing algorithm alone | do 9 | 4.3 | e2e 89, 101; ut 226, 239 |
| 28 | no `Δt_base` line where the file has no `dt_base` | do 9 | 4.3, 4.6 | e2e 326; ut 195 |
| 29 | the event parameters head the events tab | do 9, ws 6 | 4.3 cites 5.12 | e2e 57 |
| 30 | the anchor's cell reads `A₁ (key)` in the three tables | do 9 | 4.1, 4.3 by example | ut 119; an 261 |
| 31 | the anchors table has a "declared in" column, "the root" for the root | do 9, ws 6 | 4.3 | e2e 107; an 237 |
| 32 | the first line of the base grid, a build's and a deployment's, equal or not | do 6, 9 | 4.3 | ut 63; e2e 146 |
| 33 | a sentence for each entry with a factor above 1, none for 1 | do 9 | 4.3 | ut 72, 81, 87 |
| 34 | the sentences follow the report's order | unstated | 4.3 | ut 93 |
| 35 | the alternatives in a second sentence, with the tick they give | do 9 | 4.3 | ut 72 |
| 36 | the prime rows under their own label, suppliers by symbol and key | do 9 | 4.3 | ut 72; e2e 107 |
| 37 | `unfactored` on a cofactor; no prime rows on a whole-second grid | do 6, 9 | 4.3 | ut 99; e2e 166 |
| 38 | no anchors, no base grid section | do 9 | 4.3 | e2e 146, 166 |
| 39 | the scopes' table has the components' columns, the key after the path | do 9 | 4.3 | ut 134; e2e 180 |
| 40 | the scopes' empty notes | unruled | 4.3 | an 237, 332; ut 171 |
| 41 | every discrete primitive in walk order, with its rate swatch | ws 6 | 4.3 | an 278; ut 119 |
| 42 | the swatch shows in either color mode | map | 4.3 | read, `Timing.svelte` 144 |
| 43 | the sort by `Δt`, exact on a deployment, the palette's order on a build | do 9 | 4.3 | ut 141, 152; an 278 |
| 44 | ties in the palette's order | unstated | 4.3 | ut 152 |
| 45 | the sort survives a switch of tab | map | 4.3, home 5.14 | an 278 |
| 46 | what each row selects; no target for `A₀` and for the root | map, ws 6 | 4.3, the click is 5.8 | an 237, 261; `e2e/cursor.spec.ts` 223 |
| 47 | a build's closing sentence | do 9, ws 6 | 4.3 | e2e 107; an 227 |
| 48 | a failure with a structure shows a build's tab | do 6 for the report alone | 4.3 | e2e 146; an 342; the closing sentence read |
| 49 | a failure without a structure has one sentence | unruled | 4.3 | an 351, count alone; the words read |
| 50 | the deployment's own warnings | do 4 | dropped: 5.9 | |
| 51 | the body's keys, `proposes`, the tolerance's two names | do 4 | dropped: the core's §13.9, and 5.12 | |

## The chart

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 52 | a row for each distinct `(D₀, Φ₀)`: label, swatches, count, marks | do 11, ws 7 | 4.4 | ut 265, 274; e2e 220 |
| 53 | rows by `D₀` then `Φ₀`, swatches in the palette's order | do 11 | 4.4 | ut 265 |
| 54 | a mark where `n mod D₀ = Φ₀`, over one hyperperiod | do 11 | 4.4 | ut 280, 305; e2e 220 |
| 55 | a swatch toggles the legend's focus and turns rate mode on; the row takes no click | do 11 | 4.4 | e2e 362 |
| 56 | the swatch's hover title | unruled | 4.4 | read, `Chart.svelte` 51 |
| 57 | whole or omitted; 500 base ticks; 10 px | do 11 | 4.4 | ut 288, 294; e2e 260 |
| 58 | past the limit the rows stay and the line ends in "chart omitted" | do 8, 11 | 4.4 | ut 255; e2e 303 |
| 59 | the tab's body scrolls, the labels stay | do 11 | 4.4 | e2e 260 |
| 60 | the stroke of 6 px in the lighter text color | do 11 | 4.4 | e2e 285 |
| 61 | a mark sits at its tick's instant | do 11 | 4.4 | ut 301; e2e 253 |
| 62 | the chart stands under the head list | do 9 | 4.3, 4.4 | e2e 57 |

## The pane's timing table

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 63 | a row for each pair, two columns, no sentence, in the section TIMING | do 10, ws 4 | 4.5 | fr 34; ut 318 |
| 64 | the heads "period" and "phase"; a row's head titled with its pair and unit | do 10 | 4.5 | fr 34 |
| 65 | no base grid row on a build | do 10 | 4.5 | ut 327; fr 68 |
| 66 | the root's scope row, "the root" and "base ticks" | do 10 | 4.5 | ut 354; fr 87 |
| 67 | the anchor row on `A₀` counts in "base ticks" | unstated | 4.5 | ut 354 |
| 68 | the chain line, outermost first, `Relative(1, 0)` spelled out, none when empty | do 10 | 4.5 | ut 318, 327, 354; fr 87 |
| 69 | a rate scope has the section, as level and as block, with no chain | do 10, ws 4 | 4.5 | fr 113 |
| 70 | a continuous primitive has none | ws 4 | 4.5 | fr 68; ut 368 |
| 71 | it fits the narrowest pane; a value breaks after its equals sign | do 10, map | 4.5 | fr 190 |
| 72 | a path breaks after each slash | map | dropped: left to the code | read, `Detail.svelte` 126 |
| 73 | the heading is the word alone; the section starts collapsed | do 10, ws 4 | dropped: 5.5 | fr 34 |

## Nothing discrete

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 74 | the one sentence, under the head list on a deployment, alone otherwise | do 9 | 4.6 | e2e 315, 326, 339 |
| 75 | no node has TIMING | do 10 | 4.6 | fr 158; ut 374 |
| 76 | the rule reads the primitives and not the base tick | do 9 | 4.6 | e2e 339, 354; ut 178, 182 |
| 77 | the key stays readable in the assembly's parameters | do 9 | 4.6 | fr 158 |
| 78 | the legend has the continuous line at most | outline 4.6 | 4.6, home 3.11 | `rates.test.ts` 56, 187; read, `rates.ts` 102 |
| 79 | the page shows less than `show` in one case | do 1 | not written, see the report | e2e 101 |

## Left to other chapters

| rule | source | home |
|---|---|---|
| the legend's line, order, size and focus; the fit | do 13 | 3.11, 3.15 |
| the palette's order and its first step | do 13 | 3.10 |
| the other tabs, the drawer's opening, a row's click in general | ws 6 | 5.8 to 5.12 |
| the pane's other sections, the header, the selection | ws 4 | 5.4, 5.5 |
| the three controls, the order badges | ws 7 | 5.1, 5.11, 3.12 |
| `z` with `h` and `l` scrolls a long timeline; the cursor's stops on the tab | map | 6.1, 6.2 |
| the fixtures of the timing cases | do 16 | `scripts/`, per the table |
