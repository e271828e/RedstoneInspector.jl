# Claims of chapters 1 and 2

Sources: `id` is `initial_design.md`, `dd` is `descriptor_design.md`, `fd` is
`failure_descriptor.md`, `ws` is `workspace.md`, `do` is
`deployment_overlay.md`, `vg` is `visual_grammar.md`, `br` is
`build_release.md`, each with its answer, and `map` is `frontend/MAP.md`,
"Built once on load". `xl` is
`increments/20261130_example_link/notes_example_link.md` and `n5` is
`increments/inspector_05_interaction/notes_inspector_05.md`, each with its
ruling. Evidence: `lt`, `tt`, `rt`, `ft`, `lv` and `rk` are `loader`, `tree`,
`resolve`, `feedthrough`, `level` and `rekey` `.test.ts` under `src/lib/`; `ex`,
`la`, `le`, `ne`, `he`, `st`, `li`, `an`, `dr` are `example`, `landing`,
`leave`, `network`, `header`, `state`, `live`, `analysis` and `drawer`
`.spec.ts` under `e2e/`, all under `frontend/`, with line numbers at `48f5bee`.
"Core" is the core's text at the pin, `bd0dfa7`. "Read" marks a rule checked in
the code and pinned by no test I found.

## Chapter 1

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 1 | one browser page over serialized descriptors, no runtime data in stage 1 | id Scope, 1 | 1.1 | read, `App.svelte` 104 to 160 |
| 2 | two sources, the descriptor and the bridge | id Scope | 1.1 names one; the bridge is a later stage | |
| 3 | four stages, nothing discarded by the next | id Scope | 1.1 names three later ones, the rest to `roadmap_later_stages.md` | |
| 4 | the handle-only rule; the plots view | id Scope | dropped: `roadmap_later_stages.md` | |
| 5 | the inspector never writes model structure | id 2 | 1.2 | read: no control writes a descriptor |
| 6 | the core never depends on the inspector | id 3 | 1.2 | Core `Project.toml` |
| 7 | nothing uploaded; the page says so | id 10, ws 10 | 1.2 | la 14; ne 11 |
| 8 | nothing loads from another site, works with no network | id 10, br 5 | 1.2 | ne 11, 28, 44; ex 91 |
| 9 | one static build, served by the package and hosted | id 10 | 1.1, homes 7.3 and 8.2 | ne 44; `frontend/live/` |
| 10 | the standalone HTML export, a candidate | id 10 | dropped: `pending.md` | |
| 11 | the interface keeps Redstone's terms, Simulink's on the help page | id 15 | 1.3, table in 5.15 | `e2e/help.spec.ts` 47 |
| 12 | "component" and "primitive" in the page's text | look of increment 8, 4.5 | 1.3, 2.6 | read, `lib/help.ts` |
| 13 | the README states the refusals | id 15 | dropped: the README is no part of the spec | |
| 14 | the page has the facts `show` prints | do 1 | 1.3, the rule on the file is Core D-467 | read |
| 15 | the build's activation list stays out | do 1 | 1.3 | Core §13.9; no such field in the schema |
| 16 | the page shows less in one case | do 1 | 1.3 has two, by ruling C3 | claims_4 |
| 17 | the views' four tiers, the first release's three | id 9 | dropped: a staging; the views are chapter 5's | |
| 18 | the stack, the review model | id 11 | dropped: `code_rules.md` | |
| 19 | layout computed, steered, never saved | id 12 | dropped here: 3.1 | |
| 20 | one repo, one tag, the schema's one home | id 14 | dropped here: 8.1, `release_rules.md` | |

## 2.1 and 2.2

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 21 | the format's version is its own; a minor adds fields, a major may break | id 7, dd 1 | dropped: Core D-432; 2.1 states the reader's side | |
| 22 | the page reads major 6 | do 2 | 2.1 | lt 22, 71; li 18; `protocol.ts` 7 |
| 23 | the example envelope says 1.0 | dd 1 | dropped: stale, the format is 6.0 at the pin | Core `src/descriptor.jl` 8 |
| 24 | a newer minor loads with a note, its fields ignored | ws 10, id 7 | 2.1 | lt 81; he 21; `e2e/frame.spec.ts` 113 |
| 25 | another major is refused naming both versions | ws 10, do 2 | 2.1, 2.2 | lt 71; he 12; la 31; li 67 |
| 26 | the check refuses a major 2 file | br 5 | 2.1 has any other major | tests use 1.0, 5.0 and 7.0 |
| 27 | no check by structure for an older file, no path for one | do 2, ws 10 | 2.1, log | read, `loader.ts` 20 to 61 |
| 28 | the schema is never validated at run time | dd 12, ws 10 | 2.1 | read, `loader.ts`; ajv is a test's alone |
| 29 | drop anywhere, pick by the open control | ws 10 | 2.2 | la 46, 85; `App.svelte` 612 |
| 30 | of several dropped files the first opens | unruled | 2.2 | read, `App.svelte` 608 |
| 31 | a missing body or one without `structure.nodes` is refused, named | ws 10 | 2.2 | lt 118, 122, 128 |
| 32 | not JSON, no version, an unknown kind | unstated; ws 10 has "in words" | 2.2 | lt 77, 110, 114 |
| 33 | a failure may lack its structure | increment 2's notes, 4 | 2.2, 2.7 | lt 49, 136 |
| 34 | a refusal unloads the model, the next starts fresh | n5 13 | 2.2 | st 95; li 67; `session.test.ts` 37 |
| 35 | an integer past 2⁵³ loads with a note; two notes join | none; the core's exact arithmetic report, 2.8 | 2.2 | lt 94, 101, 106 |
| 36 | a second model replaces the first, two models are two tabs | ws 10 | 2.2, what it keeps is 5.14 | st 95; li 18 |
| 37 | `?example=<name>` reads the file of that name beside the page | ws 10, xl 1 | 2.2 | ex 28, 38, 61; lt 142 |
| 38 | the name's characters; any other refused unasked | ws 10, xl 1 | 2.2 | lt 151; ex 91 |
| 39 | a name with no file is refused in words | ws 10 | 2.2 | ex 82 |
| 40 | the page asks at once, never waits for its socket | ws 10, xl 12 | 2.2 | ex 184 |
| 41 | a refusal shows at once too, a push replaces it | ws 10, xl 13 | 2.2 | ex 195, 204 |
| 42 | a model that stands, or a file refused meanwhile, keeps its place | ws 10 | 2.2 | ex 157, 169 |
| 43 | the hash opens a level, the parameter stays | ws 10, xl 5 | 2.2, home of the hash 5.3 | ex 45 |
| 44 | the label's order: `name`, file, root's display name | ws 10, vg 10 | 2.2 | lt 28, 33, 38; ex 28, 38 |
| 45 | the label's last step, the kind word | increment 2's notes, 5 | 2.2 | lt 43 |
| 46 | `descriptor` never writes `name` | dd 1, vg 10 | dropped: Core §13.9; the writer is 7.2 | |
| 47 | a file's model asks before the page unloads | ws 10 | 2.2 | le 11; ex 116, 169 |
| 48 | a push and an example do not ask | ws 10, xl 3 | 2.2 | le 23; ex 103 |
| 49 | the development server does not ask | ws 10 | dropped: `code_rules.md` | read, `App.svelte` 128 |
| 50 | no list of recent files | ws 10 | 2.2 | read |
| 51 | the landing panel's contents; the open control's place | ws 10 | dropped here: 5.1 | la 14 |
| 52 | the status bar names the kind; the download on a live tab | ws 10 | dropped here: 5.1 | `e2e/frame.spec.ts` 98 |
| 53 | a `git diff` of two descriptors is a structural diff | id 7 | dropped: Core §13.9 | |
| 54 | nothing updates without a call to `inspect` | id 8 | dropped here: 7.1, with its log candidate | |

## 2.3 to 2.6

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 55 | the parent is the longest proper prefix, by whole segments | dd 4 | 2.3 | tt 49, 58 |
| 56 | the segment is the remainder | dd 4 | 2.3 | tt 58 |
| 57 | children in walk order | id 17, map | 2.3 | tt 68 |
| 58 | the three memberships | dd 4 | 2.3; the fields are the schema's `NodeIdentity` | tt 74, 86 |
| 59 | a container is no component | id 17 | 2.3 | `outline.test.ts` 60 |
| 60 | a keyed container's folder, its path, its place at the first member | ws 2, the map's "Vocabulary" | 2.3, uses in 5.2, 3.7, 5.4 | `outline.test.ts` 46, 60 |
| 61 | a transparent container has no folder | ws 2 | 2.3 | `outline.test.ts` 56 |
| 62 | the client resolves every face to its terminal producer on load | id 18, map | 2.4 | rt 32 to 60 |
| 63 | an assembly face's type and marker come from its producer | vg 4, id 18 | 2.4 | rt 91, 96 |
| 64 | a primitive's face keeps its own entry, a root input its row | dd 7, map | 2.4 for the first; 5.10 for the second | rt 100, 104 |
| 65 | an input and an output of one name are two faces | read | 2.6, "the side" | rt 67 |
| 66 | a route is the whole tree, up to the producer and down every fan-out | ws 8 | 2.4 | rt 122 to 170 |
| 67 | a wire's route is its producer face's | ws 8 | 2.4 | rt 176; `routes.test.ts` 33 |
| 68 | the walk's list of producer faces, the chain | map | dropped: nothing on the page shows it | read |
| 69 | a face with no producer is no case | ws 8 | 2.4, "exactly one" | rt 52 |
| 70 | a primitive root's route has no wire | read | 2.4 | `routes.test.ts` 133 |
| 71 | the feedthrough edges, a stage 2 output into an unmarked input of a component with a stage 2 | dd 8 | 2.5 | ft 10, 18, 31, 47 |
| 72 | a root input adds none | dd 8 | 2.5 | ft 55 |
| 73 | an edge is presumed | ws 6 | 2.5, shown in 5.11 | Core §5.3 |
| 74 | the edges stand in the execution order | read | dropped: 5.11 orders its rows | |
| 75 | a level is an assembly's children, its own faces and its wires | vg 1, 3, 4 | 2.6 | lv 16, 26, 54 |
| 76 | a primitive root is one block with a pin and a wire per face | vg 1, map | 2.6 | lv 96 |
| 77 | a primitive is no level | ws 3 | 2.6 | lv 117; `e2e/open.spec.ts` 29 |
| 78 | a wire's key is its consumer, unique in a level | vg 4 | 2.6 | lv 64; rk 48 |
| 79 | the keys of a level, node, pin and port; never an index | ws 9 | 2.6, what each keeps is 5.14 | rk 21, 37, 48 |
| 80 | a route by its origin's key | ws 9 | dropped here: 5.14 | |
| 81 | a renamed component loses its state | ws 9 | 2.6 | rk 26 |

## 2.7

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 82 | past the structure step the whole diagram, the error marked | id 6 | 2.7 | `e2e/overlay.spec.ts` 20, 114; lt 56 |
| 83 | the drawer opens on the diagnostics | ws 10 | 2.7, home 5.8 | `e2e/frame.spec.ts` 104 |
| 84 | no execution order and no events | dd 8, ws 6 | 2.7 | an 342; `e2e/events.spec.ts` 114; `e2e/order.spec.ts` 152 |
| 85 | every output a filled square | vg 2 | 2.7, 3.3 | read, `Canvas.svelte` 123, 393 |
| 86 | no edge without `outputs` | map | 2.7 | ft 61 |
| 87 | a failure's clocks are a build's | do 6 | 2.7, 4.3 | an 342 |
| 88 | in the structure step only the diagnostics, as a list | id 6 | 2.7 | la 55; dr 170; `e2e/overlay.spec.ts` 276 |
| 89 | that list grouped by path | id 6 | dropped: the page keeps the file's order, errors first (5.9) | read, `diagnostics.ts` 29 |
| 90 | what the frame shows without a structure | map, "The frame" | 2.7 | la 55; the pane's sentence read, `Detail.svelte` 231 |
| 91 | the other tabs' sentences without a structure | unruled | dropped here: 5.10 and 4.3; see the report | an 351, count alone |
| 92 | the diagnostic's marks on ports and wires | fd 2 | dropped here: 3.13 | |

## The answers marked "Core"

Each was read against the core's §13.2 and §13.9 and `src/descriptor.json` at the
pin. "Schema" means that the schema alone has the rule, which §13.9 calls the
shape of record.

| answer | the core has it | what it lacks |
|---|---|---|
| id 4, 7, 13, 18 | yes, §13.9 | nothing |
| id 5 | yes | the requester roster, which no file carries |
| id 6 | yes, §13.1, §13.2, §13.9 | nothing |
| id 16 | yes, §13.9's table | nothing |
| id 17 | in part | what "walk order" means |
| dd 1 | yes | that `name` stands right after `kind` |
| dd 2, 3, 6, 11, 14, 15 | yes | nothing; the marker is no longer read "at `Float64`" |
| dd 4 | in part; memberships, the string key and the face objects in the schema | the empty array of a collection that applies |
| dd 5 | in part; one wire per target in the schema | the order of the three groups of wires |
| dd 7 | yes | that a primitive root has its inputs in both places |
| dd 8 | yes | nothing |
| dd 9 | yes; the `num` and `den` of every rational in the schema | nothing |
| dd 10 | yes; an absent docstring in the schema | nothing |
| dd 12 | yes | "a major bump adds a second file", which the core did not do |
| dd 13 | yes | that no method takes a `Simulation` |
| dd 16, fd 4, 5 | process | dropped, `code_rules.md` for the fixtures |
| fd 1, 3 | yes, §13.2, §13.9, D-434 | nothing |
| fd 2 | yes; the kinds that write each field in the schema | `UnknownPort`'s and `TwoProducers`' reasons |
| do 1, 2 | yes, D-467, D-483 | nothing |
