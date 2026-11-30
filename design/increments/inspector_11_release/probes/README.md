# Increment 11's probes

The scripts behind the facts and the captures of the design session of
2026-11-27 (`../notes_inspector_11.md`). Each ran outside the tree and
takes its paths as arguments.

- `pack_twice.jl <dist>`: packs a built bundle twice with answer 6's
  calls and prints whether the tree hash and the tarball's SHA-256 agree.
  It writes two tarballs and an `Artifacts.toml` in the current folder and
  touches `<dist>/index.html`, so pass a copy. Run with plain `julia`.
  The tree hash agreed and the SHA-256 did not.
- `write_autopilot.jl <out>`: writes the descriptors of the core's
  `autopilot`, a build and a deployment, into `<out>`. Run with
  `julia --project=scripts` from the repo root.
- `write_variants.jl <out>`: the same for two retimed stand-ins, built by
  swapping `sample_times` through the core's `Group(g; …)`: one clock per
  assembly, and no clock with every rate in base ticks. They showed what
  fewer clocks look like and are not the reworked model.
- `capture_autopilot.mjs <dir> <port>` and
  `capture_variants.mjs <dir> <port> <name>…`: Playwright scripts that
  drop `<dir>/<name>.json` on a page served at `localhost:<port>` and save
  the root and the `cascade` level at 1200 by 750 and double density, the
  detail pane folded. Serve a built `dist` first, as with
  `python3 -m http.server <port> --directory <dist>`. They need a
  `node_modules` symlink beside them and a `package.json` of
  `{"type": "module"}` (`design/rules.md`, "A Playwright probe outside
  the tree").

Two facts had no script. Each is one call in an empty environment,
`julia --project=<empty folder>`:

```julia
using Pkg
Pkg.add(url = "https://github.com/e271828e/RedstoneInspector.jl")   # the core comes at the pin

Pkg.add(url = "https://github.com/e271828e/Redstone.jl")            # the core first, at its master
Pkg.add(url = "https://github.com/e271828e/RedstoneInspector.jl")   # the core stays at its master
```

## The mechanics' probes

The builder's and the reviewer's scripts, moved here at the close. Most
ran on a worktree of the branch `release-mechanics` and take the worktree
and a scratch folder as arguments. The mutants' strings match the code of
their day; a string that no longer matches is reported, never applied.

- `pkg_artifact.sh <worktree> <scratch>`: the prototype's questions 2 and
  3. A clone packs `dist` with `scripts/release.jl`, its address made
  `file://`, under a scratch depot. The root's `Pkg.instantiate` installed
  the package's own artifact, and `Pkg.add` downloaded from `file://`.
- `local_rehearsal.sh <worktree> <scratch>`: the Pkg half of ruling 1. A
  bare repo stands in for GitHub and a folder for the Release. It releases
  0.1.0 by the job's steps, adds it at `release` under a scratch depot,
  compares what `inspect`'s server serves with `dist`, then releases 0.1.1
  and runs `Pkg.update()`. Its last line is the last step's mutant.
- `live_mutants_build.sh <worktree> <scratch>`: ruling 3's five mutants
  of the real-server check, in Chromium alone. The missing favicon stays
  green there, since headless Chromium requests none; the builder's log
  has it red in Firefox.
- `live_mutants_review.sh <worktree> <scratch> [server|driver|page|all]`:
  the review's sixteen mutants of the server, the driver and the built
  page, each under `npm run live`. It prints each one's exit, time and the
  Julia drivers left. A zsh script.
- `pages_probe.mjs <url> <fixture>`: a hosted copy in Chromium and
  Firefox. It lists the requests, the sockets and the faults after a
  fixture is opened. The expected fault is the failed socket to `/ws`.
  It needs the `node_modules` symlink and `package.json` above.
- `capture_readme.mjs <fixtures> <port> <out>`: the captures the user
  chose the README's pictures from, by C2, against a `dist` served at
  `<port>`. Its last lines draw `failure_cycle` over three drawer heights,
  its last run. The same setup as the captures above.
- `readme_mutant.sh <frontend> <scratch> <name> <filter> <substitution>`:
  one mutant of `e2e/readme.spec.ts` for the README delta's check. It
  applies a Perl substitution, runs the filtered tests and compares the
  images with `<scratch>/base/`.
- `release_rule/`: the workflow's rule step run against a fake `git`.
  `run.sh <CI.yml> <version> [VAR=value …]` extracts the step from the
  workflow given and runs one case. `cases.sh <CI.yml>…` runs C25's twelve
  cases. On master's `CI.yml` at v0.1.0 they give C25's answers.
