# Where each answer of the old records went

The old records are the eight files under `design/` that this increment
deletes. Their last text is at `2879bfd`. Older notes, the core's log and
the source cite them by record and answer number, and this table leads from
those citations to the new home.

"Core" means that the core's spec already rules it, so nothing is carried
over. The writer checks that the core does say it, and reports what it does
not. A number such as 3.4 is a section of `outline.md`. The last column
names candidates for the log: alternatives that someone could propose again.

## `initial_design.md`

| Answer | New home | Log candidates |
|---|---|---|
| Scope | 1.1, 1.2; the handle-only rule and the plots view to `roadmap_later_stages.md` | |
| 1 the static page | 1.1 | |
| 2 no graphical authoring | 1.2 | code generation, round-trip editing |
| 3 independence | 1.2 | |
| 4 constraints owed to the bridge | Core §13.9; `roadmap_later_stages.md` | |
| 5 descriptor content | Core §13.9 | |
| 6 failed builds | Core §13.2, §13.9; 2.7 | |
| 7 format | Core §13.9; 2.1 | |
| 8 files and a live session | 2.2, 5.14, 7.1 | an automatic update without a call |
| 9 workspace and views | 5.1; the deferred views to `pending.md` | |
| 10 distribution | 1.2, 8.1, 8.2 | |
| 11 stack and review model | `code_rules.md` | Svelte Flow for the canvas |
| 12 layout | 3.1 | dragging by hand, a saved arrangement |
| 13 framework hooks | Core §13.9 | |
| 14 packaging | 8.1; `release_rules.md` | |
| 15 the Simulink pitch | 3.5, 3.6, 3.8, 5.15 | icons supplied by authors |
| 16 the kind marker | Core §13.9 | |
| 17 nodes in walk order | Core §13.9; 2.3 | |
| 18 the client resolves | Core §13.9; 2.4 | |
| Design axes | deleted | |
| Stages 2 to 4, Precedents | `roadmap_later_stages.md` | |

## `descriptor_design.md`

| Answer | New home | Log candidates |
|---|---|---|
| 1 the envelope | Core §13.9; the `name` in 7.2 | |
| 2 the build body | Core §13.9 | |
| 3 type identity | Core §13.9; its use in 3.2, 5.5 | |
| 4 the node entry | Core §13.9; the parent rule and memberships in 2.3 | |
| 5 wires | Core §13.9; 2.6 | |
| 6 the kind marker's rule | Core §13.9; the kind phrase in 5.5 | |
| 7 root inputs | Core §13.9; 5.10 | |
| 8 the `outputs` section | Core §13.9; 2.5 | |
| 9 timing and the chain | Core §13.9; 4.2 | |
| 10 instance context | Core §13.9; 5.5, 5.6 | |
| 11 `NamedTuple`s and named arrays | Core §13.9 | |
| 12 the schema | Core §13.9; 2.1; the generated types in `code_rules.md` | |
| 13 the methods | Core §13.9; 7.2 | |
| 14 the spec's home | done, deleted | |
| 15 the carrier | Core §13.2 | |
| 16 fixtures | `code_rules.md` | |

## `visual_grammar.md`

| Answer | New home | Log candidates |
|---|---|---|
| 1 the block | 3.2, 2.6 | |
| 2 faces as ports | 3.3 | face names outside the block |
| 3 pins and tags | 3.4; the claim badge to `roadmap_later_stages.md` | the opened assembly as a frame with its ports on the edge |
| 4 wires and type labels | 3.5, 3.6, 2.6 | |
| 5 containers | 3.7 | regions for transparent containers, `field/key` labels |
| 6 color | 3.10, 3.11 | rate scopes as regions, color by period alone, a closed assembly in its scope's color, a searched palette |
| 7 icons | 3.8 | |
| 8 the overlay | 3.13, 3.12 | straight lines between a loop's terminals |
| 9 highlight states | 3.14, 3.12 | badges beside the ports they cross |
| 10 text | 3.9; the label rule in 2.2 | a monospace face, cutting user names |
| 11 state events | 3.12 | a glyph beside the name, stacked or joined pills |

## `workspace.md`

| Answer | New home | Log candidates |
|---|---|---|
| 1 the frame | 5.1 | a docking library now |
| 2 the tree | 5.2; its keys in 6.2 | root inputs as rows, a single click that opens |
| 3 navigation | 5.3; the view in 3.15 | a history entry per selection |
| 4 the detail pane | 5.4, 5.5; TIMING in 4.5 | multi-selection, a pane that follows the hover |
| 5 search | 5.7 | a fuzzy matcher |
| 6 the drawer | 5.8 to 5.12; timing in 4.3 | one mixed list, stage 1 numbered with stage 2 |
| 7 the analysis views | 5.1 (controls), 5.11, 3.12; the chart in 4.4 | numbers per level |
| 8 face routes | 5.13; drawing in 3.14 | tracing on selection, half routes |
| 9 view state | 5.14 | state kept across a reload, position hints to ELK |
| 10 files and the hosted copy | 2.2; the landing in 5.1; 8.2 | an address in the example link, a list of recent files, waiting for the socket |
| 11 help and keyboard | 5.15, chapter 6 | a held `r` to resize, splitters in the Tab order, a guided tour |

## `live_session.md`

| Answer | New home | Log candidates |
|---|---|---|
| 1 `inspect` | 7.1 | deployment keywords on `inspect`, returning the artifact |
| 2 `write_descriptor` | 7.2 | compact pushes |
| 3 the server | 7.3 | an ephemeral port, binding beyond the loopback |
| 4 channels | 7.4 | refusing a second socket on a name |
| 5 the protocol | 7.5 | the descriptor wrapped in a message, a build flag for the hosted copy |
| 6 open in editor | 7.6, 7.8 | a token in the URL, an editor preference |
| 7 the notice | 7.1 | |
| 8 the development loop | 7.7; `code_rules.md` | the dev proxy rewriting `Origin` |
| 9 the HTML export | `pending.md`, Unordered | |
| 10 the package and its tests | `code_rules.md` | |

## `failure_descriptor.md`

| Answer | New home | Log candidates |
|---|---|---|
| 1 the failure body | Core §13.9; 2.7 | |
| 2 a diagnostic as data | Core §13.9; its drawing in 3.13 | |
| 3 the carrier's field | Core §13.2 | |
| 4 fixtures and tests | the core's suite, deleted here | |
| 5 the order of the work | done, deleted | |

## `build_release.md`

| Answer | New home | Log candidates |
|---|---|---|
| 1 the workflow owns the tag | `release_rules.md`; 8.1 | the bundle committed to the repo, a manual dispatch |
| 2 the pin | `release_rules.md` | the preparatory bump on master |
| 3 the repo layout | `AGENTS.md`'s table; the fixtures in `code_rules.md` | |
| 4 the generated types | `code_rules.md` | hand-written types |
| 5 the frontend's tests | `code_rules.md` | pixel comparison of screenshots |
| 6 CI | `release_rules.md`; the examples in 8.3 | README links to master or to a tag, committed images |
| 7 the hosted address | 8.2, 5.6, 5.15; the `$id` is the core's | one build per address |
| 8 the version and the checklist | 8.1; `release_rules.md` | |

## `deployment_overlay.md`

| Answer | New home | Log candidates |
|---|---|---|
| 1 parity with `show` | Core D-467; 1.3 | |
| 2 the format's version | Core D-483; 2.1 | |
| 3 the notation | Core D-464, D-478; 4.1 | symbols in the tables and words elsewhere |
| 4 the deployment body | Core §13.9; the head in 4.3, the warnings in 5.9 | |
| 5 the `schedule` section | Core §13.9; 4.2 | |
| 6 the grid report | Core §13.9; 4.3 | |
| 7 the events | Core §13.9; 5.12, 5.5 | |
| 8 the hyperperiod | 4.2 | |
| 9 the timing tab | 4.3, 4.6 | a table of schedule rows, empty tables for a model with nothing discrete |
| 10 the frames table | 4.5, 4.6 | the rate as a sentence |
| 11 the chart | 4.4 | a row per component or per triple, a window of the first ticks |
| 12 the staging | done, deleted | |
| 13 the legend | 3.11; the fit in 3.15; the palette's first step in 3.10 | a legend that overlays the drawing |
| 14 a root input's pin | Core D-468; 3.4, 5.5, 5.10, 5.15 | |
| 15 the `@ref` links | Core §13.9; 5.6 | joining every bare link to a module |
| 16 the fixtures | the policy in `code_rules.md`; each model's facts as comments in `scripts/` | |
| 17 the core's homes | done, deleted | |

## `frontend/MAP.md`

| Section | New home |
|---|---|
| Layout, the table | deleted; a fact its file's header lacks moves there |
| Layout, the paragraph under it | `code_rules.md`, the module boundaries |
| Vocabulary | Appendix A for a term the spec uses; else the type's own comment |
| Built once on load | 2.4, 2.6 |
| Stores | 5.14, 5.3; the mechanics as comments in `src/state/` |
| The tests | `code_rules.md` |
| The canvas, the bullets | chapter 3 |
| The frame, the bullets | chapter 5, 6.4, 4.3 to 4.5 |
| The two selector tables | deleted |
| The keyboard | 6.2, 6.3 |
| The live tab | 7.5 |
| The browser checks | `code_rules.md`; the README's images in `release_rules.md` |
| The generated types and the scripts | `code_rules.md` |

## The rest

| File | New home |
|---|---|
| `glossary.md` | Appendix A, less the core's terms, the format's and the tools' |
| `roadmap.md` | deleted; an entry that is an increment's only record moves to a folder under `increments/` first |
| `rules.md`, pipeline and increments | `rules/increment_rules.md`, only what the core's file does not say |
| `rules.md`, frontend traps | `rules/code_rules.md` by tool; the source's comments; the log for a probe that rejected an option |
| `rules.md`, pin and release traps | `rules/release_rules.md` |
| `rules.md`, amending a record | deleted; the core's log rules apply |
| `PROTOCOL.md` | 7.4 to 7.6, 7.8 |
| `CONTRIBUTING.md`, checkout and checks | `rules/code_rules.md` |
| `CONTRIBUTING.md`, pin and release | `rules/release_rules.md` |
| `CONTRIBUTING.md`, layout | `AGENTS.md`'s table |
