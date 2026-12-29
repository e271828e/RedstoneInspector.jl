# Claims of stage 5, the rules files

Sources: `ru` is `design/rules.md` by its bullet, `map` is `frontend/MAP.md` by
its section, `ct` is `CONTRIBUTING.md`, `id`, `dd`, `vg`, `ws`, `ls`, `br` and
`do` are the old records with their answers, `rm` is `roadmap.md`, `no` is
`notes_design_docs.md`, "Facts for the later stages". Homes: `C` is
`rules/code_rules.md` with its heading, `R` is `rules/release_rules.md`, `N` is
`rules/increment_rules.md`, `L` is `increments/roadmap_later_stages.md`, `P` is
`pending.md`. Evidence is a file under `frontend/` unless it starts with `src/`,
`test/`, `scripts/` or `.github/`. "Record" marks a rule with no trace in the
tree beyond its source, a browser's or a tool's behaviour above all. Nothing ran
in this stage.

## The modules and the build

| rule | source | home | evidence |
|---|---|---|---|
| `lib/` is pure, but `fixtures.ts` | map, Layout | C, modules | read, the files' imports; `src/lib/loader.ts` for the two exceptions |
| the owners of `WebSocket`, local storage, `history`, colors, addresses | map, Layout | C, modules | grep; `src/live/socket.ts` 1, `src/canvas/palette.ts` 1 |
| `lib/` never imports `canvas/` | map, Layout | C, modules | `src/lib/rekey.ts` |
| `$state.raw` in the stores | ru, Svelte state; map, Stores | C, modules | `src/state/session.svelte.ts` 26 to 38 |
| who wires the panes | map, Layout | C, modules | `src/App.svelte`, `src/frame/Frame.svelte` 1 |
| every control is a real button or link | ws 11, no | C, modules | `src/App.svelte` `stopsOf`; narrowed, since the tree's rows, the hits and the canvas are none |
| the generated types, the hooks, the flag | br 4, map, scripts; dd 12 | C, generated types | `package.json` scripts, `.gitignore` |
| a `oneOf` can bring back an index signature | rm, format 6.0 | C, generated types | record |
| the pinned versions | ru, Versions | dropped: `package.json` has them | |
| the build from a checkout, `bundle_dir` | ct; ls 8 | C, checkout | `src/server.jl` `_bundle_directory` |
| the three loops, `extra_origins`, the proxy | ls 8, ct | C, checkout | `vite.config.ts` `server`; `src/server.jl` `start!` |
| the development server never asks | ws 10, no | C, checkout | `src/App.svelte` 128 |
| Revise through `invokelatest`, a struct change needs `stop!` | ls 8, no | C, checkout | `src/server.jl` `start!`, `stop!` |
| the review model, three checks | id 11 | C, the checks | |
| the gate's commands | ct, `AGENTS.md`, map | C, the checks | `package.json`; `.github/workflows/CI.yml`; `test/runtests.jl` 2. The flags are CI's, which `ct` leaves out |
| instantiate from the root | br 2, ct | C, the checks | the comment in `CI.yml` |
| the drift check prints nothing once committed | ru, New fixtures | C, the checks | `CI.yml`, `fixtures` |
| build first, port 4319 reused | ru, The preview server | C, the checks | `playwright.config.ts` |
| `npm ci` after a pull | ru, stale `node_modules` | C, the checks | record |
| the caret of `npm install` | ru | C, the checks | `package.json` has exact versions |
| never test on the development server | br 5 | C, the checks | `playwright.config.ts` |
| the repo's layout | br 3, ct, Layout | `AGENTS.md` | the tree |
| the package's dependencies | ls 10 | dropped: `Project.toml` | |
| the schema's home and dialect | dd 12 | dropped: the core's §13.9 | |

## The fixtures and the tests

| rule | source | home | evidence |
|---|---|---|---|
| committed, written at the pin, a reviewed diff | dd 16, ls 10, br 3 | C, fixtures | `scripts/fixtures.jl` |
| the names | br 3 | C, fixtures | `frontend/fixtures/` |
| a fixture shows what no other does; check that it does | do 16; ru, Before pinning | C, fixtures | comments in `scripts/fixtures.jl` |
| the rule on a copy | do 16; ru | C, fixtures | the tests that say "inline copy" |
| a file the core cannot write | do 16; ru | C, fixtures | `src/lib/loader.test.ts`, read in part |
| the two legal copies | do 16; ru, A wire mark | C, fixtures | `src/lib/diagnostics.test.ts` 14, 45; `e2e/overlay.spec.ts` 254 |
| an inline model needs `descriptor` | ru | C, fixtures | `src/lib/timing.ts` |
| qualified types in the script | ru, An imported name | C, fixtures | the comment in `scripts/fixtures.jl` |
| each fixture's facts, the table and its history | do 16 | dropped: `scripts/fixtures.jl` and `scripts/synthetic.jl` comment each; the rest is history | the first read whole, the second not |
| a test's name states its pin, a file beside its module | map, tests; br 5 | C, tests | the tree |
| geometric pins recomputed, effective opacity | ru, Frontend increments | C, tests | `e2e/fixtures.ts` `expectPillRows`, `effectiveOpacity` |
| no pixel comparison, no color value | br 5; map, Colors | C, tests | `src/canvas/palette.ts` 1 |
| the root case | ru | C, tests; N, oracle | |
| the package's suite, port 0, the stub, `JULIA_EDITOR` | ls 10, no | C, tests | `test/test_server.jl` 7, 9, 326 |
| the screenshots' names | map, browser checks | C, tests | `e2e/fixtures.ts` `shot` |
| the keys' table read by a check (P5) | ru; no | C, tests | `e2e/help.spec.ts` 20, which reads `MAP.md` until stage 7 |
| the hosted copy under every check, `/hosted/`, `**/examples/**` | ru; map | C, tests | `e2e/network.spec.ts` 45, `e2e/example.spec.ts` 18 |
| the live check's five things | br 5 | dropped: the header of `live/server.spec.ts` | |

## The traps

All from `ru`, "Frontend traps", unless marked.

| trap | home | evidence |
|---|---|---|
| the generator's placeholders, `kind?:` | C, TypeScript | the generated file of the main checkout, 21 to 29 |
| ajv strict; Node types; a literal union; Vitest's console | C, TypeScript | `src/lib/fixtures.test.ts` 15, `src/lib/fixtures.ts` 1; the last is record |
| local storage in Vitest; the session in unit tests | C, TypeScript | `src/state/prefs.svelte.ts` 66, `src/state/session.svelte.ts` 94 |
| narrowing in templates; whitespace; a newline in a title | C, Svelte | record |
| the wheel; `untrack`; a keyed `each` | C, Svelte | `src/canvas/Canvas.svelte` 240, 378 to 383; `src/App.svelte` 221 |
| a folded constant | C, Svelte | `src/lib/help.ts`, not read there |
| a missing file on the preview server; the socket against it | C, Svelte; C, tests | `e2e/example.spec.ts`; `vite.config.ts` `server` |
| ELK's components, cycle breaking, constraints, labels, regions, weight | C, ELK | `src/lib/level.ts` 172 to 252; `src/canvas/layout.ts` |
| ELK's pass of fourteen option sets | dropped: the comment at `ROOT_OPTIONS` | `src/lib/level.ts` 173 |
| ELK's position hints | dropped: I-009 | |
| unfilled shapes; thick arrowheads; a region's edge band; wires above a region | C, canvas | `src/canvas/Canvas.svelte` 570, 972; `e2e/regions.spec.ts` 62 |
| a pan on the bare svg; a right-click; Escape with the menu open | C, canvas | `src/canvas/Canvas.svelte` `pointerdown`, `contextmenu` |
| a fit before its legend | C, canvas | `src/canvas/Canvas.svelte` `draw` |
| an endpoint has no side | dropped: the comment at `sideOf` | `src/lib/diagnostics.ts` 127 |
| the palette | C, canvas; I-024 | `src/canvas/palette.ts` at `rate` |
| a double-click selects text; glyphs in the text color | dropped: comments at the two styles | `src/canvas/Canvas.svelte` styles |
| pills sharing an edge | dropped: §3.12 and the comment at `overlayBadges` | |
| `Delay`'s `K` | dropped: the comment in the code | `src/lib/icons.ts` 83 |
| the splitter's capture | dropped: the comment in the code | `src/frame/Frame.svelte` 24 |
| a break after a slash; word breaking; the default pane; a table in the narrow pane; uppercase; a sticky column | C, panes' layout | `src/frame/Detail.svelte` 126, 283, 347, 350, 373; `src/frame/tabs/Chart.svelte` 76 |
| a root shorter than its pane | C, panes' layout | `min-height: 100%` in `Tree.svelte` 143, `Detail.svelte` 279 |
| the drawer's scroller; keys scrolling the help page | dropped: `scrollerOf` and the help keys' comment | `src/App.svelte` |
| a legend line in a button | dropped: a style, seen at once | |
| `focus()` in WebKit; a focused node removed; `:focus-visible`; a selection through a click | C, focus | `src/App.svelte` 547 to 610, `src/frame/tabs/rowClick.ts` |
| a key under the help page; `#help`'s entry | C, focus | `src/App.svelte` `onkeydown`; `src/state/session.svelte.ts` 242 |
| the release of `z` | C, focus | `src/lib/prefix.ts` 18; under Cmd from `no` |
| Firefox's delay | C, focus; I-006 | `src/App.svelte` 165, `e2e/example.spec.ts` 185 |
| the Playwright traps, one bullet each | C, Playwright | `e2e/fixtures.ts`; `e2e/leave.spec.ts` 17; `e2e/landing.spec.ts` 88; `e2e/zoom.spec.ts` 13; `e2e/wires.spec.ts` 60; `e2e/keys.spec.ts` 166; the rest record |
| a check that wants the canvas's keys presses Tab | C, Playwright, as `w` | `src/App.svelte` `focusRegion`; changed, since `w` names the canvas |
| the retired words | C, Playwright | `e2e/help.spec.ts` 386 |
| fonts on Linux | C, tests; R, images | `e2e/readme.spec.ts` 1 |
| Firefox on macOS | C, Playwright | `playwright.config.ts` |
| the download's bytes; the status bar before a model; the search's hit rows; a stop for a group | dropped: comments in the code | `src/frame/StatusBar.svelte` 62, `src/App.svelte`, `src/frame/Search.svelte`, `focusStop` |
| a route's start; the overlay during a layout; `marked`'s instance; `untrack`'s reason | a comment, added in this stage | `src/lib/resolve.ts` `Route`; `src/canvas/Canvas.svelte`; `src/lib/docstring.ts` |
| the chain's pins under a focus; one `focusKey`; under from marks | dropped: the comments in the code | `src/lib/diagnostics.ts` `litBy`, `src/lib/routes.ts` `routeLit`; `src/canvas/Canvas.svelte` props; `src/lib/search.ts` `levelHits` |
| the consumers' order against the oracle's | dropped: `analysis.test.ts` pins it | record |
| a name collision; class collisions | dropped: svelte-check reports the first, the second is history | |
| a hash link inside the help page; `scrollIntoView` in a hidden pane; Tab from the search field | dropped: §5.15, §6.4 and the code | |
| a row's text; `blockBoxes` and the halo; the mode of a button's number | dropped: no test meets them today | |
| a column head as a term of the law | dropped: a check's own rule | `e2e/` not searched for it |
| `inspect` is not exported; the artifact at run time | C, the package | `src/server.jl` `_bundle_directory` |
| "Found ..." dates | dropped everywhere: history | |

## Increments

| rule | source | home | evidence |
|---|---|---|---|
| the worktree with `npm ci` | ru, The repo | N | |
| the map, its size and its upkeep | ru, The map | dropped: agreed point 2 | |
| the list of checks and screenshots | ru, The brief's checks | N, notes | in place of the brief's |
| the reviewer's work | ru, The brief's checks | N, review | |
| the look, one pass | ru, look-and-adjust | N, look | its place, before the docs, is this file's |
| nothing left on one machine | ru | N, one sentence; the rest is the core's step 10 | |
| routing for an agent | ru | N, prompts | without the map |
| the oracle, its definition, the third reading | ru, Frontend increments | N, oracle | the oracles in `design/increments/` |
| probes of a mechanism, a gesture, the generator | ru, Frontend increments | N, probes | |
| walk each check against the prose | ru | N, notes | |
| the mutant runner in place; reverting a mutant | ru, traps | N, pipeline | the core's tool includes `test/RedstoneTests.jl` |
| a fixed mark covers no other | ru | dropped: I-028 | |
| amending a record | ru | dropped: the core's `log_rules.md` | |

## The pin and the release

| rule | source | home | evidence |
|---|---|---|---|
| two entries, one revision, why twice | br 2, ct | R, pin | both `Project.toml`; `scripts/fixtures.jl` 9 to 22 |
| the bump in one commit | br 2, ct | R, pin | the same guard |
| the core pushes first | rm, `ecf2bb7` | R, pin | record |
| new counts from an oracle that gives the old ones | rm, `ecc8e52` | R, pin | `design/increments/20261207_pin_ecc8e52/probes/` |
| the majors in the tests | rm | R, pin | `e2e/live.spec.ts` 12, `e2e/help.spec.ts` |
| when the pin moves; its form after the first release | br 2, ct | R, pin; P | |
| a stale manifest in a worktree | ru, Pin traps | R, pin | the guard |
| the checklist | br 8, ct | R, making a release | |
| the registration's comment | br 1, 8 | R; P | |
| six jobs, the rule, the resume, the lowered version | br 6, ct | R, workflow | `.github/workflows/CI.yml` read whole |
| the order of a release, the atomic push, the last step | br 1, ct | R, workflow | the same |
| the source of Pages, set by hand | br 6 | R, workflow | record |
| the recoveries, `[skip ci]` | ct | R, wrong | the rule's step for the resume; the rest record |
| the images | br 6; map, README's images | R, images | `e2e/readme.spec.ts` |
| each image's settings | map | dropped: the test states them | the same |
| the scratch depot, a bare repo, one tree hash | ru, Release traps | R, traps | `CI.yml` "Pack the bundle" for the first |

## The later stages and the open items

| rule | source | home | evidence |
|---|---|---|---|
| one client and two sources, the handle-only rule, the plots view | id Scope | L, every stage | |
| the constraints owed to the bridge | id 4 | L, every stage | |
| stages 2 to 4 | id | L, moved by script | amendments folded in; `pending` and the peek cite the core's D-546 |
| the claim badge, the claim column, the widgets, the dock | vg 3, ws 1, 4, 6 | L, what stage 1 keeps free | §3.4 names the blank space |
| the messages of stage 2, a token, a protocol version | ls 5, `pending.md` | L, the same | |
| the format's additions | `pending.md` | L, the same | `StepError` is in no record that `pending.md` named |
| the deferred views | id 9 | P, last bullets | |
| the HTML export | ls 9 | P, last bullet | |
| `h_max_start`, a 6.1 file | no | P, Unordered | the core's D-590 |
| 8.1's install line and I-090 at the registration | no | P | |
| `layerChoiceConstraint` unprobed | `pending.md` | P, corrected | `increments/20261202_cycle_breaking/notes_cycle_breaking.md` 41 |
| the format free until the first release | `pending.md` | P, corrected | v0.1.0 is out; the core's D-483 |

## The roadmap's entries and the stale comments

| fact | source | home | evidence |
|---|---|---|---|
| the pin to `ecf2bb7` | rm | `increments/20261202_pin_ecf2bb7/notes_pin_ecf2bb7.md`, a new folder | no other record |
| the pin to `ecc8e52` | rm | `increments/20261207_pin_ecc8e52/notes_pin_ecc8e52.md` | the folder held probes alone |
| the library's icons | rm | `increments/20261116_library_icons/notes_library_icons.md`, a new folder | no other record |
| the `NoFeedthrough` mark | rm | not moved: `increments/20261204_pin_956242b/notes_pin_956242b.md` has its ruling 6 and its landing | lines 57 and 157 |
| every other entry | rm | not moved: each names a brief or a notes file that exists | the folders listed |
| "The mark is this tab's alone" | no | removed from `RootInputs.svelte` | `Detail.svelte` 102 shows it too |
| "errors first" | no | corrected in `diagnostics.ts` | `diagnosticsOf` there |
