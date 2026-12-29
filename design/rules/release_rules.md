# Release rules

How the pin on the core moves, how a release is made, and what to do when one
goes wrong. What a release holds and why is chapter 8 of `design/spec.md`. The
workflow is `.github/workflows/CI.yml`, and it decides where this file differs.

## The pin

Redstone is not registered, so the inspector pins it by commit. Two entries hold
the same revision:

```toml
# Project.toml, the package
[sources]
Redstone = {url = "https://github.com/e271828e/Redstone.jl", rev = "bd0dfa7…"}

# scripts/Project.toml, the fixture script
[sources]
RedstoneInspector = {path = ".."}
RedstoneExamples = {url = "https://github.com/e271828e/Redstone.jl", subdir = "examples", rev = "bd0dfa7…"}
```

The core's examples are a second package in its repository. They stay out of the
package's own dependencies, which spares every user what they bring along. The
revision is written twice because Pkg reads the `[sources]` of the workspace's
own projects alone. The fixture script refuses to run when the two differ, or
when `Manifest.toml` holds another revision.

**A bump is one commit.** To make it:

1. Check that the core has pushed the revision. A checkout cannot resolve it
   before.
2. Set both revisions.
3. Delete `Manifest.toml` and instantiate from the root.
4. Run `julia --project=scripts scripts/fixtures.jl`, and read the diff of the
   fixtures and of the schema copy.
5. Change what the page and the tests need to follow the core.

- **A test's new count comes from a script that first reproduces the old one**
  on the old fixture. Never copy it from the page's own output.
- **A new major moves literals in the tests.** The checks state the major that
  the page reads and refuse a file one below it, so grep `major` under
  `frontend/src/` and `frontend/e2e/`.
- **A worktree that a bump passes through, as in a rebase, keeps its old
  manifest.** `Pkg.instantiate()` does not refresh it and the Julia tests pass
  on it. Only the fixture script notices.

### When the pin moves

A change in the core breaks the inspector when it raises the major version of
the descriptor's format or renames something that the package calls.

- **Until the core's first release**, a reader installs the core's main branch.
  Such a change is followed at once by a pin bump and a release here.
- **After it**, a reader installs registered versions, and the core's main
  branch can run ahead of them. Such a change is followed by a bump on a branch,
  before the core's next release. A pull request runs the checks on it. The
  branch is never released, since no registered core writes the format that its
  page reads. Master keeps its pin and stays free to release.
- **Each breaking release of the core is followed at once by a release here**,
  which merges that branch. The core's announcement waits for it.

### The pin after the core's first release

A registered package cannot pin a dependency by commit, and an equality bound in
the root would refuse every other Redstone in a user's environment. So the root
gives a range and the scripts hold the exact version:

- the root's `[sources]` entry becomes a `[compat]` range, such as `"0.2"`;
- in `scripts/Project.toml`, the examples' revision becomes the release's tag,
  `rev = "v0.2.0"`, and Redstone joins its `[deps]`, with
  `[compat] Redstone = "=0.2.0"`.

The tests and the fixtures then still run on one Redstone, and only a commit
moves it. The branch that prepares for a core release names the core by revision
again, in both projects, with bounds that admit the version that the core's main
branch states. Merging it turns the entries back into the range and the tag. The
root's range moves with the pin when a bump crosses a minor version of Redstone.

## Making a release

`Project.toml` holds the version, and nothing else states it (§8.1).
`package.json` stays at `0.0.0`, which nobody reads.

1. Check that the pin is where you want it, and bump it in its own commit first
   if the core moved. Look at the screenshots of the latest run, and once at the
   live session.
2. Raise `version` in `Project.toml` and push to master.
3. When the run is green, open every hosted example (§8.3) in Chrome and in
   Firefox, by its link. Reload each a few times past the cache, since a fault
   of Firefox shows only after a few loads. Then drop a fixture on the hosted
   page.
4. Pull. Master on GitHub is one commit ahead of your clone.

When the inspector is registered, the comment that registers a version goes on
the commit that the workflow tagged. The commit that raised the version does not
hold the new `Artifacts.toml`.

## What the workflow does

One workflow has six jobs, because a release may run only after every check. It
runs on a push to master, on a pull request and by hand.

| job | what it does |
|---|---|
| `julia` | runs the package's suite, on Linux and Windows, since the server has lines for each system |
| `fixtures` | writes the fixtures and the schema copy again, and fails if they changed |
| `frontend` | runs the checker, the unit tests, the build and the browser checks; uploads the screenshots, `dist/` and the images |
| `live` | runs `npm run live` on that `dist/` |
| `release` | needs the four above, and never runs on a pull request |
| `pages` | deploys the hosted copy, when `release` says so |

`release` starts with one rule, on the version that `Project.toml` states:

| the tag `v<version>` | the run | what happens |
|---|---|---|
| absent | on master's last commit | a release |
| absent | on an older commit of master | nothing, and the run says so; the newer commit's run releases |
| absent, and the version is lower than the latest tag | any | the job fails |
| on a commit whose parent is the run's | a second run of a release | a resume: it publishes the draft if it is still one, and deploys Pages if `release` stands at that tag |
| on another commit | an ordinary push | nothing |

A run on another branch than master releases nothing. A release then does this,
in an order that matters:

1. It packs `frontend`'s `dist/` with `scripts/release.jl`, which writes both
   hashes into `Artifacts.toml`. It never builds the page again, so the released
   files are the tested ones.
2. It deletes every draft Release at the tag, one written by hand included, and
   uploads the tarball to a new draft. This comes before the push because a
   tarball packed again has another hash.
3. It commits `Artifacts.toml` and pushes master, the branch `release` and the
   tag in one atomic push. A failure before this point leaves nothing behind
   that a second run of the job does not clear.
4. It publishes the draft.
5. It installs the release in an empty environment and compares the `index.html`
   that it serves with that of `dist/`. The release is public by then, so this
   step stops nothing.

`pages` deploys `dist/`, with the images in `img/` and the examples in
`examples/`. It runs even when step 5 failed. The examples are listed by name in
that job, so a new one joins there and in §8.3.

A push made with the workflow's token starts no run. The tagged commit therefore
has no run of its own. It differs from its parent, which has one, in
`Artifacts.toml` alone.

Two settings stand outside the repository. In GitHub, the source of Pages is
"GitHub Actions", set once by hand. The environment `github-pages` deploys from
master alone.

## When a release goes wrong

- **The run is red at its last step alone.** The Release is public and Pages is
  deployed. Read that step's log.
- **Publishing failed, and a new push came before a second run.** The new run's
  Julia jobs fail, since the tarball answers 404. Run the old run's failed job
  again, which publishes the draft and deploys Pages. Then run the new run
  again.
- **The `pages` job failed to fetch its files.** Run that job alone again.
- **Every release push fails.** Someone forced master to a state without the
  workflow's commit, so `release` is no longer an ancestor. Put that commit
  back.
- **Someone deleted a Release by hand after its tag was pushed.** Release a new
  version.
- **Nothing ran after a push.** Its message held `[skip ci]`. Push again.

## The images

`e2e/readme.spec.ts` draws the images of the README and of the core's tutorial
(§8.3), in Chromium alone, at 1200 by 750 px and double density. It writes them
to `e2e/readme/`, which Git ignores, and never into `dist/`, which the release
packs. The `frontend` job uploads the folder as `readme`.

- Each image's color mode, folded panes and sizes are preferences that the test
  writes before the page loads. The test gives the reason beside each choice
  that needs one.
- A tutorial image uses rate colors where its level draws more than one rate.
- CI draws them in the runner's own fonts, which are wider than a Mac's. Each
  capture therefore checks that the level's path is whole and that no tab of the
  drawer wraps. No font is installed for it, since the image would then show one
  that no user's page has.

## Traps

- **A clean depot is `JULIA_DEPOT_PATH="X:"`.** The empty entry adds the depots
  that come with Julia, and not `~/.julia`.
- **`Pkg.add(url = …)` refuses the plain path of a bare repository.** It takes
  the `file://` address.
- **No two releases share a tree hash**, since the version is built into the
  page. A page cannot be carried from one release to the next.
