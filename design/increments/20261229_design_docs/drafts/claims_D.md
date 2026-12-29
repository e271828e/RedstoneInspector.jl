# Claims of sections 3.10 to 3.15

Sources: `vg` is `visual_grammar.md`, `do` is `deployment_overlay.md`, `ws` is
`workspace.md`, each with its answer. `map` is `frontend/MAP.md`, "The canvas".
`n6`, `n7`, `n10`, `n10b` are the notes of `increments/inspector_06_grammar`,
`_07_overlays`, `_10_deployment_overlay` (`notes_implementation.md`) and
`_10b_events`. `l7` is `look_inspector_07.md`, `l8` is `look2_inspector_08.md`,
`lp` is `20261127_look_pass/look_pass.md`, `kl` is
`20261125_keyboard_legend/notes_keyboard_legend.md`.

Evidence, all under `frontend/`, with line numbers at `6e514bb`: `colors`,
`legend`, `overlay`, `events`, `focus`, `search`, `view`, `routes`, `order`,
`select`, `zoom` are `e2e/<name>.spec.ts`. `u-rates`,
`u-focus`, `u-diag`, `u-routes`, `u-view`, `u-events`, `u-analysis` are
`src/lib/<name>.test.ts` (`u-diag` is `diagnostics`), `u-palette` and `u-size`
are `src/canvas/<name>.test.ts`, `u-session` is `src/state/session.test.ts`. `C`
is `src/canvas/Canvas.svelte`, `App` is `src/App.svelte`. "Read" marks a rule
checked in the code and pinned by no test I found.

## Color

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 1 | tier mode: blue, orange, gray, gray wires | vg 6 | 3.10 | colors 28; hues read, `palette.ts` |
| 2 | a pin looks the same in both modes | none, see the report | 3.10 | read, `C` pin markup |
| 3 | a discrete primitive colored by its triple against its anchor | vg 6 | 3.10 | u-rates 25, 56 |
| 4 | the chain of `Relative` entries colors nothing | vg 6 | dropped: follows from 3 | u-rates 114 |
| 5 | where a clock lands on the base grid is the deployment's fact, and changes no color | vg 6 | 3.10 | u-rates 52 |
| 6 | an assembly: the shared triple, gray with several, the continuous color with none | vg 6 | 3.10 | u-rates 67, 105; colors 175 |
| 7 | an assembly's `scopes` row colors nothing | vg 6 | 3.10 | u-rates 114 |
| 8 | a wire takes its terminal producer's color | vg 6 | 3.10 | u-rates 194, 199; colors 136 |
| 9 | a continuous producer's wire has a blue of its own | vg 6 | 3.10 | u-palette 25; colors 90 |
| 10 | a root input's wire is gray | vg 6 | 3.10 | u-rates 203; colors 90 |
| 11 | a dotted wire is a lighter gray in tier mode alone | map, vg 4 | 3.10 | read, `C` `strokes` |
| 12 | the icon's color does not change | vg 7 | dropped: 3.8 has it | colors 90 |
| 13 | rate scopes are no regions | vg 6 | log I-rate-color | |
| 14 | `A₀` first, then the period, the anchor's number, `Dₐ`, `Φₐ` | vg 6, map | 3.10 | u-rates 25 to 48 |
| 15 | the order is the model's and the build's alone | vg 6, do 13, n6 6 | 3.10 | u-rates 52 |
| 16 | the peach is the first color and no clock's own | do 13 | 3.10, without the hue | read, `palette.ts` |
| 17 | eight hues evenly spread, light fills, text at AA contrast | vg 6 | 3.10 | u-palette 7; the values read |
| 18 | chroma, OKLCh, two lightness bands, strokes darkened | vg 6 | dropped: for `palette.ts`, which has it | |
| 19 | clear of the error, warning, highlight and wire colors | vg 6, 8, 9 | 3.10 | read; no check pins a value |
| 20 | distinct under normal vision, close under weak color vision, the focus telling two apart | vg 6 | 3.10 | read, `palette.ts` |
| 21 | extras numbered from `#9`; four colored, the rest a shared gray | vg 6 | 3.10 | u-palette 7, 18; colors 136 |
| 22 | tier mode is the default | vg 6 | dropped: 5.1 has it | colors 28 |
| 23 | the mode persists | ws 7 | dropped: 5.14 | colors 90 |

## The legend

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 24 | in rate mode alone, lower left corner | vg 6 | 3.11 | colors 28; legend 47 |
| 25 | a line for each triple on a block or a wire of the level | vg 6 | 3.11 | u-rates 87 to 105 |
| 26 | the continuous line: a continuous block, an assembly with no discrete primitive, a continuous producer's wire | vg 6 | 3.11 | u-rates 158 to 187; colors 224 |
| 27 | a build's line `Δt · τ` and the anchor; a deployment's `D₀ · Φ₀`, `Δt`, the anchor | do 13 | 3.11 | legend 22 |
| 28 | the hover title: key, scope, `Dₐ`, `Φₐ`, a deployment's `τ` | do 13 | 3.11 | legend 22 |
| 29 | the continuous line first; a build's in palette order; a deployment's by `D₀`, `Φ₀`, ties in palette order | do 13 | 3.11 | u-rates 168; legend 22 |
| 30 | an extra's number, beside its color or alone | vg 6, map | 3.11 | colors 136 |
| 31 | the columns align across the lines | n10 26 | dropped: a look, not a rule | legend 47 |
| 32 | no taller than the canvas, scrolls inside, the wheel over it zooms nothing | do 13, kl 6 | 3.11 | legend 75 |
| 33 | a line focused from the chart scrolls into view | do 13 | 3.11 | legend 93, 115 |
| 34 | a click focuses; lit are the blocks, the assemblies with one inside, the wires | vg 6 | 3.11 | u-focus 20 to 59; focus 20, 85 |
| 35 | the tree marks its rows with counts | vg 6 | dropped: 5.2, cited | focus 20 |
| 36 | a second click, Escape or tier mode clears it; it holds across levels | vg 6 | 3.11 | u-session 90, 105; focus 20, 102 |
| 37 | kept by a push that keeps the triple | vg 6 | dropped: 5.14, cited | u-focus 86, 115; focus 102 |

## Marks on an edge

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 38 | the rate pill: top edge, left; `#9`, `3 clocks`, both joined; rate mode | vg 6, l8 2.3 | 3.12 | u-rates 210; colors 28, 136 |
| 39 | on every closed assembly with a discrete primitive, `1 clock` on a colored one | vg 6 | 3.12 | u-rates 67; colors 175 |
| 40 | the rate pill's outline is its block's | map | 3.12 | read, `C` `badge-pill` |
| 41 | the events pill: top edge, right, both modes, no toggle | vg 11 | 3.12 | events 41, 60 |
| 42 | a primitive's count, an assembly's of those beneath | vg 11 | 3.12 | u-events 86, 111 |
| 43 | background fill, the text color's outline | vg 11 | 3.12, the outline | read, `C` styles |
| 44 | its titles | vg 11, n10b C4 | 3.12 | u-events 111; events 41, 60 |
| 45 | it takes no click of its own | vg 11 | 3.12 | events 370 |
| 46 | it never drops with the zoom | vg 11 | dropped: 3.9 has it for every badge | events 387 |
| 47 | the block is wide enough for both pills in both modes | vg 11 | dropped: 3.2, cited | u-size 52; events 93 |
| 48 | a failure draws none | vg 11 | 3.12, by the sentence under the sketch | events 114 |
| 49 | no legend line, tree mark or search prefix names an event | vg 11 | dropped: an absence; the legend's in the log | |
| 50 | the order badge: bottom edge, left; a position, an assembly's ranges; none without a stage 2 output | ws 7 | 3.12, the numbers 5.11 | order 56, 152; u-analysis 106 to 125 |
| 51 | the order badge's title and click | map | 3.12 | order 56; read, `C` |
| 52 | the bottom row from the right: the diagnostic's, the loop's, the route's | vg 8, 9 | 3.12 | overlay 100, 210; colors 198 |
| 53 | the diagnostic's text: the function, else the kind | vg 8 | 3.12 | overlay 114; u-diag 127, 142 |
| 54 | one badge on a block, the first error's, else the first warning's | none, see the report | 3.12 | u-diag 156; "first" read, `keep` |
| 55 | its title is the whole text, then the message's first line | vg 8, lp 6.1 | 3.12 | overlay 114, 185 |
| 56 | its click opens the drawer with the row focused, and selects nothing | vg 8, n7 5, l7 3.4 | 3.12 | overlay 114; "nothing" read, `App` `badge` |
| 57 | the loop's and the route's click opens the child, on a pin the parent | vg 8, ws 3, 8 | 3.12 | overlay 54, 81; routes 221 |
| 58 | a pin's badges: bottom edge, inner end, the loop's nearest the corner | vg 9, lp 11.2 | 3.12 | overlay 81, 100; routes 241 |
| 59 | none on the root's pins | vg 8, 9 | 3.12 | overlay 81; u-diag 118 |
| 60 | a badge drawn whenever its data exists covers no mark; the text is cut | vg 8, lp 6.1, 11.3 | 3.12 | overlay 185, 210 |
| 61 | a mark the reader turns on takes a free place, else covers and draws on top | vg 9, lp 11.3 | 3.12 | overlay 227; colors 198 |
| 62 | the badges' sizes, insets and gaps | map | dropped: sizes of the code | |
| 63 | white text on amber stands | lp 6.2 | dropped: a look | |

## The overlay

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 64 | a node: a halo and a badge | vg 8 | 3.13 | overlay 114, 245 |
| 65 | on the level that draws the block alone; nothing for the level's own node or the root | map, n7 9 | 3.13 | u-diag 168, 325 |
| 66 | a port: its square marked; a wire: drawn heavier | vg 8 | dropped: no file has such a mark, see the report | overlay 256, u-diag 148, on a file made by hand |
| 67 | red for an error, amber for a warning, the error first | vg 8 | 3.13 | u-diag 156; overlay 245 |
| 68 | a loop: halos on the members, no badge on them | vg 8, n7 3 | 3.13 | overlay 20; u-diag 98 |
| 69 | the chain of declared wires on every level it touches | vg 8 | 3.13 | u-diag 77, 82; overlay 54 |
| 70 | the loop's badge on a closed child and on a pin | vg 8 | 3.13 | u-diag 105, 118; overlay 54, 81 |
| 71 | a red dot on each such level in the tree | vg 8 | dropped: 5.2, cited | u-diag 187 |
| 72 | no verdict | vg 8, the core's D-493 | 3.13 | read |
| 73 | no dimming by default | vg 8 | 3.13 | overlay 20 |
| 74 | the drawer lists every diagnostic with its type's location | vg 8 | dropped: 5.9 | |
| 75 | no drawing without a structure | vg 8 | 3.13, cites 2.7 | overlay 276 |
| 76 | the overlay is not drawn while a new level is laid out | map | dropped: a mechanism | |

## Highlight and dimming

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 77 | one blue; a halo for a block, a pin, a port; a casing for a wire, its squares marked | vg 9 | 3.14 | select 10, 20, 31 |
| 78 | a lighter casing on a selected block's wires | vg 9 | 3.14 | select 10 |
| 79 | hover at half strength | vg 9 | 3.14 | select 56, 62 |
| 80 | a selected region's halo | map | 3.14 | read, `C` `.region.selected` |
| 81 | a search hit's dashed halo, solid once selected; also an assembly with one inside | vg 9, map | 3.14 | search 51, 145 |
| 82 | the diagnostic's halo and the selection's mix | l7 1.9 | 3.14 | overlay 20 |
| 83 | a route: casings, the origin's halo, the terminals, the badges | vg 9 | 3.14 | routes 29, 221, 241, 260; u-routes 40 to 92 |
| 84 | a shared trunk has one strength | l7 6.2 | 3.14 | read, `C` `.route-casings` |
| 85 | dimming by opacity, never color, at 0.35 | vg 9, l7 5.5 | 3.14 | focus 20; overlay 114 |
| 86 | a route's lit set | map | 3.14 | u-routes 92 |
| 87 | a diagnostic's lit set | map | 3.14 | u-diag 310, 325 |
| 88 | the legend lights no pin | map | 3.14 | u-focus 20; focus 20 |
| 89 | a search dims every wire | map | 3.14 | read, `C` `.searching` |
| 90 | labels and dots dim with their wire, pills and order badge with their block | map, l8 2.6 | 3.14 | events 396; order 176; the rest read |
| 91 | the overlay never dims, nor the halos and a selected block's casings | map, l7 5.6 | 3.14 | overlay 114; the rest read |
| 92 | the outlines of regions never dim | none, see the report | 3.14 | read, `C` styles |
| 93 | one focus at a time: route, diagnostic, legend, then the search | n7 7, vg 6 | 3.14 | read, `App` `focus`; focus 102 for the search |
| 94 | the tree keeps the search's marks | vg 6 | 3.14, cites 5.2 | focus 102 |
| 95 | a focus with nothing on the level dims nothing, and the status bar says why | vg 9 | 3.14 | focus 63; routes 201 |
| 96 | the draw order | vg 9, map | 3.14 | colors 198; overlay 20; the rest read |
| 97 | the keyboard's ring is the halo | vg 9 | dropped: 6.4 | |
| 98 | Escape's order | ws 11 | dropped: 6.2 | u-session 149, 219 |
| 99 | the right-click menu | ws 8, map | dropped: 5.13 | |

## The view

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 100 | the fit covers the whole level, centered | ws 3, map | 3.15 | view 28; u-view 28, 37 |
| 101 | a small level stops at a largest scale | map | 3.15, without the number, see the report | u-view 46 |
| 102 | the margin around the drawing | map | dropped: a size of the code | |
| 103 | a level fits when first opened, and restores its view after | ws 3 | dropped: 5.3 and 5.14, cited | view 68 |
| 104 | a corner button fits | ws 3 | 3.15 | view 28 |
| 105 | the fit takes the larger of two places beside the legend, above it on a tie, the whole canvas where neither has room | do 13 | 3.15 | u-view 88 to 112; legend 162 to 178 |
| 106 | a change of mode does not fit again | do 13 | 3.15 | read; legend 162 presses the key |
| 107 | the first fit has the legend's room too | n10 28 | dropped: a mechanism | legend 178 |
| 108 | the wheel zooms about the pointer | ws 3 | 3.15 | view 28; u-view 6 |
| 109 | a drag pans | ws 3 | 3.15 | view 28; u-view 57 |
| 110 | a short drag is a click | map | 3.15, without the limit | read, `C` `CLICK_SLOP` |
| 111 | a drag on a block pans nothing | map | 3.15 | read, `C` `pointerdown` |
| 112 | `0`, `+`, `-`, `z` and the pan keys | ws 3, 11 | dropped: 6.2, cited | |
