# Claims of sections 5.1 to 5.6

Sources: `ws` is `workspace.md`, `do` is `deployment_overlay.md`, `br` is
`build_release.md`, `vg` is `visual_grammar.md`, `id` is `initial_design.md`,
each with its answer, and `map` is `frontend/MAP.md`, "The frame". A note is
named by its increment. Evidence: `x N` is `e2e/x.spec.ts` line N, and `ot`,
`dt`, `st`, `pt`, `ct` are the unit tests of `outline`, `detail`, `session`,
`prefs` and `docstring`, all under `frontend/`, with line numbers at `48f5bee`.
"Read" marks a rule checked in the code and pinned by no test I found.

## 5.1 The frame

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 1 | tree left, canvas center with the breadcrumb above and the status bar below, detail right, drawer at the bottom, in a grid | ws 1 | 5.1 | landing 39; read, `Frame.svelte` |
| 2 | the side panes run the full height, the drawer under the canvas alone | inc. 4 notes, reading 9 | 5.1 | read, `Frame.svelte` 69 to 88 |
| 3 | draggable splitters; a side pane collapses to a strip with its icon | ws 1 | 5.1 | frame 46, 63, 83 |
| 4 | sizes and collapsed panes kept per browser | ws 1, 9 | 5.1, home 5.14 | frame 46, 63, 83; pt 7 to 30 |
| 5 | no docking library; the panes know nothing of their place | ws 1 | log I-fixed-grid | read |
| 6 | the window's title | map | 5.1 | landing 14, 39 |
| 7 | the open control at the breadcrumb row's left end | ws 10 | 5.1 | read, `Breadcrumb.svelte`; landing 46 for the landing's |
| 8 | three controls at the row's right end, nothing else | ws 7 | 5.1 | colors 28; wires 48; order 18 |
| 9 | Fit and the legend stay in the canvas's corners | ws 7 | 5.1 | view 28; read |
| 10 | tier mode and both toggles off at first | vg 6; map | 5.1 | colors 28; pt 7 |
| 11 | the settings persist per browser and survive a push | ws 7 | dropped here: 5.14 | |
| 12 | the port-class glyphs are no toggle | ws 7 | dropped: 3.3 draws them always | |
| 13 | the status bar has the kind, the model's totals, the color mode | ws 1, 10; inc. 4 notes, readings 5, 6 | 5.1 | frame 16, 98, 104 |
| 14 | the loader's note, the fallback note, the notice, the route with its clear control, the focus note, a waiting prefix | map; ws 3, 8, 10 | 5.1 | frame 113; state 95; routes 29, 201; keys 430 |
| 15 | the notice goes with the next push, open, selection or trace | map | 5.1 | st 209; read, `session.svelte.ts` |
| 16 | a long text ends in an ellipsis, titled whole | polish notes, ruling 5 | 5.1 | frame 237 |
| 17 | the help link at the right end; connection and download on a live tab | ws 10, 11; map | 5.1, home 7.5 | frame 16; live 18, 72, 121 |
| 18 | the download names the file after the model | ws 10 | dropped here: 7.5 | live 18 |
| 19 | the landing's contents and the privacy statement's words | ws 10 | 5.1 | landing 14 |
| 20 | a refusal shows on the landing and unloads the model | ws 10; map | 5.1 | landing 31; state 95 |
| 21 | the landing has a status bar on a live tab | map | 5.1 | live 18 |
| 22 | a structureless failure shows an empty tree and a sentence in the canvas area | map; inc. 4 notes, reading 14 | dropped here: 2.7 | landing 55 |
| 23 | drop anywhere, the header check, the label, the leave prompt, the example link | ws 10 | dropped here: 2.2 | |
| 24 | the deferred views, and the four tiers of views | id 9 | dropped: `pending.md` | |

## 5.2 The tree

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 25 | a row per node in walk order, nested by the parent rule | ws 2 | 5.2 | ot 28, 81 |
| 26 | the root's row has the model's label alone | ws 2 | 5.2 | tree 13, 175; ot 95, 100 |
| 27 | a keyed container's folder row, named by the field, its elements under it | ws 2 | 5.2 | tree 74; ot 46 |
| 28 | a transparent container's elements stand under the parent | ws 2 | 5.2 | ot 56 |
| 29 | root inputs are no rows; the drawer has them | ws 2 | 5.2 | ot 28 |
| 30 | a primitive root is one row | ws 2 | 5.2 by its first rule | tree 175; ot 95 |
| 31 | dot in the canvas's color, segment, display name lighter; the chevron on an expandable row; no icon | ws 2 | 5.2 | colors 28, 90; ot 104; tree 139 |
| 32 | a click selects on the parent's level, a folder on its parent's | ws 2 | 5.2 | tree 13, 74 |
| 33 | the root's row selects on the open level | map | 5.2 | tree 13; read, `outline.ts` `rowSelection` |
| 34 | the open level's own row shows its parent's level | polish notes, rulings 9, 15 | 5.2 | read, `rowSelection` |
| 35 | a double-click opens an assembly's row | ws 2, 3 | 5.2 | tree 13 |
| 36 | the chevron opens the level | ws 2, 3 | dropped: it expands alone, inc. 4 notes, reading 3 | tree 13 |
| 37 | a block's click selects its row, scrolls to it and expands the rows above | ws 2 | 5.2 | tree 13, 152, 164, 184 |
| 38 | a row's own click does not scroll the tree | map | dropped: not visible, the row is under the pointer | read |
| 39 | the open level's row bold with a marker | ws 2 | 5.2 | tree 13 (class); read, style |
| 40 | the root expanded one level by default | ws 2 | 5.2 | tree 13; ot 36 |
| 41 | a folder expands with its node | ws 2 | 5.2 | tree 98; st 232 |
| 42 | opening a level expands its row and its ancestors | map | 5.2 | tree 13, 152 |
| 43 | a wire's, a pin's or a face's selection expands no row | inc. 8 notes, "a port selection does not expand the tree" | 5.2 | read, `select` |
| 44 | expansion kept by path across pushes | ws 2 | dropped here: 5.14 | state 95 |
| 45 | red and amber marks propagate upward; the title counts them, `, beneath` | ws 2; map | 5.2 | drawer 188, 199 |
| 46 | the route's blue mark on a level crossed and on its ancestors | ws 2; map | 5.2 | routes 270 |
| 47 | the dashed marker on hits and on the legend's focus, the query's first; a collapsed row's count | ws 2, 5; vg 6; map | 5.2 | search 156; focus 20, 102 |
| 48 | a folder carries no diagnostic or route mark | map | 5.2 | read, `Tree.svelte` |
| 49 | the tree never filters | ws 2, 5 | 5.2 | search 23 |
| 50 | the results stand in the outline's place while listing | ws 5 | 5.2 cites 5.7 | search 23 |
| 51 | the tree's keys | ws 2 | dropped here: 6.2 | |

## 5.3 Navigation and 5.4 Selection

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 52 | an assembly opens by double-click on block or row, the pane's button, a loop's or route's badge, the keys | ws 3, 4 | 5.3 | open 9; detail 192; overlay 54; routes 221; keys 153 |
| 53 | a double-click on a primitive opens nothing | ws 3 | 5.3 | open 29 |
| 54 | the breadcrumb spells the path as links, the root by the label | ws 3 | 5.3 | open 102 |
| 55 | a badge on a pin opens the parent, its child selected | vg 8, 9; map | 5.3 | overlay 81; routes 241 |
| 56 | opening clears the selection | inc. 4 notes, reading 2 | 5.3 | open 124; st 273 |
| 57 | a move to an ancestor selects its child on the path | ws 3 | 5.3 | open 124; st 257 |
| 58 | so does a double-click on an ancestor's tree row | ws 3 | 5.3, for the root's row alone; see the report | read, `rowSelection`, `show` |
| 59 | a level fits when first opened and keeps its view when revisited | ws 3 | 5.3 cites 3.15 | state 53 |
| 60 | the level is the hash, none for the root; back, forward and a reload | ws 3 | 5.3 | state 24, 40; st 283 |
| 61 | a hash naming a level wins as the model arrives | ws 3; map | 5.3 | state 86 |
| 62 | a hash naming no level opens the root and is replaced | map | 5.3 | read, `openFromHistory`, `load` |
| 63 | the file is never in the URL; the example is the exception | ws 3, 10 | 5.3 | example spec |
| 64 | a selection pushes no entry | ws 3 | 5.3 | state 75 |
| 65 | a selection on another level rewrites the entry's hash | map | 5.3 | read, `select` |
| 66 | the root opens on load with nothing selected; a failure with a structure the same, the drawer on its diagnostics | ws 3 | 5.3 | detail 45; frame 104 |
| 67 | the fallback of the open level on a push | ws 3 | dropped here: 5.14 | state 95 |
| 68 | drag, wheel, Fit, `0`, `+`, `-` | ws 3 | dropped here: 3.15, 6.2 | |
| 69 | the selection is single: a block, a folder, a wire, a pin, a port square | ws 4 | 5.4 | select 10, 20, 31; regions 47 |
| 70 | Escape clears it, after the page's other marks | ws 4, 11 | 5.4 cites 6.2 | select 40; st 80 |
| 71 | a click on the background clears it | inc. 3 notes, reading 11 | 5.4 | select 40 |
| 72 | the pane does not follow the hover | ws 4 | 5.4 | read |
| 73 | a selection shows its level | ws 2; map | 5.4 | detail 151, 161 |

## 5.5 The detail pane

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 74 | with nothing selected, the open level as a closed assembly, with "open level" | ws 4 | 5.5 | detail 45, 60; dt 128 |
| 75 | a face row of the open level selects its pin | ws 4 | 5.5 | detail 90 |
| 76 | a primitive root's pane shows the primitive with "open level", selected or not | ws 4; polish notes, ruling 15 | 5.5 | detail 810 |
| 77 | the header: segment, display name, path, copy, and Open on an assembly | ws 4 | 5.5 | detail 103, 192, 272 |
| 78 | the root's path reads `/` | map | 5.5 | detail 45 |
| 79 | the facts, each label titled | ws 4 | 5.5 | detail 103, 192, 683 |
| 80 | the type qualified with the alias beside it | ws 4; the core's §13.9 | 5.5 | detail 171 |
| 81 | the member row names the container's kind | ws 4 | 5.5 | detail 90, 552; dt 108, 112 |
| 82 | an assembly's child and wire counts, open or closed | ws 4 | 5.5 | detail 683; dt 300 |
| 83 | an assembly's event count, when not zero, after the wires | ws 4; 10b notes, C6, R8 | 5.5 | events 148 |
| 84 | seven sections in order, four closed and three open at first, each only with content | ws 4 | 5.5 | detail 395, 536; st 59; events 126 |
| 85 | one state for every node, kept across selections, levels and pushes | ws 4, 9 | 5.5, home 5.14 | detail 429, 461 |
| 86 | the signature only where it adds to the type | inc. 4 notes, "Merged and pushed" | 5.5 | dt 50; detail 103 |
| 87 | the signature in monospace, wrapped | ws 4 | dropped: a style | read |
| 88 | the locations; a click opens the editor when live, else copies the label | ws 4, 10 | 5.5 cites 7.6 | live 18, 135; detail 281 |
| 89 | the timing section, none on a continuous primitive | ws 4 | 5.5 cites 4.5 | `claims_4.md` |
| 90 | the events table, the bundle under it, as `show` prints it | ws 4; do 7 | 5.5 | events 126, 362 |
| 91 | a failure has no events | do 7; 10b notes | 5.5 | events 114 |
| 92 | an event's row is no stop | ws 4 | dropped here: 6.1 | events 126 |
| 93 | the parameters as name and summary | ws 4 | 5.5 | detail 60, 621 |
| 94 | the faces, inputs then outputs, with type, phrase, mark, stage, links | ws 4 | 5.5 | detail 103, 262 |
| 95 | "no feedthrough" in the stage cell of a marked input, nothing on an unmarked one | ws 4; pin 956242b notes, ruling 6 | 5.5 | detail 651; dt 158 |
| 96 | a closed assembly without tier or stage, its faces typed through the resolution | ws 4 | 5.5 | detail 192; dt 177 |
| 97 | the kind phrases | ws 4; `descriptor_design.md` 6 | 5.5 | dt 18, 35 |
| 98 | pinned on a primitive's own face and a root input, nothing on an assembly's | ws 4; do 14 | 5.5 | detail 231, 692; dt 210 |
| 99 | the page states no verdict on seedability | do 14 | dropped here: 5.15; the core's D-468 rejects it | |
| 100 | the mark on the tag, the tab's cause | do 14 | dropped here: 3.4, 5.10 | |
| 101 | a folder's field, holder, count, keys as links | ws 4 | 5.5 | tree 74; detail 552; dt 259 |
| 102 | a wire's declared ends, terminal producer and consumers, type, phrase, level | ws 4 | 5.5 | detail 215; dt 185, 193 |
| 103 | a pin's or port's line of facts, no kind word, no empty line | ws 4 | 5.5 | detail 231, 651, 692 |
| 104 | a pin's or port's `Fed by` and `Feeds`; `the model's input`, `itself` | ws 4; polish notes, ruling 14 | 5.5 | detail 536; routes 194; dt 200 |
| 105 | "nothing" for an input with no producer | polish notes, ruling 14 | dropped: inline copies notes, ruling 2 removed it | read, `Detail.svelte` |
| 106 | a root input's row with its name and type | ws 4 | 5.5 | detail 231 |
| 107 | Trace on a pin, a port and a wire | ws 4, 8 | 5.5 cites 5.13 | routes 29; read |
| 108 | the headings of a pin's and a wire's pane stay fixed | inc. 10 look, 8.1 | 5.5 | detail 536 |
| 109 | tables stack at 420 px, the name lighter | ws 4; look pass, 3.2, 4.4 | 5.5 | detail 583, 621 |
| 110 | a path breaks after a slash, a location keeps its line number, no sideways scroll | look pass, 1.1; inc. 8 second look, 3.5 | 5.5 | detail 330, 706; events 274 |
| 111 | nothing in the pane is cut | inc. 4 notes, reading 13 | 5.5 | read |
| 112 | the state events' pill on the canvas; no tree mark names an event | vg 11 | dropped here: 3.12; 5.2's table of marks is complete | events 41 |

## 5.6 Docstrings

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 113 | Markdown rendered by a bundled renderer | ws 4; br 7 | 5.6, the library left to the code | detail 737; ct 100 |
| 114 | a code block scrolls and does not wrap | inc. 8 look, 3.2 | 5.6 | detail 752 |
| 115 | raw HTML shown as text | br 7 | 5.6 | detail 768; ct 111 |
| 116 | an image as its text, a link only with an http scheme, in a new tab | none, see the report | 5.6 | detail 737, 768; ct 111 |
| 117 | a target under `Redstone.` to the API page, any type | do 15; br 7 | 5.6 | ct 17, 34; detail 825 |
| 118 | a glossary target only under `Redstone.` | do 15; br 7 | 5.6 | ct 14, 26, 53 |
| 119 | a bare link joined to the type's module, only under `Redstone.` | do 15; br 7 | 5.6 | ct 21, 49, 84 |
| 120 | any other target as text, the module `Redstone` included | do 15 | 5.6 | ct 39, 43, 88 |
| 121 | the writer's rewriting | do 15 | dropped: the core's §13.9 | |
| 122 | the docs address, `dev/` until the core's first release | br 7 | dropped: `pending.md` has the flip | |
| 123 | the base path, the Vimium pattern, the schema's `$id` | br 7 | dropped here: 8.2, 5.15, the core | |
