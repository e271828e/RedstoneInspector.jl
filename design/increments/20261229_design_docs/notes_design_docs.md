# Notes on the design documentation's restructuring

Opened on 2026-12-29 on the branch `design-docs`, from master at `2879bfd`.
The worktree is `../RedstoneInspector.jl-worktrees/design_docs`.

The eight design records, the glossary, the roadmap, `rules.md`,
`frontend/MAP.md`, `frontend/PROTOCOL.md` and `CONTRIBUTING.md` give way to
the core's structure: one spec, one log, `pending.md` and `design/rules/`.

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
| 2. The pilot, chapter 4 | one high-tier agent | drafted on 2026-12-29, for the user's review |
| 3. The other chapters | seven high-tier agents, A to G in the brief, three or four at a time | |
| 4. Assembly and rulings | coordinator, user | |
| 5. The rules files and the facts that go to the source | one high-tier agent | |
| 6. The cold review, for rules lost or changed | one fresh high-tier agent | |
| 7. The citations, the check tool, then the gate | one mid-tier agent | |
| 8. The closing | coordinator, user | |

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

For later stages:

- `pending.md`: at the next pin bump, whether the head list shows
  `h_max_start`, which the core's format 6.1 adds (its D-590).
- `code_rules.md`: the traps on the chart's sticky labels and on the check of
  each column head against the law.

## Facts for the later stages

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
