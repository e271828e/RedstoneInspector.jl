# Findings of the cold review

Stage 6 of `notes_design_docs.md`, on the branch `design-docs` at `3cf3edf`.
The weights are wrong, lost, unclear and minor. No test, Julia or Node ran, so each
finding rests on reading. The review stopped at its context limit, and "Coverage"
says what it left.

## Findings

### F1 — the hyperperiod in 4.2 does not follow from the section's example

- **Weight:** unclear.
- **New file:** `design/spec.md` 4.2, last paragraph, "`hyperperiod: 360 base
  ticks (6/5 s)`".
- **Evidence:** the section's worked example is that of 4.1, at `Δt_base = 1/300
  s`. Its discrete primitives are `staggered`, with `D₀ = (1/10)/(1/300) = 30`,
  and `hold`, with `D₀ = 36`. Their least common multiple is 180, which is 3/5 s.
  The 360 is of the fixture `timing_deployment`, which has three more discrete
  primitives, at `D₀` 6, 12 and 24. The text does not say that it changes model.
- **Proposed:** "In the example of §4.1 it reads `hyperperiod: 180 base ticks
  (3/5 s)`."

### F2 — a trap about the type label's title is stale

- **Weight:** minor.
- **New file:** `design/rules/code_rules.md`, Traps, Playwright, "Text": "The
  `textContent` of a type label or an icon includes its `<title>`".
- **Evidence:** a type label is a `<text>` with no `<title>` inside,
  `frontend/src/canvas/Canvas.svelte:768`. The spec's 3.9 says so too, "A type
  label has no title". The icon has one, lines 718 and 725.
- **Proposed:** "The `textContent` of an icon includes its `<title>`".

### F3 — the tree rings fewer rows than the legend's focus lights

- **Weight:** wrong, small.
- **New file:** `design/spec.md` 5.2, "Marks", "dashed ring on the row's dot | a
  node that the search finds, or else one that the legend's focus lights", and
  3.11, whose list of what the focus lights has "each closed assembly with a
  primitive of that color inside, whatever its own color".
- **Evidence:** the tree marks a primitive of the color and an assembly whose
  discrete primitives share that one triple. It never marks a gray assembly, nor
  any assembly for the continuous line, nor a root assembly,
  `frontend/src/lib/focus.ts:62-73` (`legendMarks`), where the canvas lights them,
  `focus.ts:44-55` (`legendLit`).
- **Proposed:** in 5.2, "or else one whose dot has the color of the legend's
  focus. A gray assembly and one with nothing discrete have no ring, though the
  canvas lights them".

### F4 — Escape in the diagnostics' filter is nowhere

- **Weight:** lost.
- **New file:** `design/spec.md` 6.4, "Text fields": "The two fields have a few
  keys of their own (§5.7, §5.9)". 5.9 names no key, and 6.2 gives `/` alone.
- **Old source:** `workspace.md` 5, "With the drawer focused on its diagnostics
  tab and the filter showing, `/` goes to that filter, where Escape gives the
  focus back to the drawer and keeps the text". `claims_F.md` line 71 drops it as
  "dropped here: 6.2, 6.4", and neither has it.
- **Evidence:** `frontend/src/frame/Drawer.svelte:90-93`, pinned by
  `e2e/cursor.spec.ts:521` as the claim cites it. Escape clears the text in the
  search field and keeps it here, so a reader cannot guess the rule.
- **Proposed:** in 5.9, after "The text survives a switch of tab and a push.":
  "Escape in the field gives the focus back to the drawer and keeps the text."

### F5 — the tree's dot is not the block's color for an assembly with nothing discrete

- **Weight:** wrong, small.
- **New file:** `design/spec.md` 5.2, "The dot has the block's color in the
  canvas's color mode (§3.10)", and 3.10, "The tree's dots follow the mode too".
- **Evidence:** in rate mode the canvas gives a closed assembly with no discrete
  primitive the continuous blue. The tree gives its dot the assembly's gray,
  `frontend/src/frame/Tree.svelte:77-85`, and the comment above it says so.
- **Proposed:** add "In rate mode the dot of an assembly with no discrete
  primitive stays gray, where its block is blue." The user may prefer to call it a
  fault of the page.

### F6 — three steps of the pin after the core's first release

- **Weight:** lost, small.
- **New file:** `design/rules/release_rules.md`, "The pin after the core's first
  release".
- **Old source:** `build_release.md` 2, "Redstone joins its `[deps]` with
  `[compat] Redstone = "=0.2.0"`", and, of the branch, "with bounds that admit the
  version the core's master states"; 8, "the root `[compat]` moves with the pin
  whenever a bump crosses a Redstone minor".
- **Why it matters:** the new text gives `scripts/` a `[compat]` and no `[deps]`
  entry, the branch the revisions and no bounds, and never says that the root's
  range moves. Pkg refuses to resolve in the last two cases.
- **Proposed:** "Redstone joins its `[deps]`, with `[compat] Redstone =
  "=0.2.0"`"; after "in both projects", "with bounds that admit the version that
  the core's main branch states"; and "The root's range moves with the pin when a
  bump crosses a minor version of Redstone."

### F7 — a search dims a level that has no hit, and nothing says so

- **Weight:** unclear.
- **New file:** `design/spec.md` 3.14, "A focus that finds nothing on the open
  level dims nothing there", and `design/log.md` I-032, whose position counts the
  search among the four that dim and then says "A focus that finds nothing on the
  open level dims nothing".
- **Old source:** `visual_grammar.md` 9, "Focus on a diagnostic, a route, a legend
  line or a search dims everything uninvolved by opacity, never by color; a level
  on which the focus lights nothing does not dim, the status bar saying why".
  `MAP.md` 350-355 holds back only a focus whose lit set is empty.
- **Evidence:** `frontend/src/App.svelte:80` and 659 give the canvas a search's
  hits whenever a query stands, empty sets included, and
  `Canvas.svelte:562` and 992-994 then dim every wire and block. `App.svelte:109-114`
  has a sentence for the three focuses and none for a search. Read, not run.
- **Proposed:** after that sentence of 3.14, "A search does dim a level that has no
  hit, and the status bar says nothing." The record says the opposite, so the user
  may prefer to add it to the page's faults.

### F8 — where the focus goes after Escape in the search

- **Weight:** minor.
- **New file:** `design/spec.md` 5.7, "Escape in the field, or its clear button,
  removes the query."
- **Evidence:** both also move the focus to the canvas,
  `frontend/src/frame/Search.svelte:76-84`. `claims_F.md` line 23 has it, and the
  sentence lost it.
- **Proposed:** "Escape in the field, or its clear button, removes the query, and
  the focus goes to the canvas too."

### F9 — the search keys expand a collapsed tree

- **Weight:** lost, small.
- **New file:** `design/spec.md` 6.2, the row "`/`, Cmd-K, Ctrl-K".
- **Old source:** `claims_F.md` line 2, "a collapsed tree expanding", which it
  drops as "dropped here: 6.2". The row says only "focus the search, its text
  selected". The rows for `q` and `Q` say it of their own keys.
- **Evidence:** the claim cites `e2e/search.spec.ts:23` and `cursor.spec.ts:557`.
- **Proposed:** add "a collapsed tree expands first" to the row.

### F10 — Playwright's Firefox does not show the delay of a refused socket

- **Weight:** lost, small.
- **New file:** `design/rules/code_rules.md`, Traps, "Firefox delays a socket to a
  host that has just refused one".
- **Old source:** `rules.md`, "Firefox's delay on a refused socket": "Playwright's
  Firefox showed no delay until a probe set
  `network.websocket.delay-failed-reconnects` to true in `firefoxUserPrefs`; a check
  holds the socket undecided with a stub in an init script".
- **Evidence:** no file under `frontend/` names the preference. It survives only in
  `increments/20261130_example_link/`. Without it a green run in Firefox says
  nothing of the delay.
- **Proposed:** add both sentences to the bullet.

### F11 — the choice of a hand-made canvas has no home

- **Weight:** minor.
- **New file:** `design/log.md`, or `design/rules/code_rules.md`.
- **Old source:** `initial_design.md` 11, "The canvas is either hand-rolled SVG or
  Svelte Flow, chosen by a small prototype". `answers_map.md` sends the answer to
  `code_rules.md` and names Svelte Flow as a candidate for the log.
- **Evidence:** neither file, nor any table of claims, names Svelte Flow. Only
  `design/prototypes/render_spike/report.md` has the outcome. Someone could propose
  the library again, which is the test of P2.
- **Proposed:** an entry with the report's reasons, which I did not read, or one
  sentence in `code_rules.md` that points to the report.

## Candidates checked and closed

- **Ruling C13 holds.** The core finds a wire's type mismatch and the other marked
  kinds before the structure is attached to the failure (`src/build.jl:620-627` at
  the pin, `_check_wires` at 690), so no file has both.
- **A name with `.` or `[`.** `claims_C.md` line 80 drops it, since the core's
  D-511 made names identifiers.
- **A type label's hover title.** The code has none, and the spec says so.
- **D-546** withdraws the peek, as `roadmap_later_stages.md` says.

## Examples recomputed

These agree with their text: 2.3 to 2.6, 3.1 with its sketch, 3.11's legend, 3.13's
table, 4.1's pairs, 4.3's two tables, its grid report's arithmetic, 4.4's chart, 4.5,
5.7's query, 5.9's wires, 5.10, 5.11, 5.12's columns and 5.13's line. The core at the
pin confirms the faces of `PID`, the fields of `FirstOrderLag` with their order, its
stage 1 output, and the wording of the loop's message. 4.2's hyperperiod does not
agree (F1).

## Claims checked in the code

By reading the code itself, about 65. No test's body was read, so the sample of
claims that cite a test, which the brief asks for, was not made.

- **Chapter 2:** the major and its note, the six refusals, a failure without a
  structure, the two notes joined, the label's four steps, the example's name, path
  and refusal, the three conditions of a feedthrough edge.
- **3.2 to 3.9:** what a block fits, the reserved width of the pills, the pinned
  mark's title, the pointed tag, the five line styles, the lighter gray in tier mode
  alone, one label for each port at its first wire, the dropped module names, the
  icons' roster, `Constant`, `Delay` and `Discretized`, the font, the 60 px cut, the
  three limits, the titles of a block, a pin, a wire and a region.
- **3.10 to 3.15:** the palette's order, a wire's color, an extra's number and gray,
  the legend's lines and both orders, what its focus lights, the bottom row of
  badges with the cut, a pin's badges and none at the root, the badges' titles, the
  error over the warning, the overlay's marks, the opacity of 0.35, what a route
  lights, the reasons in the status bar, the fit's two places and its tie.
- **Chapter 5:** a click, a double-click and the chevron of the tree, the marks'
  titles, the folder's number, the two sentences on rate scopes, the four rows of the
  link table, HTML, images and links in a docstring, the route's line.
- **Chapter 6:** the nearest block, the outline's four keys, Escape's order from the
  help page on, the 31 rows of 6.2.
- **Chapter 7:** the five forms, the printed line, the place of `name`, the ten
  ports, the loopback, the ignored `port`, `no-cache`, store then send then open, the
  greeting with a second `hello`, the retries, `open_location`, the four preferences,
  the origins.

## Coverage

| source | state |
|---|---|
| `spec.md`, `log.md`, `code_rules.md`, `increment_rules.md`, `release_rules.md`, `roadmap_later_stages.md`, `pending.md` | read whole |
| `initial_design.md`, `descriptor_design.md`, `failure_descriptor.md`, `visual_grammar.md`, `workspace.md`, `deployment_overlay.md`, `live_session.md`, `build_release.md` | read whole and compared with the new files, answer by answer; not every sentence was traced |
| `rules.md`, `PROTOCOL.md` | read whole and compared; for a trap that left `rules.md` for a source file, only five were looked for there |
| `CONTRIBUTING.md` | read from the development server on; its first 33 lines, the checkout and the checks, were not |
| `MAP.md` | about a third: the canvas's bullets to the overlay, the frame's bullets. Not read: Layout, Vocabulary, Built once on load, Stores, The tests, the selector tables, The keyboard, The live tab, The browser checks, The generated types |
| `glossary.md` | its headings alone; no entry compared with Appendix A |
| `roadmap.md` | not read; whether an entry is the only record of its increment is unchecked |
| `CI.yml` | its jobs, conditions and commands; the scripts inside the steps not read |
| `AGENTS.md` | a grep alone |
| claims tables | A and C whole; the "dropped" lines of all; the other lines of 4, 5, B, D, E, F and G not read |
| the log's reasons | read against the records from memory of them; no reason supplied by a writer was searched for in the increments' notes |
| contradictions between the new files | those met on the way; no pass of its own |
| the style, three sections read as a newcomer | not done |

A fresh reviewer should take, in this order, the rest of `MAP.md` with the keyboard
first, the bodies of the tests that the claims cite, `roadmap.md`, `glossary.md`,
the log's reasons and the style.
