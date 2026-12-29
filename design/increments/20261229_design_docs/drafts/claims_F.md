# Claims of sections 5.7 to 5.12

Sources: `ws` is `workspace.md`, `do` is `deployment_overlay.md`, `vg` is
`visual_grammar.md`, each with its answer. `map` is `frontend/MAP.md`, "The
frame". Notes and looks are named by increment. Evidence: `search`, `drawer`,
`analysis`, `order`, `events`, `cursor`, `keys`, `frame` and `overlay` are the
specs under `frontend/e2e/`. `st`, `at`, `dt` and `et` are
`frontend/src/lib/` `search.test.ts`, `analysis.test.ts`, `diagnostics.test.ts`
and `events.test.ts`. "Read" marks a rule checked in the code and pinned by no
test I found.

## 5.7 Search

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 1 | a field at the top of the tree pane | ws 5 | 5.7 | search 23 |
| 2 | `/`, Cmd-K and Ctrl-K focus it, a collapsed tree expanding | ws 5 | dropped here: 6.2 | search 23; cursor 557 |
| 3 | a substring without case over the whole model's paths, types with aliases and face names | ws 5 | 5.7 | st 10, 72, 87 |
| 4 | no regular expression and no ranking | ws 5 | 5.7 | read, `search.ts` `has` |
| 5 | "never a parse of a name (D-418)" | ws 5 | dropped: the core's D-511 supersedes D-418, and a substring says it | |
| 6 | a bare query matches all three fields | ws 5 | 5.7 | st 72, 102 |
| 7 | a bare term does not match a face by its component's path | inc. 5 notes, reading 4 | 5.7 | st 72; read, `search.ts` 117 |
| 8 | `path:`, `type:` and `face:` narrow a term; all terms must match | ws 5 | 5.7 | st 87, 95; search 23 |
| 9 | on a face, `path:` and `type:` read its component | inc. 5 notes, reading 4 | 5.7 | st 95, 130 |
| 10 | a `face:` term leaves out every component | none | 5.7 | st 106 |
| 11 | a prefix is spelled in lower case | none, see the report | 5.7 | st 10, 102 |
| 12 | a prefix that stands alone applies to the next bare word | ws 5 | 5.7 | st 26, 36 |
| 13 | before a prefixed word, or at the end, it is no term | ws 5; look pass notes, 10 | 5.7 | st 17, 31; search 173 |
| 14 | the results stand in the outline's place while the field has the focus and a query stands | ws 5 | 5.7 | search 23 |
| 15 | grouped under nodes and faces, the count in the group's head | ws 5 | 5.7 | search 23 |
| 16 | nodes first, walk order, inputs before outputs | inc. 5 notes | 5.7 | st 72; read, `search.ts` 114 |
| 17 | the matched text emphasised | ws 5 | 5.7 | st 118; search 23 |
| 18 | a node's label is the display name, or the qualified alias or type when the match lies outside it | map | 5.7 | st 118; read, `search.ts` 91 |
| 19 | a face's row shows its type only under a `type:` term | map | 5.7 | st 130, 138; search 234 |
| 20 | 100 rows at most, with the note; the counts are of all | ws 5 | 5.7 | search 148; st 110 |
| 21 | `no hits` | map | 5.7 | read, `Search.svelte` |
| 22 | the arrows move, Enter or a click selects as a tree click does, the focus goes to the canvas | ws 5 | 5.7 | search 23, 136 |
| 23 | Escape and the clear button remove the query, the focus going to the canvas | ws 5; map | 5.7 | search 23 |
| 24 | `n` and `N` walk every hit in the list's order past the cap, open the level, move the view, wrap | ws 5; map | 5.7 | search 186; st 46, 60 |
| 25 | with no hit selected `n` takes the first and `N` the last | none | 5.7 | st 46; search 186 |
| 26 | on the canvas a dashed halo on a component, a port square or a pin that is a hit | ws 5 | 5.7 | search 23; st 168 |
| 27 | a closed assembly with a hit beneath takes the halo | inc. 5 notes, reading 5 | 5.7 | search 23, 156; st 168 |
| 28 | the rest dims; a selected hit's halo is solid | ws 5 | dropped here: 3.14 | search 23, 136 |
| 29 | the tree's marks and counts, the tree never filtering | ws 5 | 5.2; the marked set in 5.7 | search 156; st 145, 159 |
| 30 | the query survives a push | ws 5 | dropped here: 5.14 | `rekey.test.ts` 34; `state` 95 |
| 31 | docstrings and parameters are not searched | ws 5 | 5.7 | read, `search.ts` |
| 32 | a `doc:` prefix can join later | ws 5 | dropped: later work | |
| 33 | the help page and the field's title name the prefixes | keyboard notes, 22 | dropped here: 5.15 | read, `help.ts` 157 |
| 34 | the focus stays in the field while a row is pressed | map | dropped: a mechanism | |

## 5.8 The drawer

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 35 | five tabs, the events last | ws 6; 10b notes, 6, C7 | 5.8 | events 176 |
| 36 | the diagnostics' count holds the warnings and shows zero | ws 6; do 4 | 5.8 | drawer 188, 209, 274 |
| 37 | the execution order's count is the length of the core's order | inc. 8 second look, 1.5 | 5.8 | read, `Drawer.svelte` 58; `frame` 30 |
| 38 | the timing tab has no count; the events' stands above zero only | 10b notes, C7 | 5.8 | events 225 |
| 39 | a count that the file cannot give is absent | none | 5.8 | events 114; read, `Drawer.svelte` 55 |
| 40 | collapsed to its strip with the counts readable | ws 6 | 5.8 | frame 30 |
| 41 | a click on a tab opens on it or closes it | map | 5.8 | frame 30 |
| 42 | open on load only when a diagnostic exists, on that tab; a warning alone does not open it | ws 6; do 4 | 5.8 | frame 104; drawer 274; overlay 245 |
| 43 | a push or a replacement leaves it, opening it when the new model carries a diagnostic | ws 6 | 5.8 | drawer 209; analysis 360 |
| 44 | after a refusal it starts closed again | none | dropped here: 5.14 | read, `session.svelte.ts` `load` |
| 45 | its height is a remembered splitter | ws 6 | dropped here: 5.1, 5.14 | frame 63 |
| 46 | every row selects and shows the level as a tree click does | ws 6 | 5.8 | analysis 36; at 169 |
| 47 | the whole row takes the click | inc. 8 look, 1.2 | 5.8 | analysis 36; events 258 |
| 48 | the canvas does not pan to the element | inc. 8 look, 1.2 | 5.8 | read, `session.svelte.ts` `select` |
| 49 | a drag that selects text in a row of the four other tabs selects nothing | ws 6; inc. 8 second look, 1.8 | 5.8 | analysis 179 |
| 50 | a tab opens at its top, a push keeps the scroll | inc. 8 look, 1.10 | 5.8 | analysis 278; read, `Drawer.svelte` 80 |
| 51 | each tab is a self-contained component for later stages | ws 6 | dropped: later stages, a code structure | |
| 52 | the claiming writer and the input widgets | ws 6 | dropped: later stages | |
| 53 | the timing tab's facts | ws 6; do 9 | dropped here: 4.3 | |
| 54 | the drawer's rows, stops and keys | map | dropped here: 6.1, 6.2 | |

## 5.9 The diagnostics tab

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 55 | a row per diagnostic with kind, path and message, red or amber | ws 6 | 5.9 | drawer 19, 188 |
| 56 | the order: diagnostics, warnings, a deployment's own warnings | do 4; ws 6 | 5.9 | dt 34, 51; drawer 19 |
| 57 | a deployment's own warnings count and mark like the others | do 4 | 5.9 | drawer 274, 289 |
| 58 | the core writes none of them today | do 4 | 5.9 | the core's D-485; every fixture's list is empty |
| 59 | the message whole, with its lines, the body scrolling | do 4; inc. 10 implementation notes, 1 | 5.9 | drawer 274 |
| 60 | the root's path reads `/` | none | 5.9 | read, `Drawer.svelte` |
| 61 | a click focuses the row and selects; a second click clears the focus and keeps the selection | ws 6; inc. 7 notes, reading 6 | 5.9 | drawer 19 |
| 62 | the target: a marked port, a marked wire, a loop's first member, the component | ws 6; map | 5.9 | dt 277, 290; drawer 82, 163 |
| 63 | the root or an unknown path selects nothing | inc. 7 look, 5.7 | 5.9 | dt 286, 301; drawer 170 |
| 64 | a badge's click focuses the row, scrolls to it and selects nothing | inc. 7 look, 3.3, 3.4 | 5.9 | overlay 114; read, `App.svelte` 177 |
| 65 | a push drops the focus | map | 5.9, home 5.14 | drawer 209 |
| 66 | the location under the message, the first of the component's type | vg 8; inc. 7 look, 5.8 | 5.9 | drawer 19, 123 |
| 67 | a click on a location opens the editor or copies, and leaves the row unfocused | map | 5.9 | drawer 138; read, `Drawer.svelte` |
| 68 | the filter: kind, path, message, without case | ws 6; map | 5.9 | drawer 19 |
| 69 | its text survives a switch of tab and a push | map | 5.9 | read, `Drawer.svelte` 63 |
| 70 | it is absent with no row; the two sentences | map | 5.9 | drawer 19, 180 |
| 71 | `/` in this tab goes to the filter, Escape gives the focus back and keeps the text | ws 5 | dropped here: 6.2, 6.4 | cursor 521 |
| 72 | a loop's row lists its pairs, each declared wire, the producer's first | map | 5.9 | drawer 94; dt 235, 245 |
| 73 | each declared wire names its method and assembly, linked to its location | map | 5.9 | drawer 131; dt 255 |
| 74 | no link for an assembly of the core's own type | map | 5.9 | drawer 94; dt 266 |
| 75 | the members as text, with no verdict | map; the pin to `8f25b20`, notes | 5.9 | drawer 94 |
| 76 | a loop's row has no type location | inc. 7 look, 1.10 | 5.9 | drawer 82 |
| 77 | the chain with its halos and badges | ws 6; vg 8 | dropped here: 3.12, 3.13 | overlay 54 |

## 5.10 The root inputs tab

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 78 | the columns name, type, kind, pinned, terminal consumers | ws 6; do 14 | 5.10 | analysis 36 |
| 79 | the file's order | none | 5.10 | at 132 |
| 80 | the consumers one to a line, as `path/port`, a root output as `/port` | ws 6; map | 5.10 | analysis 36; read, `RootInputs.svelte` |
| 81 | a primitive root lists `none` | inc. 10 implementation notes, 5 | 5.10 | at 142, 162 |
| 82 | a row selects the input's tag, on a primitive root too | ws 6; inc. 8 notes, finding 1 | 5.10 | analysis 36; at 169, 183 |
| 83 | ◆ in its column, the cause in the hover title | do 14 | 5.10 | analysis 372, 383 |
| 84 | each pinning consumer followed by `pinned by tier` or `pinned by declaration` | do 14 | 5.10 | analysis 372, 383; at 147, 156 |
| 85 | how the pin is computed, and `pinned_by` | do 14 | dropped: the core's D-468, §13.9 | |
| 86 | the mark on the tag and in the pane | do 14 | dropped here: 3.4, 5.5 | analysis 395 |
| 87 | no verdict on seedability; the help page states the type rule | do 14 | 5.10 | read, `help.ts` 93 |
| 88 | "No root inputs." | map | 5.10 | analysis 332 |

## 5.11 The execution order

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 89 | two groups, the first unnumbered, the second from 1 | ws 6 | 5.11 | analysis 36; at 22, 33 |
| 90 | the headings "Stage 1, any order" and "Stage 2, in order" | map | 5.11 | analysis 36 |
| 91 | a primitive with both stages stands in both, each with that stage's outputs | ws 6 | 5.11 | analysis 322; at 72 |
| 92 | a primitive with no output stands in neither | inc. 8 notes, look ruling 2 | 5.11 | at 83 |
| 93 | both groups keep the core's order | inc. 8 notes, look ruling 1 | 5.11 | at 22 |
| 94 | open boxes for stage 1, filled for stage 2 | inc. 8 look, 1.7 | 5.11 | read, `Order.svelte` 95 |
| 95 | the empty groups' sentences | map | 5.11 | analysis 308 |
| 96 | the feedthrough edges under the stage 2 row, labelled presumed, with the title | ws 6; inc. 8 look, 1.8 | 5.11 | analysis 36; at 50 |
| 97 | a row selects its primitive, an edge the input it feeds | map | 5.11 | analysis 36; at 169 |
| 98 | the badges carry the second group's numbers over the whole model | ws 7 | 5.11 | order 56; at 106, 112 |
| 99 | a primitive with stage 1 outputs alone has no badge | ws 7 | 5.11 | order 198; at 106 |
| 100 | a closed assembly's ranges, `3–5, 8`, a run of two `2–3` | ws 7 | 5.11 | at 100, 118; order 152 |
| 101 | the badge's place, colors and draw order; the toggle | ws 7 | dropped here: 3.12, 5.1 | order 56 |
| 102 | a failure's sentence | map | dropped here: 2.7 | analysis 342 |
| 103 | the settings persist per browser and survive a push | ws 7 | dropped here: 5.14, 7.7 | |

## 5.12 The events tab

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 104 | a row per event, grouped by primitive, walk order then declaration order | ws 6; 10b notes, 7 | 5.12 | events 176; et 49 |
| 105 | the path on the first row alone, the number restarting | ws 6 | 5.12 | events 176, 194 |
| 106 | `localized` reads `yes` or `no`, with the pane's title | ws 6 | 5.12 | events 176, 362 |
| 107 | the bundle is the pane's alone | ws 6 | 5.12 | read, `Events.svelte` |
| 108 | a click on any row of a group selects its primitive | ws 6 | 5.12 | events 258 |
| 109 | a group is one stop with the ring around it | ws 6 | dropped here: 6.1 | events 234 |
| 110 | the head list on a deployment, `firing_budget` with an event, the other two with a localized one | ws 6 | 5.12 | events 176, 216, 225; et 152, 170 |
| 111 | the tolerance the deployment holds, `2.5e-5 × step length` or `5e-7 s` | ws 6; do 4 | 5.12 | events 176, 194; et 162 |
| 112 | the tolerance stands in one code span | ws 6 | dropped: left to the code | events 176 |
| 113 | "No state events." and no head list | ws 6 | 5.12 | events 225 |
| 114 | a failure's sentence | ws 6 | dropped here: 2.7 | events 114 |
| 115 | no tree mark and no search prefix for events | 10b notes, 14 | the log, I-event-rows; 5.2 and 5.7 list none | read |
| 116 | the format of the `events` section and of the deployment's body | do 4, 7 | dropped: the core's §13.9 | |
