## 3.10 Color

A block's fill can answer one of two questions, which tier the component runs on
or which clock it ticks on. The switch of the breadcrumb row picks the question
(§5.1).

In tier mode a continuous primitive is blue, a discrete one is orange and a
closed assembly is gray. Every wire is gray. A pin keeps one look in both modes
(§3.4).

In rate mode the color is a clock's. **A discrete primitive takes the color of
its triple** (I-rate-color). The triple is `(a, Dₐ, Φₐ)`, the anchor's number
with the period and the phase in its ticks (§4.1). Two primitives with one
triple tick at the same instants under every deployment, so they share a color.
Two triples that a deployment puts on the same base ticks keep their two colors,
since another deployment can part them. The chart shows what coincides (§4.4).

The rest of the level follows from the primitives:

| element | color in rate mode |
|---|---|
| continuous primitive | the blue of tier mode |
| closed assembly whose discrete primitives share one triple | that triple's |
| closed assembly whose discrete primitives have several | gray |
| closed assembly with no discrete primitive | the blue of a continuous one |
| wire | the color of its terminal producer (§2.4) |
| wire from a continuous producer | a deeper blue, since the block's is too pale for a line |
| wire from a root input | gray |

**A closed assembly takes the color that its discrete primitives share**
(I-assembly-color), since it has no clock of its own. A `sample_times` entry on
an assembly sets the ticks that its children count in, and colors nothing. In
`drive` of §3.1 the assembly `control` takes the color of `pi`, its one discrete
primitive. The rate pill tells a colored assembly from a primitive (§3.12).

A wire names the block that its value comes from, so a change of rate shows
where a block and a wire into it differ in color. The dotted wire of §3.5 is a
lighter gray in tier mode alone. The tree's dots follow the mode too (§5.2),
while the swatches of the timing tab always show a clock's color (§4.3).

### The palette

**The colors are assigned over the whole model, and from the build alone**
(I-model-palette). A color then means one clock on every level, and a model
keeps its colors when it is deployed. The triples on `A₀` come first, by `Dₐ`
and then `Φₐ`. The others follow from the shortest period `Δt` to the longest,
and ties go by the anchor's number, then `Dₐ`, then `Φₐ`. This is the palette's
order. No color is reserved for a particular clock.

**The palette has eight colors, with their hues spread evenly**
(I-even-palette). They are light enough for the text to stay readable, and they
keep clear of the red, the amber and the blue that mark errors, warnings and
highlights. A reader with normal vision tells all eight apart. Under weak color
vision two of them can look close, and the focus of a legend line then separates
them (§3.11).

A triple past the eighth is an extra. Its number in the palette's order stands
in the block's rate pill and in the legend, from `#9` on. The first four extras
have colors of their own, which only normal vision tells apart, and the rest
share a light gray. The number names the clock in every case.

## 3.11 The legend

A color says nothing until a reader knows which clock it stands for. In rate
mode a legend stands in the lower left corner of the canvas, with one line for
each color on the open level. A triple has a line when a block or a wire of the
level has its color. The word `continuous` has one when a block or a wire has
the continuous color. Tier mode has no legend.

**A line gives the clock's pair, then its anchor** (I-legend-line). A build and
a deployment know different pairs (§4.1). For the model of §4.3, with a
continuous component added, the legend reads:

```
build                            deployment, Δt_base = 1/100 s
■ continuous                     ■ continuous
■ 2·Δt_base · τ 0        A₀      ■ D₀ 2  · Φ₀ 0   1/50 s   A₀
■ 2·Δt_base · τ Δt_base  A₀      ■ D₀ 2  · Φ₀ 0   1/50 s   A₂
■ 1/50 s    · τ 0        A₂      ■ D₀ 2  · Φ₀ 1   1/50 s   A₀
■ 1/10 s    · τ 0        A₁      ■ D₀ 10 · Φ₀ 0   1/10 s   A₁
```

- A build's line has `Δt` and `τ`. A deployment's has `D₀` and `Φ₀`, as a row of
  the chart does (§4.4), and then `Δt`.
- The anchor stays on the line, since two triples can land on one `(D₀, Φ₀)`.
  The first two clocks of the deployment above do.
- The hover title has the rest, as `dss at the root; Dₐ 1 · Φₐ 0 · τ 0`. A
  build's leaves `τ` out, which is on the line.
- An extra shows its number beside its color, or alone where it has only the
  shared gray.

The continuous line comes first. A build's lines follow in the palette's order.
A deployment's go by `D₀` and then `Φ₀`, with ties in the palette's order, so
the fastest comes first there too. An extra's number can then stand out of
order.

The legend is never taller than the canvas. A longer one scrolls inside, and the
wheel over it scrolls it and leaves the drawing alone. The fit keeps the drawing
clear of it (§3.15).

A click on a line focuses its color. The canvas then lights what runs on that
clock and dims the rest (§3.14):

- the blocks of that color;
- each closed assembly with a primitive of that color inside, whatever its own
  color;
- the wires of that color.

The tree marks the same clock's rows (§5.2). The line stays pressed, and a press
of the chart's swatch does the same (§4.4), scrolling the line into view. A
second click, Escape or a change to tier mode clears the focus. It holds from
level to level, and §5.14 says when a push keeps it.

## 3.12 Marks on an edge

Some facts about a block are a count, a number or a word. They need text on the
drawing and must cover neither a name nor each other. The page writes each one
in a badge, a small rounded label that straddles the top or the bottom edge of a
block or a pin. The two on the top edge are called pills.

```
╔═(3 clocks)══════════════(4 events)═╗
║ ctl                                ║
║ Controller                         ║
■ ref                         torque ■
╚═(3–5, 8)══(route)(loop)(EmptyFac…)═╝
```

The sketch shows every place at once. No block has all six, since the events and
the order come with a build and a loop with a failure (§2.7).

| badge | on | text | place | shown |
|---|---|---|---|---|
| rate pill | a block | an extra's number, a closed assembly's count of clocks, or both, as `#9 · 1 clock` | top edge, left | in rate mode |
| events pill | a block | `1 event`, `4 events` | top edge, right | in both color modes |
| order badge | a block | a position, or an assembly's ranges, as `3–5, 8` | bottom edge, left | with the toggle `order` (§5.1) |
| diagnostic's | a block | the function at fault, or else the diagnostic's kind | bottom edge, from the right corner | whenever the block has one |
| loop's | a block, a pin | `loop` | after the diagnostic's | whenever a loop crosses there |
| route's | a block, a pin | `route` | after the loop's | while a route stands |

- The rate pill counts the distinct triples of the discrete primitives inside a
  closed assembly. It shows on a colored assembly too, as `1 clock`, and on none
  without a discrete primitive. A primitive has the pill only when its color is
  an extra's.
- The events pill counts the state events that a primitive declares, or those of
  all the primitives inside a closed assembly.
- The order badge's numbers are those of §5.11. A block with no position has no
  badge.
- A block with several diagnostics has one badge, for the first error or else
  the first warning. The drawer lists them all (§5.9).

**Each badge keeps to its own end of its own edge** (I-badge-places). No mode or
toggle moves one to another end, so a reader learns where to look. The three at
the bottom right form one row, so the route's stands in the corner when it is
alone.

**The events pill shows in both color modes and has no toggle** (I-events-pill).
Events are rare, and the pill tells which blocks can cut a step. Its outline is
the text's color, as the order badge's is, because events belong to no clock.
The rate pill's outline is its block's.

A pin has at most the loop's and the route's badge, both on its bottom edge at
the end that its wire touches. They run from the bottom right corner on an input
pin and from the bottom left corner on an output pin, the loop's first. The pins
of the root have none, since nothing lies beyond them.

### Which badge may cover another

**A badge that shows whenever its fact exists covers no other mark**
(I-badge-cover). The top edge's pills keep apart because the block is wide
enough for both, in both modes (§3.2). On the bottom edge the diagnostic's text
gives way. It is cut with an ellipsis, so that it and the loop's badge fit on
the block and stop short of the order badge while that one shows.

A badge that the reader turns on takes a free place where there is one. Only
where none is left does it cover another, and it then draws on top. The route's
badge can therefore run over the order badge or past the block's corner.

### Titles and clicks

| badge | hover title | click |
|---|---|---|
| rate pill | what the number or the count means | selects the block |
| events pill | a primitive's events by priority, as `1 touchdown, localized`; an assembly's count, as `4 events on 2 primitives inside` | selects the block |
| order badge | `Stage 2 position 4 in the execution order`, or an assembly's positions | selects the block |
| diagnostic's | its whole text, then the message's first line | opens the drawer on the diagnostic's row, focuses it (§5.9) and selects nothing |
| loop's, route's | that the loop or the route goes on inside, or in the parent | opens the child, or from a pin the parent |

A double-click on one of the first three opens a closed assembly, as on the rest
of the block (§5.3). The level that a loop's or a route's badge opens shows the
same loop or route, so a reader can follow it from level to level.

## 3.13 The diagnostics overlay

A diagnostic's message names a component by its path, and a loop's names
several. The reader needs to see where they stand. **The canvas draws each
diagnostic on what it names, in one color for errors and one for warnings**
(I-overlay). An error is red and a warning amber, on a halo, a wire and a badge
alike. Where both fall on one element, the error's color wins.

A diagnostic that names a component draws a halo around its block and a badge
with the function or the kind (§3.12). It draws on the level that shows the
block and nowhere else. The tree carries the mark up to every ancestor (§5.2),
so a reader at the root finds it there. A diagnostic of the root has no block to
mark, and only the drawer and the tree show it.

The overlay is always drawn and has no toggle. It dims nothing until the reader
focuses a diagnostic (§3.14). A failure without a structure has no drawing, so
the drawer is all there is (§2.7).

### A loop

An algebraic loop is a set of primitives that each wait for the next one's
output (the core's §5.4). The diagnostic lists its members and the wires between
them, each as one pair of primitives. A pair can cross several levels. **The
page draws a loop on the wires that the author declared, on every level that it
crosses** (I-loop-chain). These wires are the loop's chain.

- Each member has a red halo and no badge.
- Each wire of the chain is drawn heavier and in red.
- A closed assembly that the chain enters has the loop's badge.
- A pin that the chain leaves the level through has it too, except at the root.

Take `drive` of §3.1 without its filter, so that `motor/speed` feeds
`control/speed` directly. Suppose that `motor` computes `speed` from `torque` in
stage 2, and `pi` computes `torque` from `speed` in stage 2. The build refuses
the loop, and the two levels show:

| level | halo | red wires | loop's badge |
|---|---|---|---|
| the root | `motor` | `motor/speed` to `control/speed`, `control/torque` to `motor/torque` | the block `control` |
| `control` | `pi` | `speed` to `pi/speed`, `pi/torque` to `torque` | the pins `speed` and `torque` |

The pin `ref` has no mark, since the loop does not cross it. The overlay does
not say which wire to cut. The build passes no verdict on a loop (the core's
D-493), so the page has none to show.

## 3.14 Highlight and dimming

A drawing has to show what is selected, what lies under the pointer, which
blocks a search found and where a route runs, often at once. It has to do so
over the colors of §3.10 without replacing them.

**One blue marks every highlight, as a halo around a shape and a casing under a
line** (I-halo-casing). A halo is a soft wide outline just outside the shape. A
casing is a wider translucent band beneath the wire. Neither touches the fill,
so a colored block, a filled tag and an outlined pin all highlight alike.

| state | drawn as |
|---|---|
| selected block, pin or region | a halo |
| selected wire | a casing, with its two squares marked |
| selected port | a small halo around its square |
| wire of a selected block or pin | a lighter casing |
| block, pin, wire or port under the pointer | as if selected, at half strength |
| search hit, or a closed assembly with one inside | a dashed halo, solid once selected |

A diagnostic's halo and the selection's stand in the same place and mix, so a
selected block with an error turns purple.

### A route

A route shows a value's whole path (§5.13). On each level that it crosses it
draws:

- a casing under each of its wires, of one strength along a shared trunk;
- a halo on its origin, the pin or the port that the reader traced (§5.13);
- the squares of the terminal producer and of each terminal consumer, marked;
- the route's badge on each closed child that it enters, and on each pin that it
  leaves a level through (§3.12).

### What dims

A search and three kinds of focus dim whatever they do not concern. The three
focuses are a standing route, a diagnostic focused from its row or badge (§5.9)
and a legend line (§3.11). Dimming lowers the opacity to 0.35 and never changes
a color.

| standing | stays lit |
|---|---|
| a route | its wires, the blocks and pins that they touch, its origin |
| a diagnostic | the component it names; for a loop its members, its chain, and the blocks and pins that carry its badge |
| a legend line | what §3.11 lists, and no pin |
| a search | its hits and the closed assemblies with one inside; every wire dims |

A type label and a trunk's dot dim with their wire. The pills and the order
badge dim with their block. The overlay, the route's marks, the halos, the
casings and the outlines of regions never dim.

**One focus dims the canvas at a time** (I-one-focus). A route comes before a
focused diagnostic, a diagnostic before a legend line, and any of them before a
search. The others still stand, and the next in that order takes over when the
first is cleared. The tree meanwhile keeps the marks of a search (§5.2).

A focus that finds nothing on the open level dims nothing there. The status bar
then gives the reason, as "the focused rate has nothing on this level, so
nothing dims".

### What draws over what

From the bottom to the top: the regions, the casings, the wires with their dots,
the blocks with their squares, pills and halos, the type labels, the overlay
with its badges, the order badges, and the route's badges. The overlay stands
over the whole drawing, so no highlight hides an error. The order badges and the
route's stand above it because the reader turned them on (§3.12).

## 3.15 The view

A level can be larger than the canvas, so a reader needs the whole of it at
first and a part of it later. The view is the part that shows, with its scale.
Moving it changes nothing in the drawing but the text that drops with the scale
(§3.9).

The fit shows the whole level, centered and as large as the canvas allows. A
small level stops growing at a limit, so that two blocks do not fill the screen.
The button `Fit` in the upper right corner fits the level, and so does a first
visit. A later visit restores the view that the level had (§5.3, §5.14).

**The fit leaves the legend's corner free** (I-legend-room). It compares two
places for the drawing, above the legend and to the right of it, and takes the
one that allows the larger scale. On a tie the drawing goes above. Where neither
has room, it uses the whole canvas as if there were no legend. A change of color
mode does not fit again, since that would move a view that the reader set. A
legend that appears can therefore cover a part of the drawing until the next
fit.

With the mouse:

- The wheel zooms about the pointer. The point under it stays in place.
- A drag that starts on the empty canvas pans.
- A press there without a drag is a click, which clears the selection (§5.4).
- A drag that starts on a block moves neither the block (§3.1) nor the view.

The keys that zoom, pan, fit and center are in §6.2.
