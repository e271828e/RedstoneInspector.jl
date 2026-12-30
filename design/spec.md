# RedstoneInspector.jl: the design

This spec says what the inspector does today. It is normative for the page and
for the package. The core's spec, `Redstone.jl/design/spec.md`, rules the
descriptor's format and wins on it.

`§5.3` is a section of this spec, and `I-012` an entry of `log.md`, which holds
the decisions with the alternatives that they rejected. The core's sections and
entries are cited as "the core's §13.9" and "the core's D-467". A bold sentence
is a ruling with an entry in the log.

## Contents

- [1. The inspector](#1-the-inspector)
  - [1.1 What it is](#11-what-it-is)
  - [1.2 Commitments](#12-commitments)
  - [1.3 The page and the core](#13-the-page-and-the-core)
- [2. Reading a descriptor](#2-reading-a-descriptor)
  - [2.1 The format](#21-the-format)
  - [2.2 Opening a model](#22-opening-a-model)
  - [2.3 The tree](#23-the-tree)
  - [2.4 Resolving faces](#24-resolving-faces)
  - [2.5 Feedthrough edges](#25-feedthrough-edges)
  - [2.6 Levels](#26-levels)
  - [2.7 Failures](#27-failures)
- [3. The drawing](#3-the-drawing)
  - [3.1 Layout](#31-layout)
  - [3.2 Blocks](#32-blocks)
  - [3.3 Faces as ports](#33-faces-as-ports)
  - [3.4 Boundary pins](#34-boundary-pins)
  - [3.5 Wires](#35-wires)
  - [3.6 Type labels](#36-type-labels)
  - [3.7 Keyed containers](#37-keyed-containers)
  - [3.8 Library icons](#38-library-icons)
  - [3.9 Text](#39-text)
  - [3.10 Color](#310-color)
  - [3.11 The legend](#311-the-legend)
  - [3.12 Marks on an edge](#312-marks-on-an-edge)
  - [3.13 The diagnostics overlay](#313-the-diagnostics-overlay)
  - [3.14 Highlight and dimming](#314-highlight-and-dimming)
  - [3.15 The view](#315-the-view)
- [4. Timing](#4-timing)
  - [4.1 The notation](#41-the-notation)
  - [4.2 Derived quantities](#42-derived-quantities)
  - [4.3 The timing tab](#43-the-timing-tab)
  - [4.4 The chart](#44-the-chart)
  - [4.5 The pane's timing table](#45-the-panes-timing-table)
  - [4.6 Models with nothing discrete](#46-models-with-nothing-discrete)
- [5. The workspace](#5-the-workspace)
  - [5.1 The frame](#51-the-frame)
  - [5.2 The tree](#52-the-tree)
  - [5.3 Navigation](#53-navigation)
  - [5.4 Selection](#54-selection)
  - [5.5 The detail pane](#55-the-detail-pane)
  - [5.6 Docstrings](#56-docstrings)
  - [5.7 Search](#57-search)
  - [5.8 The drawer](#58-the-drawer)
  - [5.9 The diagnostics tab](#59-the-diagnostics-tab)
  - [5.10 The root inputs tab](#510-the-root-inputs-tab)
  - [5.11 The execution order](#511-the-execution-order)
  - [5.12 The events tab](#512-the-events-tab)
  - [5.13 Face routes](#513-face-routes)
  - [5.14 State](#514-state)
  - [5.15 The help page](#515-the-help-page)
- [6. The keyboard](#6-the-keyboard)
  - [6.1 Panes, cursors and stops](#61-panes-cursors-and-stops)
  - [6.2 The keys](#62-the-keys)
  - [6.3 Prefixes](#63-prefixes)
  - [6.4 Focus](#64-focus)
- [7. The package and the live session](#7-the-package-and-the-live-session)
  - [7.1 `inspect`](#71-inspect)
  - [7.2 `write_descriptor`](#72-write_descriptor)
  - [7.3 The server](#73-the-server)
  - [7.4 Channels](#74-channels)
  - [7.5 The protocol](#75-the-protocol)
  - [7.6 Opening a source location](#76-opening-a-source-location)
  - [7.7 Preferences](#77-preferences)
  - [7.8 What is not promised](#78-what-is-not-promised)
- [8. Distribution](#8-distribution)
  - [8.1 One release](#81-one-release)
  - [8.2 The hosted copy](#82-the-hosted-copy)
  - [8.3 The hosted examples](#83-the-hosted-examples)
- [Appendix A. Glossary](#appendix-a-glossary)

# 1. The inspector

A Redstone model is Julia source, and its build is a set of tables. Neither
shows at a glance what is wired to what, how fast each part runs or where an
error lies. The inspector draws those facts and lets a reader navigate them.
This chapter says what it is, what it commits to, and how it stands to the core.

## 1.1 What it is

The inspector has two parts. One is a page that runs in a browser and explains a
model. The other is a Julia package, `RedstoneInspector`, that sends models to
the page.

The two meet at the descriptor, the core's rendering of an artifact to data (the
core's §13.9). A descriptor describes a `Build`, a `Deployment` or a failure.
The package writes one to a file (§7.2) or pushes it to an open page (§7.1). The
page draws what it receives and holds nothing else about the model.

The page runs in two places from one build of its sources. The package serves it
from the user's machine, where it is live and receives pushes (§7.3). The hosted
copy stands on the web and opens files (§8.2).

A descriptor holds structure and no runtime data, so the page shows a model as
built, before any run. Three later stages, the bridge to a running simulation,
the live inspector and the cockpit, are outlined in
`increments/roadmap_later_stages.md`.

This spec is normative for the page and for the package.

## 1.2 Commitments

Four commitments bound every other decision here.

**The inspector never writes model structure** (I-001). Julia source is the only
model, as the core's §8.1 has it. The page adds no component, moves no wire and
changes no parameter. Where a fact has a source location, the live page opens it
in the user's editor (§7.6), and the edit happens there.

The core never depends on the inspector. It renders the descriptor and leaves
the reading to others. A feature here that needs a new fact asks for a change to
the descriptor, which the core rules first.

The page uploads nothing. The browser reads a file in place, and the page says
so where it asks for one (§5.1).

**Everything the page loads comes from the address that serves it** (I-002). Its
code, its icon and the examples of §2.2 stand beside it, so it works on a
machine with no network. A link in the page can lead to another site, but
nothing is fetched from there until the reader follows it.

## 1.3 The page and the core

A reader moves between the page, the REPL and the core's documentation, and one
thing must have one name in all three.

**The page uses the core's terms and notation** (I-003). It says assembly, face
and root input, and it writes a clock in the symbols of the core's §6.3 (§4.1).
A child on the drawing is a component. Simulink's words stand only in the help
page's table, which maps each to the core's (§5.15).

The page shows the facts that `show` prints. The core rules that a descriptor
carries every such fact, or the facts from which a reader derives it exactly
(the core's D-467). It leaves out the build's list of activations, so the page
has none. The page drops more in two places:

- a deployment's `h_min`, `h_max_start` and `attempt_budget`, under an algorithm
  that does not propose its steps (§4.3);
- the clocks of a model in which nothing is discrete (§4.6).

The core's spec rules the format, and it wins wherever this spec disagrees with
it. This spec says what the page does with a field and cites the core for what
the field holds.

# 2. Reading a descriptor

A descriptor lists components, faces and wires as the author declared them, one
level at a time. The page must accept the file or refuse it in words, and then
work out what the file leaves to its reader. That is the tree, the producer
behind each face, the feedthrough edges, and the drawing's elements.

## 2.1 The format

The format's home is the core's §13.9 and the schema `descriptor.json` that the
core ships. The format has a version of its own, a major and a minor number.

The page reads one major version, 6, and knows its fields up to 6.1. It follows
the core's two rules for a reader (the core's D-432):

- A file with a newer minor loads. The page ignores the fields it does not know
  and says so in the status bar, as "format 6.2, newer than this page's 6.1;
  unknown fields ignored". A file with an older minor loads without a word.
- A file with any other major, older or newer, is refused. The page keeps no
  path for an older format.

**The page checks a file's header and never validates the file against the
schema** (I-004). The core's own tests hold its writer to the schema. A file
from another writer can therefore pass the header check and still break the
drawing.

## 2.2 Opening a model

A model reaches the page in four ways:

- A `.json` file dropped anywhere on the page. Of several, the first opens.
- A file picked with an open control. One stands on the landing panel and one in
  the breadcrumb row (§5.1), and a key does the same (§6.2).
- An example, named by the page's own address.
- A push from the package, on a live page (§7.5).

All four go through the same check and give the same drawing. The page holds one
model at a time, and two models are two browser tabs. A new model replaces the
one that stood, whichever way each came. §5.14 says what it keeps.

### The check

The page reads the header and looks for the body. It refuses a file at the first
thing that fails, and names it:

| the file | the refusal |
|---|---|
| is not JSON | "This file is not JSON", with the browser's reason |
| has no version | "This file carries no format_version; this page reads format 6.1." |
| has another major | "This file is in descriptor format 5.0, which this page cannot read; it reads format 6.1." |
| has an unknown kind | `This file's kind is "simulation", none of build, deployment and failure.` |
| lacks the body its kind names | "This build descriptor has no build body." |
| has a body with no list of components | "This build descriptor has no build.structure.nodes." |

A failure may lack a structure altogether (§2.7), so the last line applies to a
failure only when its structure is there without the list.

A refusal shows on the landing panel (§5.1). It unloads the model that stood,
and the next model starts fresh. A refused push does the same.

A browser reads a JSON integer exactly only below 2⁵³. A file that holds a
larger one loads, with the note "an integer past 2⁵³; timing values may show
rounded". Two notes stand together in the status bar.

### The example link

An address with `?example=<name>` opens an example, which the hosted copy keeps
beside the page (§8.3). The page reads it as a file of that name.

**The link names an example and never holds an address** (I-005). A name is made
of ASCII letters, digits, `_` and `-`, so none can reach another folder or
another site. The page refuses any other name without asking for it. A name with
no file gives the same refusal, such as
`This page serves no example named "nothing".`

**The page asks for the example at once and waits for nothing else** (I-006). It
does not yet know whether it is live, and a browser can take a minute to say so.
What comes back, the example or a refusal, shows on arrival, unless a model
already stands or another file was refused meanwhile. A live page's server keeps
no examples. The refusal is true there, and the next push replaces it.

The address keeps the parameter for as long as the tab shows the page. A level
named after it opens with the example, as in `?example=<name>#level=<path>`
(§5.3). A file opened over the example leaves the address alone, so a reload
brings the example back.

### The label

The label is the name that the page gives the whole model. It stands in the
window's title, on the tree's root row, in the breadcrumb and in the name of the
downloaded file. It is the first of these that exists:

1. the `name` in the descriptor's header, which `inspect` and `write_descriptor`
   take as a keyword (§7.1, §7.2);
2. the file's name without `.json`, for a dropped or picked file and for an
   example;
3. the root type's display name (§3.2);
4. the word "failure", for a pushed failure that carries no structure.

An unnamed push of a root built with `Group` therefore reads "Group".

### Leaving the page

A model opened from a file is lost when the page unloads. The page asks first,
through the browser's own prompt, so a reload, a closed tab or a step back past
the first level loses nothing silently. A pushed model and an example leave
without a question. The server sends the first again, and a reload fetches the
second.

**The page keeps no list of the files it opened** (I-007).

## 2.3 The tree

The file lists the components as one flat list, in walk order (the core's
§13.9). The page rebuilds the hierarchy from the paths and keeps the file's
order among the children of one parent.

A component's parent is the component whose path is the longest proper prefix of
its own, counted in whole segments. The root's path is empty. What remains after
the parent's path is the component's segment, the name it goes by on its level.

This model serves as an example in the rest of the chapter. `Gain` is an
illustrative continuous primitive whose one output, `y`, reads its input `u`.
`Bank` is an illustrative assembly that holds its gains in a container, a field
whose value is a `NamedTuple` or a `Tuple` of components:

```julia
struct Bank{G <: NamedTuple} <: AbstractComponent
    gains::G
end
local_wires(::Bank) = ()
input_wires(::Bank) = ("e" => ("gains/low/u", "gains/high/u"),)
output_wires(::Bank) = ("gains/low/y" => "low", "gains/high/y" => "high")

model = Group(
    (; bank = Bank((; low = Gain(2.0), high = Gain(3.0))),
       trim = Gain(0.5),
       lag = FirstOrderLag(; τ = 1.0));
    input_wires = ("e" => "bank/e",),
    local_wires = ("bank/low" => "trim/u", "bank/high" => "lag/u"),
    output_wires = ("trim/y" => "fast", "lag/y" => "slow"),
)
```

The list reads `""`, `bank`, `bank/gains/low`, `bank/gains/high`, `trim`, `lag`.
No component has the path `bank/gains`, since a container is not a component.
The parent of `bank/gains/low` is therefore `bank`, and its segment is
`gains/low`.

A component belongs to its parent in one of three ways, which the file tells by
its `field` and `key`:

| membership | how it reads | in the example |
|---|---|---|
| component field | no `key` | none |
| keyed container | the segment is the field and the key | `bank/gains/low` |
| name-transparent container | the segment is the key alone | `bank`, `trim` and `lag`, as a `Group`'s children |

The members of a keyed container belong together on the page. They share a
folder, which stands for the field and has the path that no component has, here
`bank/gains`. A folder is a row of the tree (§5.2) and a region on the canvas
(§3.7), and a reader can select it (§5.4). It stands where its first member
would. A transparent container has no folder, since its field appears in no
path.

## 2.4 Resolving faces

A wire in the file joins two faces of one level. A value often crosses several
levels, and a reader asks where it comes from and where it ends. The file gives
no such answer (the core's §13.9), so the page works it out when it loads the
model.

Two ends are terminal:

- The terminal producer of a face is the primitive output or the root input that
  its value comes from. Each face has exactly one.
- The terminal consumers of a face are the primitive inputs and the root outputs
  that its value reaches, through every fan-out.

In the example of §2.3, the terminal producer of `trim/u` is `bank/gains/low/y`,
one level down. The terminal consumers of the root input `e` are
`bank/gains/low/u` and `bank/gains/high/u`.

The file gives an assembly's faces by name alone. The page gives such a face the
type and the kind marker of its terminal producer, on an input as on an output.
The kind marker is the core's note on what a type is, and it decides the line of
a wire (§3.5). A primitive's face keeps its own declaration, which for an input
can be wider than what the wire carries.

A face's route is the whole tree of its value. It runs from the terminal
producer to every terminal consumer, with each wire crossed and the levels that
hold them. Every face on a route has the same route, and so does every wire. In
the example, the route of `e` has three wires on two levels. One runs from `e`
to `bank/e` at the root, and one from `bank/e` to each gain inside `bank`. §5.13
says how a reader starts a route, and §3.14 how it is drawn.

A primitive root has no wires in its file, so a route from one of its faces has
no wire and crosses no level.

## 2.5 Feedthrough edges

The build orders the primitives so that each output is computed after what it
depends on. The file holds the order and leaves out the reasons (the core's
§13.9). The page derives them, so that the execution order can say why one
component follows another (§5.11).

A feedthrough edge runs from a primitive's output to another's input. It exists
when three things hold:

- the input's terminal producer is a stage 2 output, one computed by
  `y_feedthrough`;
- the component that has the input has a stage 2 output of its own;
- the input is not marked `NoFeedthrough`.

The example of §2.3 has one edge, `bank/gains/low/y` to `trim/u`. The gains'
inputs come from a root input, which nothing computes. `lag` computes its output
from its state in stage 1, so its input adds no edge.

An edge is presumed, since the build takes every stage 2 output to depend on
every input that its stage receives (the core's §5.3). A mark removes the edges
into its input and nothing else. The wire is still drawn, and routes still cross
it.

## 2.6 Levels

The canvas draws one level at a time. A level is an assembly seen from inside,
and it has three kinds of element:

- Blocks, one for each child, the members of its containers included. A block is
  a child drawn as one closed box, whatever it holds (§3.2). The page's own text
  calls it a component.
- Pins, one for each face of the assembly itself (§3.4).
- Wires, those that the assembly declares. An `input_wires` entry with several
  targets is one wire for each.

The level of `bank` in §2.3 has two blocks, `gains/low` and `gains/high`. It has
three pins, `e`, `low` and `high`, and four wires. The root is a level too, and
its input pins are the root inputs.

A primitive opens as no level, except at the root. A primitive root is drawn as
one block with a pin for each of its faces and a wire to each pin. The file has
none of those wires.

**The page names an element by its path and its faces, never by its place in a
list** (I-008). The names carry the reader's state from one push to the next
(§5.14):

| element | its name |
|---|---|
| level, block | its path |
| folder | its parent's path and the field |
| pin | the level's path, the side, the face |
| port square | the component's path, the side, the face |
| wire | the level's path and the consumer it ends at |

A consumer has one producer, so the end of a wire names it. A renamed component
is a new one to the page, and what the reader had selected there is lost.

## 2.7 Failures

A build that fails still has something to show. The descriptor of a failure
always holds its diagnostics and warnings. It holds the structure too when the
build had finished its structure step (the core's §13.2).

### With a structure

The nominal evaluation is the step after, which runs the model's code once. A
failure there, such as an algebraic loop or a component whose code throws, comes
with the complete structure. The page draws the whole model and marks the
diagnostics on it (§3.13). It opens the drawer on their list (§5.8).

A failure holds neither the execution order nor the events, so the page lacks
what rests on them:

- The execution order tab reads "No execution order: the build did not reach
  it.", and the events tab "No events: the build did not reach them."
- No component carries an order badge or an events pill (§3.12), and there are
  no feedthrough edges.
- Every output is drawn as a stage 2 output (§3.3), since the stages are not
  known.

The tree, the wires, the types, the routes and the root inputs are complete. The
clocks are those of a build (§4.3).

### Without a structure

A mistake in the wiring or in the component tree stops the build in its
structure step. The core carries no partial structure (the core's §13.1), so
there is no diagram. A failure outside the build, such as a `Deployment` that
refuses its arguments, has none either.

The page still opens the frame (§5.1). The canvas shows the label and "no
structure to draw", and takes the focus as any other does (§6.4). The tree is
empty, and the detail pane reads "failure descriptor, no structure". The root
inputs tab reads "No root inputs: the descriptor carries no structure." The
drawer opens on the diagnostics, which are all the file has to say. A click on a
row focuses it and selects nothing, since there is nothing to select. The
reader's place in the model before it is kept for the next push (§5.14).

# 3. The drawing

The canvas draws one level of the model, which is an assembly's children with
their wires and the assembly's own faces (§2.6). This chapter says how each part
of a level looks and why. §3.1 to §3.9 cover the drawing itself, from the layout
to its text. §3.10 to §3.15 cover what the page adds over it, which is color,
badges, highlights and the view.

## 3.1 Layout

A model's code holds components and wires, and no positions. The page has to
turn them into a diagram that is the same for every reader and that the author
can steer from the code.

**The page computes every drawing and stores none** (I-009). It lays out one
level at a time, with each child assembly as a closed block. The layout is made
by ELK, a layout library. It places the blocks in columns from left to right and
routes the wires at right angles. **The page draws that result itself, with no
diagram library** (I-093). Input pins take the first column and output pins the
last (§3.4). No block moves by hand. The same level always gives the same
drawing, so a push that leaves a level alone leaves its drawing alone.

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

The three children form a feedback loop, and some wire has to run backward, from
right to left. **Within a feedback loop, declaration order decides which wires
run backward** (I-010). A feedback loop here is a set of blocks that all reach
one another along the wires.

- Between two blocks of one loop, a wire runs forward when its producer is
  declared first, and backward otherwise.
- Between two blocks that share no loop, a wire runs forward, whatever the order
  of their declarations.
- How many wires join the two blocks plays no part.

In `drive` the wire from `control` to `motor` runs backward, since `motor` is
declared first. An author who wants the controller on the left declares it
first. A keyed container's region is laid out as one block (§3.7). Where wires
leave a region and return to it through a block outside, one of them can
therefore run backward against these rules.

**Within a column, few wire crossings come before declaration order** (I-011).
The layout first looks for an order that crosses few wires, and the declaration
breaks the ties. A level's pins can therefore stand in another order than their
faces were declared in.

No control of the page changes the layout. The color mode and every badge draw
over it, and the type labels have their room in it from the start (§3.6).

## 3.2 Blocks

A reader looks for a component by the name that the author gave it, then asks
what it is and whether it opens. Every child of a level answers in the same box,
a rounded rectangle with two lines of text above its faces.

- The first line, in bold, is the component's segment, such as `motor`. Inside a
  region it is the key (§3.7). A primitive root is one block that carries the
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
beside its square** (I-012). The block is then complete on its own, and its size
follows from its own text.

The square also says how an output is computed. An open square is a stage 1
output, which the component computes from its state and without its inputs. A
filled square is a stage 2 output, which may depend on them (the core's §5.2).
An open square on a feedback loop explains why the loop is legal, since that
output does not wait for its own input. The mark costs no space, so it is always
drawn and has no toggle.

**An output of a closed assembly has the square of the primitive's output that
feeds it** (I-096), however many levels down that primitive lies. The core makes
sure that there is one, since an assembly cannot wire its own input to its
output. Every input is filled, and so is a pin's square. A failure's file holds
no stages (§2.7), so all its squares are filled.

A small diamond after a face's name is the pinned mark. It marks a face that its
component declares `Pinned`, so that no derivative passes through it (the core's
§8.2). Only a primitive's face and a root input (§3.4) carry it. An assembly's
face never does.

A component that declares one type in place of named faces has one port, `u` or
`y`, and it draws as any other. An output that nothing reads is ordinary and
draws at full strength. A port does not show its type. The wire's style (§3.5),
the type label (§3.6) and the detail pane do.

## 3.4 Boundary pins

The open level's own faces belong to a component that the canvas is inside of,
so there is no block to put them on. **Each face of the open level is a pin, a
small node of its own** (I-013). It carries the face's name and one square. An
input pin stands in the first column with its square on the right. An output pin
stands in the last column with its square on the left.

Two shapes tell what lies beyond the pin.

- A capsule with an outline and no fill is an output of the level or, below the
  root, an input. The parent level continues it.
- A tag is a root input. Its inner end is pointed into the model, and it has a
  light fill of its own.

A root input is where values enter the model from outside, and it is the one
producer that the build does not know. The shape and the fill still tell it
apart when the drawing is small or when the reader sees colors poorly. The tag's
outer end holds a blank space, which is kept for a mark of a later stage.

A root input that is pinned carries the pinned mark of §3.3 after its name. A
root input is pinned when any of its consumers pins it (the core's D-468). In
`drive` a discrete component reads `ref`, so `ref` has the mark and `load` has
none. The root inputs tab names the consumers (§5.10).

## 3.5 Wires

A wire joins one producer to one consumer, and it is where the reader sees what
kind of value flows. It is drawn with horizontal and vertical segments and one
arrowhead, at the consumer.

**A wire's weight and pattern state the kind of its value** (I-014). The kind is
the marker that the file gives each primitive face (the core's §13.9).

| kind | line |
|---|---|
| `integer`, `float`, `number` | thin, solid |
| `boolean`, `enum` | thin, dashed |
| `vector`, of any shape | thick, solid |
| `struct`, `tuple` | double |
| `abstract`, `refused` | thin, dotted |

A dashed line sets the flags, the modes and the stop requests apart from the
data. The outer kind decides, so a vector of structs is thick. The kind is the
one of the terminal producer (§2.4), so a wire that leaves an assembly's face or
an input pin takes the kind of the primitive's output or the root input behind
it. The dotted line appears only on a failure, since a build that succeeds has
neither kind on a producer. In tier mode it is also a lighter gray than the
other wires.

Color is left to rate mode, the overlay and the highlights (§3.10, §3.13,
§3.14). A wire that runs backward has no style of its own, since the squares
already say what makes a loop legal.

Wires that leave one port run together as a trunk. A filled dot marks each point
where the trunk branches, as at `speed` in the sketch of §3.1. Two wires that
cross without a dot are not joined.

## 3.6 Type labels

A wire's style gives the kind of a value and not its type. The type labels give
the type, for the reader who asks for them with the breadcrumb row's toggle
(§5.1).

Each port that feeds a wire on the level has one label, just below the start of
its first wire. A port that feeds four wires still has one. The label reads the
port's type with the module names dropped, so
`StaticArraysCore.SVector{5, Float64}` reads `SVector{5, Float64}`. It is never
cut.

**The layout reserves each label's room, shown or not** (I-015). The toggle then
moves no block, and no label covers a block or another label. The price is a
wider gap between the columns of every level.

A label is 9 px text over the background color, above the blocks, and it takes
no click. The detail pane has the full type (§5.5).

## 3.7 Keyed containers

A component can hold several children in one field, as a tuple or a `NamedTuple`
(the core's §8.5). Such a container is keyed when its children's paths carry the
field, as `gains/a` does. A name-transparent container leaves the field out, and
its children go by key alone (§2.3).

**A keyed container draws as a region, and a name-transparent one draws
nothing** (I-016). A region is a thin dashed outline around the container's
children, with the field's name in its upper left corner. Each block inside is
labelled by its key, so the caption and the label read together as `gains/a`.
Take a component whose field `gains` holds `(a = Gain(2.0), b = Gain(3.0))` and
whose wires feed `a` to `b`. Its level draws them as:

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
- The children of a name-transparent container are plain blocks, labelled by
  their keys. The most common one is a `Group`'s, and a region there would
  enclose the whole level. The detail pane states the membership (§5.5).
- A click on the outline or on the caption selects the container's folder, the
  same one that the tree has (§5.2). A click inside the outline passes through.

## 3.8 Library icons

Some library components share one type and others have long names, but a control
engineer knows them by their symbols. **A library component draws an icon in
place of its display name** (I-017). The icon is a small drawing or a short
formula in the text color, on the block's second line. The box, the first line
and the ports stay as on any block. The icon does not change with the tier or
the rate, which are the fill's.

The icon is chosen by the alias, or by the type where there is none. The four
aliases of `Junction` therefore draw apart, though they are one type.

| component | icon |
|---|---|
| `SumJunction`, `Or`, `And` | Σ, ∨ or ∧ in a circle |
| `Fn` | its call, as -u or half(u), or f(u) |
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
- An `Fn` over a sign or another prefix operator shows it before the input, as
  `-u` or `!u`. Over a function with a name it shows the call, as `half(u)`,
  cut as a `Constant`'s value is. Over anything else, such as an anonymous
  function, it shows `f(u)`.
- `Discretized` over a system that is not the library's `StateSpace` or
  `TransferFunction` has no icon.
- A `Junction` over a function of the user has no alias and no icon.
- A `Group` has none, since it is a closed assembly.

A component of the user has no icon and shows its display name. The page offers
no way to supply one.

## 3.9 Text

The names that the author wrote are what the diagram is there to show. The text
rules keep those names whole and let the rest give way.

**The canvas uses one font, the system's sans-serif** (I-018). The text icons
use it too, and the page loads none.

**A name that the author chose is never cut** (I-019). A component's first line,
a face's name, a region's caption and a pin's name show as written, in their own
case and script, and the block grows to hold them. Three texts can end in an
ellipsis. They are a display name past a fixed width, and a `Constant`'s value
and an `Fn`'s call past 60 px.

**Text drops in a fixed order as the view zooms out** (I-020). The scale counts
screen pixels for each unit of the drawing.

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
| a port | its path, as `motor/speed` |
| a pin | its name |
| a pinned mark | the title of its port or pin, and "pinned" |
| a wire | its two ends, as `motor/speed → filter/u` or `load (level input) → motor/load` |
| an icon | the display name that it replaces, and the whole of a `Constant`'s value or an `Fn`'s call |
| a region | the container's path and "(folder)" |

A type label has no title, since it ignores the pointer. The titles of the
badges are in §3.12.

## 3.10 Color

A block's fill can answer one of two questions, which tier the component runs on
or which clock it ticks on. The switch of the breadcrumb row picks the question
(§5.1).

In tier mode a continuous primitive is blue, a discrete one is orange and a
closed assembly is gray. Every wire is gray. A pin keeps one look in both modes
(§3.4).

In rate mode the color is a clock's. **A discrete primitive takes the color of
its triple** (I-021). The triple is `(a, Dₐ, Φₐ)`, the anchor's number with the
period and the phase in its ticks (§4.1). Two primitives with one triple tick at
the same instants under every deployment, so they share a color. Two triples
that a deployment puts on the same base ticks keep their two colors, since
another deployment can part them. The chart shows what coincides (§4.4).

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
(I-022), since it has no clock of its own. A `sample_times` entry on an assembly
sets the ticks that its children count in, and colors nothing. In `drive` of
§3.1 the assembly `control` takes the color of `pi`, its one discrete primitive.
The rate pill tells a colored assembly from a primitive (§3.12).

A wire names the block that its value comes from, so a change of rate shows
where a block and a wire into it differ in color. The dotted wire of §3.5 is a
lighter gray in tier mode alone. The tree's dots follow the mode too, but for
one case (§5.2), while the swatches of the timing tab always show a clock's
color (§4.3).

### The palette

**The colors are assigned over the whole model, and from the build alone**
(I-023). A color then means one clock on every level, and a model keeps its
colors when it is deployed. The triples on `A₀` come first, by `Dₐ` and then
`Φₐ`. The others follow from the shortest period `Δt` to the longest, and ties
go by the anchor's number, then `Dₐ`, then `Φₐ`. This is the palette's order. No
color is reserved for a particular clock.

**The palette has eight colors, with their hues spread evenly** (I-024). They
are light enough for the text to stay readable, and they keep clear of the red,
the amber and the blue that mark errors, warnings and highlights. A reader with
normal vision tells all eight apart. Under weak color vision two of them can
look close, and the focus of a legend line then separates them (§3.11).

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

**A line gives the clock's pair, then its anchor** (I-025). A build and a
deployment know different pairs (§4.1). For the model of §4.3, with a continuous
component added, the legend reads:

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

The tree marks the rows of that color (§5.2). The line stays pressed, and a
press of the chart's swatch does the same (§4.4), scrolling the line into view.
A second click, Escape or a change to tier mode clears the focus. It holds from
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
| loop's | a block, a pin | `loop` | bottom edge, left of the diagnostic's | whenever a loop crosses there |
| route's | a block, a pin | `route` | bottom edge, left of the loop's | while a route stands |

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

**Each badge keeps to its own end of its own edge** (I-026). No mode or toggle
moves one to another end, so a reader learns where to look. The three at the
bottom right form one row, so the route's stands in the corner when it is alone.

**The events pill shows in both color modes and has no toggle** (I-027). Events
are rare, and the pill tells which blocks can cut a step. Its outline is the
text's color, as the order badge's is, because events belong to no clock. The
rate pill's outline is its block's.

A pin has at most the loop's and the route's badge, both on its bottom edge at
the end that its wire touches. They run from the bottom right corner on an input
pin and from the bottom left corner on an output pin, the loop's first. The pins
of the root have none, since nothing lies beyond them.

### Which badge may cover another

**A badge that shows whenever its fact exists covers no other mark** (I-028).
The top edge's pills keep apart because the block is wide enough for both, in
both modes (§3.2). On the bottom edge the diagnostic's text gives way. It is cut
with an ellipsis, so that it and the loop's badge fit on the block and stop
short of the order badge while that one shows.

The two badges that the reader turns on keep their places too, and they may
cover. The route's, the last of its row, can run over the order badge or past
the block's corner, and it draws on top.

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
(I-029). An error is red and a warning amber, on a halo, a wire and a badge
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
crosses** (I-030). These wires are the loop's chain.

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
line** (I-031). A halo is a soft wide outline just outside the shape. A casing
is a wider translucent band beneath the wire. Neither touches the fill, so a
colored block, a filled tag and an outlined pin all highlight alike.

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

**One focus dims the canvas at a time** (I-032). A route comes before a focused
diagnostic, a diagnostic before a legend line, and any of them before a search.
The others still stand, and the next in that order takes over when the first is
cleared, or on a level where the first finds nothing. The tree meanwhile keeps
the marks of a search (§5.2).

A level where none of them finds anything does not dim. The status bar gives the
reason of the first in the order, as "the focused rate has nothing on this
level, so nothing dims" or "the search has no hit on this level, so nothing
dims". Where the first finds nothing and another dims the level, the bar gives
the first one's reason alone, as "the route does not cross this level".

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

**The fit leaves the legend's corner free** (I-033). It compares two places for
the drawing, above the legend and to the right of it, and takes the one that
allows the larger scale. On a tie the drawing goes above. Where neither has
room, it uses the whole canvas as if there were no legend. A change of color
mode does not fit again, since that would move a view that the reader set. A
legend that appears can therefore cover a part of the drawing until the next
fit.

With the mouse:

- The wheel zooms about the pointer. The point under it stays in place.
- A drag that starts on the empty canvas pans.
- A press there without a drag is a click, which clears the selection (§5.4).
- A drag that starts on a block moves neither the block (§3.1) nor the view.

The keys that zoom, pan, fit and center are in §6.2.

# 4. Timing

A discrete component runs on a clock, which is a period and a phase. This
chapter says how the page names a clock, what it computes about it, and where it
shows it. The timing tab lists every clock of the model, and the detail pane
explains one.

## 4.1 The notation

A discrete component's timing is one period and one phase. The author declares
the pair in one unit, the build compiles it in a second, and a deployment binds
it in a third. The reader must see which of them each number is.

**The page names every timing quantity by its symbol** (I-034). The symbols are
those of the core's §6.3, which `show` prints too. The pair is counted in the
ticks of one of three references, or stated in seconds.

| reference | pair | unit | known to |
|---|---|---|---|
| rate scope | `(Dₛ, Φₛ)` | ticks of the enclosing rate scope, as declared | a build |
| anchor | `(Dₐ, Φₐ)` | ticks of the anchor | a build |
| base grid | `(D₀, Φ₀)` | base ticks | a deployment |
| none | `(Δt, τ)` | seconds | a build, except on the base grid |

A rate scope here is an assembly that a `sample_times` entry keys. The
`Relative` entries of its children count its ticks. An anchor is the exact pair
in seconds that an `Absolute` entry declares. The base grid is the lattice of
base ticks, `Δt_base` apart, and it counts as anchor `A₀`. `τ` is the time from
`t₀` to the first tick.

A subscript names the ticks that a count is in. An argument names the node that
a symbol belongs to, as in `D₀(i)` and `Δt(A₁)`. A table, a legend line and a
chart label leave the argument out, since the row says whose value it is.

One law links the four pairs, for a component or a scope `i` on an anchor `a`
(the core's D-478):

```
in seconds:      Δt(i) = Dₐ(i) · Δt(a)      τ(i)  = τ(a)  + Φₐ(i) · Δt(a)
in base ticks:   D₀(i) = Dₐ(i) · D₀(a)      Φ₀(i) = Φ₀(a) + Φₐ(i) · D₀(a)
linked by:       Δt(a) = D₀(a) · Δt_base    τ(a)  = Φ₀(a) · Δt_base
hence:           Δt(i) = D₀(i) · Δt_base    τ(i)  = Φ₀(i) · Δt_base
```

An anchor reads `A₁ (key)`, by its number and the `sample_times` key that
declares it. The base grid reads `A₀ (base)`. The number is the identity, since
two assemblies can declare the same key. The hover title gives the key and the
declaring assembly, as `hold at pods/a` or `fast at the root`, and
`the base grid` for `A₀`.

The notation holds on the timing tab, in the detail pane, in the legend and in
their hover titles. The words "phase", "offset" and "multiple" do not stand
there. The one exception is the heads of the pane's timing table (§4.5). The
help page defines each symbol in words and states the law (§5.15).

This declaration serves as an example below. The root's scope holds a component
`staggered` and an assembly `fast`, which holds an assembly `outer`, which holds
a component `hold`:

```julia
# the root's sample_times
(staggered = Absolute(1//10, 1//300), fast = Absolute(1//50))
# fast's
(outer = Relative(2, 1),)
# outer's
(hold = Relative(3, 1),)
```

Here `staggered` is on `A₁` at `(Dₐ, Φₐ) = (1, 0)`, and `hold` is on `A₂` at
`(6, 3)`. A deployment at `Δt_base = 1/300 s` puts `hold` at
`(D₀, Φ₀) = (36, 18)`, which is `(3/25 s, 3/50 s)`.

## 4.2 Derived quantities

The file holds each anchor's seconds and each component's `(Dₐ, Φₐ)`. A
deployment's file adds `Δt_base` and every `(D₀, Φ₀)` (the core's §13.9). The
page computes three things from them, which are a row's seconds, the pair in
scope ticks and the hyperperiod.

**The page computes every timing value as an exact fraction** (I-035). A product
of floats can miss the nearest float, and three ticks of 1/10 s would then read
0.30000000000000004 s. A value prints in lowest terms, as `1/50 s`, `3 s` or a
bare `0`. An integer in the file is exact below 2⁵³. A file that holds a larger
one still loads, with a note that timing values may show rounded (§2.2).

The seconds of a row on a deployment are `D₀ · Δt_base` and `Φ₀ · Δt_base`. On a
build they follow from the anchor's seconds by the law of §4.1. A build does not
know `Δt_base`, so a row on `A₀` shows a multiple of the symbol, such as
`2·Δt_base`, `Δt_base` or `0`.

The pair in scope ticks, `(Dₛ, Φₛ)`, stands in the file only on the entries of a
primitive's chain (§4.5). The page derives it alike for every component and
scope `i`, from the nearest enclosing rate scope `s`:

```
Dₛ(i) = Dₐ(i) / Dₐ(s)
Φₛ(i) = (Φₐ(i) − Φₐ(s)) / Dₐ(s)
```

An assembly that no entry keys ticks as its parent does, so the page looks past
it, and `s` can lie several levels up. Where no keyed assembly encloses `i`, the
scope is the root, at `(1, 0)` on `A₀`, and its ticks are base ticks. Where the
anchors of `i` and `s` differ, `i` has an `Absolute` entry of its own and no
pair in scope ticks. The result is the component's own `Relative` entry, or
`(1, 0)` where it has none. In the example of §4.1, `outer` is at `(2, 1)` on
`A₂`, so `hold` at `(6, 3)` gives `(3, 1)`, as declared.

The hyperperiod is the span after which the pattern of ticks repeats. It is the
least common multiple of the `D₀` of the discrete primitives, exact at any size.
The page shows it in base ticks with the seconds in parentheses. In the example
of §4.1 it reads `hyperperiod: 180 base ticks (3/5 s)`. A build has none.

## 4.3 The timing tab

The drawer's timing tab lists every clock of the model, so that a reader can
compare them and go from one to its component. A build and a deployment describe
the same clocks, and the tab must show what the deployment adds.

**A deployment adds columns to the tables of a build, and no table of its own**
(I-036). A cell that reads `2·Δt_base` on a build reads `1/50 s` on a
deployment, in the same row. Take a model whose root keys
`noise = Absolute(1//10)`, `dss = Absolute(1//50)`, `zoh = Relative(2)` and
`d_pid = Relative(2, 1)`, deployed at `Δt_base = 1/100 s`:

```
build                                       deployment
anchor      Δt        τ                     anchor      Δt       τ   D₀  Φ₀
A₀ (base)   Δt_base   0                     A₀ (base)   1/100 s  0   1   0
A₁ (noise)  1/10 s    0                     A₁ (noise)  1/10 s   0   10  0
A₂ (dss)    1/50 s    0                     A₂ (dss)    1/50 s   0   2   0

path   anchor      Dₐ Φₐ Δt         τ        path   anchor      Dₐ Φₐ D₀ Φ₀ Δt      τ
noise  A₁ (noise)  1  0  1/10 s     0        noise  A₁ (noise)  1  0  10 0  1/10 s  0
dss    A₂ (dss)    1  0  1/50 s     0        dss    A₂ (dss)    1  0  2  0  1/50 s  0
zoh    A₀ (base)   2  0  2·Δt_base  0        zoh    A₀ (base)   2  0  2  0  1/50 s  0
d_pid  A₀ (base)   2  1  2·Δt_base  Δt_base  d_pid  A₀ (base)   2  1  2  1  1/50 s  1/100 s
```

A deployment's tab holds, from the top, the head list, the hyperperiod with its
chart (§4.4), the anchors, the base grid, the rate scopes and the components. A
build's holds the last four. A failure that carries a structure shows what a
build shows.

### The head list

The head list gives the deployment's parameters in one or two lines. The
method's quantities stand together on the first, and the base tick stands on the
second:

```
algorithm: BS3(reltol = 1.0e-6, abstol = 1.0e-9)   h_max: 1/100 s   h_min: 1/400 s   h_max_start: 1/200 s   attempt_budget: 7
Δt_base: 1/100 s
```

**`h_min`, `h_max_start` and `attempt_budget` show only under an algorithm that
proposes its steps** (I-037). `h_max_start` bounds a run's first step (the core's
§9.2). A fixed-step method uses none of the three, although `show` prints each
that the deployment holds. The second line is absent where the deployment
binds no base tick. The event parameters head the events tab (§5.12).

### The anchors

The anchors table starts with `A₀` and follows the order of the file. Its last
column, "declared in", names the assembly whose `sample_times` holds the entry.

### The base grid

A user who chooses `Δt_base` needs to know which values the anchors admit, and
which entry forces a fine one. The core answers both in its grid report (the
core's §9.2). **The page words the report in a section of its own, under the
anchors** (I-038). In the example of §4.1 it reads:

```
Δt_base: 1/300 s, coarsest admissible: 1/300 s
τ(A₁) = 1/300 s (staggered) makes the grid 6× finer. With τ(A₁) = 0 or 1/50 s,
the coarsest admissible Δt_base would be 1/50 s.

Prime factors of the denominator, 300 = 2²·3·5²
  2²: τ(A₁) (staggered)
  3: τ(A₁) (staggered)
  5²: Δt(A₂) (fast), τ(A₁) (staggered)
```

- The first line sets the deployment's base tick beside the coarsest admissible
  one, equal or not. On a build it reads `coarsest admissible Δt_base: 1/300 s`.
- A sentence follows for each period or phase that refines the grid, in the
  report's order. One whose factor is 1 gets none.
- A second sentence gives the values to declare in its place, where the report
  has some, and the coarsest tick that they would allow.
- The prime factors stand apart under their own label, a row for each prime
  power with the entries that supply it. A factor that the core left unfactored
  says `unfactored`. A grid whose coarsest tick is a whole number of seconds has
  no such rows.

A model with no anchor but `A₀` has no such section.

### The rate scopes and the components

The rate scopes' table has a row for each assembly that `sample_times` keys,
with its key after its path. Without one, a sentence says that nothing is keyed
in `sample_times`, or that every key names a primitive.

The components' table has a row for each discrete primitive, in walk order. Each
row starts with a swatch, a small box of its color in rate mode (§3.10),
whichever color mode is on. A button, `by Δt`, sorts the rows by period, and a
second press restores the walk order. A deployment sorts by the exact `Δt`. A
build cannot, since `Δt` is a symbol on `A₀`, so it takes the order of the
palette, which puts those rows first. Ties take the palette's order in both. The
sort survives a switch of tab (§5.14).

A click on a row selects a component on the canvas (§5.8). A primitive's row
selects the primitive, a scope's row its assembly, and an anchor's row the
assembly that declares it. The row of `A₀` and that of an anchor declared at the
root select nothing.

A build's tab ends with a sentence that says what is missing: "The columns in
base ticks and the hyperperiod chart need a deployment." A failure without a
structure shows one sentence alone, "No timing: the descriptor carries no
structure."

## 4.4 The chart

Two components on different anchors can still tick together, and only the
deployment decides whether they do. The chart shows what coincides with what
over one hyperperiod. It stands on the timing tab under the hyperperiod's line.
For the deployment of §4.3 it reads:

```
hyperperiod: 10 base ticks (1/10 s)
D₀ 2 · Φ₀ 0    ■ ■   2 primitives   ●·●·●·●·●·
D₀ 2 · Φ₀ 1    ■     1 primitive    ·●·●·●·●·●
D₀ 10 · Φ₀ 0   ■     1 primitive    ●·········
```

**The chart has one row for each distinct `(D₀, Φ₀)`** (I-039). A row is
everything that ticks together. It shows its pair, a swatch for each triple
`(a, Dₐ, Φₐ)` that lands on it, and its count of primitives. In the example,
`dss` on `A₂` and `zoh` on `A₀` have different colors and share the first row.
The rows run fastest first, by `D₀` and then by `Φ₀`, and the swatches in the
palette's order.

A swatch is a button that focuses its rate, as a line of the legend does
(§3.11). Its hover title gives the anchor, `Dₐ`, `Φₐ` and `Δt`. The focus exists
only in rate mode, so a press in tier mode turns rate mode on first. A second
press clears the focus. The rest of the row takes no click.

Each base tick is a stroke of 6 px in the lighter text color, and a dot marks
each tick where the row is due. A mark sits at its tick's instant, so base tick
0 is at the left end.

**The timeline is drawn whole or not at all** (I-040). One hyperperiod is the
complete pattern, and a part of it is a sample.

- Up to 500 base ticks the timeline is drawn. It fills the tab's width when that
  gives each tick at least 10 px.
- Otherwise each tick gets 10 px, and the tab scrolls sideways. The rows' labels
  stay in view.
- Past 500 base ticks the timeline is omitted and the rows stay. The
  hyperperiod's line then ends in "chart omitted".

## 4.5 The pane's timing table

The timing tab compares clocks and leaves out the pair in scope ticks, which is
what the author wrote. A reader who asks when one component runs needs all four
pairs, beside the declaration they come from. The detail pane gives them in its
section TIMING (§5.5).

**The pane states a clock as a table with a row for each pair of §4.1** (I-041).
A deployment shows `hold`, of the example in §4.1, as:

```
                     period        phase
scope fast/outer     Dₛ = 3        Φₛ = 1        ticks of fast/outer
anchor A₂ (fast)     Dₐ = 6        Φₐ = 3        ticks of A₂
base grid            D₀ = 36       Φ₀ = 18       base ticks
seconds              Δt = 3/25 s   τ = 3/50 s
fast = Absolute(1//50, 0//1) → outer = Relative(2, 1) → hold = Relative(3, 1)
```

- The column heads are the words "period" and "phase", since each head covers
  four symbols. The hover title of a row's head states its pair and unit.
- A build has no base grid row. Its seconds on `A₀` are multiples of `Δt_base`
  (§4.2).
- The scope row reads "the root" and "base ticks" where no keyed assembly
  encloses the component. The anchor row on `A₀` counts in "base ticks" too.
- A component with an `Absolute` entry of its own has no scope row, since it has
  no pair in scope ticks.

The line under the table is the chain, the `sample_times` entries that lead to
the component, outermost first and its own last. It is spelled as `show` spells
it. An explicit `Relative(1)` changes no value of the table and shows in the
chain alone, as `Relative(1, 0)`. A component that no entry reaches has no line.

A discrete primitive has the section. So does a rate scope, both as the open
level and when selected as a block. Its table is derived in the same way and has
no chain, which the file gives for primitives alone. A continuous primitive has
none, since no rate gates it.

The table fits the narrowest pane without a sideways scroll. A value may then
break after its equals sign.

## 4.6 Models with nothing discrete

Nothing ticks in a model whose primitives are all continuous. Its file can still
hold anchors and rate scopes, when `sample_times` keys an assembly of continuous
parts. A rate scope times only the discrete components beneath it, so those rows
say nothing about the run.

**A model with no discrete primitive shows no clock** (I-042).

- The timing tab reads "No discrete primitives." It has no table, no base grid
  section, no chart and no closing sentence. On a deployment the head list
  stands above the sentence.
- No node's pane has the section TIMING, a keyed assembly's included.
- The legend has the continuous line at most (§3.11).

The rule looks at the primitives and not at `Δt_base`. A deployment of such a
model can still hold a base tick, given by the user or derived from an anchor,
and the head list then shows it. The `sample_times` entries stay readable among
the parameters of the assembly that declares them (§5.5).

# 5. The workspace

The canvas draws one level of the model at a time (§3.1). The workspace is
everything around it: the panes that say where the reader stands, what an
element is, and where else to go. Sections 5.1 to 5.6 lay the panes out and rule
navigation, selection and the detail pane. Sections 5.7 to 5.15 add search, the
drawer, face routes, the page's state and the help page. The keys are in chapter
6.

## 5.1 The frame

A reader moves between the drawing, the model's outline and the facts of one
element, and needs all three in view. **The panes stand in a fixed grid, called
the frame** (I-043).

```
┌───────┬───────────────────────────────────────────┬────────┐
│ tree  │ Open…  world / ctl  tier|rate types order │ detail │
│       ├───────────────────────────────────────────┤ pane   │
│       │ canvas                                    │        │
│       ├───────────────────────────────────────────┤        │
│       │ drawer                                    │        │
│       ├───────────────────────────────────────────┤        │
│       │ status bar                                │        │
└───────┴───────────────────────────────────────────┴────────┘
```

The tree (§5.2) and the detail pane (§5.5) stand at the sides over the full
height. Between them are the breadcrumb row, the canvas, the drawer (§5.8) and
the status bar. A splitter resizes the tree, the detail pane and the drawer.
Each side pane collapses to a thin strip that keeps its icon and the button to
expand it. The browser remembers the sizes and the collapsed panes (§5.14).

The window's title is `world – Redstone inspector`, with the model's label
(§2.2), or `Redstone inspector` before a model loads.

### The breadcrumb row

The row holds the control `Open…`, which picks a file (§2.2), then the
breadcrumb (§5.3). At its right end stand three controls on the drawing, and no
others:

- the switch `tier` or `rate`, which sets the color mode (§3.10);
- the toggle `types`, which shows the type labels (§3.6);
- the toggle `order`, which shows the execution-order badges (§5.11).

A browser new to the page starts in tier mode with both toggles off. The fit
button and the legend stay in the canvas's corners.

### The status bar

The status bar is one line. It says what is loaded and what stands. From the
left it holds:

- the kind of descriptor, `build`, `deployment` or `failure`;
- the size of the whole model, as `33 primitives, 9 assemblies, 123 wires`;
- the color mode, `tier colors` or `rate colors`;
- the loader's note on the file (§2.2), and the note of a push that lost the
  open level (§5.14);
- a one-off notice, which the next push, move, selection or trace removes;
- the standing route with its `clear` control (§5.13);
- the reason why a focus dims nothing on the open level (§3.14);
- a prefix that waits for its second key (§6.3).

The right end holds the link `?` to the help page (§5.15). On a live tab the
state of the connection stands before it, and for a pushed model a `Download`
button (§7.5). A text too long for the bar ends in an ellipsis, and its hover
title holds the whole.

### The landing panel

Before a model loads, a landing panel stands in place of the frame. It holds the
privacy statement, the control `Open a descriptor…`, a hint that a file can be
dropped anywhere on the page, and the link to the help page. The statement reads
"The file is read inside your browser and never uploaded. The page loads nothing
from any other site."

A refused file shows its reason at the foot of the panel (§2.2). The refusal
also unloads a model that was open. On a live tab a status bar stands under the
panel with the connection and the help link alone.

## 5.2 The tree

The canvas shows one level, so a reader needs an outline of the whole model to
see where that level sits. The tree is the descriptor's list of nodes, nested by
the parent rule (§2.3), with a row for each node in walk order.

This model serves as the chapter's example. `Plant` is an illustrative
primitive, `Controller` holds a component in the field `pid` and a container of
components in the field `filters`, and the wires are left out. The plant's
output `h` feeds the filter `h`, which feeds the input `y` of `pid`.

```julia
struct Controller{P, F} <: AbstractComponent
    pid::P
    filters::F
end

world = Group(
    (; plant = Plant(),
       ctl = Controller(PID(Kp = 2.0), (; h = FirstOrderLag(τ = 0.5), q = FirstOrderLag(τ = 0.1))));
    input_wires = ("r" => "ctl/r",), #= … =#
)
```

Fully expanded, and opened under the name `world`, its tree reads:

```
▾ ● world
    ● plant            Plant
  ▾ ● ctl              Controller
      ● pid            PID
    ▾ ▤ filters
        ● filters/h    FirstOrderLag
        ● filters/q    FirstOrderLag
```

**The tree has rows for nodes and for the folders of keyed containers, and for
nothing else** (I-044). A folder is no node. Its row stands under the node that
holds the container and is named by the field. The elements of a
name-transparent container are rows of their parent, as `plant` and `ctl` are
here. A root input such as `r` has no row, since it is a face. The drawer lists
the root inputs (§5.10).

A node's row shows a dot, the node's segment and, in lighter text, its display
name (§3.2). The root's row shows the model's label alone. The dot has the
block's color in the canvas's color mode (§3.10), with one exception. In rate
mode the dot of an assembly with no discrete primitive is gray, where its block
is blue.

### Selecting and opening

**A click on a row selects, and only a double-click opens a level** (I-045). A
closed assembly can so be read in the detail pane without being opened.

- A click selects the node and shows the level that draws it, its parent's. A
  click on `filters/h` shows the level `ctl` with the block selected. This holds
  for the open level's own row too.
- The root has no parent, so a click on its row selects it on the open level.
- A click on a folder shows its parent's level, with the container's region
  highlighted (§3.7).
- A double-click on an assembly's row opens the assembly. On any other row it
  does nothing more than a click.
- The chevron expands or collapses its row. It neither selects nor opens.

The selection is one for the whole page. A block clicked on the canvas selects
its row, which scrolls into view, and any collapsed row above it expands. The
open level's row is bold with a marker at its left edge.

### Expansion

A new model opens with the root's row expanded one level. A node that expands
brings its folders with it, expanded, since a folder says little by itself.
Opening a level expands its row and those above it. A selection of a wire, a pin
or a face expands nothing.

### Marks

A row carries marks for what stands on it or beneath it, so that a collapsed
subtree hides nothing:

| mark | on | hover title |
|---|---|---|
| red or amber dot | a node with a diagnostic, or with one beneath it, red when any is an error | `1 error, 2 warnings`, with `, beneath` when none is the node's own |
| blue dot | a level that the standing route crosses, and every node above one | `on the route`, or `on the route, beneath` |
| dashed ring on the row's dot | a node that the search finds, or else one whose dot has the color of the legend's focus | |
| number in a dashed pill | a collapsed row, for the nodes so marked beneath it | `3 marked beneath` |

The nodes that a diagnostic names are those of §3.13, a loop's members and the
levels its chain crosses among them. The root is no such level, and its mark for
a loop says `beneath`. The legend's focus also lights some assemblies on the
canvas that have no ring here, the gray ones and those with nothing discrete
(§3.11). A folder's row carries the number alone.

The tree never hides a row that a search does not match, since the outline says
where a hit sits. While the search field lists its results, they stand in the
outline's place (§5.7).

## 5.3 Navigation

One level is open at a time. This section says how a reader opens another, how
the page names the open one, and how the back button and a link reach it.

A single click always selects (§5.2), so opening takes another gesture. These
open a closed assembly:

- a double-click on its block or on its tree row;
- the button `Open` in the detail pane, with the assembly selected;
- a click on the badge that a loop or a route leaves on its block (§3.12), which
  keeps the loop or the route highlighted;
- the keys of §6.2.

A double-click on a primitive opens nothing.

The breadcrumb spells the open level's path, the root first under the model's
label, as in `world / ctl`. Each part but the last is a link that opens its
level. The parent opens by the keys of §6.2 too, and by the badge that a loop or
a route leaves on a pin.

Opening a level clears the selection, since the new level does not draw the
block that was selected. The pane then shows the level itself (§5.5). A move up
to an ancestor of the level left is the exception. It selects the ancestor's
child on the path, so that the keyboard continues from there. A move from `ctl`
to the root selects `ctl`. The rule holds for the parent keys, the breadcrumb, a
pin's badge, back, forward and a double-click on an ancestor's tree row.

A level opened for the first time is fitted to the canvas, and a level visited
before returns with its own zoom and pan (§3.15).

### The address and the history

The open level is the hash of the page's address. The level `ctl` reads
`#level=ctl`, a level `inner` in it would read `#level=ctl/inner`, and the root
has no hash. A link can so name a level, and a reload reopens it once the model
is loaded again. The file is never in the address, apart from the example of
§2.2. A hash that names no level of the model opens the root, and the hash is
dropped. A push of a failure without a structure (§2.7) leaves the address as it
is, since the failure has no levels to check it against.

**Opening a level adds an entry to the browser's history, and a selection adds
none** (I-046). Back and forward move between levels. A selection that shows
another level, as a click on a tree row can, rewrites the hash of the current
entry. A double-click on a tree row is one opening, from the level that was open
before its first click, and back returns there.

A model opens at the root with nothing selected, unless the hash names another
level. A failure that carries a structure opens the same way, with the drawer on
its diagnostics (§5.8). What a push does to the open level is in §5.14.

## 5.4 Selection

The detail pane explains one thing, and the tree and the canvas must agree on
which. **One element at most is selected** (I-047). It can be:

| element | selected by a click on |
|---|---|
| a node | its block or its tree row |
| a folder | its tree row, or its region's caption or edge on the canvas |
| a wire | the wire |
| a pin or a root input's tag | the pin or the tag |
| a face | the port square, or the face's row in the detail pane |

The links and rows of the detail pane, the drawer and the search results select
too. A selection on another level shows that level. The pane follows the
selection and never the pointer.

The canvas highlights the selected element (§3.14). Only a node and a folder
have a row in the tree to mark.

A click on the canvas's background clears the selection. So does Escape, after
whatever else it has to clear (§6.2). Opening a level clears it or moves it
(§5.3).

## 5.5 The detail pane

The canvas gives a block two lines of text. The pane gives everything that the
descriptor says of one element, and it never cuts a text. It scrolls instead.

**With nothing selected the pane shows the open level, laid out as a closed
assembly** (I-048). The words `open level` stand in its header, where a closed
assembly has the button `Open`. No level draws the root as a block, so this is
where its docstring and parameters show. Where the root is a primitive, its
level is the primitive itself, and its pane shows the primitive with the same
words.

For the filter `h` of §5.2 the pane reads:

```
filters/h  FirstOrderLag
ctl/filters/h  [Copy]

type     Redstone.Library.FirstOrderLag
class    primitive, continuous
member   keyed container filters, key h

▸ SIGNATURE
▸ DOCSTRING
▸ LOCATIONS
▾ PARAMETERS
  x0   0.0
  τ    0.5
▾ FACES
       face  type     kind     stage  from / to
  in   u     Float64  float           plant/h
  out  y     Float64  float    1      ctl/pid/y
```

### A node

The header holds the segment and the display name, then the path with a button
that copies it. The root's segment is the model's label. Its path reads `/`, and
the button copies that.

The facts follow, each label with a hover title that says what it means:

| fact | stands on | states |
|---|---|---|
| `type` | every node | the qualified type, and the alias beside it where the node has one |
| `class` | every node | `assembly`, `primitive, continuous` or `primitive, discrete` |
| `children` | an assembly | the nodes it holds directly |
| `wires` | an assembly | the wires it declares on its own level |
| `events` | an assembly, when not zero | the state events that the primitives beneath it declare |
| `member` | an element of a container | the container's kind and field, and the element's key |

The `member` fact names the container's kind in full, `keyed container` or
`transparent container`. The two give different paths, and the kind says which.
`ctl` reads "transparent container `children`, key `ctl`".

Seven sections stand under the facts, in this order. A section shows only when
it has content.

| section | at first | holds |
|---|---|---|
| SIGNATURE | closed | the full printed type, only where it says more than the qualified type |
| DOCSTRING | closed | the type's docstring (§5.6) |
| LOCATIONS | closed | each method that declares the type, with its file and line |
| TIMING | closed | the timing table (§4.5) |
| EVENTS | open | a primitive's state events |
| PARAMETERS | open | the core's summary of each inert field, by name (the core's §13.9) |
| FACES | open | a row for each face, the inputs first |

**A section is open or closed for every node at once** (I-049). A reader who
compares the parameters of ten blocks opens the section once. A reload restores
the states in the column "at first" (§5.14).

A click on a location opens the file in the editor on a connected live tab that
shows a pushed model (§7.6). Elsewhere, and with a dropped file on such a tab,
it copies the location as `file:line`.

### Events

EVENTS lists the events in declaration order, which is their priority. An
illustrative heater that switches on, switches off and trips reads:

```
#  event     localized
1  heat_on   yes
2  heat_off  yes
3  trip      no
bundle (x, m, u, y, t)
```

`localized` says whether the run locates the event in time inside a step or
checks its guard at boundaries only. The last line names the fields that the
guards and handlers receive, as `show` prints them. A failure descriptor has no
events, so its panes have neither the section nor the fact.

### Faces

A face's row gives its name, its type, the kind phrase, the pinned mark, its
stage, and the faces at the other end of its wires.

- An input names its terminal producer, and an output its terminal consumers
  (§2.4). Each is a link that selects that face on the level that draws it. A
  root input has no producer to name.
- A click elsewhere on the row selects the face itself. On the open level it
  selects the level's pin.
- In the stage column an output shows `1` or `2`, and an assembly's output the
  stage of the primitive's output that feeds it (I-096). A primitive's input
  with a `NoFeedthrough` mark shows `no feedthrough`, and any other shows
  nothing, since its feedthrough edges are presumed (§2.5). An assembly's input
  shows nothing even where every input that it feeds is marked, since the mark
  is stated only where a component declares it.
- An assembly declares no type for its faces, so the type and the kind are those
  of the terminal producer.

The kind phrase puts the core's kind marker into words, for a reader who does
not know the type's name:

| the face holds | phrase |
|---|---|
| a number or a Boolean | `float`, `integer`, `number`, `boolean` |
| an enum | `enum {up, down}` |
| a static vector, or an array of more dimensions | `vector 3 of float`, `array 2×2 of float` |
| a struct or a `NamedTuple` | `struct {x, y}` |
| a tuple | `tuple of 2` |
| a declaration that is not concrete, or a type that the build refuses | `abstract`, `refused` |

An element's phrase nests, as in `vector 2 of struct {x, y}`.

**The pane states pinning only where a face declares it or the core computes
it** (I-050). Those are a primitive's own faces and the root inputs (the core's
D-468). A row marks a pinned one with ◆. An assembly's face says nothing about
pinning.

### A wire, a pin, a port and a folder

These elements have fewer facts, and none of them collapses.

| element | the pane shows |
|---|---|
| wire | its level, its two declared ends as `plant/h → ctl/h`, the type and the kind phrase, then `Terminal producer` and `Terminal consumers` |
| pin or port | the face's name and whose face it is, a line of facts, the type and the kind phrase, then `Fed by` and, except on a primitive's input, `Feeds` |
| folder | the field, the node that holds it, the number of keys, and each key as a link to its node |

- A wire's ends are what the author wired, and the producer and the consumers
  are the primitives' faces behind them. The type is the terminal producer's.
- The line of facts gives the stage of an output, the `no feedthrough` of a
  marked input, and `pinned` or `not pinned`, as in `stage 1 · not pinned`.
  Where the rules above give none of these there is no line.
- A root input has a row with its name and type, and is fed by
  `the model's input`. A primitive's output is fed by `itself`.
- A wire, a pin and a port carry the button `Trace` (§5.13).

### A narrow pane

At a width of 420 px or less, the default width included, the tables stack. A
parameter's value goes under its name, whose color turns lighter, and a face's
facts go under each other. A path breaks after a slash, and a location never
breaks between the file's name and the line. The pane never scrolls sideways, at
its narrowest either.

## 5.6 Docstrings

A type's docstring is Markdown written for the core's documentation site. The
pane must show it outside that site, from a file that may come from anyone.

The pane renders the Markdown in its own font. A code block keeps its lines and
scrolls sideways, since a wrapped signature is hard to read.

**A docstring can put text and links on the page, and nothing else** (I-051). A
dropped file is untrusted, and a live page holds a connection to the user's
machine.

- Raw HTML shows as text.
- An image shows as its description, and is not loaded.
- A link works only when its address starts with `http://` or `https://`, and
  opens in a new tab. Any other shows as its text.

Docstrings in Julia also link by name, with Documenter's `@ref`. The page has no
such names. It turns a link into an address on the core's documentation site or
leaves its text. **The link's target decides which, together with the module of
the docstring's type** (I-052):

| link | in a type under `Redstone.` | in any other type |
|---|---|---|
| `` [`Pinned`](@ref Redstone.Pinned) `` | the name on the API page | the same |
| `[component](@ref g-component)` | the entry on the glossary page | text |
| `` [`PID`](@ref) `` | the name in the type's own module, on the API page | text |
| any other target | text | text |

The core's writer gives a bare link its target where the name resolves to an
exported binding (the core's §13.9). A link that is still bare in a user's
docstring did not resolve. The core exports no name yet (the core's D-226), so
its own links arrive bare, and the page completes them with the type's module. A
link from `Redstone.Library` to a name of `Redstone` then names the wrong
module, and opens the API page at its top.

## 5.7 Search

A reader often knows a component's name and not its level. The search field at
the top of the tree pane finds it anywhere in the model. The keys that reach the
field are in §6.2.

**A query matches as a plain substring, whatever the case** (I-053). It is no
regular expression, and it ranks nothing. It looks at the paths, at the types
with their aliases and at the names of the faces. Docstrings and parameters are
not searched.

Spaces divide a query into terms, and a hit matches all of them. A bare term can
match any of the three. A prefix narrows a term to one:

| term | a component is a hit when | a face is a hit when |
|---|---|---|
| `h` | its path or its type holds `h` | its name holds `h` |
| `path:h` | its path holds `h` | its component's path holds `h` |
| `type:h` | its type or its alias holds `h` | its component's type or alias holds `h` |
| `face:h` | never | its name holds `h` |

- A bare term does not match a face by its component's path, or `ctl` would list
  every face beneath `ctl`.
- In the example of §5.2, `type:lag face:u` finds the input `u` of the two
  filters.
- A prefix that stands alone applies to the bare word after it, so `face: h`
  reads as `face:h`. With no such word it is no term.
- The prefixes are lower case. `TYPE:` is ordinary text.

### The results

**The results take the outline's place while the field has the focus** (I-054).
A query without a term, such as `face:` alone, leaves the outline there.
When the focus leaves, the outline returns with its marks and the query stands.
For the query `h`, the example gives:

```
NODES 1
  ctl/filters/h   FirstOrderLag
FACES 2
  plant  out  h
  ctl    in   h
```

- The nodes come first and then the faces, each group in walk order. A
  component's inputs come before its outputs.
- The matched text is emphasised. A node's row shows its display name, or the
  qualified alias or type when only that holds the match. A face's row shows its
  component's type only under a `type:` term.
- The list holds 100 rows at most. Past that a note reads
  `170 hits; showing 100, refine the query`. The groups' counts are of all the
  hits. Without a hit the list reads `no hits`.

The arrows move along the list. Enter or a click picks a row, which selects the
component as a click on its tree row does (§5.2), or the face on the level that
draws it. The focus then goes to the canvas. Escape in the field, or its clear
button, removes the query, and the focus goes to the canvas too.

### The marks

A standing query marks its hits on the open level and in the tree (§5.2). On the
canvas a dashed halo (§3.14) marks:

- the block of a component that is a hit;
- the port square of a face that is a hit, or its pin when the face is the open
  level's own;
- a closed assembly with a hit somewhere beneath it, since the component sought
  is often on a level that the reader cannot see.

In the tree a component is marked when it is a hit or has a face that is one.

Outside a text field, `n` selects the next hit and `N` the previous one. They
follow the list's order past its 100 rows, and wrap at the ends. Each opens the
hit's level and moves the view to it. When the selection is no hit, `n` starts
at the first and `N` at the last.

## 5.8 The drawer

Some facts belong to the whole model and to no level, such as its clocks or its
diagnostics. The drawer lists them under the canvas. **Each kind of fact has a
tab of its own** (I-055):

| tab | count | holds |
|---|---|---|
| Diagnostics | the diagnostics and warnings, zero included | §5.9 |
| Root inputs | the root inputs | §5.10 |
| Timing | none | §4.3 |
| Execution order | the primitives in the core's order, whatever their stages | §5.11 |
| Events | the state events, when there are any | §5.12 |

A closed drawer is the strip of its tabs, with the counts readable. A count that
the file cannot give is absent, as the last two are on a failure. A click on a
tab opens the drawer on it, and a click on the open tab closes the drawer.

**The drawer opens by itself only when the model carries a diagnostic** (I-056),
on that tab. A warning alone leaves it closed, and the count shows it. A model
that replaces another leaves the drawer as it stands, unless the new one carries
a diagnostic. A click on a diagnostic's badge opens it too (§3.12).

The tables are a second way to move through the model. A click anywhere on a row
selects the element that the row names and shows its level, as a click in the
tree does. The canvas does not pan to the element. A row that names no element
selects nothing.

In every tab but the diagnostics, a drag that selects text in a row leaves the
canvas's selection alone, so that a reader can copy a path or a type.

A tab opens at its top. A push keeps the open tab and its scroll, since most
rows of a rebuilt model stand where they stood.

## 5.9 The diagnostics tab

The canvas marks where a diagnostic points (§3.13), and it has no room for what
the diagnostic says. The tab lists each one with its text. The rows keep the
file's order. The diagnostics stand before the warnings, and a deployment's own
warnings stand after those of its build. They are counted and marked like the
others, though the core writes none today (the core's D-485).

A row holds the kind, the path and the message. The root's path reads `/`. The
row's edge and its kind are red for an error and amber for a warning. **The
message shows whole, with its line breaks** (I-057), and the tab scrolls.

**A line above the rows says when more errors may stand behind the one shown**
(I-095). The core throws some errors on their own, as soon as they arise (the
core's §13.1), and the file's `policy` then reads `fail-fast`. The line reads
"The first error stopped the checks, so there may be others." The other policy,
`collected`, gets no line, since its list can be incomplete too.

A click on a row focuses the diagnostic, which lights what it concerns and dims
the rest (§3.14). It also selects the component at the diagnostic's path, or a
loop's first member.

A diagnostic at the root, or at a path that names no component, selects nothing.
A second click clears the focus and keeps the selection. A click on a badge of
the canvas (§3.12) focuses the row, scrolls it into view and selects nothing. A
push clears the focus (§5.14).

Under the message stands the first location of the component's type, as a link
that acts like those of the detail pane (§5.5). A click on it does not focus the
row.

A filter above the rows keeps those whose kind, path or message holds its text,
whatever the case. The text survives a switch of tab and a push. Escape in the
field gives the focus back to the drawer and keeps the text. With no row to
filter the field is absent, and the tab reads "No diagnostics or warnings." When
nothing matches it reads "No row matches the filter."

### A loop

An algebraic loop has no single place at fault. The reader must find the wire to
cut, and each wire is declared in some assembly's code. **A loop's row lists its
wires, each with the method that declares it** (I-058).

Take the example of §5.2 without the filter `h`, so that `ctl` wires its input
`h` straight to `pid`, and let the plant compute its output `h` from its input
`u`. The build refuses the loop, and the row reads:

```
AlgebraicCycle  plant
algebraic loop among `plant`, `ctl/pid`: plant/h → ctl/pid/y, ctl/pid/u → plant/u. …
plant/h → ctl/pid/y
    local_wires of /, plant/h → ctl/h
    input_wires of ctl, ctl/h → ctl/pid/y     model.jl:12
ctl/pid/u → plant/u
    output_wires of ctl, ctl/pid/u → ctl/u    model.jl:14
    local_wires of /, ctl/u → plant/u
members  plant  ctl/pid
```

- A line at the left edge joins the faces of two members, as the message does.
  Under it stand the declared wires between them, the producer's first, which
  are the loop's chain (§3.13). Where one declared wire joins the two directly,
  its faces are not repeated.
- The link goes to the method in the code of the assembly's type. An assembly of
  the core's own type, such as the `Group` at the root here, has no link, since
  its method lies in the core's source.
- The row gives no location of a member's type. A loop closes through each
  member's `y_feedthrough`, which the file does not locate.

## 5.10 The root inputs tab

A root input is a face of the model itself, set from outside a run. Its tag
stands on the root level alone, and a reader inside an assembly cannot see what
the model takes. The tab has a row for each, in the file's order. For the
example of §5.2, where `r` is the only one, it reads:

```
name  type     kind   pinned  terminal consumers
r     Float64  float          ctl/pid/r
```

- The kind is the kind phrase of §5.5.
- The terminal consumers (§2.4) stand one to a line. A root output that the
  input reaches reads `/port`. A primitive root lists `none`, since the input is
  its own.
- A click on the row selects the input's tag on the root level.

A pinned root input cannot be seeded when the model is linearized (the core's
§14.10). One consumer is enough to pin it, and the cause decides the remedy. The
consumer's author can remove a declared pin, and nobody can remove one by tier.
**The tab marks the pinned input and names each consumer that pins it** (I-059).
The column `pinned` holds ◆, whose hover title gives the causes. After each
pinning consumer stands `pinned by tier`, when it is discrete, or
`pinned by declaration`. The file says which consumers pin (the core's D-468).

The tab does not say whether an input can be seeded, which depends on its type
too. The help page states that rule (§5.15). A model without root inputs reads
"No root inputs."

## 5.11 The execution order

A reader asks whether one component's output is computed before another's, and
why. The core runs every stage 1 output in any order, then the stage 2 outputs
in one fixed order (the core's §5.3). **The tab lists the primitives in two
groups, and numbers only the second** (I-060). The model of §2.3 reads:

```
Stage 1, any order
   lag                [y]
Stage 2, in order
1  bank/gains/low     [y]
2  bank/gains/high    [y]
3  trim               [y]
     bank/gains/low/y → u   presumed
```

- A row shows the outputs of its group's stage alone. A primitive with outputs
  in both stages stands in both groups, and one with no output in neither.
- The boxes of stage 1 outputs are open and those of stage 2 filled, as the
  ports on the canvas are (§3.3).
- Both groups keep the core's order. In the first it means nothing.
- A group without a row says "No stage 1 outputs." or "No stage 2 outputs, so
  nothing is ordered."

**The feedthrough edges into a component stand under its stage 2 row** (I-061).
They are the reasons for its position (§2.5). Each names the output that must
come first and the input that it feeds. Each says `presumed`, since the build
does not know which inputs an output reads. The hover title explains this.

A click on a row selects the primitive. A click on an edge selects the input
that it feeds.

The order badges on the canvas (§3.12) carry the second group's numbers, which
run over the whole model. A primitive shows its position, and one with no stage
2 output has no badge. A closed assembly shows the positions of the primitives
beneath it, as ranges. Here `bank` shows `1–2`, and an assembly can read
`3–5, 8`.

A failure has no execution order (§2.7).

## 5.12 The events tab

A state event belongs to one primitive, and the detail pane lists the events of
the selected one (§5.5). The tab lists those of the whole model. **It has a row
for each event, grouped by the primitive that declares it** (I-062). With the
heater of §5.5 beside an illustrative `ball`:

```
path    #  event     localized
ball    1  bounce    yes
heater  1  heat_on   yes
        2  heat_off  yes
        3  trip      no
```

- The primitives stand in walk order. The path stands on the first row of its
  group alone.
- The number is the event's priority, and it restarts in each group. A priority
  orders the events of one component and no others.
- `localized` has the meaning and the hover title that it has in the pane. The
  fields that the guards receive are in the pane alone.
- A click on any row of a group selects its primitive.

A deployment holds the parameters that govern events, and a head list gives them
above the table:

```
firing_budget: 4   localization_reltol: 1e-6 × step length   localization_budget: 8
```

**A parameter shows only when the model has an event that uses it** (I-063).
`firing_budget` needs an event of any kind. The tolerance and
`localization_budget` need a localized one. The tolerance goes by the name that
the deployment holds, `localization_reltol` as a fraction of the step's length,
or `localization_abstol` in seconds, as `5e-7 s`.

A model without events reads "No state events." and has no head list. A failure
has no events to list (§2.7).

## 5.13 Face routes

A value often crosses several levels, and the canvas draws one of them. A reader
who asks where a value comes from, or where it goes, must be able to follow it
from level to level. The page lights the route of one face for that. The route
is the whole tree of the value, from its terminal producer to every terminal
consumer (§2.4).

**A route starts only when the reader asks for it** (I-064). It dims the rest of
the level (§3.14), which no plain selection should do. Three controls start one:

- the button `Trace` in the detail pane of a wire, a pin or a port (§5.5);
- the entry `Trace` of the canvas's right-click menu;
- the key `t`, with a wire, a pin or a port selected (§6.2).

The right-click menu opens on a wire, a pin or a port square, and has that one
entry. It selects nothing. A press elsewhere, a turn of the wheel or Escape
closes it. Anywhere else on the canvas the browser's own menu opens.

The face traced is the route's origin. A pin and a port are their own origin,
and a wire's is the face that it leaves. Every face on a route has the same
route, so the origin changes only what the canvas marks (§3.14) and what the
status bar names. In the model of §5.2, let the filter be the only reader of the
plant's `h`. A trace of `plant/h` then reads

```
tracing plant/h: 1 consumer across 2 levels   [clear]
```

The consumer is `ctl/filters/h/u`, and the levels are those whose wires the
route crosses, the root and `ctl`. On a primitive root the line counts 0
consumers across 0 levels, since the route crosses no wire.

One route stands at a time. It stays while the reader selects other elements and
opens other levels, so that they can follow it. The badges that it leaves on
blocks and pins open the next level (§3.12), and the tree marks the levels that
it crosses (§5.2). A push can keep it too (§5.14).

These clear it:

- a second trace of the same origin, by any of the three controls;
- a trace of another face, whose route takes its place;
- the `clear` control in the status bar;
- Escape, ahead of any focus, the search and the selection (§6.2).

## 5.14 State

The reader's place on the page is made of many small choices, such as the open
level, the zoom and the expanded rows. In a live session the reader edits the
code and pushes the model again, many times an hour. The page must not throw
them back to the root each time, and must not show a choice that the new model
gives no meaning.

**Each piece of state has one of three lifetimes** (I-065):

| lifetime | what it holds |
|---|---|
| the browser's, across reloads and models | the sizes of the tree, the detail pane and the drawer; the collapsed side panes; the color mode; the toggles `types` and `order` (§5.1) |
| the tab's, until a reload | the open level; each visited level's zoom and pan; the tree's expansion; the selection; the standing route; the search's text; the legend's focus; the drawer's tab and whether it is open; the diagnostics' filter; the sort of the timing tab; the open sections of the detail pane |
| one model's, until the next push | each visited level's layout; the focused diagnostic |

The first group is how a reader likes the page, and says nothing of a model. The
second is where they are in one, and a reload drops it. The open level alone
returns, since the address names it (§5.3).

### A push

A push here is any model that replaces a loaded one, from the live session or
from a file (§2.2). The page cannot tell a rebuild from another model, so both
follow the same rules. The page looks up each piece of the tab's state in the
new model by its name (§2.6), and drops what the model lacks (I-008).

| state | after a push |
|---|---|
| open level | kept while its path is still a level, else the nearest level above it |
| zoom and pan of a level | kept while the level has the same blocks and pins, else the level is fitted |
| expansion | kept on each row that still exists; the open level's row and those above it expand |
| selection | kept while the element exists, else nothing is selected |
| route | kept while its origin exists, and computed again |
| legend's focus | kept while the new model still has that rate |
| search's text, diagnostics' filter, sort, sections | kept |
| drawer | kept as it was, or opened on the diagnostics (§5.8) |
| focused diagnostic | cleared, since a diagnostic has no name |
| layouts | computed again, with no hint from the old ones (I-009) |

- A level that is gone falls to the nearest one above it. The status bar then
  says so, as in "`ctl/inner` is not in this model; showing `ctl`", or "showing
  the root". Where the component is there and became a primitive, it says
  "`ctl/inner` is a primitive in this model". The note stands until the page
  shows another level or another push arrives. The level it falls to is fitted.
- **A level keeps its zoom and pan only while its blocks and pins are the same**
  (I-066). A change of wires, parameters or types keeps the view.
- **A failure without a structure keeps the reader's place for the next push**
  (I-094). It has no levels and no elements (§2.7), so while it shows, the page
  has no open level, no selection, no route and no legend's focus. Escape
  clears none of them, though tier colors still clear the legend's focus
  (§3.11). The next model with a structure is compared with the last one that
  had one, however many failures came between. The address keeps the level
  meanwhile. Back, forward and an edit of the hash change which level that model
  opens, among the levels of the last one.
- A route whose origin is gone clears, and the status bar says "the route from
  `plant/h` no longer resolves in this model; cleared".
- The rate of the legend's focus is known by its anchor's key and scope, with
  the period and phase in that anchor's ticks (§4.1). An anchor's number can
  change from one build to the next.

Take a push that renames the filter `h` of §5.2 to `hf`, with `ctl` open and
`filters/h` selected. The level stays `ctl`, with its folder expanded. The
selection clears, since the new model has no `ctl/filters/h`. The view is
fitted, since the level has another set of blocks. What the keyboard's focus
does is in §6.4.

### A refusal

A refused file unloads the model (§2.2), and the tab's state goes with it. The
detail pane's sections are the exception, since they belong to no model. The
next file opens as a first one does (§5.3).

## 5.15 The help page

The diagram has a grammar of its own, and the page has many keys. A reader needs
both explained without leaving the model. The help page is part of the bundle,
so it always describes the page that shows it. It teaches how to read the
diagram and drive the page. What the inspector refuses to do is said in the
README, where a reader looks before choosing the tool.

It has five sections, with a link to each at the top:

| section | what it states |
|---|---|
| Reading the diagram | a paragraph on the level, on opening one, on the order in which text drops with the zoom (§3.9) and on the computed layout; then a list of fifteen drawn terms, from the component to the root input's tag, each with one line and a small drawing in the canvas's own shapes and colors |
| Timing and root inputs | each symbol of §4.1 once, in words, with the three references and the seconds; the law in its four lines; what ◆ on a root input means, how a consumer pins it, and which root inputs `linearize` can seed |
| The keyboard | the keys of §6.2, a row for each of its rows; the prefixes of the search (§5.7); the addresses to exclude in Vimium |
| Coming from Simulink | a table of nineteen terms, Simulink's first, with the core's beside it and a note where the two differ |
| About | the privacy statement of §5.1, the inspector's version and the format's major (§8.1), and links to the repository, the hosted copy and the core's documentation |

- The line on the events pill says once what "localized" means, and what `no`
  stands for in the events tab (§5.12).
- The Simulink table covers blocks and subsystems, ports, signals and their
  lines, data types and line styles, sample times with their colors and legend,
  direct feedthrough, the execution order, algebraic loops, the blocks that the
  core's library answers, the highlight to source and destination, and the Model
  Browser. It says that every assembly is virtual in Simulink's sense, and that
  the build rejects an algebraic loop and never solves it. The rest of the page
  keeps the core's terms (§1.3).
- Vimium is a browser extension that takes many of the page's keys. The section
  gives two patterns to exclude, `http://localhost:8601/*` for the live page and
  `https://e271828e.github.io/RedstoneInspector.jl/*` for the hosted copy. It
  names Vimium's insert mode as the other way.

In a narrow window the page's long addresses break, so it never scrolls
sideways.

### Opening and closing

The `help` link of the landing panel, the `?` at the right end of the status bar
and the key `?` open the page. **It shows over the frame or the landing panel,
which stay as they are beneath it** (I-067). The tree's scroll, the drawer's
sort and the focus are there again when it closes. While it shows, nothing
beneath takes a key or a click. A model that arrives in the meantime loads
beneath, and the help page stays.

**The page has the address `#help` and an entry of its own in the browser's
history** (I-068). Its button `back`, Escape, `?` and the browser's back all
close it, and the level's address returns. Forward opens it again. A page loaded
at `#help` shows it at once, over whatever loads beneath. The links to its
sections scroll and leave the address alone.

# 6. The keyboard

A reader can move through the whole model without the mouse. Four things have no
key of their own. They are a wire, a port square on the canvas, a line of the
legend and the button `Download` (§7.5). A port can still be selected from its
row in the detail pane or by a search. The keys follow Vim and the browser
extension Vimium, whose users keep their hands on the letters in the middle of
the keyboard. This chapter says what the keys act on, lists them, and rules how
the focus moves. Its examples use the model of §5.2.

## 6.1 Panes, cursors and stops

A key acts on one of the four panes of the frame, the tree, the canvas, the
detail pane or the drawer. At most one of the four holds the focus. The search
field belongs to the tree.

**The keys fall into families, and a family means the same in every pane**
(I-069):

| family | keys | what they do |
|---|---|---|
| the cursor | `h` `j` `k` `l` | move the pane's cursor left, down, up, right |
| the level | the same with Shift | go back, open, go to the parent, go forward |
| the view | `z`, then one of them | pan the canvas or scroll the pane, the cursor staying |
| go | `g`, then a key | go to an end of the pane, or to a tab of the drawer |

The canvas and the tree share one cursor, the selection. A key that moves it
changes what the detail pane shows, as a click does. With nothing focused the
keys act on the canvas.

**The detail pane and the drawer each have a cursor of their own, which is the
browser's focus on a stop** (I-070). A stop is a control that the cursor can
rest on. Moving to one changes nothing else on the page, and Enter presses it.

| in | the stops are |
|---|---|
| the detail pane | the header's buttons, each section's heading, and in an open section the links and the rows that act when pressed |
| the drawer | the current tab's rows that act when pressed, the further controls on a row, and the button `by Δt` |

A row that does nothing is no stop, such as a parameter's, an event's in the
detail pane or a row of the timing table. In the drawer the tabs and the
diagnostics' filter are no stops. A component of the events tab is one stop with
all its rows.

### The outline of the detail pane

The stops of the detail pane form an outline, as the tree's rows do. For the
filter `h` of §5.5, with FACES open, they are:

```
Copy
SIGNATURE
DOCSTRING
LOCATIONS
PARAMETERS
FACES
    u    plant/h
    y    ctl/pid/y
```

- `j` and `k` walk the headings and the rows, and pass over the links on a row.
  From `FACES` they reach `u`, then `y`.
- `l` goes inward. It opens a closed heading, steps from an open one to its
  first row, and from a row to its links, one by one.
- `h` comes back out, along the links to the row and from the row to its
  heading. On an open heading it closes the section.
- With no stop focused, `j` and `k` take the first, and `h` and `l` do nothing.

The links of a docstring are rows of their section, in reading order. The pane
of a wire, a pin, a port or a folder has no headings to open, so `j` and `k`
walk all of its stops.

In the drawer `j` and `k` walk the rows, and `h` and `l` the further controls on
one. Those are a diagnostic's link to its location, the links of a loop's wires,
and the swatches of a chart's row after its first. The first swatch stands for
the row.

## 6.2 The keys

This is the one list of the page's keys. The help page has a row for each of its
rows (§5.15).

| key | action |
|---|---|
| `q` `w` `e` `s` | focus the tree, the canvas, the detail pane, the drawer; a collapsed pane expands and a closed drawer opens first |
| `Q` `E` `S` | collapse or expand the tree, the detail pane, the drawer |
| `<` `>` | shrink or grow the focused tree, detail pane or open drawer by a step, within the bounds of its splitter |
| Tab, Shift-Tab | focus the next or the previous pane, in the order tree, canvas, detail pane, drawer, and around |
| `h` `j` `k` `l`, on the canvas or with nothing focused | select the nearest block or pin in that direction, the view following |
| `h` `j` `k` `l` and the arrows, in the tree | the previous and next row; expand, collapse, or step to the child or the parent |
| `h` `j` `k` `l` and the arrows, in the detail pane | the stops, as an outline (§6.1) |
| `h` `j` `k` `l` and the arrows, in the drawer | the rows, and the further controls on one (§6.1) |
| the arrows, on the canvas or with nothing focused | pan the canvas by a step |
| Enter | press the focused stop; with none, open the selected assembly |
| Shift-`h`, Shift-`l` | go back, go forward between the levels opened since the page loaded |
| Shift-`j` | open the selected assembly |
| Shift-`k`, Backspace, Alt-Up | go to the parent (§5.3) |
| `z`, then `h` `j` `k` `l` | pan the canvas or scroll the focused pane by a step |
| `zz` | bring the pane's cursor to the middle: the selection at the current zoom, the selected row, the focused stop |
| `d`, `u` | pan the canvas or scroll the focused pane down, up, by half its height |
| `0` | fit the level (§3.15) |
| `+`, `=`, `zi` | zoom in about the middle of the canvas |
| `-`, `zo` | zoom out |
| `gg`, `G` | the first, the last visible row of the tree, or stop of the detail pane or the drawer; nothing on the canvas |
| `gt`, `gT` | the drawer's next, previous tab, and around, the focus staying; a closed drawer opens on its current tab |
| `j` `k` `d` `u` `gg` `G`, on the help page | scroll it |
| `/`, Cmd-K, Ctrl-K | focus the search, its text selected, a collapsed tree expanding first; `/` in the drawer goes to the filter where the tab shows one (§5.9) |
| `n`, `N` | the next, the previous result of the search (§5.7) |
| `t` | trace the selected wire, pin or port, or clear its route (§5.13) |
| `c` | switch between tier and rate colors (§3.10) |
| `y` | show or hide the type labels (§3.6) |
| `o` | show or hide the execution-order badges (§5.11) |
| `?` | open or close the help page (§5.15) |
| Cmd-O, Ctrl-O | open a file (§2.2) |
| Escape | undo the first thing that stands, in the order below |

A key that names no pane acts from all four. With no model loaded, only `?`,
Cmd-O and Ctrl-O act. On the help page the same three act, with Escape and the
keys that scroll it. Every other key is the browser's there, Tab included. Shift
changes nothing on an arrow. Caps Lock changes no letter, and only Shift makes
`N` of `n`.

Shift-`h` stops at the first level that this page load showed, and Shift-`l` at
the last, so neither leaves the page.

**Each pane has one key, and Shift with it hides or shows the pane** (I-071).
`q`, `w`, `e` and `s` lie on the keyboard as the panes lie on the screen. The
canvas cannot be hidden, so Shift-`w` does nothing. **`<` and `>` resize the
pane that has the focus** (I-072). With the canvas, a closed drawer or nothing
focused the status bar says that there is nothing to resize.

### The nearest block

The canvas's cursor starts from the selected block or pin, from the block of a
selected port, or from the block that a selected wire ends at. With none of
these on the open level, any of the four keys selects the level's first element.
That is its first input pin, where it has one.

**A key looks at the blocks and pins whose center lies past the far edge of the
one it starts from** (I-073). It takes the one with the least sum of two
distances, the gap between the facing edges and twice the offset between the
centers across the direction. The view then pans as little as brings it into
sight, at the same zoom.

### The rows of the tree

`j` and `k` select the next and the previous visible row, as a click on it does,
so the canvas shows its level (§5.2). `l` expands a collapsed row, and steps
from an expanded one to its first child. `h` collapses an expanded row, and
steps from any other to its parent's. With no row selected, `j` and `k` take the
first.

### What Escape undoes

Each press undoes one thing, the first of these that stands:

1. the canvas's right-click menu;
2. a prefix that waits for its second key (§6.3);
3. the help page;
4. the route;
5. the focused diagnostic;
6. the legend's focus;
7. the search's text;
8. the selection.

## 6.3 Prefixes

The view and go families take two keys. The first, `z` or `g`, is a prefix. **It
waits for its second key without a time limit, and the status bar shows it while
it waits** (I-074), as `z …`. The second key runs the command and ends the
prefix. A second key that the prefix does not know is dropped with it and does
nothing else. Escape cancels a prefix. A number before a command has no meaning,
so `0` is always the fit.

While `z` is held down, each `h`, `j`, `k`, `l`, `i` and `o` acts under it, so a
reader can pan and zoom in one gesture. A key that it does not know is dropped
and the hold goes on. The hold ends when `z` is released. The browser may never
report that release, so three other things end the hold too:

- the window loses the focus;
- an Alt key is pressed;
- a key is pressed with Cmd or Ctrl.

A `z` that was tapped waits through the first two. A key with Cmd or Ctrl ends
any prefix. So do a refused file and the help page, as it opens or closes. On
the help page itself `g` is the only prefix, and the page covers the status bar
that would show it.

## 6.4 Focus

`h` moves the selection on the canvas and closes a section in the detail pane. A
reader must therefore see which pane has the focus, and must not lose it to a
change that they did not ask for.

**The tree, the detail pane and the drawer show a ring whenever they hold the
focus, and the canvas only when the keyboard gave it** (I-075). The ring is 2 px
wide, in the color of the highlight, just inside the pane's edge. The canvas's
keys do the same with nothing focused, so a click there needs no ring. The first
key after the click turns it on. A focused stop has a ring of its own as well,
by mouse or by key.

### What moves the focus

- A click in a pane focuses it. A click outside all four, as on the status bar
  or on the title of a side pane, clears the focus.
- A click on a stop puts the cursor there. A click elsewhere on a row puts it on
  the row's own stop. A click that ends a selection of text moves no cursor.
- `q`, `w`, `e` and `s` leave the cursor where it is when it already rests on a
  stop of that pane.
- A pane collapsed by its key, or a drawer closed by it, hands the focus it held
  to the canvas.
- Tab moves between the four panes, passes over a collapsed one, and rests on no
  control inside a pane.
- The right-click menu takes the focus for its entry. Escape gives it back.
- The help page takes the focus, and gives it back to the same element when it
  closes.

A closed drawer can hold the focus, which Tab gives it. The cursor's keys do
nothing there.

### What keeps it

**The focus stays in its pane when the element that held it goes away** (I-076).
A push keeps it there too, whatever else it changes.

- A stop keeps the cursor when the pane shows another node, the open level or a
  new model, as long as the stop is still there. A reader on LOCATIONS can so
  step through a search's results with `n` and find each one's locations under
  the cursor.
- A stop that is gone leaves the cursor to the pane as a whole. The next `j`
  takes the first stop.

### Text fields and the browser's keys

A letter typed in the search field or in the diagnostics' filter is text. Of the
keys in §6.2, only Tab, Cmd-K, Ctrl-K, Cmd-O and Ctrl-O act there. The two
fields have a few keys of their own (§5.7, §5.9).

**Apart from Cmd-K, Cmd-O and their Ctrl forms, every key with Cmd or Ctrl stays
the browser's** (I-077). So does every key with Alt but Alt-Up and
Alt-Backspace, which go to the parent. The page takes Cmd-O on purpose, on the
landing panel and under the help page too. The browser would open the file in
place of the page.

Enter on a control that is no stop, such as a tab of the drawer, follows the
table and opens the selected assembly. With no assembly selected it presses the
control. Space is always the browser's, and presses a focused heading or button.

# 7. The package and the live session

A modeler edits Julia source, builds, and wants to see the result without
leaving the REPL. The package gives two functions for it. One sends a model to
the page and the other writes it to a file. This chapter says what each does,
how the server behind the first one lives, and what the server and the page say
to each other.

The package exports neither name, so a user imports them:

```julia
import RedstoneInspector: inspect, write_descriptor
```

In the examples below, `model` is the root component of §2.3.

## 7.1 `inspect`

A user at the REPL holds a component tree, an artifact built from it, or the
error of a build that failed. `inspect` takes any of them and draws it.

**One function takes the root, an artifact or an error, and returns `nothing`**
(I-078).

| call | what it does |
|---|---|
| `inspect(root)` | builds the root and pushes the build |
| `inspect(build)` | pushes the `Build` |
| `inspect(deployment)` | pushes the `Deployment` |
| `inspect(err)`, a `DiagnosticError` | pushes the failure |
| `inspect(err)`, an exception stack | pushes the last `DiagnosticError` in the stack |

A push is one descriptor sent to the page. When the build of a root fails with a
`DiagnosticError`, the first form pushes the failure and then rethrows the
error. The REPL's report then stands beside the drawing. The last form exists
because the REPL's `err` holds an exception stack. It throws an `ArgumentError`
when the stack has no `DiagnosticError`.

The root form makes a `Build` and never a `Deployment`. A user who wants the
seconds of a clock on the base grid (§4.2) builds the deployment and passes it:

```julia
inspect(model)                                          # build and draw
inspect(model; name = "trial")                          # the same, in a tab of its own
inspect(Deployment(build(model); h_max = 1//100))       # draw a deployment
inspect(err)                                            # draw the error the REPL just showed
```

Every form takes two keywords. `name` labels the model (§2.2) and picks the
channel that the push goes to (§7.4). It can be a `Symbol`. `port` chooses the
server's port on the call that starts the server (§7.3).

**The page changes only when the user calls `inspect`** (I-079). An edit to the
source, or a new build, sends nothing on its own.

The call that starts the server prints one line through `@info`, and later calls
print nothing:

```
RedstoneInspector 0.1.10 at http://localhost:8601/ — Vimium users: exclude http://localhost:8601/*
```

Vimium is a browser extension that takes single keys for itself, as the page
does. The second address is the pattern that turns it off there. The help page
says the same for both of the page's addresses (§5.15).

## 7.2 `write_descriptor`

A file carries a model to someone who has no Julia session with it. The hosted
copy opens it (§8.2), and so does any live page.

```julia
write_descriptor("model.json", model; name = "trial")   # to a file, which is overwritten
write_descriptor(io, build(model))                      # to an `IO`
```

The first argument is a path or an `IO`. The second is a root component, a
`Build`, a `Deployment` or a `DiagnosticError`. Unlike `inspect`, the function
takes no exception stack. When the build of a root fails, it writes the failure
and rethrows the `DiagnosticError`. It starts no server. A file is opened only
once its whole text is ready, so an interrupted build leaves the old one as it
was.

**A file, a push and a download of the same artifact and name are the same
bytes** (I-080). The text is what `descriptor` returns (the core's §13.9), as
JSON indented by two spaces with a newline at the end. With a `name` the header
holds it right after `kind`, and without one the header has no such field:

```json
{
  "format_version": {
    "major": 6,
    "minor": 1
  },
  "redstone_version": "0.1.0",
  "kind": "build",
  "name": "trial",
  "build": {
```

So a named and an unnamed descriptor of one model differ by one line. The
package does not validate what it writes. The core's tests hold the format's
writer to the schema.

## 7.3 The server

A page in a browser cannot accept a connection, so the Julia side must be the
server. It gives the browser the page's files and keeps a socket open to each
tab.

A Julia process has one server. The first `inspect` starts it, and it ends with
the process. No public function starts or stops it. If the server dies, the next
`inspect` starts a new one, which prints its line again and begins with no
channels.

**The server listens on port 8601 unless told otherwise** (I-081). The port is
the `port` keyword of the call that starts the server, or else the preference
(§7.7). When that port is taken, the server tries the nine after it in turn and
prints the one it got. With all ten taken the call throws. A fixed port lets a
user write the Vimium pattern once, type the address from memory and open
yesterday's link to a level. Once the server runs, a `port` that differs from
its own is ignored with a warning, since a restart would drop every open tab.

**The server binds `127.0.0.1` alone** (I-082). No other machine can reach it.
The address it prints and opens spells the same host as `localhost`. To look at
a model on a remote machine, a user turns `open_browser` off there (§7.7) and
forwards the port:

```sh
ssh -L 8601:localhost:8601 host
```

The page then opens at `http://localhost:8601/` on the user's own machine. The
two ports must be equal, since the server checks the address that a page came
from (§7.8).

The server answers two kinds of request. A handshake, the request that opens a
WebSocket, goes to the rules of §7.5, and any other request gets a file of the
page or a 404. It sends the files with `Cache-Control: no-cache`, so a reload
after an update shows the new page. The server shares the process with the
user's own work, and a long computation at the REPL can delay its answers.

## 7.4 Channels

A user compares two variants of a model side by side, or keeps one tab on each
of two monitors. A push must reach the right tabs, and a tab opened late must
still get its model.

A channel is a name, the text of the last descriptor pushed to it, and the tabs
that listen on it. The name is the `name` keyword, and the channel without one
is the default. A tab's address says which channel it is on:

| call | the tab's address |
|---|---|
| `inspect(model)` | `http://localhost:8601/` |
| `inspect(model; name = "trial")` | `http://localhost:8601/?tab=trial` |

The open level stays in the address's hash (§5.3). Nothing about the channel is
kept in the browser, so a reload, a duplicated tab and a pasted address all
reach it.

**A channel takes any number of tabs, and a push goes to all of them** (I-083).
A push does three things in order. It stores the text, sends it to each tab on
the channel, and opens a browser tab if there was none. Tabs on other channels
receive nothing.

The text is stored first, so the new tab finds it however long the browser takes
to start. It stays when the tab closes, and opening the address again brings the
model back. A channel holds the last text alone, and loses it with the process.

The browser is the system's default. If it cannot be started, the server warns
and gives the address to open by hand. The preference `open_browser` turns the
opening off (§7.7).

## 7.5 The protocol

The page and the server speak over one WebSocket for each tab. This section
gives every message, so that either side could be written again from it. The
request to open a source location is in §7.6.

### Opening the socket

One build of the page serves both the live session and the hosted copy (§8.2),
so the page must find out which it is. **It asks for a socket as soon as it
loads, and the answer decides** (I-084). It asks at `/ws` on the host that
served it, with `ws://`, or `wss://` for a page served over HTTPS.

- The server accepts, and the page is live.
- The handshake fails, and the page is the hosted copy. It does not try again,
  and says nothing about a connection.

The server refuses a handshake whose `Origin` it does not know with the status
`403` (§7.8). A browser can hold the attempt back before it fails, Firefox for
up to a minute. Nothing that the page shows waits for the answer.

### Telling messages apart

Every message is text and holds one JSON object. An object with `format_version`
at its top is a descriptor. One with `type` at its top is a control message. No
descriptor has a `type` there, since the schema allows no field that it does not
name.

| message | from | when |
|---|---|---|
| `hello` | the page | first, on every socket that opens |
| a descriptor | the server | in answer to `hello`, and on each push |
| `open_location` | the page | on a click on a source location (§7.6) |

The page drops anything it receives that is not a descriptor. The server drops a
binary message, a text that is not a JSON object and an object whose `type` it
does not know, each with a warning at the REPL. The socket stays open.

### `hello`

The page greets with its channel and the format it reads:

```json
{"type": "hello", "channel": "trial", "major": 6}
```

- `channel` is the value of `tab` in the page's address, and `""` without one.
- `major` is the major version of the format that the page reads (§2.1).

The server joins the socket to the channel and sends the channel's text, if it
has one. Otherwise it sends nothing. A second `hello` on the same socket moves
it to the new channel. A `hello` whose `channel` is not a string is dropped with
a warning.

When `major` is not the major version that the package writes, the server warns
at the REPL and sends the text all the same. The page then refuses the
descriptor in words, as it refuses such a file (§2.2). The two differ when the
environment holds another Redstone than the one the release was tested with
(§8.1), or when `bundle_dir` serves another build of the page.

### The descriptor

**The server sends a descriptor as its own text, wrapped in nothing** (I-085).
One message holds the whole text that `write_descriptor` would write (§7.2). The
page reads it as it reads a file (§2.2), and §5.14 says what it keeps of the
model before.

The page keeps the text that it received. While the model on the page is a
pushed one, the status bar offers a `Download` button, which saves that text
under the model's label, as `trial.json`. A model opened from a file has no such
button.

### A lost connection

A socket that closes after it was open means that the server went away. The page
keeps the model and tries again after 1 s, then after twice as long each time,
up to 30 s. When a server answers, the page greets again and takes the text it
is sent. A new Julia process on the same port can so take over the tabs of the
last one. Its first `inspect` can open one more tab, if no old tab has returned
by then.

There is no keepalive message. A tab that closes says so through its socket, and
the server forgets a tab when a send to it fails. No message carries a version
of the protocol, since one release holds both ends (§8.1).

### What the status bar says

The state of the connection stands at the right of the status bar (§5.1):

| state | text |
|---|---|
| not known yet, or the hosted copy | nothing |
| live, no descriptor received yet | "connected, waiting for `inspect`" |
| live | "connected" |
| lost | "disconnected, retrying" |

## 7.6 Opening a source location

The page names the methods that declare a component, each with its file and line
(§5.5). A reader who wants to change one needs it in an editor, which a page
cannot start. On a live page that shows a pushed model, a click on a location
sends a request:

```json
{"type": "open_location", "file": "/home/me/src/Plant.jl", "line": 12}
```

`file` and `line` are copied from an entry of `locations` in the descriptor's
`types` table (the core's §13.9). `line` is an integer.

The server opens the location only if the last descriptor pushed to the socket's
channel holds that very pair of file and line in its `types` table. The table
stands in the structure, which a deployment holds inside its build. The server
drops any other request with a warning at the REPL. That includes:

- a known file with another line;
- a request from a socket that has not sent `hello`;
- a request on a channel whose descriptor has no structure (§2.7).

So a page can open nothing that the user did not push. The server never answers
an `open_location`, and the page does not learn what came of it.

**Julia's own `edit` opens the file** (I-086). It takes the editor from
`JULIA_EDITOR`, `VISUAL` or `EDITOR`, as `@edit` does. The editor starts on the
machine that runs Julia. If it cannot start, the server warns at the REPL. An
editor that keeps `edit` waiting does not hold up the server.

The line is the one that the build saw. After an edit to the source it can be a
few lines off, until the next push.

## 7.7 Preferences

Some choices belong to a machine and not to a call. The package reads four
preferences:

| key | default | what it sets |
|---|---|---|
| `port` | `8601` | the port to try first (§7.3) |
| `open_browser` | `true` | whether a push to a channel with no tab opens one (§7.4) |
| `bundle_dir` | none | a folder with another build of the page, served in place of the release's |
| `extra_origins` | none | origins whose pages may open a socket besides the server's own (§7.8) |

```julia
using Preferences, RedstoneInspector
set_preferences!(RedstoneInspector, "open_browser" => false)
```

The server reads them when it starts, so a change made after the first `inspect`
waits for the next Julia session. The last two serve work on the page itself.
The files of `bundle_dir` are read from the disk on every request, so a reload
shows a new build. When the package finds no page to serve, `inspect` throws an
error that names `bundle_dir`.

## 7.8 What is not promised

A browser lets a page from any site open a socket to the machine it runs on.
Binding the loopback does not stop that, because the browser is on the machine
too. Such a page could read a pushed model and ask for the editor.

**The server accepts a socket only from its own pages** (I-087). A browser
states the site a page came from in the handshake's `Origin` header, which the
page's code cannot change. The server accepts these and refuses any other:

- `http://localhost:<port>` and `http://127.0.0.1:<port>`, with its own port;
- an origin that the preference `extra_origins` lists;
- a handshake with no `Origin`, which does not come from a browser.

Nothing else is protected. There is no TLS and no login. Any program on the
machine can connect, on a channel of its choice, and read what was pushed there.

# 8. Distribution

A user installs the inspector with Julia's package manager, or opens it on the
web with nothing installed. Both must get a page that fits the descriptors they
have. This chapter says what a release holds and what the hosted copy offers.
The steps of a release are in `rules/release_rules.md`.

## 8.1 One release

The page is built with tools that a Julia user does not have. The build must
reach them with the package, and it must be the build that belongs to it.

**The package and the page ship under one tag** (I-088). The package names its
page by a hash, and the package manager downloads that page on install and
checks it. A user needs neither Node nor npm. The two ends of the protocol
(§7.5) are therefore always of one release.

`Project.toml` states the version, and nothing else does. **A release happens
when a push to the main branch states a version that has no tag** (I-089). A run
started by hand on that branch follows the same rule. The checks run first, and
a failed one stops the release. The page has the version built in. The about
section of the help page shows it as "inspector", and beside it the major
version of the format that the page reads, as "format". That number comes from
the copy of the schema that the page was built with.

**The install line names the branch `release`** (I-090), which always stands at
the latest release:

```julia
Pkg.add(url = "https://github.com/e271828e/RedstoneInspector.jl", rev = "release")
```

A tag, as `rev = "vX.Y.Z"`, gives a fixed release. The main branch can be ahead
of the page it names.

Each release is tested against one revision of Redstone, which its
`Project.toml` names. An environment without Redstone gets that revision. An
environment that has one keeps it, and its format may then have another major
version than the page reads (§7.5).

## 8.2 The hosted copy

Someone who receives a descriptor may have no Julia. The hosted copy opens it at
<https://e271828e.github.io/RedstoneInspector.jl/>.

**The hosted copy and the live page are one build** (I-091). The page refers to
its files by relative paths, so it works at the root of the package's server and
in a folder of a web site. It learns where it runs from the socket alone (§7.5).

The hosted copy draws what the live page draws. It differs where a server would
have to answer:

| | live | hosted |
|---|---|---|
| dropped and picked files | yes | yes |
| pushes, and the `Download` button | yes | no |
| a click on a source location | opens the editor (§7.6) | copies the location |
| the state of the connection | in the status bar | not shown |
| the examples of §8.3 | no | yes |

A model opened on the hosted copy stays in the browser (§1.2). Only a release
updates the hosted copy, so its page is always a released one. It reads the one
major version of the format that the latest release reads.

## 8.3 The hosted examples

A new reader wants to see a drawing before installing anything, and the core's
tutorial shows its models as the inspector draws them. The hosted copy keeps
seven descriptors for links to open, as `?example=<name>` (§2.2):

| example | the model | its images |
|---|---|---|
| `longitudinal_deployment` | the tutorial's chapter 1 | `longitudinal.png` |
| `pitch_hold_deployment` | chapter 4 | `pitch_hold.png` |
| `autopilot_deployment` | chapter 5 | `hero.png`, and `cascade.png` of the level `cascade` |
| `piloted_deployment` | chapter 6 | `piloted.png` |
| `approach_deployment` | chapter 7 | `approach.png` |
| `flight_modes_deployment` | chapter 9 | `flight_modes.png` |
| `failure_cycle` | a build that fails on an algebraic loop | `diagnostics.png` |

Each image stands beside the page at `img/<image>`. The README shows `hero.png`,
`cascade.png` and `diagnostics.png`. The tutorial shows one image for each of
its chapters in the table, as the face of a link to the example, with
`cascade.png` for chapter 5. Each such model is the chapter's at its end.

The name of an example or an image does not change once the core's tutorial
cites it.

**A release deploys the page, the examples and the images together** (I-092).
The examples are written at the revision of Redstone that the release names, so
the page always reads their format. The images are drawn by the page that the
release ships. Both can lag behind the tutorial until a release takes a newer
Redstone.

An example's label is its link's name, with one exception.
`longitudinal_deployment` is labelled `Longitudinal`. Its root is a primitive,
and the label stands on its one block (§2.2). A reader who follows chapter 1 and
calls `inspect(deployment)` sees that same word.

# Appendix A. Glossary

The terms that this spec coins. The core's Appendix D holds the core's own.

**Alias.** The name of a `const` that stands for one parameterization of a type,
as `Or` does for a `Junction` at `|`. The file gives a component's where it has
one (the core's §13.9), and the display name and the icon follow it (§3.2,
§3.8).

**Badge.** A small rounded label that straddles the top or the bottom edge of a
block or a pin. There are six: the rate pill, the events pill, the order badge,
and the diagnostic's, the loop's and the route's (§3.12).

**Block.** A child of the open level drawn as one closed box. The page's own
text says "component" (§2.6).

**Breadcrumb.** The open level's path above the canvas, the root first under the
model's label, each part but the last a link (§5.3).

**Canvas.** The pane in the middle, which draws the open level (§3.1, §5.1).

**Capsule.** The rounded outline of a pin that is no root input (§3.4).

**Casing.** The highlight of a wire, a wider translucent band beneath it
(§3.14).

**Chain.** The `sample_times` entries that lead to a discrete primitive, from
the root down, its own last. The detail pane prints it under the timing table
(§4.5).

**Channel.** A name, the last descriptor pushed to it, and the browser tabs that
listen on it. The name `""` is the default channel (§7.4).

**Chart.** The timing tab's drawing of one hyperperiod, with a row for each
distinct `(D₀, Φ₀)` and a mark at each base tick where the row is due (§4.4).

**Clock.** The period and phase that a discrete component runs on. Two
components share a clock when their triples are equal (§4.1, §3.10).

**Control message.** A message of the protocol that is not a descriptor. It has
a `type`, which is `hello` or `open_location` (§7.5).

**Cursor.** What `h j k l` move in the focused pane. It is the selection on the
canvas and in the tree, and the focused stop in the detail pane and the drawer
(§6.1).

**Detail pane.** The pane at the right that explains the selected element, or
the open level when nothing is selected (§5.5).

**Dim.** To lower the opacity of whatever a search or a focus does not concern
(§3.14).

**Display name.** The second line of a block, the last part of the type's alias
or of the type. A library icon replaces it (§3.2).

**Drawer.** The pane under the canvas whose five tabs list the facts of the
whole model. Closed, it is the strip of its tabs with their counts (§5.8).

**Events pill.** The badge with a count of state events, on a block's top edge
at the right (§3.12).

**Example.** A descriptor that the hosted copy keeps beside the page and that a
link opens by its name (§2.2, §8.3).

**Extra.** A triple past the eighth of the palette's order. Its number names it
in the rate pill and the legend (§3.10).

**Family.** A group of keys with one meaning in every pane: the cursor, the
level, the view and go (§6.1).

**Filter.** The field of the diagnostics tab that keeps the rows holding its
text (§5.9). The search is another field and covers the model.

**Fit.** The view that shows the whole level as large as the canvas and the
legend allow (§3.15).

**Focus.** A route, a diagnostic or a legend line that the reader has singled
out, so that the canvas dims the rest (§3.14). Not to be confused with the
keyboard's focus (§6.4).

**Folder.** The members of a keyed container taken together, named by the
parent's path and the field. It is a row of the tree and a region on the canvas,
and no component has its path (§2.3).

**Forward, backward.** The direction of a wire in the drawing, from left to
right or from right to left (§3.1).

**Frame.** The grid that holds the tree, the canvas, the detail pane, the
drawer, the breadcrumb row and the status bar, with its splitters (§5.1).

**Halo.** The highlight of a shape, a soft wide outline just outside it (§3.14).

**Head list.** The lines of parameters that a deployment puts at the top of the
timing tab (§4.3) and of the events tab (§5.12).

**Help page.** The page's own manual, shown over the frame at the address
`#help` (§5.15).

**Hit.** A component or a face that the standing query matches (§5.7).

**Hold.** The time that `z` is kept down, while each key that it knows acts
under it (§6.3).

**Hosted copy.** The page on the web. It opens files and examples, and receives
no push (§8.2).

**Hyperperiod.** The span after which the pattern of ticks repeats, the least
common multiple of the `D₀` of the discrete primitives (§4.2).

**Kind phrase.** A face's kind marker in words, such as `vector 3 of float`
(§5.5).

**Label.** The name the page gives the whole model, from the header, the file's
name or the root's type (§2.2).

**Landing panel.** What stands in the frame's place before a model loads (§5.1).

**Legend.** The list of the clocks on the open level, in the lower left corner
of the canvas in rate mode (§3.11).

**Level.** An assembly seen from inside, which is what the canvas draws at a
time. It has a block for each child, a pin for each face of the assembly and the
wires the assembly declares (§2.6).

**Live page.** The page served by the package, with a socket to the Julia
process (§7.5).

**Loop's chain.** The declared wires that an algebraic loop runs over, on every
level that it crosses (§3.13).

**Open level.** The one level that the canvas draws, named by the page's address
(§5.3).

**Open square, filled square.** The square of a block's output that stage 1
computes, in the block or inside it, and that of any other face, pins included
(§3.3).

**Order badge.** The badge with a component's place in the execution order, on a
block's bottom edge at the left (§3.12, §5.11).

**Origin.** The face that a route was traced from (§5.13).

**Overlay.** The marks that the diagnostics draw over a level (§3.13).

**Page.** The part of the inspector that runs in a browser. It is live when the
package serves it, and the hosted copy when it comes from the web (§1.1).

**Palette's order.** The order of a model's triples, with those on `A₀` first
and the others by period. It assigns the colors (§3.10).

**Pin.** A face of the open level, drawn as a small node with one port (§3.4).
Not to be confused with a *pinned* face, which passes no derivative.

**Pinned mark.** The small diamond after the name of a primitive's pinned face
or of a pinned root input (§3.3, §3.4).

**Prefix.** `z` or `g`, a key that waits for a second one (§6.3). The search has
prefixes of another kind, such as `type:` (§5.7).

**Presumed.** Said of a feedthrough edge, since the build takes a stage 2 output
to depend on every input that its stage receives (§2.5, §5.11).

**Push.** One descriptor sent by `inspect` to every tab of a channel (§7.1). In
chapters 5 and 6 it is any model that replaces a loaded one, a file included
(§5.14).

**Query.** The text of the search field, which stands until it is cleared
(§5.7).

**Rate mode, tier mode.** The two ways to color a level, by clock or by tier
(§3.10).

**Rate pill.** The badge with an extra's number or an assembly's count of
clocks, on a block's top edge at the left (§3.12).

**Region.** The dashed outline around the children of a keyed container, with
the field's name as its caption (§3.7).

**Release.** One tag that holds the package and the page built for it (§8.1).

**Ring.** The outline that shows where the focus is (§6.4).

**Route.** The whole tree of one value, from its terminal producer to every
terminal consumer, with the wires crossed and their levels (§2.4).

**Section.** A collapsible part of the detail pane under a heading in capitals,
such as LOCATIONS (§5.5).

**Segment.** What is left of a component's path after its parent's, the name it
goes by on its level (§2.3).

**Selection.** The one element that the canvas highlights and the detail pane
explains (§5.4).

**Server.** The part of the package that serves the page and holds its sockets,
one for each Julia process (§7.3).

**Status bar.** The line under the drawer that says what is loaded and what
stands (§5.1).

**Stop.** A control that the cursor of the detail pane or the drawer can rest on
(§6.1).

**Swatch.** A small box of a rate's color, in the legend, the components' table
and the chart. In the chart it is a button (§4.4).

**Tag.** The pointed and filled pin of a root input (§3.4).

**Terminal producer, terminal consumer.** The two ends of a value's route. The
producer is a primitive output or a root input, and a consumer is a primitive
input or a root output (§2.4). The core's §13.7 uses "terminal" so without a
glossary entry.

**Timing table.** The detail pane's statement of one clock, with a row for each
of its four pairs (§4.5).

**Trace.** The action that starts a route or clears it (§5.13). It is not the
core's trace, which is the record of a session.

**Tree.** The outline of the model at the left, a row for each node and for each
folder (§5.2).

**Triple.** `(a, Dₐ, Φₐ)`, an anchor's number with a period and a phase in its
ticks. The palette gives each triple a color (§3.10).

**Trunk.** The shared part of the wires that leave one port, with a dot where
each branch leaves it (§3.5).

**Type label.** A port's type written at the start of its first wire (§3.6).

**View.** The part of a level that shows on the canvas, with its scale (§3.15).
