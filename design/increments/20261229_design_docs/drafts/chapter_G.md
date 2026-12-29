## 5.13 Face routes

A value often crosses several levels, and the canvas draws one of them. A
reader who asks where a value comes from, or where it goes, must be able to
follow it from level to level. The page lights the route of one face for that.
The route is the whole tree of the value, from its terminal producer to every
terminal consumer (§2.4).

**A route starts only when the reader asks for it** (I-explicit-route). It dims
the rest of the level (§3.14), which no plain selection should do. Three
controls start one:

- the button `Trace` in the detail pane of a wire, a pin or a port (§5.5);
- the entry `Trace` of the canvas's right-click menu;
- the key `t`, with a wire, a pin or a port selected (§6.2).

The right-click menu opens on a wire, a pin or a port square, and has that one
entry. It selects nothing. A press elsewhere, a turn of the wheel or Escape
closes it. Anywhere else on the canvas the browser's own menu opens.

The face traced is the route's origin. A pin and a port are their own origin,
and a wire's is the face that it leaves. Every face on a route has the same
route, so the origin changes only what the canvas marks (§3.14) and what the
status bar names. In the model of §5.2, let the filter be the only reader of
the plant's `h`. A trace of `plant/h` then reads

```
tracing plant/h: 1 consumer across 2 levels   [clear]
```

The consumer is `ctl/filters/h/u`, and the levels are those whose wires the
route crosses, the root and `ctl`. On a primitive root the line counts 0
consumers across 0 levels, since the route crosses no wire.

One route stands at a time. It stays while the reader selects other elements
and opens other levels, so that they can follow it. The badges that it leaves
on blocks and pins open the next level (§3.12), and the tree marks the levels
that it crosses (§5.2). A push can keep it too (§5.14).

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

**Each piece of state has one of three lifetimes** (I-three-lifetimes):

| lifetime | what it holds |
|---|---|
| the browser's, across reloads and models | the sizes of the tree, the detail pane and the drawer; the collapsed side panes; the color mode; the toggles `types` and `order` (§5.1) |
| the tab's, until a reload | the open level; each visited level's zoom and pan; the tree's expansion; the selection; the standing route; the search's text; the legend's focus; the drawer's tab and whether it is open; the diagnostics' filter; the sort of the timing tab; the open sections of the detail pane |
| one model's, until the next push | each visited level's layout; the focused diagnostic |

The first group is how a reader likes the page, and says nothing of a model.
The second is where they are in one, and a reload drops it. The open level
alone returns, since the address names it (§5.3).

### A push

A push here is any model that replaces a loaded one, from the live session or
from a file (§2.2). The page cannot tell a rebuild from another model, so both
follow the same rules. The page looks up each piece of the tab's state in the
new model by its name (§2.6), and drops what the model lacks (I-key-by-name).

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
| layouts | computed again, with no hint from the old ones (I-computed-layout) |

- A level that is gone falls to the nearest one above it. The status bar then
  says so, as in "`ctl/inner` is not in this model; showing `ctl`", or "showing
  the root", until another level opens or another push arrives. The level it
  falls to is fitted.
- **A level keeps its zoom and pan only while its blocks and pins are the
  same** (I-view-same-blocks). A change of wires, parameters or types keeps the
  view.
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

The diagram has a grammar of its own, and the page has many keys. A reader
needs both explained without leaving the model. The help page is part of the
bundle, so it always describes the page that shows it. It teaches how to read
the diagram and drive the page. What the inspector refuses to do is said in the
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
  core's library answers, the highlight to source and destination, and the
  Model Browser. It says that every assembly is virtual in Simulink's sense,
  and that the build rejects an algebraic loop and never solves it. The rest of
  the page keeps the core's terms (§1.3).
- Vimium is a browser extension that takes many of the page's keys. The section
  gives two patterns to exclude, `http://localhost:8601/*` for the live page
  and `https://e271828e.github.io/RedstoneInspector.jl/*` for the hosted copy.
  It names Vimium's insert mode as the other way.

In a narrow window the page's long addresses break, so it never scrolls
sideways.

### Opening and closing

The `help` link of the landing panel, the `?` at the right end of the status
bar and the key `?` open the page. **It shows over the frame or the landing
panel, which stay as they are beneath it** (I-help-over-frame). The tree's
scroll, the drawer's sort and the focus are there again when it closes. While
it shows, nothing beneath takes a key or a click. A model that arrives in the
meantime loads beneath, and the help page stays.

**The page has the address `#help` and an entry of its own in the browser's
history** (I-help-entry). Its button `back`, Escape, `?` and the browser's back
all close it, and the level's address returns. Forward opens it again. A page
loaded at `#help` shows it at once, over whatever loads beneath. The links to
its sections scroll and leave the address alone.

# 6. The keyboard

A reader can move through the whole model without the mouse. Only a wire, a
port square on the canvas and a line of the legend have no key that reaches
them. The keys follow Vim and the browser extension Vimium, whose users keep
their hands on the letters in the middle of the keyboard. This chapter says
what the keys act on, lists them, and rules how the focus moves. Its examples
use the model of §5.2.

## 6.1 Panes, cursors and stops

A key acts on one of the four panes of the frame, the tree, the canvas, the
detail pane or the drawer. At most one of the four holds the focus.
The search field belongs to the tree.

**The keys fall into families, and a family means the same in every pane**
(I-key-families):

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
browser's focus on a stop** (I-pane-cursor). A stop is a control that the
cursor can rest on. Moving to one changes nothing else on the page, and Enter
presses it.

| in | the stops are |
|---|---|
| the detail pane | the header's buttons, each section's heading, and in an open section the links and the rows that act when pressed |
| the drawer | the current tab's rows that act when pressed, the further controls on a row, and the button `by Δt` |

A row that does nothing is no stop, such as a parameter's, an event's in the
detail pane or a row of the timing table. In the drawer the tabs and the
diagnostics' filter are none. A component of the events tab is one stop with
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

In the drawer `j` and `k` walk the rows, and `h` and `l` the further controls
on one. Those are a diagnostic's link to its location, the links of a loop's
wires, and the swatches of a chart's row after its first. The first swatch
stands for the row.

## 6.2 The keys

This is the one list of the page's keys. The help page has a row for each of
its rows (§5.15).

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
| `/`, Cmd-K, Ctrl-K | focus the search, its text selected; `/` in the drawer goes to the filter where the tab shows one (§5.9) |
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
keys that scroll it. Every other key is the browser's there, Tab included.
Shift changes nothing on an arrow. Caps Lock changes no letter, and only Shift
makes `N` of `n`.

Shift-`h` stops at the first level that this page load showed, and Shift-`l` at
the last, so neither leaves the page.

**Each pane has one key, and Shift with it hides or shows the pane**
(I-pane-keys). `q`, `w`, `e` and `s` lie on the keyboard as the panes lie
on the screen. The canvas cannot be hidden, so Shift-`w` does nothing. **`<`
and `>` resize the pane that has the focus** (I-resize-keys). With the
canvas, a closed drawer or nothing focused the status bar says that there is
nothing to resize.

### The nearest block

The canvas's cursor starts from the selected block or pin, from the block of a
selected port, or from the block that a selected wire ends at. With none of
these on the open level, any of the four keys selects the level's first
element. That is its first input pin, where it has one.

**A key looks at the blocks and pins whose center lies past the far edge of the
one it starts from** (I-nearest). It takes the one with the least sum of two
distances, the gap between the facing edges and twice the offset between the
centers across the direction. The view then pans as little as brings it into
sight, at the same zoom.

### The rows of the tree

`j` and `k` select the next and the previous visible row, as a click on it
does, so the canvas shows its level (§5.2). `l` expands a collapsed row, and
steps from an expanded one to its first child. `h` collapses an expanded row,
and steps from any other to its parent's. With no row selected, `j` and `k`
take the first.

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

The view and go families take two keys. The first, `z` or `g`, is a prefix.
**It waits for its second key without a time limit, and the status bar shows it
while it waits** (I-prefix-waits), as `z …`. The second key runs the command
and ends the prefix. A second key that the prefix does not know is dropped with
it and does nothing else. Escape cancels a prefix. A number before a command
has no meaning, so `0` is always the fit.

While `z` is held down, each `h`, `j`, `k`, `l`, `i` and `o` acts under it, so
a reader can pan and zoom in one gesture. A key that it does not know is
dropped and the hold goes on. The hold ends when `z` is released. The browser
may never report that release, so three other things end the hold too:

- the window loses the focus;
- an Alt key is pressed;
- a key is pressed with Cmd or Ctrl.

A `z` that was tapped waits through the first two. A key with Cmd or Ctrl ends
any prefix. So do a refused file and the help page, as it opens or closes. On
the help page itself `g` is the only prefix, and the page covers the status bar
that would show it.

## 6.4 Focus

`h` moves the selection on the canvas and closes a section in the detail pane.
A reader must therefore see which pane has the focus, and must not lose it to
a change that they did not ask for.

**The tree, the detail pane and the drawer show a ring whenever they hold the
focus, and the canvas only when the keyboard gave it** (I-focus-ring). The ring
is 2 px wide, in the color of the highlight, just inside the pane's edge. The
canvas's keys do the same with nothing focused, so a click there needs no ring.
The first key after the click turns it on. A focused stop has a ring of its own
as well, by mouse or by key.

### What moves the focus

- A click in a pane focuses it. A click outside all four, as on the status
  bar or on the title of a side pane, clears the focus.
- A click on a stop puts the cursor there. A click elsewhere on a row puts it
  on the row's own stop. A click that ends a selection of text moves no cursor.
- `q`, `w`, `e` and `s` leave the cursor where it is when it already rests on a
  stop of that pane.
- A pane collapsed by its key, or a drawer closed by it, hands the focus it
  held to the canvas.
- Tab moves between the four panes and rests on no control inside one.
- The right-click menu takes the focus for its entry. Escape gives it back.
- The help page takes the focus, and gives it back to the same element when it
  closes.

A closed drawer can hold the focus, which Tab gives it. The cursor's keys do
nothing there.

### What keeps it

**The focus stays in its pane when the element that held it goes away**
(I-focus-stays). A push keeps it there too, whatever else it changes.

- A stop keeps the cursor when the pane shows another node, the open level or a
  new model, as long as the stop is still there. A reader on LOCATIONS can so
  step through a search's results with `n` and find each one's locations under
  the cursor.
- A stop that is gone leaves the cursor to the pane as a whole. The next `j`
  takes the first stop.

### Text fields and the browser's keys

A letter typed in the search field or in the diagnostics' filter is text. Of
the keys in §6.2, only Tab, Cmd-K, Ctrl-K, Cmd-O and Ctrl-O act there. The two
fields have a few keys of their own (§5.7, §5.9).

**Apart from Cmd-K, Cmd-O and their Ctrl forms, every key with Cmd or Ctrl
stays the browser's** (I-plain-keys). So does every key with Alt but Alt-Up and
Alt-Backspace, which go to the parent. The page takes Cmd-O on purpose, on the
landing panel and under the help page too. The browser would open the file in
place of the page.

Enter on a control that is no stop, such as a tab of the drawer, follows the
table and opens the selected assembly. With no assembly selected it presses the
control. Space is always the browser's, and presses a focused heading or
button.
