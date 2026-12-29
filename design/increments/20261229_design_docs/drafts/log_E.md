# Draft log entries of sections 5.1 to 5.6

### I-fixed-grid — Lay the panes out in a fixed grid

**Status.** ratified

**Position.** The tree, the canvas, the detail pane, the drawer and the status
bar stand in one fixed grid with draggable splitters. The side panes take the
full height, and the drawer takes the canvas's width.

**Spec.** §5.1

**Rationale.** The page has four panes, and a reader needs none of them
elsewhere. The grid is a few dozen lines. Each pane knows nothing of its place,
so a docking layout can host the same panes on the day that there is something
to dock.

**Rejected.**
- *A docking library now:* it carries its weight and its upgrades for as long as
  there is nothing to dock.
- *A drawer across the whole width:* it moves the tree's scroll region each time
  it opens.

### I-tree-rows — Give the tree rows for nodes and folders alone

**Status.** ratified

**Position.** The tree has a row for each node of the descriptor, and a folder
row for the field of each keyed container. No face has a row.

**Spec.** §5.2

**Rationale.** The tree is the descriptor's node list, so it costs nothing to
derive and always agrees with the canvas. A keyed container is a region on the
canvas and part of its elements' paths, so its folder is the one addition.

**Rejected.**
- *Root inputs as rows under the root:* they would read as components. The
  drawer's tab lists them.

### I-select-apart — Select with one click and open with two

**Status.** ratified

**Position.** A click on a tree row selects the node, and a double-click opens
an assembly as the level. The chevron expands the row and changes no level.

**Spec.** §5.2, §5.3

**Rationale.** A reader selects a closed assembly to read its facts, and that
must not take them to another level. A double-click then means the same on a row
as on a block.

**Rejected.**
- *A single click that opens an assembly, as Simulink's model browser does:* it
  forces the reader into every assembly whose facts they want.
- *Superseded position — a chevron that opens the level too:* no gesture would
  be left to read a subtree without leaving the open level.

**Divergence.** Simulink's model browser opens a subsystem on a single click.
The page selects it, because the detail pane explains a closed assembly.

### I-level-history — Give the browser's history an entry for an opened level and none for a selection

**Status.** ratified

**Position.** The open level is the hash of the address, and opening a level
adds a history entry. A selection adds none. One that shows another level
rewrites the current entry's hash.

**Spec.** §5.3

**Rationale.** Back and forward then move between levels, a reload reopens the
level, and a link can name it.

**Rejected.**
- *A history entry for each selection:* the back button becomes an undo of
  clicks.

### I-one-selection — Select one element at a time

**Status.** ratified

**Position.** At most one element is selected on the whole page, and the detail
pane follows the selection.

**Spec.** §5.4

**Rationale.** The pane explains one element. The tree, the canvas and the pane
agree on it, so one selection serves all three.

**Rejected.**
- *Multiple selection:* nothing on the page reads more than one element.
- *A pane that follows the pointer's hover:* it changes under the reader's eyes
  while they read.

### I-level-in-pane — Show the open level in the pane when nothing is selected

**Status.** ratified

**Position.** With nothing selected the detail pane shows the open level with
the facts and sections of a closed assembly. The words "open level" replace the
button `Open`, and a face row selects the level's own pin.

**Spec.** §5.5

**Rationale.** No level draws the root as a block. The root's docstring,
locations and parameters show here. The user asked why an assembly should read
differently from outside and from inside, and no reason was found.

**Rejected.**
- *An empty pane:* it teaches nothing.
- *Superseded position — a layout of the level's own, with its path, counts,
  faces and rate scopes:* the root's docstring was out of reach.
- *Superseded position — a line of counts above the assembly's facts:* the count
  of children showed twice.

### I-pane-sections — Keep one open state for each section over all nodes

**Status.** ratified

**Position.** The pane's texts and tables stand in seven collapsible sections. A
section is open or closed for every node at once, across selections, levels and
pushes, until a reload.

- SIGNATURE, DOCSTRING, LOCATIONS and TIMING start closed. EVENTS, PARAMETERS
  and FACES start open.

**Spec.** §5.5, §5.14

**Rationale.** A reader goes through many blocks with one question, so the
section that answers it stays open. The sections that start closed hold long
texts or facts that a reader looks up once.

**Rejected.**
- *Superseded position — a section that closes again at each selection:* the
  reader opens it anew for each block.
- *Superseded position — the timing table among the labelled facts:* its small
  label stood alone on a line above the table, and the table could not be
  closed.
- *Superseded position — the seconds pair in TIMING's heading:* the section
  remembers its state, so a reader who wants the pair keeps it open.

### I-pinned-where-declared — State pinning on a primitive's face and a root input alone

**Status.** ratified

**Position.** The pane says "pinned" or "not pinned" of a primitive's own face
and of a root input. It says nothing on an assembly's face.

**Spec.** §5.5

**Rationale.** A primitive declares the marker on its face, and the core
computes a root input's flag from its consumers (the core's D-468). An
assembly's face declares names alone. A flag read through the wires belongs to
another face.

**Rejected.**
- *Superseded position — an assembly's face with its terminal producer's flag:*
  a pin inside an assembly read "not pinned" for a flag that belonged to the
  root input, and the user found it confusing.
- *Superseded position — no flag on a root input:* the flag was false in every
  file until the core's D-468 corrected it.
- *Superseded position — the word "pin" or "port" at the head of the line of
  facts:* the header gives it, and "pin · pinned" sets two senses side by side.

### I-docstring-inert — Let a docstring put only text and web links on the page

**Status.** ratified

**Position.** The pane renders a docstring's Markdown. Raw HTML shows as text,
an image as its description, and a link whose address is not `http` or `https`
as its text.

**Spec.** §5.6

**Rationale.** A dropped file is untrusted input, and the live page holds a
socket to the user's machine. An image would also load from another site, which
the page promises not to do (§1.2).

**Rejected.**
- *Raw HTML inserted as the docstring has it:* a script in a file would run in
  the page.

### I-ref-links — Resolve an `@ref` link by its target

**Status.** ratified

**Position.** A link whose target stands under `Redstone.` goes to the core's
API page, in any type's docstring. A glossary target goes to the core's glossary
page, in the docstring of a type under `Redstone.` alone. Every other link shows
as its text.

- A bare link in the docstring of a type under `Redstone.` joins the type's
  module, until the core exports its names (the core's D-226).

**Spec.** §5.6

**Rationale.** The core's writer adds the target where the name resolves to an
exported binding (the core's D-467), so a rule on the target lets a user's
docstring reach the core's API page. A link still bare in a user's docstring did
not resolve. The core exports nothing yet, so all of its own links are bare, and
without the join each would be plain text. Eight of the library's 102 joined
links lead to no entry.

**Rejected.**
- *Joining every bare link to its type's module for good:* a link from
  `Redstone.Library` into `Redstone` names the wrong module.
- *Superseded position — every bare link as text at once:* it took the working
  links away with the dead ones, before the core could give any a target.
- *A bare link to the API page without an anchor:* a link turned into a search.
- *A glossary target linked from a user's docstring:* a user's `g-` name is not
  the core's.
