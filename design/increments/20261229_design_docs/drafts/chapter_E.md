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
the frame** (I-fixed-grid).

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
- the toggle `types`, which shows a type label on every wire (§3.6);
- the toggle `order`, which shows the execution-order badges (§5.11).

A browser new to the page starts in tier mode with both toggles off. The fit
button and the legend stay in the canvas's corners.

### The status bar

The status bar is one line. It says what is loaded and what stands. From the
left it holds:

- the kind of descriptor, `build`, `deployment` or `failure`;
- the size of the whole model, as `31 primitives, 9 assemblies, 121 wires`;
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
nothing else** (I-tree-rows). A folder is no node. Its row stands under the node
that holds the container and is named by the field. The elements of a
name-transparent container are rows of their parent, as `plant` and `ctl` are here. A
root input such as `r` has no row, since it is a face. The drawer lists the root
inputs (§5.10).

A node's row shows a dot, the node's segment and, in lighter text, its display
name (§3.2). The root's row shows the model's label alone. The dot has the
block's color in the canvas's color mode (§3.10).

### Selecting and opening

**A click on a row selects, and only a double-click opens a level**
(I-select-apart). A closed assembly can so be read in the detail pane without
being opened.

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
| dashed ring on the row's dot | a node that the search finds, or else one that the legend's focus lights | |
| number in a dashed pill | a collapsed row, for the nodes so marked beneath it | `3 marked beneath` |

The nodes that a diagnostic names are those of §3.13, a loop's members and the
levels its chain crosses among them. A folder's row carries the number alone.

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
pin's badge, back, forward and a double-click on the root's row.

A level opened for the first time is fitted to the canvas, and a level visited
before returns with its own zoom and pan (§3.15).

### The address and the history

The open level is the hash of the page's address. The level `ctl` reads
`#level=ctl`, a level `inner` in it would read `#level=ctl/inner`, and the root
has no hash. A link can so name a level, and a reload reopens it once the model
is loaded again. The file is never in the address, apart from the example of
§2.2. A hash that names no level of the model opens the root, and the hash is
dropped.

**Opening a level adds an entry to the browser's history, and a selection adds
none** (I-level-history). Back and forward move between levels. A selection that
shows another level, as a click on a tree row can, rewrites the hash of the
current entry.

A model opens at the root with nothing selected, unless the hash names another
level. A failure that carries a structure opens the same way, with the drawer on
its diagnostics (§5.8). What a push does to the open level is in §5.14.

## 5.4 Selection

The detail pane explains one thing, and the tree and the canvas must agree on
which. **One element at most is selected** (I-one-selection). It can be:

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
assembly** (I-level-in-pane). The words `open level` stand in its header, where
a closed assembly has the button `Open`. No level draws the root as a block, so
this is where its docstring and parameters show. Where the root is a primitive,
its level is the primitive itself, and its pane shows the primitive with the
same words.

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
that copies it. The root's segment is the model's label, and its path reads `/`.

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

**A section is open or closed for every node at once** (I-pane-sections). A
reader who compares the parameters of ten blocks opens the section once. A
reload restores the states in the column "at first" (§5.14).

A click on a location opens the file in the editor on a connected live tab
(§7.6). Elsewhere it copies the location as `file:line`.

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
- The stage column exists for a primitive alone. An output shows `1` or `2`. An
  input with a `NoFeedthrough` mark shows `no feedthrough`, and any other input
  shows nothing, since its feedthrough edges are presumed (§2.5).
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
it** (I-pinned-where-declared). Those are a primitive's own faces and the root
inputs (the core's D-468). A row marks a pinned one with ◆. An assembly's face
says nothing about pinning.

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

**A docstring can put text and links on the page, and nothing else**
(I-docstring-inert). A dropped file is untrusted, and a live page holds a
connection to the user's machine.

- Raw HTML shows as text.
- An image shows as its description, and is not loaded.
- A link works only when its address starts with `http://` or `https://`, and
  opens in a new tab. Any other shows as its text.

Docstrings in Julia also link by name, with Documenter's `@ref`. The page has no
such names. It turns a link into an address on the core's documentation site or
leaves its text. **The link's target decides which, together with the module of
the docstring's type** (I-ref-links):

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
