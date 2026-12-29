# 3. The drawing

The canvas draws one level of the model, which is an assembly's children with
their wires and the assembly's own faces (§2.6). This chapter says how each
part of a level looks and why. §3.1 to §3.9 cover the drawing itself, from the
layout to its text. §3.10 to §3.15 cover what the page adds over it, which is
color, badges, highlights and the view.

## 3.1 Layout

A model's code holds components and wires, and no positions. The page has to
turn them into a diagram that is the same for every reader and that the
author can steer from the code.

**The page computes every drawing and stores none** (I-computed-layout). It
lays out one level at a time, with each child assembly as a closed block. The
layout is made by ELK, a layout library. It places the blocks in columns from
left to right and routes the wires at right angles. Input pins take the first
column and output pins the last (§3.4). No block moves by hand. The same level
always gives the same drawing, so a push that leaves a level alone leaves its
drawing alone.

The code steers the layout through declaration order, which is the order of a
struct's fields, of a `Group`'s children and of each list of wires. Where the
wires leave a choice, the earlier declaration goes first. Parts of a level that
no wire connects are also placed in declaration order.

Take this model, which the chapter uses from here on. `Motor` and `SpeedPI` are
components of the user, and `FirstOrderLag` is the library's.

```julia
control = Group((; pi = SpeedPI());                       # discrete
                input_wires = ("ref" => "pi/ref", "speed" => "pi/speed"),
                output_wires = ("pi/torque" => "torque",),
                sample_times = (pi = Absolute(1//100),))

drive = Group((; motor = Motor(), filter = FirstOrderLag(τ = 0.05), control);
              local_wires = ("motor/speed" => "filter/u",
                             "filter/y" => "control/speed",
                             "control/torque" => "motor/torque"),
              input_wires = ("load" => "motor/load", "ref" => "control/ref"),
              output_wires = ("motor/speed" => "speed",))
```

Its root reads roughly as follows. `□` is an open square, `■` a filled one and
`◆` the pinned mark (§3.3).

```
              ┌──────────────┐      ┌───────────┐      ╔═══════════════╗
              │ motor        │      │ filter    │      ║ control       ║
              │ Motor        │      │ 1/(τs+1)  │      ║ Group         ║
          ┌──▶■ torque speed □──●──▶■ u       y □──┐   ║               ║
( load >──│──▶■ load         │  │   └───────────┘  │ ┌▶■ ref    torque ■──┐
          │   └──────────────┘  │                  └─│▶■ speed         ║  │
          │                     │                    │ ╚═══════════════╝  │
( ref◆ >──│──────────────────────────────────────────┘                    │
          │                     └─────────────────────────────────────────│───▶( speed )
          └───────────────────────────────────────────────────────────────┘
```

The three children form a feedback loop, and some wire has to run backward,
from right to left. **Within a feedback loop, declaration order decides which
wires run backward** (I-loop-order). A feedback loop here is a set of blocks
that all reach one another along the wires.

- Between two blocks of one loop, a wire runs forward when its producer is
  declared first, and backward otherwise.
- Between two blocks that share no loop, a wire runs forward, whatever the
  order of their declarations.
- How many wires join the two blocks plays no part.

In `drive` the wire from `control` to `motor` runs backward, since `motor` is
declared first. An author who wants the controller on the left declares it
first. A keyed container's region is laid out as one block (§3.7). Where wires
leave a region and return to it through a block outside, one of them can
therefore run backward against these rules.

**Within a column, few wire crossings come before declaration order**
(I-pin-order). The layout first looks for an order that crosses few wires, and
the declaration breaks the ties. A level's pins can therefore stand in another
order than their faces were declared in.

No control of the page changes the layout. The color mode and every badge draw
over it, and the type labels have their room in it from the start (§3.6).

## 3.2 Blocks

A reader looks for a component by the name that the author gave it, then asks
what it is and whether it opens. Every child of a level answers in the same
box, a rounded rectangle with two lines of text above its faces.

- The first line, in bold, is the component's segment, such as `motor`. Inside
  a region it is the key (§3.7). A primitive root is one block that carries the
  model's label (§2.2).
- The second line, in a lighter color, is the display name. It is the last part
  of the type's alias where the file has one, and of the type otherwise. A type
  `Drives.Motor` reads `Motor`. A library icon takes this line's place (§3.8).

A closed assembly has a double border, the sign that a double-click opens it
(§5.3). Its fill alone would not say so, since the gray of tier mode (§3.10)
reads as inert.

The signature, the parameters and the timing never stand on the block. The
detail pane has them (§5.5).

A block fits its first line, its second line and the names of its faces with
their marks, an input and an output to a row. A block with the events pill also
fits the pills of its top edge (§3.12), and it counts them in both color modes.
Nothing else changes a block's size.

## 3.3 Faces as ports

A face is a point that a wire attaches to, and the reader must tell the inputs
from the outputs and one name from another. Each face of a block is a small
square on its edge. The inputs stand on the left edge and the outputs on the
right, each side in declaration order. **A face's name stands inside the block,
beside its square** (I-names-inside). The block is then complete on its own,
and its size follows from its own text.

The square also says how an output is computed. An open square is a stage 1
output, which the component computes from its state and without its inputs. A
filled square is a stage 2 output, which may depend on them (the core's §5.2).
An open square on a feedback loop explains why the loop is legal, since that
output does not wait for its own input. The mark costs no space, so it is always
drawn and has no toggle.

Only an output of a primitive can be open. Every input is filled, and so are a
pin's square and an output of a closed assembly, even where a stage 1 output
feeds it. A failure's file holds no stages (§2.7), so all its squares are
filled.

A small diamond after a face's name is the pinned mark. It marks a face that
its component declares `Pinned`, so that no derivative passes through it (the
core's §8.2). Only a primitive's face and a root input (§3.4) carry it. An
assembly's face never does.

A component that declares one type in place of named faces has one port, `u` or
`y`, and it draws as any other. An output that nothing reads is ordinary and
draws at full strength. A port does not show its type. The wire's style (§3.5),
the type label (§3.6) and the detail pane do.

## 3.4 Boundary pins

The open level's own faces belong to a component that the canvas is inside of,
so there is no block to put them on. **Each face of the open level is a pin, a
small node of its own** (I-boundary-pins). It carries the face's name and one
square. An input pin stands in the first column with its square on the right.
An output pin stands in the last column with its square on the left.

Two shapes tell what lies beyond the pin.

- A capsule with an outline and no fill is an output of the level or, below the
  root, an input. The parent level continues it.
- A tag is a root input. Its inner end is pointed into the model, and it has a
  light fill of its own.

A root input is where values enter the model from outside, and it is the one
producer that the build does not know. The shape and the fill still tell it
apart when the drawing is small or when the reader sees colors poorly. The
tag's outer end holds a blank space, which is kept for a mark of a later stage.

A root input that is pinned carries the pinned mark of §3.3 after its name. A
root input is pinned when any of its consumers pins it (the core's D-468). In
`drive` a discrete component reads `ref`, so `ref` has the mark and `load` has
none. The root inputs tab names the consumers (§5.10).

## 3.5 Wires

A wire joins one producer to one consumer, and it is where the reader sees what
kind of value flows. It is drawn with horizontal and vertical segments and one
arrowhead, at the consumer.

**A wire's weight and pattern state the kind of its value** (I-wire-styles).
The kind is the marker that the file gives each primitive face (the core's
§13.9).

| kind | line |
|---|---|
| `integer`, `float`, `number` | thin, solid |
| `boolean`, `enum` | thin, dashed |
| `vector`, of any shape | thick, solid |
| `struct`, `tuple` | double |
| `abstract`, `refused` | thin, dotted |

A dashed line sets the flags, the modes and the stop requests apart from the
data. The outer kind decides, so a vector of structs is thick. The kind is the
one of the terminal producer (§2.4), so a wire that leaves an assembly's face
or an input pin takes the kind of the primitive's output or the root input
behind it. The dotted line appears only on a failure, since a build that
succeeds has neither kind on a producer. In tier mode it is also a lighter gray
than the other wires.

Color is left to rate mode, the overlay and the highlights (§3.10, §3.13,
§3.14). A wire that runs backward has no style of its own, since the squares
already say what makes a loop legal.

Wires that leave one port run together as a trunk. A filled dot marks each
point where the trunk branches, as at `speed` in the sketch of §3.1. Two wires
that cross without a dot are not joined.

## 3.6 Type labels

A wire's style gives the kind of a value and not its type. The type labels give
the type, for the reader who asks for them with the breadcrumb row's toggle
(§5.1).

Each port that feeds a wire on the level has one label, just below the start of
its first wire. A port that feeds four wires still has one. The label reads the
port's type with the module names dropped, so
`StaticArraysCore.SVector{5, Float64}` reads `SVector{5, Float64}`. It is never
cut.

**The layout reserves each label's room, shown or not** (I-label-room). The
toggle then moves no block, and no label covers a block or another label. The
price is a wider gap between the columns of every level.

A label is 9 px text over the background color, above the blocks, and it takes
no click. The detail pane has the full type (§5.5).

## 3.7 Keyed containers

A component can hold several children in one field, as a tuple or a
`NamedTuple` (the core's §8.5). Such a container is keyed when its children's
paths carry the field, as `gains/a` does. A name-transparent container leaves
the field out, and its children go by key alone (§2.3).

**A keyed container draws as a region, and a name-transparent one draws nothing**
(I-regions). A region is a thin dashed outline around the container's children,
with the field's name in its upper left corner. Each block inside is labelled
by its key, so the caption and the label read together as `gains/a`. Take a
component whose field `gains` holds `(a = Gain(2.0), b = Gain(3.0))` and whose
wires feed `a` to `b`. Its level draws them as:

```
┌╌ gains ╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌┐
╎ ┌────────┐    ┌────────┐ ╎
╎ │ a      │    │ b      │ ╎
╎ │ Gain   │    │ Gain   │ ╎
╎ ■ u    y ■───▶■ u    y ■ ╎
╎ └────────┘    └────────┘ ╎
└╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌┘
```

- A container with one child still has its region. An empty one draws nothing.
- No block of another container stands inside the outline, and neither does a
  child that is in none.
- The children of a name-transparent container are plain blocks, labelled by their
  keys. The most common one is a `Group`'s, and a region there would enclose
  the whole level. The detail pane states the membership (§5.5).
- A click on the outline or on the caption selects the container's folder, the
  same one that the tree has (§5.2). A click inside the outline passes through.

## 3.8 Library icons

Some library components share one type and others have long names, but a control
engineer knows them by their symbols. **A library component draws an icon in
place of its display name** (I-library-icons). The icon is a small drawing or a
short formula in the text color, on the block's second line. The box, the
first line and the ports stay as on any block. The icon does not change with the
tier or the rate, which are the fill's.

The icon is chosen by the alias, or by the type where there is none. The four
aliases of `Junction` therefore draw apart, though they are one type.

| component | icon |
|---|---|
| `SumJunction`, `Or`, `And` | Σ, ∨ or ∧ in a circle |
| `Fn` | f(u) |
| `Pack`, `Unpack` | lines merging into one, and the mirror image |
| `Fields` | the fan of `Unpack` with a double line in, as a struct's wire |
| `Integrator`, `LimitedIntegrator` | 1/s, and 1/s between two bars |
| `LimitedDoubleIntegrator` | 1/s² between two bars |
| `DiscreteIntegrator`, `DiscreteLimitedIntegrator` | the same two with a staircase |
| `UnitDelay`, `Delay` | z⁻¹, and z⁻³ for a delay of three ticks |
| `FirstOrderLag` | 1/(τs+1) |
| `StateSpace`, `DiscreteStateSpace` | ẋ=Ax+Bu |
| `TransferFunction`, `DiscreteTransferFunction` | N(s)/D(s), N(z)/D(z) |
| `Discretized` | the icon of the discrete type that matches the system inside |
| `Constant` | its value |
| `Step`, `Sequence` | a step, and a staircase up and down |
| `Source`, `GaussianWhiteNoise` | f(t), a noise trace |
| `Switch`, `Select` | a lever over two contacts, and over three |
| `Relay`, `Backlash`, `RateLimiter` | a hysteresis loop, a parallelogram, a limited slope |
| `Comparator` | u≥c |
| `Freeze`, `StopRequest` | a struck-out gradient sign, an octagon |
| `PID`, `DiscretePID` | PID |
| `LQRTracker`, `DiscreteLQRTracker` | LQR |

- A `Constant` whose value is a `NamedTuple` shows its entries, as
  `a=1.0, b=2.0`. A value wider than 60 px is cut (§3.9).
- `Discretized` over a system that is not the library's `StateSpace` or
  `TransferFunction` has no icon.
- A `Junction` over a function of the user has no alias and no icon.
- A `Group` has none, since it is a closed assembly.

A component of the user has no icon and shows its display name. The page offers
no way to supply one.

## 3.9 Text

The names that the author wrote are what the diagram is there to show. The text
rules keep those names whole and let the rest give way.

**The canvas uses one font, the system's sans-serif** (I-system-font). The text
icons use it too, and the page loads none.

**A name that the author chose is never cut** (I-names-whole). A component's
first line, a face's name, a region's caption and a pin's name show as written,
in their own case and script, and the block grows to hold them. Two texts that
the author did not choose can end in an ellipsis. They are a display name past a
fixed width, and a `Constant`'s value past 60 px.

**Text drops in a fixed order as the view zooms out** (I-text-levels). The scale
counts screen pixels for each unit of the drawing.

| scale | text in a block |
|---|---|
| 0.7 and above | all of it |
| 0.6 to 0.7 | no face names |
| 0.4 to 0.6 | no face names, no display name or icon |
| below 0.4 | none |

Wires, squares, pins' names, captions, badges and type labels stay at every
scale. A large level can open below a limit, since the first view fits the whole
level (§3.15). It then shows less text until the reader zooms in.

A hover title gives the whole text of what lies under the pointer.

| under the pointer | title |
|---|---|
| a block | its path, then its alias or type with the module, on two lines |
| a face or a pin | its name |
| a pinned mark | the face's name and "pinned" |
| a wire | its two ends, as `motor speed → filter u` or `load (level input) → motor load` |
| an icon | the display name that it replaces, and a `Constant`'s whole value |
| a region | the container's path and "(folder)" |

A type label has no title, since it ignores the pointer. The titles of the
badges are in §3.12.
