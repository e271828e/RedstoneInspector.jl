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

**The inspector never writes model structure** (I-no-authoring). Julia source is
the only model, as the core's §8.1 has it. The page adds no component, moves no
wire and changes no parameter. Where a fact has a source location, the live page
opens it in the user's editor (§7.6), and the edit happens there.

The core never depends on the inspector. It renders the descriptor and leaves
the reading to others. A feature here that needs a new fact asks for a change to
the descriptor, which the core rules first.

The page uploads nothing. The browser reads a file in place, and the page says
so where it asks for one: "The file is read inside your browser and never
uploaded. The page loads nothing from any other site."

**Everything the page loads comes from the address that serves it**
(I-nothing-remote). Its code, its icon and the examples of §2.2 stand beside it,
so it works on a machine with no network. A link in the page can lead to another
site, but nothing is fetched from there until the reader follows it.

## 1.3 The page and the core

A reader moves between the page, the REPL and the core's documentation, and one
thing must have one name in all three.

**The page uses the core's terms and notation** (I-own-terms). It says assembly,
face and root input, and it writes a clock in the symbols of the core's §6.3
(§4.1). A child on the drawing is a component. Simulink's words stand only in
the help page's table, which maps each to the core's (§5.15).

The page shows the facts that `show` prints. The core rules that a descriptor
carries every such fact, or the facts from which a reader derives it exactly
(the core's D-467). It leaves out the build's list of activations, so the page
has none. The page drops more in two places:

- a deployment's `h_min` and `attempt_budget`, under an algorithm that does not
  propose its steps (§4.3);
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

The page reads one major version, 6. It follows the core's two rules for a
reader (the core's D-432):

- A file with a newer minor loads. The page ignores the fields it does not know
  and says so in the status bar, as "format 6.1, newer than this page's 6.0;
  unknown fields ignored".
- A file with any other major, older or newer, is refused. The page keeps no
  path for an older format.

**The page checks a file's header and never validates the file against the
schema** (I-header-check). The core's own tests hold its writer to the schema. A
file from another writer can therefore pass the header check and still break the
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
| has no version | "This file carries no format_version; this page reads format 6.0." |
| has another major | "This file is in descriptor format 5.0, which this page cannot read; it reads format 6.0." |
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

**The link names an example and never holds an address** (I-example-name). A
name is made of ASCII letters, digits, `_` and `-`, so none can reach another
folder or another site. The page refuses any other name without asking for it. A
name with no file gives the same refusal, such as
`This page serves no example named "nothing".`

**The page asks for the example at once and waits for nothing else**
(I-example-at-once). It does not yet know whether it is live, and a browser can
take a minute to say so. What comes back, the example or a refusal, shows on
arrival, unless a model already stands or another file was refused meanwhile. A
live page's server keeps no examples. The refusal is true there, and the next
push replaces it.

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

**The page keeps no list of the files it opened** (I-no-recent-files).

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
list** (I-key-by-name). The names carry the reader's state from one push to the
next (§5.14):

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
structure to draw", the tree is empty, and the detail pane reads "failure
descriptor, no structure". The drawer opens on the diagnostics, which are all
the file has to say. A click on a row focuses it and selects nothing, since
there is nothing to select.
