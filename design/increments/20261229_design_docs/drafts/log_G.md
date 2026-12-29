# Draft log entries of sections 5.13 to 5.15 and chapter 6

### I-explicit-route — Start a route by a trace alone, and draw all of it

**Status.** ratified

**Position.** A route starts by the button `Trace`, the right-click menu or the
key `t`, and never by a selection. It covers the value from its producer to
every consumer, whichever face was traced.

**Spec.** §5.13, §2.4

**Rationale.** A route dims the level, which must not happen on every click
near its edge. The route belongs to the value and not to the end that was
clicked.

**Rejected.**
- *Superseded position — a selected face of the root highlights its chain:* a
  click to read a face's type would dim the drawing.
- *Half a route, upstream or downstream by the side of the face:* it answers
  half of the question, and the other half needs another gesture.

### I-three-lifetimes — Keep the reader's place in memory and their preferences in the browser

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
- *The place in the model kept across a reload:* it brings a selection back
  into a descriptor that may have changed meanwhile, with no push to check it
  against.

### I-view-same-blocks — Keep a level's zoom and pan only while its blocks are the same

**Status.** ratified

**Position.** A push keeps the zoom and pan of a level whose set of blocks and
pins has not changed, and fits any other.

**Spec.** §5.14, §3.15

**Rationale.** A rebuild that changes a parameter leaves the drawing where it
was, so the reader's view still fits it. The session cannot tell a rebuild from
another model, and the set of blocks is the plainest sign.

**Rejected.**
- *Superseded position — the view of every level whose path survives:* every
  model has a root, so another model pushed over the first was drawn through
  its view, cut off until the reader fitted it.

### I-help-over-frame — Show the help page over the frame, which stays as it is

**Status.** ratified

**Position.** The help page covers the frame or the landing panel. What lies
beneath stays in place and takes no key and no click. The close gives the focus
back.

**Spec.** §5.15, §6.4

**Rationale.** A reader opens the page in the middle of something, to look up
one key or one mark.

**Rejected.**
- *Superseded position — the help page in the frame's place:* the panes were
  built anew at each close. The focus was gone, the tree's scroll was reset,
  and `j` moved the canvas's selection where it had moved the tree's.
- *A guided tour:* a second help page, and one that interrupts.

### I-help-entry — Give the help page an entry in the browser's history

**Status.** ratified

**Position.** The help page has the address `#help`, pushed over the open
level's. Each way of closing it goes back to that entry.

**Spec.** §5.15, §5.3

**Rationale.** The browser's back then closes the page, which is what a reader
tries first. The entry beneath keeps the level.

**Rejected.**
- *The hash of the level replaced by `#help`:* a reload would lose the level,
  and back would mean nothing on the help page.

### I-key-families — Group the keys in families that hold in every pane

**Status.** ratified

**Position.** `h j k l` move the cursor of the focused pane. The same keys
with Shift move between levels, after `z` they move the view, and `g` goes to
an end or to a tab. A family means the same everywhere.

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
- *A pan on each animation frame while a key is held:* it is smoother, and
  needs a second path beside the arrows.

### I-pane-cursor — Make the cursor of a pane the browser's focus on a control

**Status.** ratified

**Position.** In the detail pane and the drawer the cursor is the browser's
focus, resting on a control that acts when pressed. The stops of the detail
pane form an outline, which `l` enters and `h` leaves.

**Spec.** §6.1

**Rationale.** Real focus lets Enter and Space press the control with no code
of the page's. The outline follows the rule of the tree's rows, so one habit
serves both.

**Rejected.**
- *`j` and `k` on the headings alone:* the rows would be out of reach.
- *`h` on a row that closes its section at once:* a section is open or closed
  for every node, so one press too many on the way back from a row's links
  would close it everywhere.
- *Superseded position — every row of an open section as a stop:* a parameter's
  row does nothing when pressed, and `d` and `u` scroll past it.
- *The filter as the first stop of the diagnostics tab:* a held `k` would land
  in the field and type there.
- *Tab that enters a pane and rests on each of its controls:* its order would
  depend on what is shown.

### I-pane-keys — Give each pane one key, laid out as the screen is

**Status.** ratified

**Position.** `q`, `w`, `e` and `s` focus the tree, the canvas, the detail pane
and the drawer. With Shift, `q`, `e` and `s` hide or show the pane.

**Spec.** §6.2

**Rationale.** The four keys lie on the keyboard as the four panes lie on the
screen, under the left hand while the right one moves the cursor. One press
reaches a hidden pane too, since it shows first.

**Rejected.**
- *Superseded position — `q w e r`:* the user first chose the four keys in a
  row over the layout of the screen, and reversed the choice on reviewing the
  page.
- *`g` with `h j k l`:* two presses, and `gk` reads as "up" from the drawer
  alone.
- *`[` and `]` for the previous and the next pane:* many layouts, the Spanish
  one among them, reach the brackets only with Option or AltGr. Tab does the
  same.

### I-resize-keys — Resize the focused pane with `<` and `>`

**Status.** ratified

**Position.** `<` shrinks and `>` grows the focused tree, detail pane or open
drawer by a step, as a drag of its splitter does.

**Spec.** §6.2, §5.1

**Rationale.** A pane has one size to change, so two keys serve all three
panes.

**Rejected.**
- *A held `r` with `h j k l` that move the pane's edge:* half of the directions
  do nothing in each pane.
- *Splitters that take the focus:* Tab would have to reach them.

### I-nearest — Move to the nearest block by the gap between edges

**Status.** ratified

**Position.** A direction key looks at every block and pin whose center lies
past the far edge of the one it starts from. It takes the least sum of the gap
between the facing edges and twice the offset between the centers.

**Spec.** §6.2

**Rationale.** The gap is how far the eye travels to the next column. The
offset counts double, so that a tall block that barely reaches into the row
does not beat one that stands in it.

**Rejected.**
- *Superseded position — the least distance between centers within 90° of the
  direction:* it left out a neighbor in the next column that stood high or low.
  On one level `l` did nothing from one block, and from another it jumped past
  the next column. The new rule changed 7 of 27 moves on two levels, those two
  among them.

### I-prefix-waits — Let a prefix wait without a time limit, and show it

**Status.** ratified

**Position.** `z` and `g` wait for a second key until one comes, and the status
bar shows them. A key that the prefix does not know is dropped. There are no
counts.

- A held `z` acts on every key under it. Its release ends the hold. So does the
  window's loss of focus, an Alt key, or a key with Cmd or Ctrl.

**Spec.** §6.3

**Rationale.** Vim does the same with a key that it does not know. The bar
tells the reader why the next key will not do what it usually does. The three
other ends of a hold cover a release that the browser never reports. In Safari
on macOS none came while Cmd was down, and under Alt it came as another
character.

**Rejected.**
- *A prefix that the window's loss of focus drops, tapped or held:* a time
  limit of a kind.
- *A key with Cmd or Ctrl that spares a tapped prefix:* a `z` followed by a
  search would still be waiting after it.
- *A number before a command:* `0` is the fit.

### I-focus-ring — Ring the focused pane always, and the canvas for the keyboard alone

**Status.** ratified

**Position.** The tree, the detail pane and the drawer show the ring whenever
they hold the focus. The canvas shows it when the keyboard gave the focus or a
key followed the click. A focused stop shows it after a click too.

**Spec.** §6.4

**Rationale.** `h j k l` and the arrows change meaning with the focused pane,
so the reader must see which one it is. On the canvas they mean what they mean
with nothing focused, and a ring around it at each click says nothing.

**Rejected.**
- *Superseded position — the ring for the keyboard's focus alone, in every
  pane:* after a click in the tree nothing told the reader that `j` was now
  the tree's.

### I-focus-stays — Keep the focus in its pane when its element goes

**Status.** ratified

**Position.** A stop keeps the cursor for as long as the pane shows it, through
a new selection, another level and a push. When it goes, the pane keeps the
focus.

**Spec.** §6.4

**Rationale.** A browser gives the focus of a removed element to the page as a
whole. The next `j` would then move the canvas's selection, though the reader
is in the drawer.

**Rejected.**
- *Superseded position — a cursor lost between the pane of the open level and
  that of a block:* each step from level to level put the reader back at the
  top of the pane.

### I-plain-keys — Use plain letters, and leave Cmd and Ctrl to the browser

**Status.** ratified

**Position.** The page's keys are single letters or pairs. Of the keys with Cmd
or Ctrl it takes only Cmd-K and Cmd-O, with their Ctrl forms.

- Both act from a text field too. Cmd-O also acts on the landing panel and
  under the help page.

**Spec.** §6.4, §6.2

**Rationale.** Cmd-K reaches the search from everywhere, a text field included.
Cmd-O is taken on purpose, since the browser's own would open the file in place
of the page.

**Rejected.**
- *Shortcuts built on modifiers:* they collide with the browser's and with
  those of extensions such as Vimium.
- *Ctrl with `d` and `u`, as in Vim:* on Windows and Linux they are the
  browser's.
- *Superseded position — Cmd-K ignored in a text field:* it did nothing in the
  diagnostics' filter, where a reader expects the search from everywhere.
