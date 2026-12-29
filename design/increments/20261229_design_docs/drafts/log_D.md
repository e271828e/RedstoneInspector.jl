# Draft log entries of sections 3.10 to 3.15

### I-rate-color — Color a discrete primitive by its triple

**Status.** ratified

**Position.** In rate mode a discrete primitive takes the color of its triple,
`(a, Dₐ, Φₐ)`. A wire takes the color of its terminal producer, and a wire from
a root input stays gray.

**Spec.** §3.10

**Rationale.** Equal triples tick at the same instants under every deployment. A
build therefore knows the colors, and they last through every choice of
`Δt_base`. A wire in its producer's color shows a change of rate at the
consumer's input.

**Rejected.**
- *Color by the period alone, with a mark for the phase:* two blocks of one
  period and different phases never tick at one instant, and they would look
  alike.
- *Color by the deployment's `(D₀, Φ₀)`:* clocks on two anchors would merge or
  part from one deployment to the next, and a build has no such pair. The chart
  shows what coincides.
- *A region drawn around each rate scope:* a scope is declared for one child, so
  its region would be that child's own block.
- *Superseded position — a wire in a lighter tint of its producer's color:* the
  tints were too close to one another to tell apart.

### I-assembly-color — Give a closed assembly the color that its primitives share

**Status.** ratified

**Position.** In rate mode a closed assembly takes the one triple that its
discrete primitives share. It is gray when they have several, and has the
continuous color when it holds none.

**Spec.** §3.10, §3.12

**Rationale.** An assembly ticks on nothing. A color then means one thing on
every block, which is that every discrete tick inside is on that clock. The
count of clocks in the rate pill tells a colored assembly from a primitive, and
a gray one says how many clocks it holds.

**Rejected.**
- *Superseded position — the color of the assembly's own scope, with a badge
  when the primitives inside tick otherwise:* a scope only sets the ticks that
  its children count in. In a model whose every component has an anchor of its
  own, all the assemblies took the base grid's color, which none of their
  primitives ticked on.
- *The count of clocks on gray assemblies alone:* a colored assembly then reads
  as a primitive.

### I-model-palette — Assign the colors over the whole model, from the build

**Status.** ratified

**Position.** The palette's order covers every triple of the model and depends
on the build alone. The triples on `A₀` come first, then the others by period.

**Spec.** §3.10, §3.11

**Rationale.** A color means one clock on every level. A model keeps its colors
when it is deployed, so its build and its deployment can be compared.

**Rejected.**
- *Colors assigned afresh for each level:* one color would mean two clocks on
  two levels.
- *The first color reserved for `(1, 0)` on `A₀`:* a model without that clock
  loses one of eight colors, and every line of the legend names its anchor.
- *A deployment's colors in the order of `D₀`:* a model would change its colors
  when it is deployed. The legend's lines take that order instead, and an
  extra's number can stand out of place there.

### I-even-palette — Space eight hues evenly, and number the clocks past them

**Status.** ratified

**Position.** The palette has eight light colors with evenly spread hues,
distinct under normal vision. A ninth triple and those after it have a number.
The first four of them have colors of their own, and the rest share a gray.

**Spec.** §3.10

**Rationale.** Eight light fills that stay distinct under every form of weak
color vision do not exist within the lightness that readable text needs. A
search of the color space showed it. The palette therefore aims at normal
vision, and the focus of a legend line tells any two colors apart for every
reader.

**Rejected.**
- *Superseded position — a palette searched for the largest distances under weak
  color vision:* it met its threshold and read as a family of tans and one of
  blue-grays, with no hue that a reader could name.
- *Superseded position — one gray for every triple past the eighth:* four more
  colors are distinct under normal vision, and the number serves the other
  readers.
- *A color used twice:* two clocks would look the same.

### I-legend-line — Give a legend line the clock's pair and its anchor

**Status.** ratified

**Position.** A deployment's line reads `D₀`, `Φ₀`, `Δt` and the bare anchor. A
build's reads `Δt`, `τ` and the anchor. The hover title holds the rest.

- The continuous line comes first. A deployment's lines go by `D₀` and then
  `Φ₀`, and a build's in the palette's order.

**Spec.** §3.11

**Rationale.** A color needs two facts, how fast its clock runs and which clock
it is. A deployment's line reads as a row of the chart does. The anchor stays,
since two triples can land on one `(D₀, Φ₀)` and are still two colors. A build
cannot compare `2·Δt_base` with `1/50 s`, so its lines keep the palette's order.

**Rejected.**
- *Every quantity on the line:* it is too long for a corner of the canvas, and
  the timing tab has them all.
- *Superseded position — the anchor with its key, `Dₐ`, `Φₐ` and `Δt`, on a
  build and a deployment alike:* it is longer, and it hides the pair that the
  chart shows.
- *The anchor in the hover title alone:* two lines of different colors could
  read the same.
- *Superseded position — the continuous line last:* the user put it first, where
  it reads as the limit of fast.

### I-badge-places — Give each badge its own end of an edge

**Status.** ratified

**Position.** The rate pill stands on a block's top edge at the left and the
events pill at the right. The order badge stands on the bottom edge at the left.
The diagnostic's, the loop's and the route's badges form a row from the bottom
right corner. A pin's badges stand on its bottom edge, at the end that its wire
touches.

**Spec.** §3.12

**Rationale.** A badge that keeps its place is found without a search, whatever
mode and toggles are on. On an edge it covers no name inside the block.

**Rejected.**
- *A badge inside the block's corner:* it covers the component's name, which is
  never cut.
- *Superseded position — the rate pill moved one row up where it met the order
  badge:* it changed place with the toggle and read as the neighbor's.
- *Superseded position — the rate pill left out where it met a loop's or a
  route's badge:* it vanished while a route stood.
- *Superseded position — the loop's and the route's badges beside the ports that
  they cross:* the user tried it and found the bottom edge cleaner.
- *Superseded position — a pin's badges on its top edge at the outer end:* they
  cover most of a short pin's top edge and do not match a block's.

### I-badge-cover — Let only a badge that the reader turns on cover another

**Status.** ratified

**Position.** A badge that shows whenever its fact exists never covers another
mark. One that the reader turns on takes a free place where one exists.
Otherwise it may cover another, and it draws on top.

- A diagnostic's text is cut with an ellipsis to leave room for the loop's badge
  and the order badge.

**Spec.** §3.12

**Rationale.** What a badge hides must come back with one action of the reader.
A toggle or a route can be turned off, and a diagnostic cannot.

**Rejected.**
- *Superseded position — the overlay's badges over an order badge:* they hid
  positions for as long as the diagnostic stood.
- *Superseded position — a long diagnostic's badge that runs past the block:*
  the hover title gives the whole text.

### I-events-pill — Count the state events in a pill of their own, in both color modes

**Status.** ratified

**Position.** A primitive that declares state events carries their count on its
top edge at the right, and a closed assembly the count of those inside. The pill
has no toggle and takes the text's color. The block reserves the width of both
its pills in every mode.

**Spec.** §3.12, §3.2

**Rationale.** Events are rare, and they answer which blocks can cut a step, so
the pill earns its place without a toggle. The reserved width does not depend on
the mode, because a level's layout outlives a change of mode.

**Rejected.**
- *A mark beside the display name:* it gives no count, and a block with an icon
  has no display name.
- *No mark on the canvas:* the reader would look for the events in the drawer
  alone.
- *A line in the legend:* the legend explains the colors of rate mode, and
  events have none.
- *The events pill drawn over the rate pill on a narrow block:* it hides the
  count of clocks.
- *Both pills in a row from the left:* the events pill would jump with the color
  mode.
- *One pill for both counts:* it puts the events inside the outline of the
  clock's color.

### I-overlay — Draw every diagnostic on what it names, in one color for each severity

**Status.** ratified

**Position.** The canvas marks a component that a diagnostic names with a halo
and a badge, red for an error and amber for a warning. The overlay has no toggle
and dims nothing by itself. A click on the badge opens the drawer on the
diagnostic's row.

**Spec.** §3.13, §3.12

**Rationale.** The message gives a path, and the drawing shows where that is.
The two colors are kept out of the rate palette, so they mean the same in both
modes.

**Rejected.**
- *A color for each kind of error:* every error is a refused build, and more
  colors would crowd the palette.
- *A popover with the message at the badge:* the drawer's row already holds the
  text.
- *A halo that stands as a second ring outside the selection's:* two rings were
  tried and read worse than two halos that mix.

### I-loop-chain — Draw a loop on the declared wires of every level that it crosses

**Status.** ratified

**Position.** The page maps each pair of primitives of a loop onto the declared
wires between them. It draws those wires in red on every level that they cross,
with a badge on each closed assembly and each pin where the loop goes on.

**Spec.** §3.13

**Rationale.** A loop that crosses levels is hardest to follow in the text. The
author can cut or move only a wire that the code declares.

**Rejected.**
- *Straight lines between the primitives of each pair:* they show a wire that
  does not exist, and they show nothing on a level that the loop only crosses.
- *Superseded position — no badge on a pin that the loop leaves through:* the
  reader had to find the way up alone.
- *Superseded position — a dashed line across each member that breaks the loop
  in fact:* the core's D-493 dropped the verdict that it drew.

### I-halo-casing — Highlight with a halo or a casing, in one blue

**Status.** ratified

**Position.** A selection, a hover, a search hit and a route all use one blue. A
shape gets a halo outside its outline, and a wire a casing beneath it.

**Spec.** §3.14

**Rationale.** A halo looks the same around a colored block, a filled tag and an
outlined pin. A route and a selection differ in shape, since one is a chain and
the other a single element.

**Rejected.**
- *A change of the fill or the outline:* it would replace the color of the tier
  or the rate, and a pin has no fill.
- *A second color for the route:* the shape already tells the two apart, and the
  palette would lose more room.

### I-one-focus — Dim for one focus at a time

**Status.** ratified

**Position.** A route, a focused diagnostic, a legend line and a search dim the
canvas one at a time, in that order of precedence. A focus that finds nothing on
the open level dims nothing, and the status bar says so.

**Spec.** §3.14

**Rationale.** The route is the most deliberate of the four. The others still
stand, so clearing one brings the next back. Dimming works by opacity alone,
because a change of color would alter what the colors say.

**Rejected.**
- *The dims of two focuses together:* two opacities multiply to a third state
  that means nothing.
- *Superseded position — a focus with nothing on the level dims all of it:* the
  reader sees a faded drawing and no reason.

### I-legend-room — Keep the legend on the canvas and fit the drawing beside it

**Status.** ratified

**Position.** The legend stands in the lower left corner of the canvas, and the
fit places the drawing above it or to its right, whichever gives the larger
scale. A change of color mode does not fit again.

**Spec.** §3.15, §3.11

**Rationale.** The legend is read against the colors beside it. Of the 16 roots
measured, only one drew smaller for it, a level of 150 components whose legend
had 43 lines.

**Rejected.**
- *A legend over the drawing that collapses to a small button:* it hides either
  the blocks or itself.
- *A legend outside the canvas, among the panes:* it stands away from the colors
  that it explains.
- *A fit at each change of mode:* it would move a view that the reader set.
