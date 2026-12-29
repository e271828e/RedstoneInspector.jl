# Notes on the design documentation's restructuring

Opened on 2026-12-29 on the branch `design-docs`, from master at `2879bfd`.
The worktree is `../RedstoneInspector.jl-worktrees/design_docs`.

The eight design records, the glossary, the roadmap, `rules.md`,
`frontend/MAP.md`, `frontend/PROTOCOL.md` and `CONTRIBUTING.md` give way to
the core's structure: one spec, one log, `pending.md` and `design/rules/`.

## Handover, 2026-12-29

From the session `redstone-design-docs`, at about 400k tokens of context.
This section is the successor's starting point. Rewrite it at the next
handover.

**Read, in order:** this file, `outline.md`, `brief_writers.md`,
`answers_map.md`, then `drafts/chapter_4.md` and `drafts/log_4.md`. The
core's `Redstone.jl/design/rules/increment_rules.md` rules the pipeline and
the context limits. Leave the old records to the writers, since they are 500 KB.

**State.** Everything is committed. The branch `design-docs` is not pushed.
Master is four commits ahead of `origin/master`, also not pushed. Two of them,
`c33ac75` and `d2b401f`, are this work's bullet in `pending.md`, and the other
two were there before. No agent runs, and no source or test has changed.

**Next step.** The user's clearance of the report. Then delete `drafts/`,
fast-forward master to the branch, push if the user says so, and clear the
worktree and the branch. The gate passed on `cb432ff`, with 131 Julia tests, 939
unit tests, 890 browser checks and 4 skipped, 2 checks in `npm run live` and no
drift of the fixtures. It ran again on the branch's tip after master was merged
in.

About 30 comments in `frontend/` cite a ruling or a reading of an increment
without naming it, as they did before this work. They stay.

The two reviews are `review_findings.md` and `review_findings_2.md`.
Every finding was applied but G13, whose two reasons have sources, at
`live_session.md` line 131 and in the notes of `inspector_07_overlays`, reading
1. F7 and G2 are also in `pending.md`, as faults of the page. The reviews did not
read the bodies of about half the browser checks that the claims cite.

**The user's approvals, 2026-12-29.** The outline, the six proposals, the
`pending.md` bullet and the pilot: "Yes to all." The chapter's style, the nine
log entries, the seven writers, the page's wording (C5) and this handover:
"Yes to both." The list of stage 4: the 13 faults go to `pending.md` as a
task of their own, the four promises are dropped, and the coordinator drafts
the text for the core's §13.9, which the user reviews before anything changes
in the core's repo. The text for
the core's §13.9 and its commit, not pushed: "Yes". Nothing else is approved. The merge, any push and any commit in
the core's repo wait for a clearance of their own.

**Open for the user.** Nothing. The text for the core's §13.9 landed on the core's local
master at `17eeb993`, its battery passed, not pushed. The 13 faults are a bullet
of `pending.md`.

**Not checked.** No test ran in this work. The pilot cites tests as evidence
because they exist and say so. The coordinator checked its worked example, its
constants, the head list and its citations of the core, and did not recheck
its 79 claims one by one. That is the cold review's.

**Other sessions.** `implicit-sandbox-opus-5` takes timings on this machine
and was promised that no Julia process, docs battery or docs build starts
while the word `quiet` stands in
`/Users/miguel/.julia/dev/Redstone.jl-worktrees/machine.lock/holder`. At the
handover it held the lock without that word. The writers do not disturb it.
The gate of stage 7 does, so look at the lock first. Every worktree under
`Redstone.jl-worktrees/` belongs to others.

**To clear at the end.** `drafts/`, this branch and its worktree,
`/Users/miguel/.julia/dev/RedstoneInspector.jl-worktrees/design_docs`.

## Files in this folder

- `outline.md`: the spec's sections and the other files.
- `answers_map.md`: where each old answer and each old file goes.
- `brief_writers.md`: the brief that every writer of the spec shares.
- `drafts/`: the writers' output, deleted before the merge.

## Agreed with the user on 2026-12-29

1. The structure follows the core's where it makes sense.
2. `MAP.md` goes, with no smaller map in its place. The core's experiment is
   `Redstone.jl/design/reports/20261209_code_map_experiment/report.md`.
3. `CONTRIBUTING.md` goes, and `README.md` loses its "Contributing" section
   with nothing in its place. The repo takes no outside contributions yet.
4. The build from a checkout goes to `rules/code_rules.md`, and the pin and
   the release to `rules/release_rules.md`.
5. The work runs through subagents, by the stages below. Nothing merges
   before the user's clearance.

## Confirmed by the user on 2026-12-29, with the outline

- **P1.** The spec is normative for the page and the package. The core's spec
  wins on the format. Without this, code has nothing to deviate from.
- **P2.** The log admits a decision only when someone could propose its
  rejected alternative again.
- **P3.** Stages 2 to 4 stay out of the spec until built. Their text moves to
  `design/increments/roadmap_later_stages.md`, nearly as it stands.
- **P4.** Log entries are `I-nnn`. A bare `§N` is this repo's spec, and the
  core's is written "the core's §N". The source cites the core's sections in
  about three places today, so the cost is small.
- **P5.** `help.spec.ts` reads the spec's keyboard table, §6.2, where it
  reads `MAP.md`'s today.
- **P6.** `design/tools/check_refs.jl` checks that each `§N` and `I-nnn`
  resolves, in `design/` and in the source. The core found that nobody
  checked its source's citations until its map went.

## Stages

| Stage | Who | State |
|---|---|---|
| 1. The outline, the table, the brief | coordinator | done, approved by the user on 2026-12-29 |
| 2. The pilot, chapter 4 | one high-tier agent | done, approved by the user on 2026-12-29 |
| 3. The other chapters | seven high-tier agents, A to G in the brief, three or four at a time | done |
| 4. Assembly and rulings | coordinator, user | done; the user ruled on the list |
| 5. The rules files and the facts that go to the source | one high-tier agent | done |
| 6. The cold review, for rules lost or changed | one fresh high-tier agent | done in two parts, 24 findings, all settled |
| 7. The citations, the check tool, then the gate | one mid-tier agent; the page's wording of C5 lands here | done |
| 8. The closing | coordinator, user | **waiting for the user's clearance** |

The coordinator hands over to a fresh session after stage 2. An agent answers
only the session that launched it, so the break falls between stages.

## The pilot's results

Chapter 4 came out at 15.1k characters, with 9 log entries and 79 claims. The
agent reached 319k tokens of context. The first plan had three more writers,
and at that rate two of them would pass the stopping point, so the brief now
splits the rest into seven.

The coordinator read the chapter whole and checked its worked example, its
limits, and what it says of `show` at the pin. Rulings on the agent's report:

- **C1.** Bold marks only a ruling with a log entry here.
- **C2.** The user ruled on 2026-12-29 that "frame" goes from timing, as it
  went from the core. The core's §6.3 counts a pair in the ticks of a
  reference: the rate scope, the anchor or the base grid. The seconds pair
  has none. The pane's frames table is now its timing table. "Frame" keeps
  one sense, the grid of panes.
- **C3.** The page shows less than `show` in two cases, 4.3's head list and
  4.6. `deployment_overlay.md` answer 1 counts one.
- **C4.** An alternative with no recorded reason stays out of the log. The
  chart's zoomable timeline left the draft so.
- **C5.** The page still says "frame" of timing to its users, and the user
  approved the change on 2026-12-29. Two texts are in
  `frontend/src/lib/help.ts`, `NOTATION_LEAD` and `LAW_LEAD`, and one in
  `lib/detail.ts`, `TIMING_TITLE`. The names follow in the same commit:
  `FramesTable`, `FramesRow`, `FRAME_TITLES`, `framesTable`,
  `scopeFramesTable`, the `EQUATIONS` rows' `frame`, the class `frames` with
  its `data-frame`, and the tests that use them, `e2e/frames.spec.ts` among
  them. Grep for the rest. It is the only change to the page in this work.

For later stages:

- `pending.md`: at the next pin bump, whether the head list shows
  `h_max_start`, which the core's format 6.1 adds (its D-590).
- `code_rules.md`: the traps on the chart's sticky labels and on the check of
  each column head against the law.

## The first wave's results

| Writer | Chapter | Log entries | Claims | Context |
|---|---|---|---|---|
| A | 17.0k | 8 | 92 | 396k |
| C | 17.3k | 12 | 92 | 316k |
| E | 19.9k | 10 | 123 | 359k |

The coordinator read the three chapters and their logs whole, and the claims
of C in part. It checked in the code the empty copy at the root, the order of
the diagnostics, the tree's click and the sentence of the root inputs tab.
Everything else rests on the writers. No test ran. Rulings:

- **C6.** "Frame" as a noun means the grid of panes, in the drawing too. A
  block is a box, and a region has an outline. C's drafts are corrected.
- **C7.** The spec says "name-transparent container", the core's term. The page
  says "transparent container" to its users, and 5.5 quotes it so.
- **C8.** Each chapter has its own example model. Chapter 2 has `model` with
  `bank`, chapter 3 has `drive`, chapter 5 has `world`.
- **C9.** "Chain" leaves 2.4 of the outline. The word keeps two senses, the
  `sample_times` chain (4.5) and a loop's chain (3.13).
- **C10.** Two chapters may draft one glossary term. At assembly the entry of
  the section that rules the term stays: Folder from 2.3, Pin from 3.4, Block
  and Level from 2.6.
- **C11.** The spec states the unruled behaviour that a user sees, as the
  writers wrote it. What looks like a fault stays out of the spec and goes on
  the user's list.

## The second wave's results

| Writer | Chapter | Log entries | Claims | Context |
|---|---|---|---|---|
| B | 19.3k | 15 | 110 | 270k |
| D | 17.0k | 13 | 112 | 325k |
| F | 12.6k | 11 | 116 | 293k |
| G | 21.1k | 14 | 133 | 348k |

The coordinator read the four chapters and their logs whole, and none of the
claims. It checked in the code the blank tree, the location click, the order of
opening and building in `write_descriptor`, the note of a lost level and the
help page's line on the tag. It compared chapter 7 with `PROTOCOL.md` whole.
No test ran. Rulings:

- **C12.** The keyboard acts on panes, as the help page says, and "region"
  keeps one sense, the outline around a keyed container. `I-region-keys` became
  `I-pane-keys`.
- **C13.** The spec leaves out what no file of the core can show. A diagnostic
  that marks a port or a wire comes only without a structure, so 5.9 lost its
  bullet on it. The page keeps the code, and the core's format the field.
- **C14.** An alternative is rejected in one entry. The feedthrough edges on
  the canvas stay in the entry of 5.11, and left that of 3.13.
- **C15.** The privacy statement is quoted in 5.1 alone.
- **C16.** The spec and the log have no contents list and no index, which
  nothing would keep in step. The core generates its own.

## Stage 5's results

The rules files, `roadmap_later_stages.md`, `pending.md`, `AGENTS.md`, the
README, three roadmap entries moved to their increments' folders, and comments
in five source files. The agent reached 397k tokens. The coordinator read all
of it but the claims, and corrected 8.1, which left out a run started by hand.
Rulings:

- **C17.** The user's look comes after the review's fixes and before the docs, a
  third stop beside the core's two, since a look can change what the docs say.
- **C18.** `answers_map.md` outlives the merge, since `AGENTS.md` sends the
  readers of old citations to it. `drafts/` goes.
- **C19.** The facts of the releases v0.1.9 and v0.1.10 go to the notes of their
  increments before the roadmap is deleted.

For stage 7, beside the citations and the deletions:

- `design/tools/check_refs.jl` is to be written. `AGENTS.md` and
  `increment_rules.md` name it already, without its command.
- The head of `pending.md` cites `roadmap.md` twice, and master's first bullet
  names old files. Both are settled at the merge.
- The core's live pointers, in its `AGENTS.md` and its `pending.md`, take
  `design/rules/release_rules.md`, "The pin", and
  `design/increments/roadmap_later_stages.md`. Its spec's 13.9 names
  `descriptor_design.md` as the design record. Each needs a clearance.

## For the user, at stage 4

Faults that the page may have. The spec states none of them as a rule, except
the first three, which it states as the page behaves:

1. The hover title of a port gives `u`, where `visual_grammar.md` answer 2
   says `path/u`. A wire's title writes `motor speed` for `motor/speed`.
2. A double-click on an ancestor's tree row selects the child on the path only
   for the root. `workspace.md` answer 3 says it of any ancestor.
3. An output of a closed assembly has a filled square even where a stage 1
   output feeds it, and the reader takes a filled square for stage 2.
   Unruled, and stated in 3.3.
4. `Copy` puts an empty text on the clipboard at the root, whose path reads
   `/`. `Detail.svelte:72`, no test.
5. On a failure without a structure the root inputs tab reads "No root
   inputs.", which the page cannot know. `RootInputs.svelte:47`.
6. The page never shows a failure's `policy`, which `failure_descriptor.md`
   answer 1 has so that a reader knows whether the list is complete.

7. With `face:` alone in the search field the tree goes blank, with neither the
   outline nor a result. `Search.svelte:30`, `Tree.svelte:94`.
8. On a connected tab that shows a dropped file, a click on a source location
   does nothing. The page asks the server, which refuses a file that nobody
   pushed. `App.svelte:678`. Read, not reproduced.
9. `write_descriptor(path, root)` opens the file before it builds, so an
   interrupted build leaves the old file empty. `src/RedstoneInspector.jl:42`.
10. The note "`ctl/inner` is not in this model; showing `ctl`" stays when a
    selection shows another level. It also shows when the path still exists
    and became a primitive, where it is false.
11. On a failure without a structure, `Q` and `E` lose the focus, and `/` then
    Escape leaves it in the search field. A review found both and left them.
12. The help page names the "claim badge" of a later stage in its line on the
    root input's tag. Its line on dimming leaves out the legend's line, and its
    line on a wire says gray, which holds in tier mode alone.
13. The README excuses the open socket because a local process "could read the
    files anyway". Another user of the same machine could not. 7.8 leaves the
    excuse out.

Records that promise what nothing does, and that the spec leaves out:

14. `initial_design.md` answer 5 has the descriptor carry the requester roster
   of the core's D-316. Neither the core's §13.9 nor its writer has it.
15. `initial_design.md` answer 6 groups the diagnostics of a failure without a
   structure by path. The page keeps the file's order.
16. `descriptor_design.md` answer 12 adds a schema file at each major. The core
   keeps one.
17. `live_session.md` answer 3 says that a session with several threads answers
    the page during a build. That depends on the thread pools of HTTP.jl and
    Julia, and no test pins it. 7.3 says that a long computation can delay the
    answers.

Rules on the format that the old records hold and the core's §13.9 lacks. They
are lost when the records go, unless the core takes them. That is a change in
the core's repo, with a clearance of its own:

18. What walk order is, which §13.9 uses and does not define. The page relies
    on it.
19. The order of an assembly's wires, local, then input, then output.
20. An empty collection that applies is an empty array, as a general rule.
21. A primitive root lists its inputs in both places.
22. `name` stands right after `kind`.
23. `UnknownPort` marks its node alone.
24. There is no descriptor method for a `Simulation`.

## Facts for the later stages

- **`code_rules.md`** takes from the first wave ELK's traps, listed in the
  claims of C and in `rules.md`, the click band of a region's outline, and
  that the development server never asks before unloading.
- **`code_rules.md`** takes from the second wave the notes under "Facts for
  other files" that follow here.
  - The palette's construction, measured in CIEDE2000, and the canvas's traps
    in `rules.md`.
  - Every control is a real button or link. WebKit gives no focus to a clicked
    one, and its `focus()` clears a text selection. Firefox fires no `focusout`
    when the focused element is removed. macOS may not report the release of `z`
    under Cmd. Playwright's `press("N")` sends no Shift.
  - The `bundle_dir` loop, and Vite's proxy with `extra_origins`. Revise reaches
    the handlers through `invokelatest`, and a struct change needs `stop!`. The
    suite uses port 0 and a stub bundle. The artifact is looked up at run time,
    never through the macro. The page shows "connected" before the server reads
    `hello`.
  - The tests cover the marks of a port and a wire, and a deployment's own
    warnings, with files edited by hand, since the core writes neither.
- **`release_rules.md`** takes from `build_release.md` the release job's order,
  the draft Release, the upload before the push, the atomic push, the resume
  rule, the rule on master's tip, the refusal of a lowered version, the six CI
  jobs, the install check, the `[skip ci]` case, the source setting of Pages,
  the form of the pin and when it moves, and the checklist. From `rules.md` it
  takes the four release traps and the images' settings.
- **`pending.md`** takes, at the next pin bump, that a file of format 6.1 loads
  with the note on a newer format until then. When the inspector registers,
  8.1's install line and its entry change.
- **Stale comments in the source.** The header of `RootInputs.svelte` says
  "The mark is this tab's alone". `diagnostics.ts` says "errors first" of a
  list that keeps the file's order.
- **The keyboard table (P5).** In `help.spec.ts` the constant `MAP_KEYS` reads
  `../../design/spec.md` and splits at `"\n## 6.2 The keys\n"`. The rest of the
  expression stays, and the draft gives its 31 rows. 6.2 can hold no second
  table.

- **Citations.** About 200 lines outside `design/` name a record, in 103
  files of the source and tests. Another 73 lines cite "answer N" without
  naming one, so the record comes from the lines around it. Some 30 cite an
  increment's ruling by number, and those stay when they name the increment.
- **Roadmap entries with no other record.** The pin to `ecf2bb7`, the pin to
  `ecc8e52`, whose folder holds probes alone, the library's icons and perhaps
  the `NoFeedthrough` mark. Increments 1 to 7 and 9 have their briefs. Check
  each before the roadmap goes.
- **The core's live pointers here.** `AGENTS.md` lines 23 and 74,
  `design/pending.md` line 92 and `design/spec.md` line 14271, at the core's
  `f9aa8bed`. Its log cites the old records as history, and stays.
- **`pending.md`** cites the records in most bullets. It takes the deferred
  views of `initial_design.md` answer 9 and the HTML export of
  `live_session.md` answer 9.

## Spots found stale while reading

The writers settle these against the code.

- `descriptor_design.md` answer 1 shows format 1.0 in its example.
- `initial_design.md` answer 15 gives a struct a triple line.
  `visual_grammar.md` answer 4 makes it a double line.
- `build_release.md` answer 3 counts three preferences. There are four.
- `build_release.md` answer 5 has the header check refuse a major 2 file. The
  tests refuse 5.0 and 7.0.
- `deployment_overlay.md` answer 16 announces eleven more deployments in its
  title and ten in its text.
- `rules.md` and `AGENTS.md` speak of briefs, which the core's increment
  rules no longer use.
