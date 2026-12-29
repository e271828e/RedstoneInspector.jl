# Increment rules

The core's `Redstone.jl/design/rules/increment_rules.md` rules an increment
here, its light path included. This file holds only what differs, which is
mostly the frontend's. The code's rules are `code_rules.md`, and those of the
pin and the release are `release_rules.md`.

## What differs in the pipeline

- **A ruling on the descriptor's format or on the framework lands in the core
  first**, in its spec and its log. The inspector follows with a pin bump.
- **The worktree** stands under `../RedstoneInspector.jl-worktrees/`. Run
  `npm ci` in its `frontend/`, and instantiate its root where the work needs
  Julia. The fixtures are committed, so most frontend work does not.
- **The gate** is all the checks of `code_rules.md`, in both browsers.
- **Two frontend increments run at once only when their files are disjoint**,
  each in its own worktree. The second is rebased on the first before it merges.
- **The docs check** is `design/tools/check_refs.jl`, which finds every `§N` and
  `I-nnn` that does not resolve. The core's battery, its companions, its
  inventory and its performance figures have no counterpart here.
- **The core's mutant runner runs the core's tests alone.** An increment here
  keeps its own small runner beside its set of mutants. One that swaps source
  files in place shows a mutant to whoever reads the tree meanwhile, so nobody
  reads or edits `src/` until it has put the last file back. It restores from a
  copy, since `git checkout -- <file>` also drops the uncommitted change under
  the mutant.
- **An oracle or a capture script that a later increment needs** is committed in
  the increment's folder, with its paths as arguments.

## The user's look

No reader judges how a page looks from its code, and no record can specify it to
the end. So a frontend increment stops for the user once more than the core's
does, after the review's fixes and before the docs.

- The user looks at the screenshots of a run, and at the page under
  `npm run dev` with the fixtures.
- What the user asks to change goes to the prototyper as findings. An increment
  has one such pass. What needs more becomes a bullet in `pending.md`.
- A rule that the user sets in a look enters the notes like any other ruling.

## The notes

Beside what the core asks for, a frontend increment's notes list the unit tests
and the browser checks that it adds, each with the rule it pins, and the
screenshots that the user will look at. No reader judges the code, so this list
is what defines the work as done.

- **Walk each check against the rule's own words before the build starts.** The
  prototyper follows the check where the two differ.
- **State a rule on geometry as a rule**, such as the nearest block, and never
  as a list of numbers.

## Probes before the build

- **A mechanism that nobody has tried is probed first**, in a scratch test over
  the real modules. An option of ELK is the usual case. What the probe rules out
  enters the notes with its evidence.
- **A rule on a gesture is probed in the browser, event by event**, for a click,
  a drag, a text selection or the focus. Then walk the rule against the same
  gesture made twice. The guard on a row's click was amended twice after its
  build for want of this.
- **A change of the schema is probed on the type generator** and on
  `tsc --strict`, in a file outside the tree. The way the schema is written
  decides whether the core needs a commit first.

## The oracle and the review

- **The derivations are pinned by an independent oracle.** It is a Python script
  over the committed fixtures that computes each number again. Where the core
  has a function for the same thing, the oracle is also compared with that, on
  the same models, through the `scripts` project.
- **An oracle uses the same definition as the module.** Both can share one
  mistake for that reason, so check a rule over nodes at the root before it
  enters either.
- **The reviewer writes a third reading, from the spec**, and compares it with
  the oracle and the modules. A disagreement is a finding.
- **The reviewer does not read the frontend's code for style.** They run the
  gate, revert each fix alone to see a check go red, and read the screenshots
  against the spec.

## Prompts

- A prompt names the sections of the spec that the work needs, by number, and
  never the whole file.
- An agent sends the output of Vite and Playwright through `tail`, and never
  reads ELK's bundle or `node_modules/`.
