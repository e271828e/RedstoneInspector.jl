# The outline of `design/spec.md`

One line or two per section: what it settles, and what it leaves to
another. Each rule has one home, and the other sections cite it. A "not
here" note marks a place where two chapters could both claim a rule.

The size after each chapter's title is a soft ceiling in characters. It
exists to keep the writers from carrying the records over whole.

## 1. The inspector (6k)

- **1.1 What it is.** A browser page that explains a Redstone model from a
  serialized descriptor, and a Julia package that writes descriptors and
  serves the page. The page has one client and, today, one source. The
  bridge, the live inspector and the cockpit are named as later stages in
  one sentence, with a pointer to `increments/roadmap_later_stages.md`.
- **1.2 Commitments.** Julia source is the only model, so the page never
  edits one. The core never depends on the inspector. Nothing is uploaded
  and nothing loads from another site.
- **1.3 The page and the core.** The page uses the core's terms and
  notation. It shows the facts that `show` prints, and the two cases where
  it shows less (4.3, 4.6). The core's spec rules the format and wins on it.

## 2. Reading a descriptor (16k)

- **2.1 The format.** Its home is the core's §13.9 and `descriptor.json`.
  Here: the major the page reads, what a newer minor and another major do,
  and that the page never validates against the schema at run time.
- **2.2 Opening a model.** Drop, pick, the example link and a push. The
  header check, each refusal, the label rule, one model per tab, the
  question before the page unloads. Not here: the landing panel (5.1), what
  a second model keeps of the first (5.14).
- **2.3 The tree.** The parent rule, segments, the three memberships, the
  folder of a keyed container.
- **2.4 Resolving faces.** Terminal producer, terminal consumers, chain,
  and a route as data. Not here: how a route starts (5.13) and draws (3.14).
- **2.5 Feedthrough edges.** The derivation, and what a `NoFeedthrough`
  mark removes.
- **2.6 Levels.** Blocks, pins and wires of one level, the identity of
  each across pushes, the level of a primitive root.
- **2.7 Failures.** What a failure with a structure lacks, and what one
  without a structure shows.

## 3. The drawing (36k)

- **3.1 Layout.** One level at a time, computed by ELK, steered by
  declaration order. How feedback loops are cut. No block moves by hand and
  no arrangement is saved.
- **3.2 Blocks.** The frame, the two text lines, what a block fits.
- **3.3 Faces as ports.** Sides, order, the open and the filled square, the
  pinned mark.
- **3.4 Boundary pins.** Capsules, and the tag of a root input.
- **3.5 Wires.** Line styles by kind marker, arrowheads, trunks.
- **3.6 Type labels.** What a label reads, where it sits, that the layout
  always reserves its room.
- **3.7 Keyed containers.** The region, its caption, the labels inside it.
- **3.8 Library icons.** The key, the roster, the user type that has none.
- **3.9 Text.** The font, what is never cut, what is, hover titles, and the
  text levels that drop with the zoom.
- **3.10 Color.** Tier mode, rate mode, the palette's rules, extras, closed
  assemblies, wires.
- **3.11 The legend.** Its lines on a build and on a deployment, their
  order, its size, the focus of a line.
- **3.12 Marks on an edge.** The one home for the pills and badges on a
  block or a pin: the rate pill, the events pill, the order badge, the
  overlay's and the route's. Each one's text, title, place and click, and
  the rule on which mark may cover another.
- **3.13 The diagnostics overlay.** What each attribution draws, and a
  loop's chain across levels. Not here: its badges' places (3.12).
- **3.14 Highlight and dimming.** Halos, casings, a route's drawing, the
  three focuses and their precedence, the draw order.
- **3.15 The view.** The fit, the room it leaves the legend, zoom and pan by
  mouse. Not here: the keys (chapter 6).

## 4. Timing (18k)

The pilot.

- **4.1 The notation.** The three references and seconds, the symbols, the law, how an
  anchor is named.
- **4.2 Derived quantities.** Exact fractions, the seconds of a row, a
  component's pair in its scope's ticks, the hyperperiod. 4.5 cites them.
- **4.3 The timing tab.** The head list, the anchors, the base grid's
  section, the scopes, the components and their sort. A build against a
  deployment.
- **4.4 The chart.** Its rows, swatches and marks, and when the timeline
  fits, scrolls or is omitted.
- **4.5 The pane's timing table.** The detail pane's TIMING section and the chain
  line.
- **4.6 Models with nothing discrete.** What the tab, the pane and the
  legend leave out.

## 5. The workspace (42k)

- **5.1 The frame.** Panes, splitters, the breadcrumb row's three controls,
  the status bar, the landing panel.
- **5.2 The tree.** Rows, labels, marks and counts, expansion, a click and a
  double-click.
- **5.3 Navigation.** Opening and climbing, the breadcrumb, the URL's hash,
  history, what a move up selects.
- **5.4 Selection.** One element, what can be selected, what clears it.
- **5.5 The detail pane.** The header, the facts and the sections for each
  kind of element, the kind phrase. Not here: TIMING (4.5).
- **5.6 Docstrings.** Rendering, untrusted HTML, which `@ref` links become
  links.
- **5.7 Search.** Matching, prefixes, the results, the marks, `n` and `N`.
- **5.8 The drawer.** The tabs, when it opens, what a row's click does, what
  is common to all tabs.
- **5.9 The diagnostics tab.** Rows, the filter, a loop's rows, a
  deployment's own warnings.
- **5.10 The root inputs tab.** Columns, the pinned mark, the consumers and
  their causes.
- **5.11 The execution order.** The two groups, the numbering, the presumed
  edges, the numbers that the badges carry. Not here: the badge's place
  (3.12).
- **5.12 The events tab.** Rows, groups, the head list on a deployment. The
  pane's EVENTS section is in 5.5.
- **5.13 Face routes.** What starts one, what it covers, the status line,
  what clears it.
- **5.14 State.** The three lifetimes, the key of each piece, what a push
  keeps, drops and falls back to. The timing tab's sort is one piece.
- **5.15 The help page.** Its sections and what each must state, how it
  opens and closes over the frame.

## 6. The keyboard (10k)

- **6.1 Regions, cursors and stops.** The four regions, the two kinds of
  cursor, the outline of a pane's stops.
- **6.2 The keys.** One table, the only one in `design/`. `help.spec.ts`
  reads it in place of `MAP.md`'s and compares its row count with the help
  page's.
- **6.3 Prefixes.** `z` and `g`, the hold of `z`, what ends one.
- **6.4 Focus.** The ring, a click, a push, a stop that disappears, text
  fields, the browser's own keys.

## 7. The package and the live session (18k)

`frontend/PROTOCOL.md` folds into 7.4 to 7.6.

- **7.1 `inspect`.** The five forms, the name, the failure that is drawn and
  rethrown, the notice on the first call.
- **7.2 `write_descriptor`.** The forms, the text's exact shape, one text
  for the file, the push and the download.
- **7.3 The server.** One per process, the port, the loopback, its life.
- **7.4 Channels.** The name, the stored text, when a browser tab opens.
- **7.5 The protocol.** The handshake, live against hosted, telling frames
  apart, each message, a lost connection.
- **7.6 Opening a source location.** The request, what the server checks.
- **7.7 Preferences.** The four, with their defaults.
- **7.8 What is not promised.** No TLS, no login, what `Origin` stops.

## 8. Distribution (6k)

- **8.1 One release.** The package and the page ship under one tag, and
  what the about section states. The procedure is
  `rules/release_rules.md`.
- **8.2 The hosted copy.** One build for two addresses, what the hosted
  page can and cannot do.
- **8.3 The hosted examples.** What is hosted, and the names that must not
  change because the core's tutorial cites them.

## Appendix A. Glossary (10k)

The terms this spec coins. A term of the core's Appendix D gets no entry.
"Frame" means the grid of panes alone (5.1), never a part of timing.
"Hyperperiod" and "triple" get entries, since the core's Appendix D
lacks them.
A term used only in the rules files gets none either.

## The other files

| File | Holds |
|---|---|
| `log.md` | the decisions whose rejected alternative someone could propose again, `I-001` on |
| `pending.md` | as today, its citations rewritten |
| `rules/code_rules.md` | the module boundaries, how the page is run and checked, the fixtures' policy, the traps by tool |
| `rules/increment_rules.md` | only what differs from the core's file, which applies first |
| `rules/release_rules.md` | the pin, the release, the recoveries, their traps |
| `increments/roadmap_later_stages.md` | stages 2 to 4, moved from `initial_design.md` |
| `tools/check_refs.jl` | checks that each `§N` and `I-nnn` resolves, in `design/` and in the source |
