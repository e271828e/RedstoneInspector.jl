# Draft log entries of sections 5.7 to 5.12

### I-substring-search — Match a search as a plain substring over paths, types and face names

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

### I-results-in-place — List the results in the outline's place while the field has the focus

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

### I-drawer-tabs — Give each kind of model-wide fact a tab of the drawer

**Status.** ratified

**Position.** The drawer has five tabs, which are the diagnostics, the root
inputs, the timing, the execution order and the events. Each row selects the
element that it names and shows its level.

**Spec.** §5.8

**Rationale.** The tables are a second way to move through the model, and each
answers a question of its own.

**Rejected.**
- *One mixed list, as a log:* a reader has one question at a time, and the
  facts share no columns.
- *The events as a section at the end of the timing tab:* the timing tables hold
  discrete primitives, and events belong to continuous ones. A model with
  nothing discrete would have a timing tab that holds events alone.

### I-drawer-closed — Open the drawer by itself for a diagnostic alone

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

### I-whole-message — Show a diagnostic's message whole

**Status.** ratified

**Position.** A row of the diagnostics tab shows its message whole, with its
line breaks, whatever its length. The tab scrolls.

**Spec.** §5.9

**Rationale.** The core's message holds the remedy as well as the fault, and it
can hold a table.

**Rejected.**
- *The first line, with the rest behind a disclosure:* a control that no other
  row of the tab has.

### I-loop-links — Link each wire of a loop to the method that declares it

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
- *Superseded position — the first member's type location, as on any other
  row:* it led to the member's `u_types`, which says nothing of the loop.
- *Superseded position — each member with the verdict that its path is real or
  presumed:* the core passes no verdict on a loop (its D-493).

### I-pinning-consumers — Name the consumers that pin a root input, with the cause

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

### I-order-two-groups — List the execution order in two groups and number the second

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

### I-edges-in-order — List the presumed feedthrough edges in the order tab and not on the canvas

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

### I-event-rows — Give the events tab a row for each event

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

### I-event-parameters — Head the events tab with the parameters that the model's events use

**Status.** ratified

**Position.** On a deployment `firing_budget` heads the events tab when the
model has an event. The localization tolerance and `localization_budget` join it
when the model has a localized one.

**Spec.** §5.12

**Rationale.** The parameters read against the events. The condition is that of
I-head-list, which keeps a parameter that plays no part off the page.

**Rejected.**
- *A further line of the timing tab's head list, always shown:* it stands apart
  from the events, and on a model without events it governs nothing.
