# Brief for the writers of `design/spec.md`

Every writer reads this file whole. Your prompt adds only your chapters and
the paths of your drafts.

## The task

The inspector's design is spread over eight records under `design/` and over
`frontend/MAP.md`. You write one or more chapters of the single spec that
replaces them. The spec states what the inspector does today, in the present
tense, with no history.

Read `outline.md` for your sections and their boundaries, then
`answers_map.md` for the old answers that feed them. Both are in this folder.
A rule that belongs to another chapter is cited, never restated.

## The chapters

| Writer | Chapters | Records | Map and other files | Code |
|---|---|---|---|---|
| pilot | 4 | `deployment_overlay.md` 3 to 6, 8 to 11; `workspace.md` 4, 6, 7 | the frame's bullets on timing | `lib/timing.ts`, `lib/detail.ts`, `frame/tabs/Timing.svelte`, `Chart.svelte`, `HeadList.svelte`, `frame/Detail.svelte` |
| reading and package | 1, 2, 7, 8 | `initial_design.md` to stage 1's end; `descriptor_design.md`; `failure_descriptor.md`; `live_session.md`; `build_release.md` 1, 6 to 8; `workspace.md` 10; `deployment_overlay.md` 1, 2 | `PROTOCOL.md`; the map's "Built once on load" and "The live tab"; the core's §13.2 and §13.9 | `src/`; `lib/loader.ts`, `tree.ts`, `resolve.ts`, `feedthrough.ts`, `level.ts`, `model.ts`, `protocol.ts`; `live/socket.ts` |
| drawing | 3 | `visual_grammar.md`; `initial_design.md` 12, 15; `deployment_overlay.md` 13, 14; `workspace.md` 3, 7, 8 | the map's "The canvas" | `src/canvas/`; `lib/rates.ts`, `wires.ts`, `icons.ts`, `regions.ts`, `view.ts`, `focus.ts`, `diagnostics.ts`, `routes.ts`, `events.ts`, `level.ts` |
| workspace | 5, 6 | `workspace.md`; `deployment_overlay.md` 4, 7, 14, 15; `build_release.md` 7 | the map's "Stores", "The frame", "The keyboard" | `App.svelte`, `src/frame/`, `src/state/`; `lib/detail.ts`, `outline.ts`, `search.ts`, `navigate.ts`, `prefix.ts`, `rekey.ts`, `analysis.ts`, `docstring.ts`, `help.ts`, `events.ts` |

Code paths are under `frontend/src/` unless they start with `src/`.

## What the spec says

- **What a user sees or relies on.** Name behaviour, not the code behind it.
  No file, function, store, CSS class or selector appears. The package's
  public API and the protocol's messages are the exceptions.
- **A number only when someone chose it.** State a threshold or a limit that
  a record rules or a check pins, such as the 500 base ticks of the chart.
  Leave a padding or a font size to the code.
- **The format belongs to the core.** Cite the core's §13.9 and state only
  what the page does with a field. If a record states a rule on the format
  that the core's spec lacks, report it. Do not write it.
- **Later stages stay out.** A slot reserved for stage 2, 3 or 4 is not
  mentioned, unless it shapes something drawn today.
- **Amendment notes are history.** The answer's text states the rule as it
  stands. Read a note only to understand a rule or to find a log entry.

## The code decides what is true

Check each rule against the code and the tests. A test's name states what it
pins, so grep the names first. When they disagree with a record:

1. Look for a later ruling in the records, in a dated note or in
   `design/increments/`. If one settles it, write the settled rule.
2. Otherwise write what the page does and report the disagreement, with the
   record's words, the code's `file:line`, and what the tests pin.

The map has bullets under "What the records do not fix, or where the page
differs". Nobody ruled on those. Write the ones that a user can see, and
list each one in your report as unruled.

## Style

The core's `Redstone.jl/design/rules/spec_rules.md` applies, in these
sections: "Sentences", "Section template", "Marking rulings", "Rationale"
and, from "Terms", the rule on one gloss at a term's first use. Its rules on
links, linkification, the battery and Part I do not apply.

- Write short sentences in the active voice, in plain words. No em dashes,
  few parentheses, no colon in the middle of a sentence.
- A section reads on its own. Say what problem it settles, then the rule,
  then an example where the prose runs long.
- A reason that explains a rule stays beside it. An argument against an
  alternative goes to the log.
- `§5.3` alone is a section of this spec. The core's is written "the core's
  §13.9", and its entries keep `D-nnn`.
- Bold marks a ruling's headline clause, once. Its citation is a placeholder,
  `(I-short-name)`, matching the title of your draft entry. The coordinator
  numbers them.

## The log

Draft an entry for each decision whose rejected alternative someone could
propose again. `answers_map.md` names candidates. Add one it lacks, and drop
one that does not hold, saying which. Use the core's template in
`Redstone.jl/design/rules/log_rules.md`, with the heading
`### I-short-name — Title`.

- A decision that was reversed becomes a Rejected item, with the evidence.
- A process, a file layout or an order of work earns no entry. A choice in
  how the bundle is released does, when it rejected a real alternative.
- An alternative that the core's log already rejects is cited, not repeated.

## What you deliver

Write these files in `drafts/` of this folder, with `N` your chapter:

- `chapter_N.md`: the sections, numbered as in the outline.
- `log_N.md`: the draft entries.
- `claims_N.md`: one line for each current rule in your sources, with its
  source, its section in your draft and its evidence in the code or a test.
  A rule you drop gets a line with the reason. The reviewer checks against it.
- `terms_N.md`: glossary entries for the terms your chapters coin.

If a write is refused, return that text in your final message, at most 30k
characters. Do not commit, and edit nothing outside `drafts/`.

Your final message stays under two pages:

1. The disagreements between records and code, the doubtful ones first.
2. The unruled behaviour you wrote down.
3. Rules on the format that the core's spec lacks.
4. Facts that belong in another file, each with that file: a source comment,
   `code_rules.md`, `release_rules.md`, `pending.md`.
5. Changes you suggest to the outline. Do not make them.

## Working

- Work in this worktree. Another writer may be working beside you, on other
  files in `drafts/`.
- Use `/bin/ls` or `fd`, never `ls`. Run no test suite and start no server.
- Read with grep and line ranges. Read your records' answers whole, and the
  code only as far as a rule needs.
- Your context ceiling is 500k tokens and the stopping point 450k. Write
  each section to its file as you finish it, so that nothing is lost.
