# The inspector's decisions

Each entry records a settled decision of `spec.md` and the alternatives that it
rejected, with the reasons. An entry states the current position. Its history is
in git. Entries follow the template of the core's
`Redstone.jl/design/rules/log_rules.md`, with identifiers `I-nnn` that are never
reused. The first 92 were written together on 2026-12-29, in the order of the
spec, from the design records that the spec replaced.

## Index

| ID | Title | Status |
|---|---|---|
| [I-001](#i-001--never-write-model-structure-from-the-page) | Never write model structure from the page | ratified |
| [I-002](#i-002--load-nothing-from-another-site) | Load nothing from another site | ratified |
| [I-003](#i-003--keep-the-cores-terms-in-the-interface) | Keep the core's terms in the interface | ratified |
| [I-004](#i-004--check-the-header-at-run-time-and-nothing-else) | Check the header at run time, and nothing else | ratified |
| [I-005](#i-005--let-a-link-name-an-example-never-an-address) | Let a link name an example, never an address | ratified |
| [I-006](#i-006--ask-for-the-example-without-waiting-for-the-socket) | Ask for the example without waiting for the socket | ratified |
| [I-007](#i-007--keep-no-list-of-recent-files) | Keep no list of recent files | ratified |
| [I-008](#i-008--name-every-element-by-path-and-face-never-by-its-index) | Name every element by path and face, never by its index | ratified |
| [I-009](#i-009--compute-every-layout-and-store-none) | Compute every layout and store none | ratified |
| [I-010](#i-010--break-a-feedback-loop-by-declaration-order-counting-pairs-of-blocks) | Break a feedback loop by declaration order, counting pairs of blocks | ratified |
| [I-011](#i-011--let-the-layout-order-the-blocks-of-a-column-to-save-crossings) | Let the layout order the blocks of a column to save crossings | ratified |
| [I-012](#i-012--write-face-names-inside-the-block) | Write face names inside the block | ratified |
| [I-013](#i-013--draw-the-open-levels-faces-as-pins) | Draw the open level's faces as pins | ratified |
| [I-014](#i-014--state-a-values-kind-by-the-wires-weight-and-pattern) | State a value's kind by the wire's weight and pattern | ratified |
| [I-015](#i-015--reserve-the-type-labels-room-in-every-layout) | Reserve the type labels' room in every layout | ratified |
| [I-016](#i-016--outline-a-keyed-container-and-leave-a-name-transparent-one-unmarked) | Outline a keyed container and leave a name-transparent one unmarked | ratified |
| [I-017](#i-017--draw-icons-for-the-library-alone-chosen-by-the-page) | Draw icons for the library alone, chosen by the page | ratified |
| [I-018](#i-018--use-the-systems-sans-serif-for-all-canvas-text) | Use the system's sans-serif for all canvas text | ratified |
| [I-019](#i-019--never-cut-a-name-that-the-author-chose) | Never cut a name that the author chose | ratified |
| [I-020](#i-020--drop-text-by-level-as-the-view-zooms-out) | Drop text by level as the view zooms out | ratified |
| [I-021](#i-021--color-a-discrete-primitive-by-its-triple) | Color a discrete primitive by its triple | ratified |
| [I-022](#i-022--give-a-closed-assembly-the-color-that-its-primitives-share) | Give a closed assembly the color that its primitives share | ratified |
| [I-023](#i-023--assign-the-colors-over-the-whole-model-from-the-build) | Assign the colors over the whole model, from the build | ratified |
| [I-024](#i-024--space-eight-hues-evenly-and-number-the-clocks-past-them) | Space eight hues evenly, and number the clocks past them | ratified |
| [I-025](#i-025--give-a-legend-line-the-clocks-pair-and-its-anchor) | Give a legend line the clock's pair and its anchor | ratified |
| [I-026](#i-026--give-each-badge-its-own-end-of-an-edge) | Give each badge its own end of an edge | ratified |
| [I-027](#i-027--count-the-state-events-in-a-pill-of-their-own-in-both-color-modes) | Count the state events in a pill of their own, in both color modes | ratified |
| [I-028](#i-028--let-only-a-badge-that-the-reader-turns-on-cover-another) | Let only a badge that the reader turns on cover another | ratified |
| [I-029](#i-029--draw-every-diagnostic-on-what-it-names-in-one-color-for-each-severity) | Draw every diagnostic on what it names, in one color for each severity | ratified |
| [I-030](#i-030--draw-a-loop-on-the-declared-wires-of-every-level-that-it-crosses) | Draw a loop on the declared wires of every level that it crosses | ratified |
| [I-031](#i-031--highlight-with-a-halo-or-a-casing-in-one-blue) | Highlight with a halo or a casing, in one blue | ratified |
| [I-032](#i-032--dim-for-one-focus-at-a-time) | Dim for one focus at a time | ratified |
| [I-033](#i-033--keep-the-legend-on-the-canvas-and-fit-the-drawing-beside-it) | Keep the legend on the canvas and fit the drawing beside it | ratified |
| [I-034](#i-034--name-every-timing-quantity-by-its-symbol) | Name every timing quantity by its symbol | ratified |
| [I-035](#i-035--derive-the-seconds-and-the-hyperperiod-in-the-page-as-exact-fractions) | Derive the seconds and the hyperperiod in the page, as exact fractions | ratified |
| [I-036](#i-036--let-a-deployment-add-columns-to-a-builds-tables) | Let a deployment add columns to a build's tables | ratified |
| [I-037](#i-037--show-an-adaptive-methods-parameters-only-where-the-method-uses-them) | Show an adaptive method's parameters only where the method uses them | ratified |
| [I-038](#i-038--give-the-grid-report-a-section-of-its-own-in-sentences) | Give the grid report a section of its own, in sentences | ratified |
| [I-039](#i-039--give-the-chart-a-row-for-each-distinct-pair-in-base-ticks) | Give the chart a row for each distinct pair in base ticks | ratified |
| [I-040](#i-040--draw-the-timeline-whole-or-omit-it-past-500-base-ticks) | Draw the timeline whole, or omit it past 500 base ticks | ratified |
| [I-041](#i-041--state-a-components-timing-in-the-pane-as-a-table-of-its-four-pairs) | State a component's timing in the pane as a table of its four pairs | ratified |
| [I-042](#i-042--show-no-clock-in-a-model-with-no-discrete-primitive) | Show no clock in a model with no discrete primitive | ratified |
| [I-043](#i-043--lay-the-panes-out-in-a-fixed-grid) | Lay the panes out in a fixed grid | ratified |
| [I-044](#i-044--give-the-tree-rows-for-nodes-and-folders-alone) | Give the tree rows for nodes and folders alone | ratified |
| [I-045](#i-045--select-with-one-click-and-open-with-two) | Select with one click and open with two | ratified |
| [I-046](#i-046--give-the-browsers-history-an-entry-for-an-opened-level-and-none-for-a-selection) | Give the browser's history an entry for an opened level and none for a selection | ratified |
| [I-047](#i-047--select-one-element-at-a-time) | Select one element at a time | ratified |
| [I-048](#i-048--show-the-open-level-in-the-pane-when-nothing-is-selected) | Show the open level in the pane when nothing is selected | ratified |
| [I-049](#i-049--keep-one-open-state-for-each-section-over-all-nodes) | Keep one open state for each section over all nodes | ratified |
| [I-050](#i-050--state-pinning-on-a-primitives-face-and-a-root-input-alone) | State pinning on a primitive's face and a root input alone | ratified |
| [I-051](#i-051--let-a-docstring-put-only-text-and-web-links-on-the-page) | Let a docstring put only text and web links on the page | ratified |
| [I-052](#i-052--resolve-an-ref-link-by-its-target) | Resolve an `@ref` link by its target | ratified |
| [I-053](#i-053--match-a-search-as-a-plain-substring-over-paths-types-and-face-names) | Match a search as a plain substring over paths, types and face names | ratified |
| [I-054](#i-054--list-the-results-in-the-outlines-place-while-the-field-has-the-focus) | List the results in the outline's place while the field has the focus | ratified |
| [I-055](#i-055--give-each-kind-of-model-wide-fact-a-tab-of-the-drawer) | Give each kind of model-wide fact a tab of the drawer | ratified |
| [I-056](#i-056--open-the-drawer-by-itself-for-a-diagnostic-alone) | Open the drawer by itself for a diagnostic alone | ratified |
| [I-057](#i-057--show-a-diagnostics-message-whole) | Show a diagnostic's message whole | ratified |
| [I-058](#i-058--link-each-wire-of-a-loop-to-the-method-that-declares-it) | Link each wire of a loop to the method that declares it | ratified |
| [I-059](#i-059--name-the-consumers-that-pin-a-root-input-with-the-cause) | Name the consumers that pin a root input, with the cause | ratified |
| [I-060](#i-060--list-the-execution-order-in-two-groups-and-number-the-second) | List the execution order in two groups and number the second | ratified |
| [I-061](#i-061--list-the-presumed-feedthrough-edges-in-the-order-tab-and-not-on-the-canvas) | List the presumed feedthrough edges in the order tab and not on the canvas | ratified |
| [I-062](#i-062--give-the-events-tab-a-row-for-each-event) | Give the events tab a row for each event | ratified |
| [I-063](#i-063--head-the-events-tab-with-the-parameters-that-the-models-events-use) | Head the events tab with the parameters that the model's events use | ratified |
| [I-064](#i-064--start-a-route-by-a-trace-alone-and-draw-all-of-it) | Start a route by a trace alone, and draw all of it | ratified |
| [I-065](#i-065--keep-the-readers-place-in-memory-and-their-preferences-in-the-browser) | Keep the reader's place in memory and their preferences in the browser | ratified |
| [I-066](#i-066--keep-a-levels-zoom-and-pan-only-while-its-blocks-are-the-same) | Keep a level's zoom and pan only while its blocks are the same | ratified |
| [I-067](#i-067--show-the-help-page-over-the-frame-which-stays-as-it-is) | Show the help page over the frame, which stays as it is | ratified |
| [I-068](#i-068--give-the-help-page-an-entry-in-the-browsers-history) | Give the help page an entry in the browser's history | ratified |
| [I-069](#i-069--group-the-keys-in-families-that-hold-in-every-pane) | Group the keys in families that hold in every pane | ratified |
| [I-070](#i-070--make-the-cursor-of-a-pane-the-browsers-focus-on-a-control) | Make the cursor of a pane the browser's focus on a control | ratified |
| [I-071](#i-071--give-each-pane-one-key-laid-out-as-the-screen-is) | Give each pane one key, laid out as the screen is | ratified |
| [I-072](#i-072--resize-the-focused-pane-with--and-) | Resize the focused pane with `<` and `>` | ratified |
| [I-073](#i-073--move-to-the-nearest-block-by-the-gap-between-edges) | Move to the nearest block by the gap between edges | ratified |
| [I-074](#i-074--let-a-prefix-wait-without-a-time-limit-and-show-it) | Let a prefix wait without a time limit, and show it | ratified |
| [I-075](#i-075--ring-the-focused-pane-always-and-the-canvas-for-the-keyboard-alone) | Ring the focused pane always, and the canvas for the keyboard alone | ratified |
| [I-076](#i-076--keep-the-focus-in-its-pane-when-its-element-goes) | Keep the focus in its pane when its element goes | ratified |
| [I-077](#i-077--use-plain-letters-and-leave-cmd-and-ctrl-to-the-browser) | Use plain letters, and leave Cmd and Ctrl to the browser | ratified |
| [I-078](#i-078--let-inspect-take-the-root-an-artifact-or-an-error) | Let `inspect` take the root, an artifact or an error | ratified |
| [I-079](#i-079--change-the-page-only-on-a-call) | Change the page only on a call | ratified |
| [I-080](#i-080--give-the-file-the-push-and-the-download-the-same-bytes) | Give the file, the push and the download the same bytes | ratified |
| [I-081](#i-081--listen-on-a-fixed-port-8601) | Listen on a fixed port, 8601 | ratified |
| [I-082](#i-082--bind-the-loopback-alone) | Bind the loopback alone | ratified |
| [I-083](#i-083--let-any-number-of-tabs-listen-on-a-channel) | Let any number of tabs listen on a channel | ratified |
| [I-084](#i-084--let-the-page-learn-where-it-runs-by-asking-for-a-socket) | Let the page learn where it runs by asking for a socket | ratified |
| [I-085](#i-085--send-a-descriptor-as-its-own-text) | Send a descriptor as its own text | ratified |
| [I-086](#i-086--open-a-location-with-julias-own-edit) | Open a location with Julia's own `edit` | ratified |
| [I-087](#i-087--accept-a-socket-only-from-the-servers-own-pages) | Accept a socket only from the server's own pages | ratified |
| [I-088](#i-088--ship-the-page-as-an-artifact-of-the-packages-own-release) | Ship the page as an artifact of the package's own release | ratified |
| [I-089](#i-089--release-when-projecttoml-states-an-untagged-version) | Release when `Project.toml` states an untagged version | ratified |
| [I-090](#i-090--install-from-a-branch-that-follows-the-releases) | Install from a branch that follows the releases | ratified |
| [I-091](#i-091--serve-one-build-at-both-addresses) | Serve one build at both addresses | ratified |
| [I-092](#i-092--deploy-the-examples-and-the-images-with-the-page) | Deploy the examples and the images with the page | ratified |
| [I-093](#i-093--draw-the-canvas-as-svg-of-the-pages-own) | Draw the canvas as SVG of the page's own | ratified |
| [I-094](#i-094--keep-the-readers-place-through-a-failure-without-a-structure) | Keep the reader's place through a failure without a structure | ratified |
| [I-095](#i-095--say-when-a-list-of-errors-stopped-at-the-first-and-never-that-one-is-complete) | Say when a list of errors stopped at the first, and never that one is complete | ratified |
| [I-096](#i-096--draw-an-assemblys-output-with-the-square-of-the-output-that-feeds-it) | Draw an assembly's output with the square of the output that feeds it | ratified |

### I-001 — Never write model structure from the page

**Status.** ratified

**Position.** The inspector never writes model structure. Julia source is the
only model.

**Spec.** §1.2

**Rationale.** The core's §8.1 makes a component ordinary Julia, declared by
methods. A second way to state a model is a second source of truth, which drifts
from the first.

**Rejected.**
- *One-way code generation, a diagram that emits Julia source:* the diagram and
  the source are then two models of one system, and the first edit to the source
  parts them.
- *Round-trip editing, a diagram that reads the source and writes it back:* the
  same two models, held together by a program that must edit the user's Julia.

### I-002 — Load nothing from another site

**Status.** ratified

**Position.** Everything the page loads comes from the address that serves it. A
link can lead to another site, and nothing is fetched from there until the
reader follows it.

**Spec.** §1.2, §5.6, §8.2

**Rationale.** The page then works on a machine with no network, and its privacy
statement holds by construction. A model can be confidential, and a request to
another site tells that site who reads one.

**Rejected.**
- *Libraries from a content delivery network:* the page would fail on an
  isolated machine.
- *An image that a docstring names on another site:* a dropped file would make
  the page send a request.

### I-003 — Keep the core's terms in the interface

**Status.** ratified

**Position.** The page uses the core's terms and notation everywhere. The help
page alone maps Simulink's words to them.

**Spec.** §1.3, §5.15

**Rationale.** The diagnostics, the core's spec and the descriptor all use the
core's terms, and a reader meets all of them beside the page.

**Rejected.**
- *Simulink's words in the interface, for users who come from it:* the page and
  a diagnostic would name one thing in two ways. The help page's table serves
  those users.
- *Superseded position — "block" and "leaf" in the page's text:* the core
  retired "block" (its D-453) and says "primitive" for a leaf. The page says
  "component" and "primitive".

### I-004 — Check the header at run time, and nothing else

**Status.** ratified

**Position.** The page checks that a file is JSON, that its major version is the
one it reads, and that the body its kind names is there with its list of
components. It never validates a file against the schema.

**Spec.** §2.1, §2.2

**Rationale.** A wrong file must fail in words, and this check is the cheapest
one that does it. The core rules that validation is a contract check of its own
tests and never a gate at run time (its D-432).

**Rejected.**
- *Validating against the schema on load:* the schema describes the writer's
  exact output and allows no other field, so it would refuse a newer minor,
  which a reader must accept.
- *Superseded position — a check for each section that an older core did not
  write:* it was needed while the format changed without a new version. Since
  version 2.0 the major refuses every older file first.

### I-005 — Let a link name an example, never an address

**Status.** ratified

**Position.** `?example=<name>` opens the file of that name in the examples
beside the page. A name is ASCII letters, digits, `_` and `-`. Any other is
refused with no request made.

**Spec.** §2.2, §8.3

**Rationale.** A new reader opens a drawing with one click and no file in hand.
The privacy statement holds by construction, since no name can reach another
site.

**Rejected.**
- *A parameter that holds an address:* it would load another site's file under
  the page's name.
- *An address that names a file on the reader's machine:* a page from the web
  cannot read one by its path.
- *A link to an example on the landing panel:* the page would name a file that
  the hosted copy alone has.

### I-006 — Ask for the example without waiting for the socket

**Status.** ratified

**Position.** The page asks for the example as soon as it loads. The example or
its refusal shows on arrival, unless a model stands or a file was refused
meanwhile.

**Spec.** §2.2

**Rationale.** A browser delays a socket to a host that has just refused one,
and Firefox by up to a minute. On a live page the refusal is true, and the next
push replaces it.

**Rejected.**
- *Superseded position — asking once the socket is refused, which tells the page
  that it is hosted:* in Firefox the hosted link showed the bare landing panel
  for 0.1 to 4.5 s over eight loads.
- *Superseded position — an example at once, and a refusal only once the page
  knows that it is hosted:* under the same delay a bad link showed nothing for
  up to 8.5 s.
- *A deadline on the socket:* a second clock beside the browser's.
- *Telling the hosted copy by its host name:* a forwarded port or another host
  of the same page breaks it.

### I-007 — Keep no list of recent files

**Status.** ratified

**Position.** The page keeps no list of the files it opened.

**Spec.** §2.2

**Rationale.** A page cannot open a file again from its path, so a list would
have to keep the files themselves.

**Rejected.**
- *A list of recent files on the landing panel:* it stores the models' contents
  in the browser.

### I-008 — Name every element by path and face, never by its index

**Status.** ratified

**Position.** The page names a level, a block, a folder, a pin, a port and a
wire by paths, sides and faces. A wire's name is the consumer it ends at.

**Spec.** §2.6, §5.14

**Rationale.** A push brings a file whose lists may have grown or moved. A path
and a face still point at the same thing, and a consumer has one producer. A
renamed component is a different one to the format, so losing the selection on
it is the honest outcome.

**Rejected.**
- *An index into the file's list:* one wire more in the source moves every index
  after it, and the selection lands on another wire.

### I-009 — Compute every layout and store none

**Status.** ratified

**Position.** The page lays out each level afresh with ELK, steered by
declaration order alone. No block moves by hand, no arrangement is saved, and a
push hands no earlier position to the layout.

**Spec.** §3.1

**Rationale.** A diagram that follows from the code alone is the same for every
reader, in a live session and on the hosted copy. ELK gives the same drawing for
the same level, so what a push leaves alone keeps its place without help.

**Rejected.**
- *An arrangement saved beside the code:* a second file to version, which drifts
  from the code and brings back the second source of truth that a page without
  editing avoids.
- *Superseded position — dragging a block until the page reloads:* ELK lays out
  a level in one pass and cannot keep a block where it was dropped. The wires of
  a dragged block went to a second router that did not see the other blocks, and
  they could not be dragged to repair the result. The user found that a drag
  rarely improved on the computed layout. `pending.md` holds the conditions for
  its return.
- *Superseded position — the previous positions as hints after a push:* ELK
  ignores them while declaration order steers it. With that steering off, it
  moves other blocks too.

### I-010 — Break a feedback loop by declaration order, counting pairs of blocks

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

### I-011 — Let the layout order the blocks of a column to save crossings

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

### I-012 — Write face names inside the block

**Status.** ratified

**Position.** A face's name stands inside its block, beside the face's square.

**Spec.** §3.3

**Rationale.** The block is complete on its own, and the layout sizes it from
its own text.

**Rejected.**
- *The names outside, beside the port, as Simulink writes them:* the block no
  longer holds its text, so its size would not reserve the names' room.

### I-013 — Draw the open level's faces as pins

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
- *The open level as one large box with its faces on the edge:* the box leaves
  the view on a pan or a zoom. A tall level spreads the faces along an edge
  where ELK cannot place them.
- *A root input told apart by a thicker stroke in an accent color:* it is lost
  when the drawing is small or the reader sees colors poorly. A shape and a fill
  are not.

### I-014 — State a value's kind by the wire's weight and pattern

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

### I-015 — Reserve the type labels' room in every layout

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

### I-016 — Outline a keyed container and leave a name-transparent one unmarked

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
- *An outline drawn around the children of a layout that does not know of it:*
  it would also hold blocks that belong elsewhere.

### I-017 — Draw icons for the library alone, chosen by the page

**Status.** ratified

**Position.** The page holds the icons of the core's library and picks one by a
component's alias, or by its type. The icon replaces the display name and
nothing else of the block. An `Fn` over a prefix operator or a function with a
name shows its call, as `-u` or `half(u)`, and any other shows `f(u)`. A
component of the user has none.

**Spec.** §3.8

**Rationale.** Six blocks of one example read "Junction" with only the
signature's `typeof(+)` to tell them apart. The alias tells them apart from a
field of the file, with no parsing of a printed type. The fixed box keeps a
library block and a user's block aligned on the same ports. A block that flips a
sign changes how a reader follows a loop, so it must not look like any other
function.

**Rejected.**
- *Icons supplied by the authors of components:* an icon would be data that the
  model does not carry.
- *A trait on the library's types that returns the name to display:* it makes a
  concern of the drawing part of the core's API. The alias gives the same result
  from facts that the core has.
- *Superseded position — `f(u)` for every `Fn`:* only the detail pane told a
  change of sign from any other function.
- *The function of an `Fn` as printed, whatever it is:* Julia makes up the name
  of an anonymous function, and `Fix2{typeof(==), FlightMode}(==, CASCADE)` is
  too long to read on a block.

### I-018 — Use the system's sans-serif for all canvas text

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

### I-019 — Never cut a name that the author chose

**Status.** ratified

**Position.** A segment, a key, a face's name, a region's caption and a pin's
name are drawn whole, and the block grows to hold them. A display name, a
`Constant`'s value and an `Fn`'s call can be cut.

**Spec.** §3.9

**Rationale.** The author's names are the text that the diagram exists to show.
A type's name is not, and the hover title and the detail pane have it whole.

**Rejected.**
- *Names cut so that all blocks have one size:* it loses the names to gain
  uniform boxes.

### I-020 — Drop text by level as the view zooms out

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

### I-021 — Color a discrete primitive by its triple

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

### I-022 — Give a closed assembly the color that its primitives share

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

### I-023 — Assign the colors over the whole model, from the build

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

### I-024 — Space eight hues evenly, and number the clocks past them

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

### I-025 — Give a legend line the clock's pair and its anchor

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

### I-026 — Give each badge its own end of an edge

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

### I-027 — Count the state events in a pill of their own, in both color modes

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

### I-028 — Let only a badge that the reader turns on cover another

**Status.** ratified

**Position.** A badge that shows whenever its fact exists never covers another
mark. One that the reader turns on keeps its place too, and may cover another.
It then draws on top.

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

### I-029 — Draw every diagnostic on what it names, in one color for each severity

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

### I-030 — Draw a loop on the declared wires of every level that it crosses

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

### I-031 — Highlight with a halo or a casing, in one blue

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

### I-032 — Dim for one focus at a time

**Status.** ratified

**Position.** A route, a focused diagnostic, a legend line and a search dim the
canvas one at a time, in that order of precedence. One that finds nothing on the
open level gives way there to the next that finds something, and the status bar
says so.

**Spec.** §3.14

**Rationale.** The route is the most deliberate of the four. The others still
stand, so clearing one brings the next back. Dimming works by opacity alone,
because a change of color would alter what the colors say. What a later one
finds is useful on a level that the first says nothing about.

**Rejected.**
- *The dims of two focuses together:* two opacities multiply to a third state
  that means nothing.
- *Superseded position — a focus with nothing on the level dims all of it:* the
  reader sees a faded drawing and no reason.
- *Superseded position — a search alone still dims a level without a hit:* the
  same faded drawing, and the status bar silent on it.
- *The next in the order waiting until the first is cleared, whatever the
  level:* the reader would have to clear a route that the level does not show.

### I-033 — Keep the legend on the canvas and fit the drawing beside it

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

### I-034 — Name every timing quantity by its symbol

**Status.** ratified

**Position.** The page names each timing quantity by the symbol that the core's
D-478 gives it, and by no word beside it.

- The rule covers the timing tab, the detail pane, the legend and their hover
  titles. The help page defines each symbol in words and states the law.
- The words "period" and "phase" stand only as the heads of the pane's timing
  table.
- An anchor reads `A₁ (key)`, and the base grid `A₀ (base)`.

**Spec.** §4.1, §4.5, §5.15

**Rationale.** The page once printed one quantity as "phase" in the legend and
as "offset" in the pane, while the core gave "phase" to another. One quantity
had two words, and each word had two quantities. With one set of symbols the
page and the REPL agree. The price is a clash with user names. A parameter named
`τ`, as `FirstOrderLag`'s, shows beside a timing `τ`, and the section that a
letter stands in tells them apart.

**Rejected.**
- *Symbols in the tables and words elsewhere:* the reader translates between the
  legend and the tab.
- *The page renaming alone, without the core:* the core's D-464 rejects it.
- *The grid report in `show`'s words:* it puts "offset" on the tab, and the
  symbols carry the same facts.
- *The bare index in the anchor's column:* the key tells the reader which entry
  declared the anchor.
- *Superseded position — the law's equations as a caption on the timing tab:*
  they repeated the help page.

### I-035 — Derive the seconds and the hyperperiod in the page, as exact fractions

**Status.** ratified

**Position.** The page computes a row's seconds, the pair in scope ticks and the
hyperperiod from the integers of the file, over integers of any size. It
multiplies no float.

**Spec.** §4.2

**Rationale.** Three ticks of `1//10` in floats read `0.30000000000000004`.
Coprime periods take the hyperperiod past `2^53`, where a JavaScript number
stops being exact. The least common multiple is one derivation over integers
that the file holds, and `show` computes it from the same rows. The counts in
base ticks come from the file, since a page that bound the schedule would hold a
second implementation of binding (the core's D-467).

**Rejected.**
- *The hyperperiod as a field of the format:* it would be the format's only
  number in a string.

### I-036 — Let a deployment add columns to a build's tables

**Status.** ratified

**Position.** The timing tab has the same tables for a build and for a
deployment. A deployment adds the columns `D₀` and `Φ₀`, and its seconds replace
the multiples of `Δt_base`.

**Spec.** §4.3

**Rationale.** The build's `2·Δt_base` and the deployment's `1/50 s` are one
cell before and after binding. That relation is what the notation exists to
show.

**Rejected.**
- *A separate table of the schedule's rows:* it parts the two halves of that
  relation, and the reader joins them by path.
- *A drawer tab for the deployment:* one more tab for the keyboard and the
  reader, over the same components.
- *A section in the root's pane:* the pane changes with the open level.

### I-037 — Show an adaptive method's parameters only where the method uses them

**Status.** ratified

**Position.** The timing tab's head list holds the algorithm with `h_max` on one
line and `Δt_base` on the next. `h_min`, `h_max_start` and `attempt_budget` join
the first line under an algorithm that proposes its steps, and no other.

**Spec.** §4.3

**Rationale.** A fixed-step method uses none of the three. The core's rule that
the descriptor carries what `show` prints (D-467) binds the file, which still
holds them. The base tick keeps a line of its own, so that a deployment that
binds none loses the line and nothing else.

**Rejected.**
- *Superseded position — all of them under every algorithm, as `show` prints them:* the
  reader takes a parameter that plays no part for one that does.
- *`Δt_base` in the chart's section:* a model with nothing discrete has no such
  section, and its deployment can still hold a base tick.
- *Superseded position — `h_max`, `Δt_base` and `h_min` on one line, and the
  algorithm with `attempt_budget` on the other:* it separates the method's
  quantities.

### I-038 — Give the grid report a section of its own, in sentences

**Status.** ratified

**Position.** The grid report stands under the heading "Base grid", after the
anchors. Each entry that refines the grid has a sentence, and an entry that does
not has none. The prime factors stand apart under their own label.

**Spec.** §4.3

**Rationale.** A reader looks here for the entry that forces a fine grid and for
what to declare instead. The factors must show on the page. The core's only
diagnostic with the report is a refusal, and a model that deploys raises none.

**Rejected.**
- *Superseded position — each entry's factor as `×6` beside its value in the
  anchors table:* the table did not say what the factor counts.
- *Superseded position — the report's lines directly under the anchors table:*
  with no heading, the prime rows read as part of the line above them.
- *The whole number that the base tick divides the coarsest one by, as
  `show(::Deployment)` prints it:* the two values give it.

### I-039 — Give the chart a row for each distinct pair in base ticks

**Status.** ratified

**Position.** A row of the hyperperiod chart is one distinct `(D₀, Φ₀)`, with a
swatch for each triple that lands on it and a count of its primitives.

- The rows run by `D₀` and then by `Φ₀`.
- A swatch is a button with the legend's focus. In tier mode it turns rate mode
  on first. The rest of the row takes no click.

**Spec.** §4.4

**Rationale.** The schedule answers what coincides with what. Two triples on
different anchors have different colors, and whether they tick together is the
deployment's fact. A row for each pair shows it directly. The components' table
keeps a row for each primitive, so nothing is lost.

**Rejected.**
- *A row for each component, as `show` prints:* the components' table has them,
  and many rows would be identical.
- *A row for each triple:* a model with ten anchors at one rate showed ten
  identical rows, where one row with ten swatches states the coincidence.
- *A swatch disabled in tier mode:* a control that does nothing, where the press
  can turn on the mode it needs.

### I-040 — Draw the timeline whole, or omit it past 500 base ticks

**Status.** ratified

**Position.** The chart draws one whole hyperperiod, or none of it. The limit is
500 base ticks. A tick gets at least 10 px, and a timeline that does not fit
scrolls the tab's body under the rows' labels.

**Spec.** §4.4

**Rationale.** One hyperperiod is the complete pattern. Rows at `D₀ = 7` and
`D₀ = 11` meet again only at tick 77, so a part of the timeline can hide the
coincidence that the chart is there to show. The core's `show` has the same rule
with a limit of 100, which is what a terminal holds. The page scrolls, so its
limit is higher. Ticks closer than 10 px do not read apart.

**Rejected.**
- *A window of the first ticks:* a sample, which the core's D-257 rejects for
  its own chart.
- *A scroller for the timeline alone:* the drawer's keys scroll the tab's body
  and would not reach it.
- *Superseded position — a limit of 1000 base ticks at 6 px each:* the user
  found the ticks too close to read and 1000 of them absurd.

### I-041 — State a component's timing in the pane as a table of its four pairs

**Status.** ratified

**Position.** The detail pane states the timing of a discrete primitive or a
rate scope as a table with a row for each pair, and no sentence. The chain of
`sample_times` entries stands under it.

- A component with an `Absolute` entry of its own has no scope row.

**Spec.** §4.5, §4.2

**Rationale.** The seconds row holds everything that a sentence would say, and
the column heads give the words. The scope row and the chain are what the author
wrote, so they link the pane to the source. The chain is needed beside the
table, since an explicit `Relative(1)` changes no value.

**Rejected.**
- *Superseded position — the rate as a phrase, "every 4th base tick, offset 1":*
  it gives one pair and hides the others in a hover title.
- *The phrase kept above the table:* the seconds row repeats it.
- *The scope pair inside a sentence:* the pair loses its place beside the other
  three.
- *Superseded position — a scope row that reads "opens `A₁` at the root" under
  an `Absolute` entry:* it filled two columns of numbers with words, and the
  anchor's name gives the same fact.

### I-042 — Show no clock in a model with no discrete primitive

**Status.** ratified

**Position.** In a model with no discrete primitive the timing tab holds one
sentence and no table, and no node's pane has the section TIMING. A deployment
keeps its head list. The rule reads the primitives and not `Δt_base`.

**Spec.** §4.6, §1.3

**Rationale.** With nothing discrete the loop reads no base tick, and a rate
scope times only the discrete components beneath it. The tables would say
nothing about the run. They are as idle in a build of continuous parts and in a
deployment of one that was given a base tick, so the missing base tick is the
wrong test. The core's D-496 took the same rule for `show(::Deployment)`.
`show(::Structure)` still prints the anchors and the scopes as declared.

**Rejected.**
- *The tables as they stand, with a dash under a scope's seconds:* rows about
  clocks that nothing runs on.
- *A scope's seconds as `2·Δt_base`:* a symbol whose value never comes.
- *The tables hidden only where the deployment has no `Δt_base`:* a given or
  derived base tick would bring the idle tables back.

### I-043 — Lay the panes out in a fixed grid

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

### I-044 — Give the tree rows for nodes and folders alone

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

### I-045 — Select with one click and open with two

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

### I-046 — Give the browser's history an entry for an opened level and none for a selection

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

### I-047 — Select one element at a time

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

### I-048 — Show the open level in the pane when nothing is selected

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

### I-049 — Keep one open state for each section over all nodes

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

### I-050 — State pinning on a primitive's face and a root input alone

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

### I-051 — Let a docstring put only text and web links on the page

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

### I-052 — Resolve an `@ref` link by its target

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

### I-053 — Match a search as a plain substring over paths, types and face names

**Status.** ratified

**Position.** A query is a list of terms, all of which must match, each as a
substring without regard to case. The search covers the whole model.

- A bare term matches a component's path or type, or a face's name. It does not
  match a face by its component's path.
- `path:`, `type:` and `face:` narrow a term to one field. A prefix that stands
  alone applies to the bare word after it.

**Spec.** §5.7

**Rationale.** The reader types a name that they know. The component is usually
on a level that they cannot see, so the search does not stop at the open one. A
face named `q` matches half of a model without a prefix. A bare term that
matched the component's path would list every face beneath `sensing`, while
`path:plant face:h` asks for one.

**Rejected.**
- *A fuzzy matcher:* it ranks guesses where the reader typed a name they know.
- *Searching the open level alone:* the component sought is usually elsewhere.
- *Superseded position — a prefix followed by a space as no term:* in
  `face: out` the word `out` stood as a bare term, and components whose path
  held it were listed among the faces.
- *A prefix that stands alone taking a prefixed word, as in `face: path:x`:* the
  nearer prefix is what the reader wrote against the word.

### I-054 — List the results in the outline's place while the field has the focus

**Status.** ratified

**Position.** The results stand in place of the tree's rows while the field has
the focus and a query stands. When the focus leaves, the outline returns with
the hits marked, and no row is hidden.

**Spec.** §5.7, §5.2

**Rationale.** The reader types, walks the list and picks a hit, and the tree
then shows where the others lie. The marks can be seen only when the outline is.

**Rejected.**
- *Superseded position — the results in place of the outline for as long as a
  query stands:* the marks on the tree's rows never showed.
- *A tree that hides the rows without a hit:* the outline says where a hit sits.

### I-055 — Give each kind of model-wide fact a tab of the drawer

**Status.** ratified

**Position.** The drawer has five tabs, which are the diagnostics, the root
inputs, the timing, the execution order and the events. Each row selects the
element that it names and shows its level.

**Spec.** §5.8

**Rationale.** The tables are a second way to move through the model, and each
answers a question of its own.

**Rejected.**
- *One mixed list, as a log:* a reader has one question at a time, and the facts
  share no columns.
- *The events as a section at the end of the timing tab:* the timing tables hold
  discrete primitives, and events belong to continuous ones. A model with
  nothing discrete would have a timing tab that holds events alone.

### I-056 — Open the drawer by itself for a diagnostic alone

**Status.** ratified

**Position.** A model opens with the drawer closed to its strip of tabs and
counts, unless it carries a diagnostic. A warning does not open it. A push
leaves the drawer as it stands, and opens it on the diagnostics when the new
model carries one.

**Spec.** §5.8, §5.14

**Rationale.** The drawer takes a quarter of the canvas's height, and most
sessions never open the tables. The counts stay readable on the strip.

**Rejected.**
- *The drawer open by default:* it takes the canvas's room for tables that few
  sessions read.

### I-057 — Show a diagnostic's message whole

**Status.** ratified

**Position.** A row of the diagnostics tab shows its message whole, with its
line breaks, whatever its length. The tab scrolls.

**Spec.** §5.9

**Rationale.** The core's message holds the remedy as well as the fault, and it
can hold a table.

**Rejected.**
- *The first line, with the rest behind a disclosure:* a control that no other
  row of the tab has.

### I-058 — Link each wire of a loop to the method that declares it

**Status.** ratified

**Position.** The row of an algebraic loop lists the loop's wires, each with the
declared wires behind it. A declared wire names the method and the assembly that
hold it, with a link to its location. An assembly of the core's own type has no
link. The row has no type location.

**Spec.** §5.9

**Rationale.** A reader breaks a loop at a wire or in a member's
`y_feedthrough`. The file locates the wiring methods and not that function. A
`Group`'s wiring methods are accessors in the core's source, which the reader
does not edit.

**Rejected.**
- *Superseded position — the first member's type location, as on any other row:*
  it led to the member's `u_types`, which says nothing of the loop.
- *Superseded position — each member with the verdict that its path is real or
  presumed:* the core passes no verdict on a loop (its D-493).

### I-059 — Name the consumers that pin a root input, with the cause

**Status.** ratified

**Position.** The root inputs tab marks a pinned input with ◆ and writes
`pinned by tier` or `pinned by declaration` after each consumer that pins it.
The page gives no verdict on whether an input can be seeded.

**Spec.** §5.10, §5.15

**Rationale.** The cause decides the remedy, and it belongs to a consumer and
not to the input. The words are those that the core's `show` prints. The core's
D-468 has the reasons for carrying the consumers in the file, and it rejects
both a verdict in the format and a pin that the page would derive.

**Rejected.**
- *The cause as a glyph with a hover title on each consumer:* the keyboard
  cannot reach a title.
- *Superseded position — no mark at all:* the flag was false in every file until
  the core's D-468 corrected it, and an empty column read as "not pinned".
- *The consumers as links:* the detail pane has them as links once the input is
  selected, and a table of buttons inside buttons reads badly.

### I-060 — List the execution order in two groups and number the second

**Status.** ratified

**Position.** The first group lists the primitives with stage 1 outputs, without
numbers. The second lists those with stage 2 outputs, numbered from 1 over the
whole model. The order badges carry the second group's numbers.

- A primitive with outputs in both stages stands in both groups, each time with
  that stage's outputs.

**Spec.** §5.11, §3.12

**Rationale.** The core runs stage 1 in any order and stage 2 in one order (the
core's §5.3), so a number on a stage 1 row orders nothing. The badge answers
whether this block runs before that one, and that question crosses levels.

**Rejected.**
- *Superseded position — the core's order numbered as one list, each row with
  the outputs of both stages:* a primitive with stage 1 outputs alone got a
  position that means nothing.
- *Badges numbered per level:* two blocks on different levels could not be
  compared.

### I-061 — List the presumed feedthrough edges in the order tab and not on the canvas

**Status.** ratified

**Position.** Each feedthrough edge stands under the stage 2 row of the
component that it enters, labelled `presumed`. The canvas does not draw it.

**Spec.** §5.11, §2.5

**Rationale.** An edge ends at an input, and the row of its component is where a
reader asks why that component runs so late. The edge is the build's
presumption, and it overstates what an output depends on, so it stands only
where the page can say so.

**Rejected.**
- *The edges drawn on the canvas:* it would show a presumption as a fact, in one
  more hue that the palette would have to avoid.

### I-062 — Give the events tab a row for each event

**Status.** ratified

**Position.** The events tab has a row for each event, grouped by primitive,
with the path on the group's first row alone. `localized` reads `yes` or `no`.
The fields that the guards receive show in the detail pane alone.

**Spec.** §5.12, §5.5

**Rationale.** A row for each event holds its number, its name and its policy in
columns. The number restarts in each group, which shows that a priority belongs
to one component.

**Rejected.**
- *A row for each component with its events in one cell, as `show` prints:* the
  cell grows long on a component with four events.
- *A mark for a localized event and an empty cell for another:* the page has no
  such mark elsewhere, and an empty cell reads as missing.
- *A mark on the tree's rows, or a search prefix, for events:* the tab finds
  every event.

### I-063 — Head the events tab with the parameters that the model's events use

**Status.** ratified

**Position.** On a deployment `firing_budget` heads the events tab when the
model has an event. The localization tolerance and `localization_budget` join it
when the model has a localized one.

**Spec.** §5.12

**Rationale.** The parameters read against the events. The condition is that of
I-037, which keeps a parameter that plays no part off the page.

**Rejected.**
- *A further line of the timing tab's head list, always shown:* it stands apart
  from the events, and on a model without events it governs nothing.

### I-064 — Start a route by a trace alone, and draw all of it

**Status.** ratified

**Position.** A route starts by the button `Trace`, the right-click menu or the
key `t`, and never by a selection. It covers the value from its producer to
every consumer, whichever face was traced.

**Spec.** §5.13, §2.4

**Rationale.** A route dims the level, which must not happen on every click near
its edge. The route belongs to the value and not to the end that was clicked.

**Rejected.**
- *Superseded position — a selected face of the root highlights its chain:* a
  click to read a face's type would dim the drawing.
- *Half a route, upstream or downstream by the side of the face:* it answers
  half of the question, and the other half needs another gesture.

### I-065 — Keep the reader's place in memory and their preferences in the browser

**Status.** ratified

**Position.** The browser stores the sizes, the collapsed panes, the color mode
and the two toggles. The tab holds the reader's place in the model until a
reload. A layout and the focused diagnostic last until the next push.

**Spec.** §5.14

**Rationale.** A push hands the page the old state and the new model together,
so each piece can be looked up in the model that it is about to show. A live
session is a loop of edits and pushes, and a return to the root at each would
make the page useless in it.

**Rejected.**
- *The place in the model kept across a reload:* it brings a selection back into
  a descriptor that may have changed meanwhile, with no push to check it
  against.

### I-066 — Keep a level's zoom and pan only while its blocks are the same

**Status.** ratified

**Position.** A push keeps the zoom and pan of a level whose set of blocks and
pins has not changed, and fits any other.

**Spec.** §5.14, §3.15

**Rationale.** A rebuild that changes a parameter leaves the drawing where it
was, so the reader's view still fits it. The session cannot tell a rebuild from
another model, and the set of blocks is the plainest sign.

**Rejected.**
- *Superseded position — the view of every level whose path survives:* every
  model has a root, so another model pushed over the first was drawn through its
  view, cut off until the reader fitted it.

### I-067 — Show the help page over the frame, which stays as it is

**Status.** ratified

**Position.** The help page covers the frame or the landing panel. What lies
beneath stays in place and takes no key and no click. The close gives the focus
back.

**Spec.** §5.15, §6.4

**Rationale.** A reader opens the page in the middle of something, to look up
one key or one mark.

**Rejected.**
- *Superseded position — the help page in the frame's place:* the panes were
  built anew at each close. The focus was gone, the tree's scroll was reset, and
  `j` moved the canvas's selection where it had moved the tree's.
- *A guided tour:* a second help page, and one that interrupts.

### I-068 — Give the help page an entry in the browser's history

**Status.** ratified

**Position.** The help page has the address `#help`, pushed over the open
level's. Each way of closing it goes back to that entry.

**Spec.** §5.15, §5.3

**Rationale.** The browser's back then closes the page, which is what a reader
tries first. The entry beneath keeps the level.

**Rejected.**
- *The hash of the level replaced by `#help`:* a reload would lose the level,
  and back would mean nothing on the help page.

### I-069 — Group the keys in families that hold in every pane

**Status.** ratified

**Position.** `h j k l` move the cursor of the focused pane. The same keys with
Shift move between levels, after `z` they move the view, and `g` goes to an end
or to a tab. A family means the same everywhere.

- On the canvas the arrows pan. In the other panes they do what `h j k l` do.
- `d` and `u` scroll or pan by half the pane's height.

**Spec.** §6.1, §6.2

**Rationale.** The selection is the cursor of the diagram, so `h j k l` move it
and the view follows, as in Vim, and panning comes second. The user wanted a
design that holds together more than a key for each request, with the hands on
the middle row. The arrows keep the view on familiar keys for everyone else.

**Rejected.**
- *Superseded position — `h j k l` that select on the canvas wherever the focus
  is:* a reader in the detail pane or the drawer moved a selection that they
  were not looking at.
- *Superseded position — `h j k l` that scroll the detail pane and the drawer:*
  neither had a cursor, so none of their controls could be reached by key.
- *Superseded position — Shift with `h j k l` to pan:* the levels need the keys
  more, and the arrows pan.
- *Shift with `h` and `l` for the drawer's tabs:* a row of the drawer can open
  another level while the focus stays there, and Shift-`h` must then go back.
- *`z` alone to center the selection, which was once the rule:* the view then
  has no family of keys on the middle row.
- *A pan on each animation frame while a key is held:* it is smoother, and needs
  a second path beside the arrows.

### I-070 — Make the cursor of a pane the browser's focus on a control

**Status.** ratified

**Position.** In the detail pane and the drawer the cursor is the browser's
focus, resting on a control that acts when pressed. The stops of the detail pane
form an outline, which `l` enters and `h` leaves.

**Spec.** §6.1

**Rationale.** Real focus lets Enter and Space press the control with no code of
the page's. The outline follows the rule of the tree's rows, so one habit serves
both.

**Rejected.**
- *`j` and `k` on the headings alone:* the rows would be out of reach.
- *`h` on a row that closes its section at once:* a section is open or closed
  for every node, so one press too many on the way back from a row's links would
  close it everywhere.
- *Superseded position — every row of an open section as a stop:* a parameter's
  row does nothing when pressed, and `d` and `u` scroll past it.
- *The filter as the first stop of the diagnostics tab:* a held `k` would land
  in the field and type there.
- *Tab that enters a pane and rests on each of its controls:* its order would
  depend on what is shown.

### I-071 — Give each pane one key, laid out as the screen is

**Status.** ratified

**Position.** `q`, `w`, `e` and `s` focus the tree, the canvas, the detail pane
and the drawer. With Shift, `q`, `e` and `s` hide or show the pane.

**Spec.** §6.2

**Rationale.** The four keys lie on the keyboard as the four panes lie on the
screen, under the left hand while the right one moves the cursor. One press
reaches a hidden pane too, since it shows first.

**Rejected.**
- *Superseded position — `q w e r`:* the user first chose the four keys in a row
  over the layout of the screen, and reversed the choice on reviewing the page.
- *`g` with `h j k l`:* two presses, and `gk` reads as "up" from the drawer
  alone.
- *`[` and `]` for the previous and the next pane:* many layouts, the Spanish
  one among them, reach the brackets only with Option or AltGr. Tab does the
  same.

### I-072 — Resize the focused pane with `<` and `>`

**Status.** ratified

**Position.** `<` shrinks and `>` grows the focused tree, detail pane or open
drawer by a step, as a drag of its splitter does.

**Spec.** §6.2, §5.1

**Rationale.** A pane has one size to change, so two keys serve all three panes.

**Rejected.**
- *A held `r` with `h j k l` that move the pane's edge:* half of the directions
  do nothing in each pane.
- *Splitters that take the focus:* Tab would have to reach them.

### I-073 — Move to the nearest block by the gap between edges

**Status.** ratified

**Position.** A direction key looks at every block and pin whose center lies
past the far edge of the one it starts from. It takes the least sum of the gap
between the facing edges and twice the offset between the centers.

**Spec.** §6.2

**Rationale.** The gap is how far the eye travels to the next column. The offset
counts double, so that a tall block that barely reaches into the row does not
beat one that stands in it.

**Rejected.**
- *Superseded position — the least distance between centers within 90° of the
  direction:* it left out a neighbor in the next column that stood high or low.
  On one level `l` did nothing from one block, and from another it jumped past
  the next column. The new rule changed 7 of 27 moves on two levels, those two
  among them.

### I-074 — Let a prefix wait without a time limit, and show it

**Status.** ratified

**Position.** `z` and `g` wait for a second key until one comes, and the status
bar shows them. A key that the prefix does not know is dropped. There are no
counts.

- A held `z` acts on every key under it. Its release ends the hold. So does the
  window's loss of focus, an Alt key, or a key with Cmd or Ctrl.

**Spec.** §6.3

**Rationale.** Vim does the same with a key that it does not know. The bar tells
the reader why the next key will not do what it usually does. The three other
ends of a hold cover a release that the browser never reports. In Safari on
macOS none came while Cmd was down, and under Alt it came as another character.

**Rejected.**
- *A prefix that the window's loss of focus drops, tapped or held:* a time limit
  of a kind.
- *A key with Cmd or Ctrl that spares a tapped prefix:* a `z` followed by a
  search would still be waiting after it.
- *A number before a command:* `0` is the fit.

### I-075 — Ring the focused pane always, and the canvas for the keyboard alone

**Status.** ratified

**Position.** The tree, the detail pane and the drawer show the ring whenever
they hold the focus. The canvas shows it when the keyboard gave the focus or a
key followed the click. A focused stop shows it after a click too.

**Spec.** §6.4

**Rationale.** `h j k l` and the arrows change meaning with the focused pane, so
the reader must see which one it is. On the canvas they mean what they mean with
nothing focused, and a ring around it at each click says nothing.

**Rejected.**
- *Superseded position — the ring for the keyboard's focus alone, in every
  pane:* after a click in the tree nothing told the reader that `j` was now the
  tree's.

### I-076 — Keep the focus in its pane when its element goes

**Status.** ratified

**Position.** A stop keeps the cursor for as long as the pane shows it, through
a new selection, another level and a push. When it goes, the pane keeps the
focus.

**Spec.** §6.4

**Rationale.** A browser gives the focus of a removed element to the page as a
whole. The next `j` would then move the canvas's selection, though the reader is
in the drawer.

**Rejected.**
- *Superseded position — a cursor lost between the pane of the open level and
  that of a block:* each step from level to level put the reader back at the top
  of the pane.

### I-077 — Use plain letters, and leave Cmd and Ctrl to the browser

**Status.** ratified

**Position.** The page's keys are single letters or pairs. Of the keys with Cmd
or Ctrl it takes only Cmd-K and Cmd-O, with their Ctrl forms.

- Both act from a text field too. Cmd-O also acts on the landing panel and under
  the help page.

**Spec.** §6.4, §6.2

**Rationale.** Cmd-K reaches the search from everywhere, a text field included.
Cmd-O is taken on purpose, since the browser's own would open the file in place
of the page.

**Rejected.**
- *Shortcuts built on modifiers:* they collide with the browser's and with those
  of extensions such as Vimium.
- *Ctrl with `d` and `u`, as in Vim:* on Windows and Linux they are the
  browser's.
- *Superseded position — Cmd-K ignored in a text field:* it did nothing in the
  diagnostics' filter, where a reader expects the search from everywhere.

### I-078 — Let `inspect` take the root, an artifact or an error

**Status.** ratified

**Position.** `inspect` takes a root component, a `Build`, a `Deployment`, a
`DiagnosticError` or an exception stack, and returns `nothing`. The root form
builds a `Build`, and rethrows after it has pushed a failure.

**Spec.** §7.1

**Rationale.** The root form serves the edit loop with one call for each
iteration. The artifact forms serve a user who already holds one, and the error
forms cost a method each. The rethrow keeps the REPL's report beside the drawing
and swallows nothing.

**Rejected.**
- *Artifacts only:* it puts a `try` block or `err` between the user and every
  failure.
- *The root only:* a user who holds a `Deployment` would have to build it again.
- *Deployment keywords on `inspect`:* they repeat the signature of `Deployment`.
- *Returning the artifact:* the REPL would print its whole `show` on every call.
- *Superseded position — four forms, with no exception stack:* the REPL's `err`
  holds a stack, so `inspect(err)` was a `MethodError`.

### I-079 — Change the page only on a call

**Status.** ratified

**Position.** The page's model changes when the user calls `inspect`, and never
because a source file or a build changed.

**Spec.** §7.1

**Rationale.** The live session serves a loop of editing and drawing, where one
call ends each round.

**Rejected.**
- *An update on every build:* it needs a callback hook in the core, which never
  depends on the inspector (§1.2).

### I-080 — Give the file, the push and the download the same bytes

**Status.** ratified

**Position.** One encoder writes a descriptor for a file and for a push, as
JSON.jl's text at two spaces of indentation with a newline at the end. The page
saves the text that it received.

- `name` stands right after `kind`, and only when one is given.
- The package validates nothing when it writes.

**Spec.** §7.2, §7.5

**Rationale.** The core's tests encode a descriptor with JSON.jl, parse the text
back and validate that. The same encoder gives the page's reader what those
tests checked. The page needs no writer of its own.

**Rejected.**
- *JSON3:* a second encoder, whose text for a `Float64` the core's tests never
  see.
- *A push without the indentation:* it loses the byte match and saves nothing on
  a connection inside one machine.
- *A download that the page writes anew:* JavaScript formats numbers in its own
  way, which breaks the byte match.

### I-081 — Listen on a fixed port, 8601

**Status.** ratified

**Position.** The server tries port 8601 and then the next nine. A keyword on
the call that starts it, or a preference, gives another first port. A keyword
that differs from the running port is a warning.

**Spec.** §7.3, §7.7

**Rationale.** With a fixed port a user excludes the page in Vimium once, a link
to a level is still good the next day, and the address can be typed from memory.

**Rejected.**
- *A free port chosen by the system:* it breaks those three conveniences, on an
  interface where they cost nothing.
- *A restart on the new port when the keyword differs:* it drops every connected
  tab.

### I-082 — Bind the loopback alone

**Status.** ratified

**Position.** The server binds `127.0.0.1` and no other address. A user reaches
it from another machine by forwarding the port over SSH.

**Spec.** §7.3, §7.8

**Rationale.** The address decides who can connect. A forwarded connection
arrives at the server's own loopback, so the server needs no second case for it.

**Rejected.**
- *Binding every address, `0.0.0.0`:* it gives the model and its source paths to
  anyone on the network, and macOS asks the user to allow it.

### I-083 — Let any number of tabs listen on a channel

**Status.** ratified

**Position.** Every tab that greets with a channel's name receives every push to
it. The server opens a tab in the default browser only when the channel has
none.

- The server stores a push before it sends it, and keeps it when a tab closes.
- The channel's name stands in the tab's address and nowhere else in the
  browser.

**Spec.** §7.4

**Rationale.** Several tabs on a channel cost nothing and serve a second
monitor. Storing first removes the race between the push and a browser that is
still starting. With the name in the address, a reload and a duplicated tab need
no rule.

**Rejected.**
- *Refusing a second tab on a name:* it needs a page that says "already open"
  and a rule for which tab is the real one.
- *Replacing the first tab with the second:* it leaves a dead page.
- *A choice of browser:* the system's default is the one that holds the user's
  Vimium exclusions.

### I-084 — Let the page learn where it runs by asking for a socket

**Status.** ratified

**Position.** The page always asks for a socket at the host that served it. An
accepted handshake makes it live, and a failed one makes it the hosted copy,
with no second try and no sign of a connection.

**Spec.** §7.5, §8.2

**Rationale.** One build runs in both places, and only the package's server can
answer the question. A browser can delay the failure, so nothing that the page
shows waits for it (§2.2).

**Rejected.**
- *A build flag or a mark in the address for the hosted copy:* a second build in
  all but name.

### I-085 — Send a descriptor as its own text

**Status.** ratified

**Position.** A descriptor crosses the socket as the text of a descriptor file,
with nothing around it. A `format_version` at the top tells it from a control
message, which has a `type`.

**Spec.** §7.5

**Rationale.** The page keeps the text for the download and gives it to the
reader that a dropped file goes through. The schema allows no field that it does
not name, so a descriptor never has a `type` at its top.

**Rejected.**
- *The descriptor inside a control message:* it is then either a string encoded
  twice, or an object that the page must write anew for the download.
- *A control message that announces the descriptor after it:* it ties two
  messages together.

### I-086 — Open a location with Julia's own `edit`

**Status.** ratified

**Position.** The server opens a location with `InteractiveUtils.edit`. The
package has no preference for an editor and no code for any one of them.

**Spec.** §7.6

**Rationale.** `edit` is the function behind `@edit`. It reads `JULIA_EDITOR`,
`VISUAL` and `EDITOR`, and knows how the common editors take a line number.

**Rejected.**
- *An editor command in a preference:* it repeats Julia's convention.

### I-087 — Accept a socket only from the server's own pages

**Status.** ratified

**Position.** The server accepts a handshake whose `Origin` is its own address
or one that the preference `extra_origins` lists, and one that has no `Origin`.
It refuses any other with the status `403`.

**Spec.** §7.8, §7.7

**Rationale.** A browser lets any site open a socket to the machine it runs on,
so binding the loopback does not keep other sites out. `Origin` is the one
header that a page's code cannot change. The preference admits a development
server's page, and only where a developer lists it.

**Rejected.**
- *A secret token in the address, as Jupyter and Pluto have:* it costs every
  convenience of the fixed port.
- *A development server that rewrites `Origin` to the server's own:* it needs no
  preference, but it lets in any page that can reach the development server.
- *Superseded position — the server's own address alone:* the live page could
  not run under the development server with its instant updates.

### I-088 — Ship the page as an artifact of the package's own release

**Status.** ratified

**Position.** One tag holds the package and the page. The package names the
page's tarball by its hashes, and Julia's package manager downloads it on
install. The version stands in `Project.toml` and nowhere else.

**Spec.** §8.1

**Rationale.** The tag names one commit, that commit names one tarball, and the
tarball's page shows that version. The match holds by construction, so the
protocol needs no version of its own.

**Rejected.**
- *The built page committed to the repository, as Pluto has it:* a minified
  build in every commit that changes the page, and a check that the build
  matches its sources.
- *A version in the page's own package file:* a second statement to keep in step
  by hand.

### I-089 — Release when `Project.toml` states an untagged version

**Status.** ratified

**Position.** A push to the main branch releases when the version it states has
no tag. The release takes the build that the checks ran on, writes the hashes
into the package and makes the tag itself.

- A run whose commit is no longer the branch's last releases nothing.

**Spec.** §8.1

**Rationale.** The hashes exist only after the build, and the tagged commit must
already hold them. So whatever makes the build must also make the tag. The
version is stated once, and the commit under the tag is one that was checked,
plus one generated file.

**Rejected.**
- *A release that starts from a pushed tag:* the tagged commit cannot hold the
  hashes of a build made after it.
- *A manual dispatch:* a click that no history records and that can be forgotten
  after a new version. One that takes the version as input states it twice.
- *Building the page again for the release:* the released build could differ
  from the one that the checks ran on.
- *Moving the generated commit onto a branch that has advanced:* it tags code
  that no check ran on.

### I-090 — Install from a branch that follows the releases

**Status.** ratified

**Position.** The install line names the branch `release`, which each release
moves to its own commit. The branch goes when the package is registered.

**Spec.** §8.1

**Rationale.** The line is always right and is never edited, in the README and
in the core's tutorial. `Pkg.update()` follows the branch.

**Rejected.**
- *The tag in the line:* it states the version a second time, in two
  repositories.
- *No revision in the line:* it installs the main branch's Julia code with the
  last release's page, and the two can disagree.

### I-091 — Serve one build at both addresses

**Status.** ratified

**Position.** The hosted copy is the released page, file for file. The page
refers to its own files by relative paths.

**Spec.** §8.2

**Rationale.** The hosted copy stands in a folder of its site, and the live page
at the root of its server. A relative path is right in both.

**Rejected.**
- *One build for each address:* a second build to test and to release, for a
  difference of one prefix.

### I-092 — Deploy the examples and the images with the page

**Status.** ratified

**Position.** Each release deploys the page, the hosted examples and the images
together. The links to them name the hosted copy.

**Spec.** §8.3

**Rationale.** An example's format is then always the one that the page reads,
and an image always shows the page that the link opens. No image is committed.

**Rejected.**
- *A link to an example on the main branch:* a newer Redstone can move the file
  to a format that the hosted page does not read yet.
- *A link to an example at a tag:* the README would have to state the version.
- *Images committed to the repository:* binaries in the history at every redraw,
  and a step to remember.
- *An automatic commit of the images on each push:* the same binaries, without
  the step.

### I-093 — Draw the canvas as SVG of the page's own

**Status.** ratified

**Position.** The page draws the canvas as SVG with code of its own. No diagram
library stands between ELK's layout and the drawing.

**Spec.** §3.1

**Rationale.** ELK places the ports and routes the wires, and the page draws its
output as it is. A prototype compared the two ways over the same layouts,
`design/prototypes/render_spike/report.md`. What a library gives for free, such
as zoom, pan and selection, is small to write.

**Rejected.**
- *Svelte Flow:* it measures its handles from the page and computes the ends of
  the wires itself, so its drawing and ELK's have to be reconciled. On a level
  of 150 blocks its first render took 50 ms, against 18 ms. It weighs 157 kB,
  against 3.2 kB, and its next major version was in prerelease.

### I-094 — Keep the reader's place through a failure without a structure

**Status.** ratified

**Position.** A push of a failure without a structure hides the open level, the
views, the expansion, the selection, the route and the legend's focus, and drops
none of them. The next model with a structure is compared with the last one that
had one. The address stands meanwhile.

**Spec.** §5.14, §2.7, §5.3

**Rationale.** The push that corrects a mistake in the wiring brings back nearly
the same model. The failure has no levels, so it cannot say that the open one is
gone.

**Rejected.**
- *Superseded position — the next model opens at the root:* each mistake in the
  wiring threw the reader back to the root, which §5.14 exists to prevent.
- *The last diagram left on the screen, grayed:* it shows a model that is no
  longer the reader's code.

### I-095 — Say when a list of errors stopped at the first, and never that one is complete

**Status.** ratified

**Position.** Over a failure whose policy is `fail-fast`, the diagnostics tab
says that the first error stopped the checks, so there may be others. Over a
`collected` one it says nothing.

**Spec.** §5.9

**Rationale.** A reader who sees one error may take it for the only one. The
sentence names the checks and not the build, because a call on a built model,
such as `step!`, can raise such an error too.

**Rejected.**
- *A line for `collected` that calls the list complete:* it would be false. The
  steps after the one that failed do not run, and some failures stop the other
  checks of their own step.

### I-096 — Draw an assembly's output with the square of the output that feeds it

**Status.** ratified

**Position.** An output of a closed assembly has an open square where a stage 1
output of a primitive inside feeds it, and a filled one elsewhere. The detail
pane gives it the same stage. A pin's square is always filled.

**Spec.** §3.3, §5.5

**Rationale.** A filled square says that the output may depend on the inputs. An
open one on a feedback loop shows why the loop is legal, and the loop is as
legal when the output lies inside a closed assembly.

**Rejected.**
- *Superseded position — every output of an assembly is filled:* it said of a
  stage 1 output that it may depend on the inputs.
