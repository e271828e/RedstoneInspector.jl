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

Chapter 4 is written, in `drafts/`. Read its `chapter_4.md`, `log_4.md` and
the head of `claims_4.md` before you start, since they set the style.

Writers A, C and E are done too. Read the chapter files that border yours, and
cite what they rule instead of stating it again. Their rulings are C6 to C11 in
`notes_design_docs.md`.

| Writer | Sections | Records | Map and other files | Code and its tests |
|---|---|---|---|---|
| A | 1, 2 | `initial_design.md` to stage 1's end; `descriptor_design.md`; `failure_descriptor.md`; `workspace.md` 10; `deployment_overlay.md` 1, 2 | the map's "Built once on load"; the core's §13.2, §13.9 | `lib/loader.ts`, `tree.ts`, `resolve.ts`, `feedthrough.ts`, `level.ts`, `model.ts`; `open`, `example`, `leave` specs |
| B | 7, 8 | `live_session.md`; `build_release.md` 1, 6 to 8; `initial_design.md` 8, 10, 14; `workspace.md` 10 | `PROTOCOL.md`; the map's "The live tab" | `src/`, `test/`; `lib/protocol.ts`, `live/socket.ts`; `live`, `network` specs |
| C | 3.1 to 3.9 | `visual_grammar.md` 1 to 5, 7, 10; `initial_design.md` 12, 15; `deployment_overlay.md` 14 | the map's "The canvas" | `src/canvas/`; `lib/level.ts`, `wires.ts`, `icons.ts`, `regions.ts`; `draw`, `wires`, `icons`, `regions`, `zoom` specs |
| D | 3.10 to 3.15 | `visual_grammar.md` 6, 8, 9, 11; `deployment_overlay.md` 13; `workspace.md` 3, 7, 8 | the map's "The canvas" | `canvas/Canvas.svelte`, `palette.ts`; `lib/rates.ts`, `focus.ts`, `diagnostics.ts`, `routes.ts`, `view.ts`, `events.ts`; `colors`, `legend`, `overlay`, `events`, `focus`, `view` specs |
| E | 5.1 to 5.6 | `workspace.md` 1 to 4; `deployment_overlay.md` 14, 15; `build_release.md` 7; `visual_grammar.md` 11 | the map's "The frame" | `App.svelte`; `frame/Frame.svelte`, `Tree.svelte`, `Breadcrumb.svelte`, `Detail.svelte`, `StatusBar.svelte`, `Landing.svelte`; `lib/outline.ts`, `detail.ts`, `docstring.ts`; `frame`, `tree`, `header`, `select`, `detail`, `landing` specs |
| F | 5.7 to 5.12 | `workspace.md` 5 to 7; `deployment_overlay.md` 4, 7, 14 | the map's "The frame" | `frame/Search.svelte`, `Drawer.svelte`, `frame/tabs/`; `lib/search.ts`, `analysis.ts`, `diagnostics.ts`, `events.ts`; `search`, `drawer`, `analysis`, `order`, `events` specs |
| G | 5.13 to 5.15, 6 | `workspace.md` 8, 9, 11 | the map's "Stores", "The keyboard", "The frame" on focus | `App.svelte`, `src/state/`; `lib/navigate.ts`, `prefix.ts`, `rekey.ts`, `routes.ts`, `help.ts`; `keys`, `cursor`, `state`, `routes`, `help` specs |

A spec is `frontend/e2e/<name>.spec.ts`, and a unit test sits beside its
module.

Code paths are under `frontend/src/` unless they start with `src/`.

## What the spec says

- **What a user sees or relies on.** Name behaviour, not the code behind it.
  No file, function, store, CSS class or selector appears. The package's
  public API and the protocol's messages are the exceptions.
- **A number only when someone chose it.** State a number that a record
  rules, or that the user picked in a look, sizes included. The chart's 500
  base ticks and its 10 px are such. Leave every other size to the code.
- **The page's own words** are quoted where a test pins them or a reader would
  search for them.
- **The format belongs to the core.** Cite the core's §13.9 and state only
  what the page does with a field. If a record states a rule on the format
  that the core's spec lacks, report it. Do not write it.
- **Later stages stay out.** A slot reserved for stage 2, 3 or 4 is not
  mentioned, unless it shapes something drawn today.
- **The user's rulings are often outside the records.** Grep
  `design/increments/*/notes_*.md` and `look*.md` for your topics. They hold
  rulings and rejected options that no record repeats. Grep, never read whole.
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
- Bold marks a ruling that has a log entry here, once, on its headline
  clause. Its citation is a placeholder, `(I-short-name)`, matching the title
  of your draft entry. The coordinator numbers them. A rule with no entry
  stays plain. A ruling of the core's stays plain and cites the core's entry.
- A `###` heading divides only a section whose parts a reader looks up apart,
  as 4.3's tables.
- Introduce an example model once in the chapter, in the core's `Group` terms,
  and cite that section later. Never name a fixture.
- "Frame" means the grid of panes and nothing else. The old records and the
  code also use it for timing, where the spec says "reference" and "timing
  table" as 4.1 and 4.5 do. On the canvas a block is a box, and a region has an
  outline. A message of the protocol is a message.
- A chapter has one example model. Chapter 3's is `drive`, in 3.1. Chapter 5's
  is `world`, in 5.2. Use it where it serves, and add a small one only where it
  lacks what you explain.
- "Name-transparent container" is the core's term. "Transparent container"
  stands only in a quotation of the page.
- Wrap at 80 columns, tables and code apart.

## The log

Draft an entry for each decision whose rejected alternative someone could
propose again. `answers_map.md` names candidates. Add one it lacks, and drop
one that does not hold, saying which. Use the core's template in
`Redstone.jl/design/rules/log_rules.md`, with the heading
`### I-short-name — Title`.

- A decision that was reversed becomes a Rejected item, with the evidence.
- Leave out an alternative that has no recorded reason, unless the reason is
  plain. Say in your report which reasons you supplied.
- A process, a file layout or an order of work earns no entry. A choice in
  how the bundle is released does, when it rejected a real alternative.
- An alternative that the core's log already rejects is cited, not repeated.

## What you deliver

Write these files in `drafts/` of this folder, with `N` your letter:

- `chapter_N.md`: the sections, numbered as in the outline.
- `log_N.md`: the draft entries.
- `claims_N.md`: one line for each current rule in your sources, with its
  source, its section in your draft and its evidence in the code or a test.
  A rule you drop gets a line with the reason. The reviewer checks against it.
  Use the table form of `claims_4.md`, and write "read" where no test pins the
  rule.
- `terms_N.md`: glossary entries for the terms your chapters coin.

If a write is refused, return that text in your final message, at most 30k
characters. Do not commit, and edit nothing outside `drafts/`.

Your final message stays under two pages:

1. The disagreements between records and code, the doubtful ones first. Keep
   apart what looks like a fault of the page, and leave it out of the chapter.
   `notes_design_docs.md` lists the ones already found, under "For the user, at
   stage 4". Do not repeat them.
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
- Your context ceiling is 500k tokens and the stopping point 450k. The
  first four writers ended between 316k and 396k, so spend it with care. Write
  each section to its file as you finish it, so that nothing is lost.
