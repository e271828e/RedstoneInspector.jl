## 5.7 Search

A reader often knows a component's name and not its level. The search field at
the top of the tree pane finds it anywhere in the model. The keys that reach the
field are in §6.2.

**A query matches as a plain substring, whatever the case**
(I-substring-search). It is no regular expression, and it ranks nothing. It
looks at the paths, at the types with their aliases and at the names of the
faces. Docstrings and parameters are not searched.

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

**The results take the outline's place while the field has the focus**
(I-results-in-place). When the focus leaves, the outline returns with its marks
and the query stands. For the query `h`, the example gives:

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
button, removes the query.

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
tab of its own** (I-drawer-tabs):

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

**The drawer opens by itself only when the model carries a diagnostic**
(I-drawer-closed), on that tab. A warning alone leaves it closed, and the count
shows it. A model that replaces another leaves the drawer as it stands, unless
the new one carries a diagnostic. A click on a diagnostic's badge opens it too
(§3.12).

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
message shows whole, with its line breaks** (I-whole-message), and the tab
scrolls.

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
whatever the case. The text survives a switch of tab and a push. With no row to
filter the field is absent, and the tab reads "No diagnostics or warnings." When
nothing matches it reads "No row matches the filter."

### A loop

An algebraic loop has no single place at fault. The reader must find the wire to
cut, and each wire is declared in some assembly's code. **A loop's row lists its
wires, each with the method that declares it** (I-loop-links).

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
**The tab marks the pinned input and names each consumer that pins it**
(I-pinning-consumers). The column `pinned` holds ◆, whose hover title gives the
causes. After each pinning consumer stands `pinned by tier`, when it is
discrete, or `pinned by declaration`. The file says which consumers pin (the
core's D-468).

The tab does not say whether an input can be seeded, which depends on its type
too. The help page states that rule (§5.15). A model without root inputs reads
"No root inputs."

## 5.11 The execution order

A reader asks whether one component's output is computed before another's, and
why. The core runs every stage 1 output in any order, then the stage 2 outputs
in one fixed order (the core's §5.3). **The tab lists the primitives in two
groups, and numbers only the second** (I-order-two-groups). The model of §2.3
reads:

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

**The feedthrough edges into a component stand under its stage 2 row**
(I-edges-in-order). They are the reasons for its position (§2.5). Each names the
output that must come first and the input that it feeds. Each says `presumed`,
since the build does not know which inputs an output reads. The hover title
explains this.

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
for each event, grouped by the primitive that declares it** (I-event-rows). With
the heater of §5.5 beside an illustrative `ball`:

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

**A parameter shows only when the model has an event that uses it**
(I-event-parameters). `firing_budget` needs an event of any kind. The tolerance
and `localization_budget` need a localized one. The tolerance goes by the name
that the deployment holds, `localization_reltol` as a fraction of the step's
length, or `localization_abstol` in seconds, as `5e-7 s`.

A model without events reads "No state events." and has no head list. A failure
has no events to list (§2.7).
