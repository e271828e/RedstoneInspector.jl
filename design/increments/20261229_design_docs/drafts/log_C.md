# Draft log entries of sections 3.1 to 3.9

### I-computed-layout — Compute every layout and store none

**Status.** ratified

**Position.** The page lays out each level afresh with ELK, steered by
declaration order alone. No block moves by hand, no arrangement is saved, and a
push hands no earlier position to the layout.

**Spec.** §3.1

**Rationale.** A diagram that follows from the code alone is the same for every
reader, in a live session and on the hosted copy. ELK gives the same drawing for
the same level, so what a push leaves alone keeps its place without help.

**Rejected.**
- *An arrangement saved beside the code:* a second file to version, which
  drifts from the code and brings back the second source of truth that a page
  without editing avoids.
- *Superseded position — dragging a block until the page reloads:* ELK lays out
  a level in one pass and cannot keep a block where it was dropped. The wires of
  a dragged block went to a second router that did not see the other blocks, and
  they could not be dragged to repair the result. The user found that a drag
  rarely improved on the computed layout. `pending.md` holds the conditions for
  its return.
- *Superseded position — the previous positions as hints after a push:* ELK
  ignores them while declaration order steers it. With that steering off, it
  moves other blocks too.

### I-loop-order — Break a feedback loop by declaration order, counting pairs of blocks

**Status.** ratified

**Position.** Within a feedback loop, a wire runs forward when its producer is
declared before its consumer. Between blocks that share no loop, every wire runs
forward. The number of wires between two blocks plays no part.

**Spec.** §3.1

**Rationale.** The author can predict and change the direction of a loop from
the code. The rule also draws well. Over five example models it crossed no more
wires than ELK's own choice, and on the two with the largest tangles it took the
crossings from 142 to 106 and from 622 to 411.

**Rejected.**
- *Superseded position — ELK's choice that reverses the fewest wires:* a
  selector that sent each controller three wires and took two back turned the
  whole chain around, with the controllers to the right of what they feed.
- *Declaration order for every wire, on a loop or not:* it reverses wires that
  close no loop.
- *ELK's two settings that work on whole loops:* they draw the same picture and
  ran for more than two minutes on a level of 150 components.
- *ELK's depth-first and breadth-first settings:* they scramble the order from
  left to right.
- *The heuristic of Eades, Lin and Smyth over pairs of blocks:* it still started
  the model above at the wrong block.

### I-pin-order — Let the layout order the blocks of a column to save crossings

**Status.** ratified

**Position.** Within a column, ELK chooses the order that crosses few wires, and
declaration order breaks the ties. The pins of a level follow the same rule.

**Spec.** §3.1

**Rationale.** A tangle costs a reader more than a pin out of its declared
place. The faces table of the detail pane gives the declared order.

**Rejected.**
- *The pins fixed in declared order:* the one setting that does it turns off a
  step that removes crossings. They rose from 60 to 72 on one level and from 622
  to 701 on another. The settings made for this purpose have no effect in the
  version of ELK that the page uses.

### I-names-inside — Write face names inside the block

**Status.** ratified

**Position.** A face's name stands inside its block, beside the face's square.

**Spec.** §3.3

**Rationale.** The block is complete on its own, and the layout sizes it from
its own text.

**Rejected.**
- *The names outside, beside the port, as Simulink writes them:* the block no
  longer holds its text, so its size would not reserve the names' room.

### I-boundary-pins — Draw the open level's faces as pins

**Status.** ratified

**Position.** Each face of the open level is a small node of its own, with one
port. The inputs take the first column and the outputs the last.

- A root input is a tag, pointed into the model and filled.
- Every other pin is a capsule with an outline and no fill.

**Spec.** §3.4

**Rationale.** A pin has a place in the layout, so its wires are routed as any
other. A root input is the write surface of the model and the one producer that
the build does not see (the core's §11.3). It earns a cue of its own. A root
output has none, since the diagram knows nothing of who reads it.

**Rejected.**
- *The open level as one large box with its faces on the edge:* the box
  leaves the view on a pan or a zoom. A tall level spreads the faces along an
  edge where ELK cannot place them.
- *A root input told apart by a thicker stroke in an accent color:* it is lost
  when the drawing is small or the reader sees colors poorly. A shape and a fill
  are not.

### I-wire-styles — State a value's kind by the wire's weight and pattern

**Status.** ratified

**Position.** A wire is thin and solid for a number, thin and dashed for a
Boolean or an enum, thick for a vector, double for a struct or a tuple, and
dotted for a kind that only a failure can hold. The kind is the terminal
producer's.

**Spec.** §3.5

**Rationale.** Weight and pattern leave color free for the rates, the
diagnostics and the highlights. The double line says that a value has parts, as
a closed assembly's double border does.

**Rejected.**
- *A triple line for a struct, as Simulink draws a bus:* it needs five bands in
  the width of the line, about one unit each, and they blur at the scale of a
  fitted root. A wider line weighs as much as the highlight of a selected wire.
  The likeness also misleads, since a bus is often a virtual bundle and a struct
  is one typed value.
- *A style for a feedback wire:* an open square on the loop already shows what
  makes it legal.

### I-label-room — Reserve the type labels' room in every layout

**Status.** ratified

**Position.** Every layout holds the type labels, shown or hidden. There is one
label for each port that feeds a wire, whole, at the start of the port's first
wire.

**Spec.** §3.6

**Rationale.** No block moves with the toggle, and a label overlaps no block and
no other label. The columns stand further apart in return. Over seven levels the
drawing grew by 12% to 42% in width, with the same crossings.

**Rejected.**
- *Labels in the layout only while they show:* every block moves with the
  toggle.
- *Superseded position — a label on the longest straight run of the port's
  wires, cut to its length:* it stood in the middle of long wires, far from the
  port, and on short ones it read as `Flo…`.
- *A label at the port, cut to the free run, with wider gaps between columns:*
  two fixed numbers would stand for what the layout computes from each label.
- *Superseded position — the full type, cut at a fixed width:* the module name
  stayed and the parameters were lost.

### I-regions — Outline a keyed container and leave a name-transparent one unmarked

**Status.** ratified

**Position.** A keyed container's children stand inside a dashed region with the
field's name as its caption, each labelled by its key. A name-transparent
container draws nothing.

**Spec.** §3.7

**Rationale.** The author keeps a field's name in the paths of a keyed container
and leaves it out of a transparent one. The drawing says the same, and so does
the tree (§5.2).

**Rejected.**
- *Regions for both kinds:* the common transparent container is a `Group`'s, and
  its region would enclose the whole level.
- *Labels in the form `field/key` with no region:* they repeat the field on
  every block.
- *An outline drawn around the children of a layout that does not know of it:* it
  would also hold blocks that belong elsewhere.

### I-library-icons — Draw icons for the library alone, chosen by the page

**Status.** ratified

**Position.** The page holds the icons of the core's library and picks one by a
component's alias, or by its type. The icon replaces the display name and
nothing else of the block. A component of the user has none.

**Spec.** §3.8

**Rationale.** Six blocks of one example read "Junction" with only the
signature's `typeof(+)` to tell them apart. The alias tells them apart from a
field of the file, with no parsing of a printed type. The fixed box keeps a
library block and a user's block aligned on the same ports.

**Rejected.**
- *Icons supplied by the authors of components:* an icon would be data that the
  model does not carry.
- *A trait on the library's types that returns the name to display:* it makes a
  concern of the drawing part of the core's API. The alias gives the same result
  from facts that the core has.

### I-system-font — Use the system's sans-serif for all canvas text

**Status.** ratified

**Position.** All text on the canvas, the text icons included, is in the
system's sans-serif font.

**Spec.** §3.9

**Rationale.** Each browser computes its own layout from its own text widths, so
a shared font would buy no sameness.

**Rejected.**
- *A monospace font:* it reads as code and widens every block.
- *A font bundled with the page or loaded from the web:* a block could be
  measured before its font arrives, and nothing is gained.

### I-names-whole — Never cut a name that the author chose

**Status.** ratified

**Position.** A segment, a key, a face's name, a region's caption and a pin's
name are drawn whole, and the block grows to hold them. A display name and a
`Constant`'s value can be cut.

**Spec.** §3.9

**Rationale.** The author's names are the text that the diagram exists to show.
A type's name is not, and the hover title and the detail pane have it whole.

**Rejected.**
- *Names cut so that all blocks have one size:* it loses the names to gain
  uniform boxes.

### I-text-levels — Drop text by level as the view zooms out

**Status.** ratified

**Position.** The face names show from a scale of 0.7, the display name and the
icon from 0.6, and the first line from 0.4. Wires, squares, pins' names and
badges always show.

**Spec.** §3.9

**Rationale.** Text too small to read hides the shape of the diagram. The order
keeps the author's name for the component longest. The user chose the three
limits by trying them on a level with one of each library component. A level
that opens below a limit was tried too and accepted.

**Rejected.**
- *Superseded position — the limits 0.6, 0.4 and 0.25:* an 11 px name drew at
  about 4 px, where it still took space and could not be read.
