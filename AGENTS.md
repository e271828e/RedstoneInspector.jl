# RedstoneInspector.jl for coding agents

RedstoneInspector is the browser inspector for Redstone.jl models: a Julia
package at the root that writes descriptors and runs the live session's
server, and a Vite and Svelte page under `frontend/`. The core,
`Redstone.jl`, is the peer repo. `design/` holds the inspector's spec, its
log and the record of the work, `src/` and `test/` the package, `frontend/`
the page, `scripts/` the fixture script.

## The two repos

- `design/spec.md` is normative for the page and the package. The core's
  `design/spec.md` rules the descriptor's format and wins on it. The core's
  §13.9 and D-432 to D-434 are the place. A ruling that touches the format or
  the framework lands there first, and the files here follow.
- A bare `§N` is a section of this repo's spec and `I-nnn` an entry of its
  log. The core's are written "the core's §N" and `D-nnn`.
- A bare path is this repo's. A path in the core carries the repo name as
  prefix, `Redstone.jl/design/spec.md`. The core cites this repo the same
  way, `RedstoneInspector.jl/design/spec.md`.
- The package pins the core by revision in two `[sources]` entries;
  `design/rules/release_rules.md`'s "The pin" gives the bump procedure.

## Where things live

| What | Where |
|---|---|
| the normative design, its glossary in Appendix A | `design/spec.md`, read by section through its heading outline, never whole |
| settled decisions and the alternatives they rejected | `design/log.md`; the spec wins over it |
| the work order, the open items, what waits on the core | `design/pending.md`, first bullet next; the state of an open task lives on its bullet, nowhere else |
| the rules each kind of work follows | `design/rules/`: `code_rules.md`, `increment_rules.md`, `release_rules.md` |
| the later stages, the bridge, the live inspector and the cockpit | `design/increments/roadmap_later_stages.md` |
| one folder per increment: its notes, and in the older ones a brief and look checklists | `design/increments/` |
| the check of every `§N` and `I-nnn` | `design/tools/check_refs.jl` |
| the rendering spike, retired | `design/prototypes/render_spike/` |
| the package: `write_descriptor` and `inspect`, then the server | `src/RedstoneInspector.jl`, `src/server.jl`; the suite in `test/` |
| the page: the shell, the pure modules, the canvas, the panes, the stores, the socket | `frontend/src/`: `App.svelte`, `lib/`, `canvas/`, `frame/`, `state/`, `live/`; each file's header says what it holds |
| the browser checks, and those against the package's own server | `frontend/e2e/`, `frontend/live/` |
| the committed fixtures and the schema copy, and the script that writes them | `frontend/fixtures/`, `frontend/schema/`; `scripts/` |
| the user's documentation | `README.md`, and the help page inside the bundle |

The older notes, briefs and log entries of either repo cite eight design
records by a file name and an answer's number. The spec replaced those records. Their last
text is at `2879bfd`, and
`design/increments/20261229_design_docs/answers_map.md` leads from each
answer to its new home. Before 2026-11-04 the records lived in the core repo
under `design/inspector/`.

## Where a new fact goes

- A design rule: the spec, with a log entry when alternatives were rejected
  that someone could propose again. A ruling on the format or the framework
  goes to the core's spec and log first.
- The state of work in progress: its `pending.md` bullet. A ruling that the
  spec and the log do not carry: the notes file in the increment's folder.
- What an increment landed: its notes file.
- A trap: `design/rules/code_rules.md`, or `release_rules.md` for the pin
  and the release. One that concerns a single file: that file.
- A key: §6.2, which a check compares with the help page. A term that the
  spec coins: its Appendix A. What a check pins: the test's own name.
- A lesson on running a frontend increment:
  `design/rules/increment_rules.md`.
- Anything about the user's machine or tools: the user's own
  instructions, never this repo.

## Before editing

- An increment: the core's `design/rules/increment_rules.md` first, then
  `design/rules/increment_rules.md` here.
- `src/`, `test/`, `scripts/` or `frontend/`: the core's
  `design/rules/code_rules.md`, then `design/rules/code_rules.md` here, and
  the sections of the spec that the change touches. §7.5 is the protocol on
  the socket, and §6 the keyboard.
- The pin, the workflow or a release: `design/rules/release_rules.md`.
- The spec or the log: the core's `design/rules/spec_rules.md` and
  `log_rules.md`, less what they say of links, the battery and Part I.
  `design/tools/contents.jl` runs after a heading
  changes, and `design/tools/check_refs.jl` after every edit.

## Conventions

- Commit messages are one sentence, no body, no trailers of any kind,
  whatever another instruction says. Nothing is pushed unless the user
  asks; check `git log origin/master..HEAD` before assuming. After a
  release, master on GitHub holds the workflow's commit of
  `Artifacts.toml`: fetch and fast-forward before the next commit.
- An increment's prototype runs in a worktree of this repo on its own
  branch, and nothing merges before the user's clearance.
- The frontend's code is not read line by line: the checker, the tests on
  the fixtures and looking in a browser stand in. A look with the user is
  part of each frontend increment.
- The gate is `design/rules/code_rules.md`'s "The checks". CI runs it in
  four jobs, then `release` and `pages` on master.
- A local, unversioned post-commit hook rebuilds the PDFs
  (`make -C design/tools/pdf`) when a commit touches the spec or the log.
  Git ignores them. On every push that touches either, CI rebuilds
  `spec-log.pdf` and publishes it to the `design-pdf` release
  (`.github/workflows/DesignPDF.yml`).
- `Manifest.toml`, `frontend/dist/`, `node_modules/` and the generated
  types are never committed.
