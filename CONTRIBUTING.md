# Contributing to RedstoneInspector.jl

How to build the page from a checkout, run the checks, bump the pin on the
core and make a release. Using the inspector is in `README.md`.
`AGENTS.md` routes the design records, `frontend/MAP.md` maps the page and
`frontend/PROTOCOL.md` the socket.

## Building from a checkout

A checkout serves the last release's page. To serve the page as it stands,
build it and point the package at it:

```sh
git clone https://github.com/e271828e/RedstoneInspector.jl
cd RedstoneInspector.jl
julia --project=. -e 'using Pkg; Pkg.instantiate()'
cd frontend && npm ci && npm run build
```

```julia
using Preferences, RedstoneInspector
Preferences.set_preferences!(RedstoneInspector, "bundle_dir" => "/path/to/RedstoneInspector.jl/frontend/dist")
```

## The checks

- `julia --project=test test/runtests.jl` runs the package suite.
- `frontend/`: `npm test`, `npm run check`, `npm run build`, then
  `npm run e2e` (run `npx playwright install chromium firefox` once).
  `npm run live` then checks the built page against `inspect`'s own server.
- `julia --project=scripts scripts/fixtures.jl` regenerates the committed
  fixtures and schema copy. CI fails if they drift.

To work on the live page with instant updates, set `extra_origins` to
`["http://localhost:5173"]` and run `npm run dev` in `frontend/`. Vite's dev
server forwards the socket to port 8601, so open `http://localhost:5173/`
and push with `inspect`.

## The pin

Redstone is unregistered. The root `Project.toml` and `scripts/Project.toml`
pin it by the same commit, and the fixture script refuses to run when they
differ. To bump, in one commit: set both revisions, delete `Manifest.toml`,
instantiate from the root, regenerate the fixtures and commit. Without
deleting the manifest, the fixture script refuses to run.

**When the pin moves.** A core change breaks the inspector when it bumps
the major of the descriptor's format or renames a name the package calls.
Until the core's first release a reader installs the core's master. So such
a change is followed at once by a pin bump and a release. After the first
release it is followed by a pin bump before the next core release, on a
branch, whose pull request runs the checks. The branch is not released, and
master keeps its pin and stays free to release. Each breaking core release
is followed at once by an inspector release, which merges the branch, and
the core's announcement waits for it. `design/build_release.md` answer 2 gives
the reasons and the form of each pin.

## Releasing

`Project.toml` holds the version, and nothing else states it. A release:

1. Check that the pin is where you want it, bumping it in its own commit
   first if the core moved. Look at the latest run's screenshots and at the
   live session once.
2. Bump `version` in `Project.toml` and push to master.
3. Once the run is green, open the README's five example links in Chrome
   and in Firefox, reloading each a few times past the cache, then drop a
   fixture on the hosted page.

Each release hosts the models the core's tutorial cites, one example and
one image each: the chapter-end models of its chapters 1, 4, 5, 6, 7 and 9.
The tutorial links an example's address and embeds an image's, so neither
name changes once the tutorial cites it (`design/build_release.md`
answer 6).

The run sees no tag for the new version and releases. It packs the built
page, uploads the tarball to a draft Release and commits the new
`Artifacts.toml` on master. It pushes master, the `release` branch and the
tag `vX.Y.Z` in one push, publishes the draft, and deploys the page, the
README's images and the examples its links open to Pages. Its last step installs the release in an empty
environment and compares the page it serves with the built one. Master on
GitHub is then one commit ahead of your clone, so pull before the next
change.

A run red only at its last step has already published the Release and
deployed Pages. Read that step's log.

The job owns the tag's Release. It deletes every draft at the tag before it
writes its own. That includes a draft written by hand. A run whose commit is no longer
master's tip releases nothing and says so. The run of the newer commit
releases instead. After a `[skip ci]` push, which starts no run, push again.
A version lower than the latest tag fails the run.

When a release goes wrong:

- If a publish failed and a new push came before a re-run, the new run's
  Julia jobs fail on the bundle's 404. Re-run the old run's failed job, which
  publishes the draft and deploys Pages, then re-run the new run.
- If master was force-pushed without the bot's commit, `release` is no
  longer an ancestor and every release push fails. Put the bot's commit
  back.
- If the `pages` job failed on fetching its artifact, re-run that job alone.
- If a Release was deleted by hand after its tag was pushed, release a new
  version.

## Layout

- `src/`: `write_descriptor`, `inspect` and the server.
- `test/`: the suite, with HTTP.jl's client standing in for the page.
- `frontend/`: the Vite and Svelte page, with its fixtures and schema copy.
- `scripts/`: the fixture script and its synthetic models.
- `design/`: the design records and the roadmap.
