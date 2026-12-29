# Findings of the cold review, second part

Stage 6 of `notes_design_docs.md`, on the branch `design-docs` at `2d0aa74`. It
takes what the "Coverage" of `review_findings.md` left. The weights are wrong,
lost, unclear and minor. No test, Julia or Node ran, so each finding rests on
reading. Paths of the code are under `frontend/` unless they start with `src/`
and name a `.jl`.

## Findings

### G1 — Tab passes over a collapsed pane

- **Weight:** lost, small.
- **New file:** `design/spec.md` 6.2, the row "Tab, Shift-Tab", "focus the next or
  the previous pane, in the order tree, canvas, detail pane, drawer, and around",
  and 6.4, "Tab moves between the four panes".
- **Old source:** `MAP.md`, "The keyboard", the same row: "the next or previous
  region root **present**".
- **Evidence:** a collapsed side pane is not in the page, `src/App.svelte:304-311`
  (`cycle`) and `src/frame/Frame.svelte:62-66`. `e2e/frame.spec.ts` pins it in the
  test of Shift-`q` and Shift-`e`, where one Tab with both side panes collapsed
  lands on the canvas. A closed drawer does take the focus, as 6.4 says, so a
  reader cannot infer which of the two happens to a collapsed pane.
- **Proposed:** in 6.4, "Tab moves between the four panes, passes over a collapsed
  one, and rests on no control inside a pane."

### G2 — a push of a failure without a structure loses the reader's place

- **Weight:** unclear.
- **New file:** `design/spec.md` 5.14, "A push", whose table reads as if a level
  could be missing only because its path is gone. 2.7, "Without a structure", says
  nothing of what a push drops.
- **Old source:** `MAP.md`, "Stores": "A model without a tree rekeys to the root,
  everything dropped but the query."
- **Evidence:** `src/lib/rekey.ts:79-84` and `src/state/session.svelte.ts:158-170`.
  The open level falls to the root with the note "`ctl` is not in this model;
  showing the root", and the views, the expansion, the selection, the route and
  the legend's focus go. In a live session this is the push of a wiring mistake,
  and the push that corrects it opens at the root. The section's first paragraph
  says "The page must not throw them back to the root each time". No claims table
  has the rule.
- **Proposed:** a bullet after the table: "A failure without a structure (§2.7) has
  no levels and no elements. A push of one keeps the search's text, the filter, the
  sort and the sections, and the next model opens at the root." The user may prefer
  to list it with the page's faults.

### G3 — the root's row reads "beneath" for a loop that crosses the root level

- **Weight:** wrong, small.
- **New file:** `design/spec.md` 5.2, "Marks": "The nodes that a diagnostic names
  are those of §3.13, a loop's members and the levels its chain crosses among them."
  A loop at the top crosses the root level, so by this text the root's mark reads
  `1 error`.
- **Evidence:** `src/lib/diagnostics.ts:213-232` (`treeMarks`), "each level its chain
  touches but the root". `e2e/overlay.spec.ts`, the test "failure_nested: plant and
  the root's two hops", pins `1 error` on `ctl` and `1 error, beneath` on the root.
- **Proposed:** "…and the levels its chain crosses, but for the root, whose mark says
  `beneath`."

### G4 — the toggle `types` does not label every wire

- **Weight:** wrong, small.
- **New file:** `design/spec.md` 5.1, "The breadcrumb row": "the toggle `types`,
  which shows a type label on every wire (§3.6)". 3.6 says "Each port that feeds a
  wire on the level has one label … A port that feeds four wires still has one."
- **Evidence:** 3.6 and I-015 agree with `MAP.md`, "The canvas", "ELK edge labels on
  each port's first wire". The text of 5.1 echoes the control's hover title, "Show
  the type of every wire".
- **Proposed:** "the toggle `types`, which shows the type labels (§3.6)".

### G5 — the opening of chapter 6 leaves out a control with no key

- **Weight:** wrong, small.
- **New file:** `design/spec.md` 6, first paragraph: "Only a wire, a port square on
  the canvas and a line of the legend have no key that reaches them."
- **Evidence:** Tab is taken for the four panes whenever a model stands,
  `src/App.svelte:304-311` (`cycle`) with the Tab branch of `onkeydown`, and no row
  of 6.2 presses the status bar's `Download` button (7.5). In the other direction,
  `n` does select a port square when the hit is a face, as
  `e2e/search.spec.ts:186` pins, and a face's row in the detail pane does too.
- **Proposed:** "Only three things on the canvas have no key of their own, a wire, a
  port square and a line of the legend. A port is also selected from its row in the
  detail pane or by a search. The `Download` button of a live tab (§7.5) has no key
  either."

### G6 — "takes a free place" describes a policy that the page does not carry out

- **Weight:** unclear.
- **New file:** `design/spec.md` 3.12, "Which badge may cover another": "A badge that
  the reader turns on takes a free place where there is one. Only where none is left
  does it cover another". A newcomer reads that the route's badge looks for room. The
  same section says "No mode or toggle moves one to another end".
- **Evidence:** the places are fixed, `src/canvas/Canvas.svelte:484-503`, where the
  route's badge joins the row last and nothing looks for room. The order badge stands at the left of the
  bottom edge and the route's comes after the loop's, whatever is free: `MAP.md`,
  "The overlay's badges", "the route's stacks after them and may run over the order
  badge or past the corner". `e2e/overlay.spec.ts`, the test on `h_ref` with the order
  badges on, pins that the two meet and that the route's is on top. I-028 has the
  policy and can keep it.
- **Proposed:** "The two badges that the reader turns on keep their places too, and
  they may cover. The route's, the last of its row, can run over the order badge or
  past the block's corner, and it draws on top."

### G7 — "after" in the table of badges does not say which way the row runs

- **Weight:** unclear.
- **New file:** `design/spec.md` 3.12, the rows "loop's" and "route's", places "after
  the diagnostic's" and "after the loop's". The row starts at the right corner and
  runs left, so "after" means to the left. Only the sketch shows it.
- **Proposed:** "bottom edge, left of the diagnostic's" and "bottom edge, left of the
  loop's". For a pin the text below the table already gives both directions.

### G8 — two senses of "push", and the glossary has one

- **Weight:** minor.
- **New file:** `design/spec.md` Appendix A, "Push. One descriptor sent by `inspect`
  to every tab of a channel (§7.1)", against 5.14, "A push here is any model that
  replaces a loaded one, from the live session or from a file". Chapters 5 and 6 say
  "a push" in the second sense in 5.8, 5.9 and 6.4.
- **Proposed:** add to the entry "In chapters 5 and 6, any model that replaces a
  loaded one, a file included (§5.14)."

### G9 — glossary entries that miss their mark

- **Weight:** minor.
- **New file:** `design/spec.md` Appendix A.
  - "Text level" has no user. Outside its entry the spec never says it, and 3.9
    speaks of the text and its scale. Drop the entry.
  - "Clock" cites §4.1 for "Two components share a clock when their triples are
    equal". 4.1 does not say it. 3.10 does. Cite §3.10 as well.
  - "Canvas" and "Status bar" have no entry, though the tree, the detail pane, the
    drawer and the breadcrumb have one, and the canvas is the word used most. Add
    "Canvas. The pane in the middle that draws the open level (§3)." and "Status
    bar. The line under the drawer that says what is loaded and what stands (§5.1)."
  - "Handshake" is used in 7.3, 7.5 and 7.8 and is defined nowhere. The old
    `glossary.md` had "The HTTP request that asks a server to open a WebSocket at
    `/ws`". Put that gloss at its first use, in 7.3.

### G10 — the install check of a release compares one file

- **Weight:** minor.
- **New file:** `design/rules/release_rules.md`, "What the workflow does", step 5,
  "compares the page that it serves with `dist/`".
- **Evidence:** `.github/workflows/CI.yml`, the last step of `release`, compares the
  served `/` with `frontend/dist/index.html` and nothing else.
- **Proposed:** "compares the `index.html` that it serves with that of `dist/`".

### G11 — one entry of the roadmap holds a commit that no note has

- **Weight:** minor.
- **Old source:** `roadmap.md`, "The `NoFeedthrough` mark in the detail pane",
  "Landed on 2026-12-04 at `8ffb060`". The unit has no folder. Its rulings and its
  mutants are in `increments/20261204_pin_956242b/notes_pin_956242b.md`, ruling 6 and
  "The detail pane's mark", which lack the commit. "Cycle breaking" gives two
  commits, and its notes lack `e62c515`. A grep of `increments/` finds neither hash.
- **Proposed:** add each hash to those notes, in the commit that moves the facts of
  v0.1.9 and v0.1.10 (C19).

### G12 — a rule on running two increments at once has only the roadmap

- **Weight:** lost, small.
- **Old source:** `roadmap.md`, "Parallelism": two frontend increments "run at once
  only when their briefs name disjoint file sets from the map, each in its own
  worktree and branch, merged serially with the second rebased on the first", and
  the Julia track runs beside the frontend's.
- **Evidence:** `design/rules/increment_rules.md` says nothing of it, and a grep of
  the core's `design/rules/increment_rules.md` for "disjoint", "parallel" and
  "rebase" finds nothing. The staging that it served is over, so the user may
  prefer to let it go.
- **Proposed:** in `increment_rules.md`, "What differs in the pipeline": "Two
  frontend increments run at once only when their files are disjoint, each in its own
  worktree, and the second is rebased on the first before it merges."

### G13 — two rejected alternatives whose reason I could not find

- **Weight:** minor.
- **New file:** `design/log.md`.
  - I-061, "The edges drawn on the canvas: it would show a presumption as a fact, in
    one more hue that the palette would have to avoid". `workspace.md` answer 7
    rejects two other things, and a search of the records and the increments' notes
    by several phrases finds no such rejection.
  - I-083, "A choice of browser: the system's default is the one that holds the
    user's Vimium exclusions". The same search finds nothing.
- **Caution:** the search was by phrase, so a source in other words can exist. The
  first half of I-061's reason is plain. The hue is not.
- **Proposed:** ask the writers' drafts or the user. Failing that, cut "in one more
  hue that the palette would have to avoid", and drop the second item under C4.

## The style, three sections read as a newcomer

- **2.4** reads through. Nothing stopped me.
- **3.12** stopped me twice, G6 and G7.
- **6.1** reads through, with one stumble: "In the drawer the tabs and the
  diagnostics' filter are none" needs a second reading. "In the drawer the tabs and
  the diagnostics' filter are no stops" is plainer.

## The tests whose bodies I read

About 140 bodies, all under `e2e/` but the last line. No claim that I compared with
them fails, apart from G3 to G6. I did not count the claims one by one.

- `keys.spec.ts`: all. Chapter 6, 5.3's history, 3.15's press on a block.
- `cursor.spec.ts`: lines 20 to 340. 6.1 and 6.4. The rest by its names.
- `frame.spec.ts`: from line 46. 5.1, 5.14, 6.2, 6.4.
- `drawer.spec.ts`: all. 5.2's marks, 5.8, 5.9, 3.14.
- `routes.spec.ts`: all. 5.13, 3.14, 5.2's blue marks.
- `help.spec.ts`: all. 5.15. By reading, the 31 rows of 6.2 stand in the order of
  `lib/help.ts`, and the test's count works on 6.2 as `notes_design_docs.md` says.
- `legend.spec.ts`, `focus.spec.ts`: all. 3.11, 3.14, 3.15's fit.
- `overlay.spec.ts`: all. 3.12, 3.13.
- `timing.spec.ts`: all, with long lines cut. 4.1 to 4.4, 4.6.
- `tree.spec.ts` (two tests), `search.spec.ts` (two), `analysis.spec.ts` (two),
  `events.spec.ts` (two), `detail.spec.ts` (one).
- `test/test_server.jl`: the lifetime, the handshake, a Symbol name, the greeting and
  the push, a second greeting, and most of the editor's. 7.1, 7.3 to 7.8.

## Coverage

| item | state |
|---|---|
| 1. `MAP.md` | read whole. The keyboard compared row by row with 6.2 and with `App.svelte`; Stores, Built once on load, The live tab, the focus paragraphs, Vocabulary, Layout, the checks and the types compared. The selector tables were read for hidden rules, not cell by cell |
| 2. tests | above. Not read: `state`, `order`, `frames`, `draw`, `wires`, `icons`, `regions`, `zoom`, `view`, `colors`, `live`, `leave`, `landing`, `open`, `example`, `network`, `select`, `header` (names at most), most of `detail`, `analysis`, `events`, `search`, `tree`, and every unit test. So 3.1 to 3.10, 4.5, 5.5, 5.6 and 5.10 to 5.12 rest on the first review and the writers |
| 3. `roadmap.md` | read in full: increments 1 and 2, 8b, 10b, the keyboard, the look pass, 11, the fetch on mount, the inline copies, the cycle breaking, the pins to `956242b` and `ecc8e52`, the `NoFeedthrough` mark, the images, the core's frame, Parallelism, the facts. The other entries only through a grep for open items. Every entry has a folder or a home in another's notes. Of the old open items I confirmed two as since pinned, by `tree.spec.ts:125` and `keys.spec.ts:121`, and did not trace the rest |
| 4. `glossary.md` | read whole and compared with Appendix A from reading. The entries dropped are of the format, the tools or the later stages |
| 5. `CONTRIBUTING.md`, `CI.yml`, `AGENTS.md` | lines 1 to 60 of the first, the other two whole. Every path of `AGENTS.md` resolves but `design/tools/check_refs.jl`, which stage 7 writes. The records are unchanged since `2879bfd`, as it says |
| 6. the log's reasons | I-001 to I-042 read; of I-043 to I-093 only the rejected items. About 30 searched for in the records, the notes and the spike's report. All but G13's found a source or are plain |
| 7. contradictions | from one reading of the whole spec, not a second pass of its own. The §-citations of chapters 5 and 6 were checked from that reading. No citation there fails |
| 8. the style | the three sections |
