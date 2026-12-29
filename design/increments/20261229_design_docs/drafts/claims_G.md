# Claims of sections 5.13 to 5.15 and chapter 6

Sources: `ws` is `workspace.md`, `do` is `deployment_overlay.md`, `id` is
`initial_design.md`, `br` is `build_release.md`, each with its answer, and `map`
is `frontend/MAP.md` with its section. `kb` is
`increments/20261125_keyboard_legend/notes_keyboard_legend.md` with its ruling or
reading, and `look 8`, `look 8b` are the look lists of increments 8 and 8b.
Evidence: `x N` is `e2e/x.spec.ts` line N, and `st`, `rk`, `rt`, `nt`, `px`, `pt`
are the unit tests of `session`, `rekey`, `routes`, `navigate`, `prefix` and
`prefs`, all under `frontend/`, with line numbers at `6e514bb`. "Read" marks a rule
checked in the code and pinned by no test I found.

## 5.13 Face routes

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 1 | a route is the whole tree, producer to every consumer | ws 8 | 5.13, home 2.4 | rt 40, 61, 84 |
| 2 | started by the pane's button, the right-click entry or `t`, never by a selection | ws 8 | 5.13 | routes 29, 112 |
| 3 | `t` on a block or with nothing selected does nothing | map, The keyboard | 5.13 by its list | keys 282; routes 29 |
| 4 | the menu on a wire, a pin and a port square alone, the browser's elsewhere | map, The canvas | 5.13 | routes 112 |
| 5 | the menu's trace selects nothing; a press elsewhere, the wheel or Escape closes it | map | 5.13 | routes 112, 221 |
| 6 | a wire's route is its producer face's | ws 8 | 5.13 | rt 24, 33 |
| 7 | the origin is the face traced, on the canvas and in the line | map | 5.13 | routes 112; rt 84 |
| 8 | the status line, "N consumers across K levels", with `clear` | ws 8 | 5.13 | routes 29; frame 237 |
| 9 | 0 consumers across 0 levels on a primitive root | none, see the report | 5.13 | routes 260; rt 133 |
| 10 | one route at a time | ws 8 | 5.13 | routes 112; st 166 |
| 11 | stands through navigation and selection | ws 8 | 5.13 | routes 29; st 180 |
| 12 | cleared by Escape, the trace repeated, another trace, `clear` | ws 8 | 5.13 | routes 29, 112; st 166, 219 |
| 13 | drawing, badges, a pin's badge to the parent | ws 8 | dropped here: 3.14, 3.12 | routes 29 |
| 14 | the tree's marks | ws 2, 8 | cites 5.2 | routes 270 |
| 15 | a face with no producer has no route | ws 8, amended | dropped: inline copies notes, ruling 2 | read |

## 5.14 State

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 16 | per browser: sizes, collapsed panes, color mode, two toggles | ws 9 | 5.14 | frame 46, 63, 83, 120; order 56; pt 7 to 29 |
| 17 | the defaults; a malformed entry gives them; a size is clamped | map, Stores | dropped: defaults in 5.1; the rest a mechanism | pt 7, 23, 29 |
| 18 | a browser without storage keeps the preferences for the page | none | dropped: rare | read, `prefs.svelte.ts` 63 |
| 19 | per tab: level, zoom and pan, expansion, selection, route, query, drawer, sections | ws 9 | 5.14 | state 53; st 36, 59 |
| 20 | the legend's focus is state of the tab | map, Stores | 5.14 | st 105 |
| 21 | the filter and the sort outlive a switch of tab and a push | map, The frame | 5.14 | analysis 278 for the switch; the push read, `App.svelte` keeps `Drawer` mounted |
| 22 | each level's layout kept per visit, dropped by a push | ws 9 | 5.14 | state 53; read, `load` |
| 23 | the keys of level, node, wire, pin, port, route | ws 9 | cites 2.6 | rk 21 to 48 |
| 24 | open level by path, else the longest prefix that is a level, with the note | ws 3, 9 | 5.14 | state 95; rk 26, 57; st 37 |
| 25 | the note until the next open or push | inc. 5 notes, reading 12 | 5.14 | st 37; see the report |
| 26 | the level fallen to is fitted | map | 5.14 | rk 26, 57 |
| 27 | a view kept only while the blocks are unchanged | ws 9 | 5.14 | state 153; rk 82, 90 |
| 28 | the blocks of rule 27 include the pins | none, see the report | 5.14 | read, `rekey.ts` 63 |
| 29 | expansion by path | ws 2, 9 | 5.14 | state 95; rk 21, 26 |
| 30 | a push expands the open level's row and those above | map, Stores | 5.14 | read, `session.svelte.ts` 191 |
| 31 | the selection by its key, dropped when gone | ws 9 | 5.14 | state 95; rk 26 to 48 |
| 32 | the route kept while its origin is declared, recomputed; else cleared and said | ws 8, 9 | 5.14 | routes 170; rt 141; st 189, 209 |
| 33 | the legend's focus by the anchor's key and scope | map, Stores | 5.14 | st 105 |
| 34 | the query survives a push | ws 5, 9 | 5.14 | state 95 |
| 35 | the drawer keeps its state, or opens on a diagnostic | ws 9; map | 5.14, rule in 5.8 | drawer 209; analysis 360; st 11 to 30 |
| 36 | the focused diagnostic is dropped, having no key | map, Stores | 5.14 | drawer 209; st 136 |
| 37 | the sections kept through selections, levels, a push and a refusal, reset by a reload | ws 9 | 5.14 | st 59; detail 429, 461 |
| 38 | no position hints to ELK | ws 9 | cites I-computed-layout | |
| 39 | a push of a different model follows the same rules | ws 9 | 5.14 | state 95, 153 |
| 40 | a dropped file over a model counts as a push | ws 10 | 5.14 | state 95 |
| 41 | a refusal drops all but the sections | inc. 5 notes, reading 13 | 5.14 | state 95; st 37, 59 |
| 42 | the address wins on load, the level fitted | ws 3; map | dropped here: 5.3 | state 86 |
| 43 | a second tab is a second session, by name | ws 9 | dropped: 7.4 | |
| 44 | nothing updates without a call | id 8 | dropped: 7.1 | |
| 45 | drags, their undo and their lifetime | ws 9, amended | dropped: the look pass, 11.4, removed them; `I-computed-layout` | keys 615 |

## 5.15 The help page

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 46 | in the bundle, at `#help`, from the landing, `?` and the status bar | ws 11 | 5.15 | help 47, 206 |
| 47 | over the frame or the landing, mounted and inert | ws 11; look 8, 4.10 | 5.15 | help 206, 252, 285, 300 |
| 48 | the focus, the tree's scroll and the sort come back | ws 11 | 5.15, 6.4 | help 341, 367 |
| 49 | a history entry; the button, Escape, `?` and back close it | inc. 8 notes, reading 5 | 5.15 | help 206, 311; st 294 |
| 50 | a page loaded at `#help` shows it over what loads | inc. 8 notes, reading 5 | 5.15 | help 285, 300 |
| 51 | a load beneath leaves the page standing | map, Stores | 5.15 | help 206; st 339 |
| 52 | the section links leave the address alone | map, The frame | 5.15 | help 47 |
| 53 | five sections in this order | ws 11 | 5.15 | help 47 |
| 54 | the lead on level, text order and computed layout | ws 11 | 5.15 | help 47 |
| 55 | fifteen drawn terms, one line each, in the canvas's shapes | ws 11; look 8, 4.2 | 5.15 | help 47, 186 |
| 56 | "localized" and `no` said once | ws 11 | 5.15 | read, `help.ts` 46 |
| 57 | each symbol once, the law's four lines | ws 11; do 3 | 5.15 | help 151 |
| 58 | "references" in place of "frames" | ruling C5 | 5.15, as if landed | not yet: `help.ts` `NOTATION_LEAD`, `LAW_LEAD` |
| 59 | the type rule of `linearize`, the pinned mark and its causes | ws 11; do 14 | 5.15 | help 151 |
| 60 | the keys' rows as many as the table's | map, The keyboard | 5.15, 6.2 | help 47 |
| 61 | the search's prefixes under the keys, and in the field's title | kb 22 | 5.15; the title to 5.7 | help 47, 470 |
| 62 | Vimium's two patterns and its insert mode | ws 11; br 7 | 5.15 | help 47 |
| 63 | the live session prints the pattern once | ws 11 | dropped: 7.1 | |
| 64 | nineteen Simulink rows, the pairs | ws 11; look 8, 7.2; id 15 | 5.15 by topic; the pairs in the code | help 47 |
| 65 | the interface keeps the core's terms | id 15 | cites 1.3 | help 402 |
| 66 | about: privacy, versions, three links | ws 11; br 8 | 5.15, cites 8.1 | help 47 |
| 67 | the refusals stand in the README | id 15, amended | 5.15 | help 47 |
| 68 | no sideways scroll in a narrow window | look 8 second, 4.9 | 5.15 | help 177 |

## 6.1 Regions, cursors and stops

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 69 | families with one meaning in every region | ws 11; kb 7, 13 | 6.1 | cursor 651 |
| 70 | the canvas and the tree share the selection as cursor | ws 11 | 6.1 | keys 43; tree 197 |
| 71 | a pane's cursor is the browser's focus on a stop | ws 11; kb 8 | 6.1 | cursor 35, 223 |
| 72 | the detail pane's stops; no parameter, timing or event row | ws 11; kb 26 | 6.1 | cursor 35, 96 |
| 73 | the drawer's stops; swatches; an events group as one; `by Δt` a row; tabs and filter none | ws 11; kb 18, 41 | 6.1 | cursor 223; events, read |
| 74 | the outline of `h j k l` | ws 11; kb 9, 40 | 6.1 | cursor 35, 74; nt 104 to 140 |
| 75 | with no stop focused `j` and `k` take the first | ws 11 | 6.1 | cursor 35; nt 123 |
| 76 | a docstring's links are stops in reading order | kb 10 | 6.1 | cursor 96 |
| 77 | flat panes of a wire, a pin, a port, a folder | kb 42 | 6.1 | cursor 112 |
| 78 | a loop's declaration links and a location are controls of the row | map | 6.1 | cursor 223, 666 |
| 79 | the search field belongs to the tree | map; look 8b, 2.3 | 6.1 | read, `App.svelte` `regionOf` |

## 6.2 The keys

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 80 | `q w e s`, showing a hidden region first | ws 11; kb 54 | 6.2 | cursor 369 |
| 81 | `Q E S`, no Shift-`w` | ws 11; kb 54 | 6.2 | frame 120; keys 239; cursor 369 |
| 82 | `<` and `>` by a step, bounded, with the notice | ws 11 | 6.2 | frame 166 |
| 83 | the steps, 40 px, 48 px and 1.25 | map; inc. 5 notes, reading 8 | dropped: sizes for the code; 40 and 48 were readings the user kept | keys 94, 208; cursor 474 |
| 84 | Tab and Shift-Tab over the four, wrapping | ws 11 | 6.2 | keys 264 |
| 85 | the arrows pan on the canvas, elsewhere as `h j k l`, Shift alike | ws 11; look 8b, 1.8 | 6.2 | keys 94; tree 261; cursor 35 |
| 86 | the nearest block, the view following | ws 11; inc. 6 notes | 6.2 | keys 43, 58; nt 7 to 63 |
| 87 | ties by the lower name | map | dropped: not seen | nt 63 |
| 88 | the start from a port's block, a wire's consumer, else the level's first | map | 6.2 | keys 82 |
| 89 | the level's first element is an input pin | none, see the report | 6.2 | read, `level.ts` `levelOf` |
| 90 | the tree's `h j k l`, the first row with none selected | ws 2 | 6.2 | tree 197, 261 |
| 91 | Enter presses the stop, else opens | ws 11; kb 12, 49 | 6.2, 6.4 | cursor 127; keys 153 |
| 92 | Shift with `h`, `l` within this load's levels | ws 11 | 6.2 | keys 121; help 332 |
| 93 | Shift-`j`; Shift-`k`, Backspace, Alt-Up | ws 11 | 6.2 | keys 153 |
| 94 | Alt-Backspace climbs | map | 6.4 | read, `App.svelte` 512 |
| 95 | `z` with `h j k l`, `zz`, `d`, `u` by region | ws 11; kb 14, 15 | 6.2 | keys 165, 405; cursor 474, 498 |
| 96 | `0`, `+`, `=`, `zi`, `-`, `zo` | ws 11; map | 6.2 | keys 208, 405; cursor 498 |
| 97 | `gg` and `G`, nothing on the canvas | ws 11; kb 16, 39 | 6.2 | cursor 400, 428 |
| 98 | `gt` and `gT`, wrapping, the focus staying | ws 11; kb 13, 43 | 6.2 | cursor 448 |
| 99 | `j k d u gg G` on the help page | ws 11 | 6.2 | help 426 |
| 100 | `/`, Cmd-K, Ctrl-K; `/` to the filter | ws 5, 11; kb 18, 45, 51 | 6.2 | cursor 521, 557 |
| 101 | `n` and `N` | ws 5, 11 | 6.2 | search 186 |
| 102 | `t`, `c`, `y`, `o`, `?` | ws 11 | 6.2 | keys 282, 293; order 56; help 206 |
| 103 | Cmd-O and Ctrl-O wherever the page shows | ws 11 | 6.2, 6.4 | landing 85 |
| 104 | Escape's order, the menu first | ws 11; kb 52 | 6.2 | routes 112; keys 313, 430; st 80, 90, 149, 219, 311 |
| 105 | a letter by Shift, Caps Lock aside | map; kb, F7 | 6.2 | px 9 |
| 106 | without a model only `?` and Cmd-O | map | 6.2 | keys 605; landing 85 |
| 107 | 31 rows, one for each the help page has | map, The keyboard | 6.2 | help 47 |

## 6.3 Prefixes

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 108 | waits without a timeout or a count, shown as `z …` | ws 11; kb 19, 48 | 6.3 | keys 430 |
| 109 | an unknown key is dropped with the prefix; Escape cancels | ws 11; kb 36 | 6.3 | keys 430; px 25 |
| 110 | Shift, Alt or Caps Lock alone leaves a tapped prefix | kb 36 | 6.3 for Alt; the rest not seen | keys 430, 519; px 46 |
| 111 | a held `z` acts under each key, its repeats nothing | ws 11; kb 14 | 6.3 | keys 467; px 32, 40 |
| 112 | the hold ends at the release, a blur, Alt, Cmd or Ctrl | ws 11; kb 27, F8 | 6.3 | keys 467, 519; px 50, 71 |
| 113 | Cmd or Ctrl ends any prefix; a blur only a hold | kb 35 | 6.3 | keys 519 |
| 114 | a refusal and the help page end a prefix | map; kb 47, F3 | 6.3 | keys 555; help 457 |
| 115 | `g` alone on the help page, shown nowhere | kb 47, 53 | 6.3 | help 426 |
| 116 | Alt with `z` or `g` starts none; Tab in the search field leaves one waiting | kb, F11 | dropped: corner cases | keys 565, 597 |

## 6.4 Focus

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 117 | the ring on the three panes always, on the canvas for the keyboard | ws 11; look 8b, 2.2 | 6.4 | keys 250, 339; frame 213 |
| 118 | 2 px, inset, in the highlight's hue | look 8b, 2.1 | 6.4 | read, `Frame.svelte` |
| 119 | a stop's own ring, by mouse or key | ws 11; kb 24 | 6.4 | cursor 263, 337 |
| 120 | a click outside the regions clears the focus | look 8b, 2.4 | 6.4 | keys 376 |
| 121 | a click places the cursor on the stop, or on the row's | ws 11; kb 21 | 6.4 | cursor 263, 324 |
| 122 | a click that ends a text selection moves none | kb, F2 | 6.4 | read, `App.svelte` `onclick` |
| 123 | a region's own key keeps the cursor | kb 38 | 6.4 | cursor 369 |
| 124 | a collapsed pane gives the focus to the canvas | inc. 8b, reading 5; look 8b, 3.2 | 6.4 | frame 120; drawer 222 |
| 125 | a closed drawer can hold the focus, its keys dead | look 8b, 1.4 | 6.4 | drawer 222 |
| 126 | the menu's entry takes the focus, Escape gives it back | ws 11; kb 21, 46 | 6.4 | cursor 603 |
| 127 | a stop keeps the cursor across panes and a push, else the pane has it | ws 11; kb 25 | 6.4 | cursor 165, 196, 592 |
| 128 | a removed element leaves the focus to its region | look 8b, 2.5 | 6.4 | cursor 448, 580; tree 292 |
| 129 | a push keeps the focus in its region | ws 11 | 6.4 | live 83; state 95 |
| 130 | text fields: Tab, Cmd-K, Cmd-O alone | ws 11; kb 51 | 6.4 | cursor 369, 557; keys 597; landing 85 |
| 131 | every other key with Cmd or Ctrl is the browser's, Alt's too | ws 11; map | 6.4 | keys 565 |
| 132 | every control is a real button or link | ws 11 | dropped: a rule on the markup, for `code_rules.md` | read |
| 133 | the row a filter removes gives the focus to the drawer | map | 6.4 by its general rule | cursor 580 |
