# Claims of sections 3.1 to 3.9

Sources: `id` is `initial_design.md`, `vg` is `visual_grammar.md`, `ws` is
`workspace.md`, `do` is `deployment_overlay.md`, each with its answer. `map` is
`frontend/MAP.md`, "The canvas". `cb` is
`increments/20261202_cycle_breaking/notes_cycle_breaking.md`, `lp` is
`increments/20261127_look_pass/look_pass.md`, `n6` is
`increments/inspector_06_grammar/notes_inspector_06.md`, `l8` is
`increments/inspector_08_analysis_help/look2_inspector_08.md`.

Evidence, all under `frontend/`, with line numbers at `48f5bee`: `draw`,
`wires`, `icons`, `regions`, `zoom`, `select`, `events`, `detail`, `state` are
`e2e/<name>.spec.ts`. `u-level`, `u-wires`, `u-icons`, `u-regions` are
`src/lib/<name>.test.ts`, `u-layout` and `u-size` are
`src/canvas/<name>.test.ts`. `C` is `src/canvas/Canvas.svelte`. "Read" marks a
rule checked in the code and pinned by no test I found.

## Layout

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 1 | one level at a time, children closed, computed by ELK | id 12 | 3.1 | draw 129 |
| 2 | columns left to right, right-angle wires | vg 4, map | 3.1 | u-level 221 |
| 3 | input pins in the first column, output pins in the last | vg 3 | 3.1, 3.4 | u-level 193, 245 |
| 4 | no block moves by hand, no arrangement saved | id 12, lp 11.4 | 3.1 | read, `C` `pointerdown` |
| 5 | the same level gives the same drawing, so an untouched level keeps it through a push | id 12, ws 9 | 3.1 | read; wires 112 after a reload |
| 6 | no position hints to ELK | id 12, ws 9 | log I-computed-layout | read; `x` is handed for cycle breaking alone, `cb` |
| 7 | declaration order breaks ties, unconnected parts in declaration order | id 12, `rules.md` | 3.1 | u-level 221 |
| 8 | within a loop the earlier declared goes first; between loops always forward; wire counts play no part | cb 1 | 3.1 | u-level 131, 135, 140, 153; u-layout 87 |
| 9 | a region is one block of its level, so wires leaving and returning can run backward | cb, out of scope | 3.1 | read; probed in cb's review, F3 |
| 10 | pins and blocks in a column follow crossings first, declared order as the tie-break | vg 3, n6 look pass, cb 2 | 3.1 | no check, by the comment in draw 28 |
| 11 | the layout never depends on a toggle or the color mode | vg 4, 11 | 3.1, 3.6 | wires 112, events 60 |
| 12 | a held layout is drawn again on a revisit, and a push drops it | ws 9, map | left to 5.14 | |
| 13 | a wire from a block to itself | cb | dropped: no case, nobody ruled | |

## Blocks

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 14 | a rounded rectangle, two text lines, the segment in bold | vg 1 | 3.2 | draw 155, u-level 44 |
| 15 | the display name is the alias's last part, else the type's | vg 1 | 3.2 | u-level 44, icons 88 |
| 16 | a closed assembly has a double border | vg 1 | 3.2 | read, `C` 708 to 711; draw 129 counts the class |
| 17 | fill by tier | vg 1, 6 | left to 3.10 | |
| 18 | timing, signature and parameters never on the block | vg 1, 10 | 3.2 | read |
| 19 | an icon replaces the second line and never the frame | vg 1, 7 | 3.2, 3.8 | icons 39 |
| 20 | a primitive root is one block with its faces as pins, labelled with the model's label | vg 1, map | 3.2; the level in 2.6 | draw 155, u-level 96, u-regions 37 |
| 21 | a block fits its lines and its rows of face names, marks included | map | 3.2 | icons 39, 88 |
| 22 | a block with the events pill fits its top edge's pills in both modes, and no other block's size depends on a pill | vg 11, map | 3.2 | u-size 52, 60, 77; events 60, 93 |
| 23 | the paddings, row heights and least width | map | dropped: sizes nobody chose | |

## Faces

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 24 | inputs west, outputs east, in declaration order, a square each, the name inside | vg 2 | 3.3 | u-level 202; order by read |
| 25 | open square for stage 1, filled for stage 2, always on | vg 2, ws 7 | 3.3 | draw 129 |
| 26 | a closed assembly's output and a pin are filled whatever feeds them | none, unruled | 3.3 | read, `C` `isStage1`; draw 129 counts them |
| 27 | a failure has filled squares alone | vg 2 | 3.3 | draw 129 on the failures |
| 28 | the pinned mark is a diamond after the name, on a primitive's face | vg 2, do 14 | 3.3 | draw 129, detail 692 |
| 29 | an unconnected face at full strength | vg 2 | 3.3, for an output; the build refuses an unconnected input | read |
| 30 | no type or kind on the port | vg 2 | 3.3 | read |
| 31 | a bare contract is one port `u` or `y`, drawn as any | vg 2 | 3.3 | icons 88 |
| 32 | the hover title spells `path/u` | vg 2 | contradicted by the page, which gives `u`; 3.9 states the page | read, `C` `port` |

## Boundary pins

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 33 | each boundary face is a pin with one port | vg 3 | 3.4 | draw 129, u-level 26 |
| 34 | capsules without fill; a root input a pointed, filled tag | vg 3 | 3.4 | draw 129 |
| 35 | the tag's outer end is a blank slot | vg 3 | 3.4, one sentence | read, `size.ts` `SLOT` |
| 36 | the claim badge and the input widget in that slot | vg 3 | dropped: later stages | |
| 37 | a pinned root input's mark after its name | do 14 | 3.4 | detail 231, `analysis.spec.ts` 395 |
| 38 | `pinned` is the meet over the consumers | do 14 | 3.4 cites the core's D-468 | |
| 39 | the tab's column, the consumers and their causes; the pane's words | do 14 | left to 5.10, 5.5 | |
| 40 | a forwarded face set is plain wires from pin to child | vg 3 | dropped: it follows from 3.5 | |
| 41 | selecting a pin shows the face, typed | vg 3 | left to 5.5 | |

## Wires

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 42 | right angles, one arrowhead at the consumer | vg 4 | 3.5 | wires 112 |
| 43 | five styles by kind | vg 4 | 3.5 | wires 112, 174; u-wires 18, 51 |
| 44 | a struct and a tuple are a double line | vg 4, l8 4.3 | 3.5 | wires 112 |
| 45 | a triple line for a NamedTuple | id 15 | dropped: superseded by l8 4.3; log I-wire-styles | |
| 46 | a vector of structs is thick | vg 4 | 3.5 | u-wires 31 |
| 47 | the kind is the terminal producer's | vg 4 | 3.5 | u-wires 38, 74 |
| 48 | the dotted line only on a failure, a lighter gray in tier mode | vg 4, map | 3.5 | wires 174; the gray in tier mode alone by read, `C` `strokes` |
| 49 | gray in tier mode; tints in rate mode | vg 4, 6 | left to 3.10 | |
| 50 | no style for a feedback wire | vg 4 | 3.5 | read |
| 51 | a fan-out is a trunk with a dot at each branch | vg 4 | 3.5 | wires 189 |
| 52 | an arrowhead has one size on every style | map | dropped: a detail; for the source | read |
| 53 | a wire's key is its consumer endpoint | vg 4 | left to 2.6 | |

## Type labels

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 54 | off by default, a toggle | vg 4 | toggle in 3.6 citing 5.1; the default left to 7.7 | wires 112 |
| 55 | one label for each producer port, at its first wire's start, below the wire | vg 4 | 3.6 | wires 112, 189; u-level 340 |
| 56 | module qualifiers dropped, never cut | vg 4 | 3.6 | u-wires 93, 109; wires 112 |
| 57 | in every layout, so the toggle moves no block | vg 4 | 3.6 | wires 112, 189 |
| 58 | the full string in the hover title | vg 4 | dropped: superseded by the polish batch, ruling 11; the pane has it | wires 112, 213 |
| 59 | 9 px, over the background, above the blocks, ignoring the pointer | n6 look pass, map | 3.6 | wires 112, 213 |
| 60 | no overlap with a block or another label | n6, the type-label probe | 3.6 | probed, no check |
| 61 | a face with an empty type has no label | map by code | dropped: no writer gives one | u-size 33 |

## Containers

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 62 | a keyed container is a dashed region with the field as caption, members by key | vg 5 | 3.7 | regions 19, u-regions 11, 25 |
| 63 | one element still has a region; an empty container draws nothing | vg 5 | 3.7 | regions 19 (`pair`); the empty one by read |
| 64 | a transparent container has no region, bare keys | vg 5 | 3.7 | u-regions 11, regions 73 |
| 65 | no outsider inside the frame | n6 reading 5 | 3.7 | regions 19 |
| 66 | the frame and the caption select the folder, the inside passes clicks | map | 3.7 | regions 47; the inside by read |
| 67 | a wire over the frame takes the click there | `rules.md` | dropped: a trap for `code_rules.md` | |

## Icons

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 68 | keyed by the alias, then the type, for the library alone | vg 7 | 3.8 | u-icons 17, 47; icons 39 |
| 69 | the roster | vg 7 | 3.8 | u-icons 17; icons 88; artwork by read, `glyphs.ts` |
| 70 | `Junction` as a circle with its signs | id 15 | dropped: the page draws Σ, ∨ and ∧, as vg 7 says | |
| 71 | `Delay`'s number from the signature | vg 7 | 3.8 by example | u-icons 62, icons 88 |
| 72 | `Discretized` takes the discrete twin's icon, for the library's two systems | vg 7, `20261224_pin_c200f37` 4 | 3.8 | u-icons 70 |
| 73 | a `NamedTuple` constant shows its entries joined | n6 reading 13 | 3.8 | u-icons 56, icons 60 |
| 74 | the value cut at 60 px | vg 10, lp 3.1 | 3.8, 3.9 | icons 60 |
| 75 | a fixed icon width stands in for the name's; a wide formula is squeezed | vg 7, lp 4.2 | dropped: a size, accepted as it is | icons 39 |
| 76 | the icon does not follow tier or rate | vg 7 | 3.8 | `colors.spec.ts` 90 |
| 77 | no icon for a user's type, a plain `Junction`, a `Group` | vg 7 | 3.8 | u-icons 47, icons 88 |

## Text

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 78 | one system sans-serif, no bundled font | vg 10 | 3.9 | read, `size.ts` `FONT_STACK` |
| 79 | the author's names whole, the block sized to them | vg 10 | 3.9 | draw 155 |
| 80 | a name with `.` or `[` shown and not parsed | vg 10 | dropped: the core's D-511 superseded D-418, and names are identifiers | |
| 81 | a display name cut at a fixed width | vg 10 | 3.9 | read, `size.ts` `cutName` |
| 82 | a type label cut at a width | vg 10 | dropped: superseded by vg 4 | wires 112 |
| 83 | the three limits 0.7, 0.6, 0.4 and their order | vg 10, lp 4.1 | 3.9 | u-size 14, 23; zoom 43, 74 |
| 84 | wires and squares never drop | vg 10 | 3.9 | zoom 43 |
| 85 | badges never drop | vg 11 | 3.9 | events 387 |
| 86 | pins' names, captions and type labels never drop | map, unruled | 3.9 | zoom 43 for the pins; the rest by read |
| 87 | a level can open below a limit | lp 4.1, 5.1 | 3.9 | zoom 89 |
| 88 | every element has a hover title with its full text | vg 10 | 3.9, less the type label | select 73, icons 60 |
| 89 | the wording of each title | none, unruled | 3.9 | select 73, detail 231; the wire's, port's and region's by read |
| 90 | paths in slash form; the root's label | vg 10 | left to 2.3, 2.2 | |
| 91 | rationals as `1/10 s` | vg 10 | left to 4.2 | |
| 92 | parameter summaries as the writer cut them | vg 10 | left to 5.5 | |
