# The tests' inline copies, the unit's notes

The record of the unit that acts on `audit.md`. On 2026-11-30 the
coordinator put its recommendations on the three questions of the
`pending.md` bullet to the user, who took them as the rulings and left
the rest to the coordinator with one direction: favor simplicity and
minimize future maintenance. Rulings 1 to 5 below are those
recommendations, each with its reason. Rulings 6 and 7 are the
coordinator's own, and so is the second half of ruling 4, which the cold
review's first finding asked for. The unit started at `1e13d72`, with the
pin at the core's `ecae8cb`.

## The rulings

1. **The loader is the page's one check on a file.** Past it, a file the
   core cannot write has no ruled behaviour: no test pins one, and no code
   serves one alone. A test that needs such a file goes, with the code
   written for it. The loader's own tests keep their malformed, older and
   newer files, which are the loader's cases.
   *Why:* the page validates nothing at runtime (`workspace.md` answer
   10). A response to an impossible file is code and tests to maintain for
   a state no reader sees.

2. **A face with no producer is no ruled case.** The core refuses an
   unfed input before it builds a structure
   (`Redstone.jl/src/structure.jl:456`, `build.jl:787-794`), so every
   input in a file's structure is fed, the root's own inputs apart.
   `workspace.md` answer 8 loses the sentence, and its clause on a push
   that "no longer resolves" the origin, which is the same case. The page
   loses the status bar's "nothing to trace", the pane's condition on the
   trace button and the word "nothing" under "Fed by". The three browser
   checks on `closed_loop` with a wire removed go, and the check on a long
   notice takes a notice a real file gives.
   *Why:* ruling 1. `pending.md` and `audit.md` cite answer 9 for the
   sentence; it is answer 8's.

3. **The other impossible files, by ruling 1.** A proposing algorithm
   with no `h_min` (the core's D-460): the assertion goes, and the guard
   on `h_min` stays where the type makes the field optional. An `h_min`
   above half of `h_max` (D-463): the test goes with the clamp it pins,
   since ⌊F/h_min⌋ ≥ ⌈F/h_max⌉ holds for every legal file, and a legal
   copy pins the bound at equality. An execution order that lacks a
   primitive: the assertions go.

4. **A legal file the core writes for no model today keeps its copy,
   labelled.** The format defines the field, a record rules how the page
   shows it, and no step of the core fills it yet. Two cases stand, and
   each one's tests say that the core writes no such file today.
   - A mark beside a structure. The format defines `marks` and
     `visual_grammar.md` answer 8 rules their drawing. Every kind that
     carries a port or a wire mark is raised before the structure step,
     so the copy is the only way to draw one. It becomes a
     `WireTypeMismatch`, whose port and wire both exist in the structure.
   - A deployment's own warning. The format keeps `deployment.warnings`
     and `deployment_overlay.md` answer 4 rules their rows and marks. The
     core fills the list with no kind since its D-485, so the row is
     invented.
   *Why:* neither is a model that cannot exist. Each is a field or a
   pairing of sections that a change in the core would fill, and the
   page's code for it is ruled and live. Whether a wire-pass failure
   should carry a structure is the core's question, entered in
   `pending.md`.

5. **An inline copy edits the fields of one object.** An edit that must
   reach a second object or a second section to keep the file true is the
   writer's, whatever a probe says of the result. For each copy the audit
   found inconsistent or stale, the remedy is the first that applies:
   - a committed fixture shows the property, so the test pins it there
     and the copy goes;
   - the stale field lies in the edited object and nothing else in the
     file depends on it, so the edit completes it;
   - the writer builds the case: an existing model deployed with other
     keywords where that is the whole case, else one new small synthetic
     model that holds as many cases as fit;
   - the writer's file would cost more than the pin is worth, so the test
     goes, named with its reason.
   *Why:* nothing reruns a probe at the next pin bump, while the drift
   check reruns the fixture script at each one. A copy kept on a probe's
   word is a file to re-verify by hand.

6. **Out of scope.** The synthetic structures of the audit's section 3,
   which are whole inputs built in the test and no copies. The copies the
   audit found sound.

7. **A warning moved onto another block edits its message too.** The
   test that an error wins over a warning on one block came back as a
   copy of `failure_probe` whose warning takes the path `t` and the
   message the core writes for a selection over `t`. The prototype had
   dropped it for want of a sixth fixture.
   *Why:* the warning is one object, its path is the child's path, and
   an empty selection adds no face, so the structure is the one the
   writer writes and nothing else in the file follows from the warning.

## Corrections to the audit

- The sentence on a face with no producer is `workspace.md` answer 8's,
  not answer 9's.
- A `WireTypeMismatch` can mark a wire from a root input: the core's
  `_check_wires` raises one with an empty producer path for the abstract
  co-consumers of a root input.
- An `EmptyFaceSelection` can sit on a primitive. Its path is the child
  the selection ran over, and `failure_probe`'s own sits at `s/g`.
- `session.test.ts` held one more copy of the face with no producer,
  which the audit did not list.

## The shape built

A high-tier agent prototyped the unit in the worktree
`RedstoneInspector.jl-worktrees/inline_copies`, on the branch
`inline-copies`, and the prototype is the implementation.

- `scripts/synthetic.jl` gains, before the module's end so that no
  existing fixture's locations move: `Sink`, a continuous primitive with
  one input and no output; `anchors()`; `whole_seconds()`; the user
  assemblies `Ctl` and `Loop`; and `failure_user_types()`.
  `scripts/fixtures.jl` writes the five fixtures below.
- `frontend/src/lib/timing.ts`: `stepsPerFrame` loses the clamp.
- `frontend/src/App.svelte`: `traceFrom` traces any face, and the
  selection's origin no longer asks for a route.
  `frontend/src/frame/Detail.svelte`: "Fed by" ends in "itself".
  `frontend/src/state/session.svelte.ts`: on a push the route stays when
  its origin rekeys, with no second check that it resolves.
- The tests: the helpers `without`, `portless`, `primitiveRootDep`,
  `unfed` and `userCtl` go with the copies they built, and the imports
  they alone used.
- `frontend/MAP.md`: five lines, on the trace action, the route across a
  push and the `t` key.

## The new fixtures

62,388 bytes in five files. The drift check shows them alone.

| fixture | model | bytes | what it shows |
|---|---|---|---|
| `anchors` | `Synthetic.anchors()`, a build | 25,567 | the pool's order with a period's entry before an offset's, an unfactored cofactor, an exact tie across two anchors, a grandparent scope, a primitive with no output |
| `whole_seconds_deployment` | `Synthetic.whole_seconds()` at `Δt_frame = 1//100`, `Δt_base = 1//1` | 21,123 | a whole-second grid, a hyperperiod past `2^53`, the chart omitted at the default threshold, the sort by exact `Δt` |
| `discrete_root_deployment` | `Synthetic.ZOH()` as the root at `Δt_frame = 1//100`, `Δt_base = 1//150` | 3,214 | `/` as a splitting row, the singular counts, a root input pinned by tier, the root's scope row at `(1, 0)` |
| `event_root` | `Synthetic.Bouncer(0.8)` as the root, a build | 2,246 | a primitive root's event |
| `failure_user_types` | `Synthetic.failure_user_types()`, a failure | 10,238 | a loop whose hops user types hold, each located |

## Each audited site

By the audit's line numbers at `5f21af2`.

- `timing.test.ts`. 101, 114 and 480: `anchors`. 107, 166, 295 and 354:
  `whole_seconds_deployment`; the build half of 166 went, `library`'s
  palette-order test pinning it. `primitiveRootDep` and 488:
  `discrete_root_deployment`, 488 now expecting `Dₛ = 1` and `Φₛ = 0`.
  263: the assertion on a proposing method with no `h_min` went. 267: a
  legal copy at equality, `h_max = 1/120` and `h_min = 1/240` under a
  1/100 frame, reading "2 to 2, as proposed".
- `diagnostics.test.ts`. `synthetic()`: the writer's `WireTypeMismatch`
  row on `plant/power → ctl/y`, its four tests renamed. 157: ruling 7.
  166: rewritten on the sound copies of a deployment's own warning, at
  the root and at `fast`. 262 and 275: one test on `failure_user_types`,
  all four hops linked; a user type whose row locates no wires does not
  exist, the core locating every method of one.
- `events.test.ts` 120 and `events.spec.ts` 106: `event_root`.
- `analysis.test.ts`. `without`: gone. `portless`: `anchors`' sink.
  175: `discrete_root_deployment`.
- `rekey.test.ts` 41: the real pair `rates` and `timing`, whose
  `fast/outer` has lost its output face. `focus.test.ts` 109: the same
  pair, `rates`' `fast` at anchor 1 and `timing`'s at anchor 2.
  `rates.test.ts` 45: `anchors`' tie.
- `e2e/timing.spec.ts` 179 and 185: `whole_seconds_deployment` and
  `anchors`. 339 and 350: one check on `whole_seconds_deployment`.
- `e2e/drawer.spec.ts` 133 and `cursor.spec.ts` 664:
  `failure_user_types`. `drawer.spec.ts` 218, an error at the root's
  path: dropped. Past the structure step an error sits on a primitive,
  so the case needs a failing primitive root, a file of its own, and the
  root's own mark stays pinned by a deployment's warning at the root.
  One pin went with it: the title of a row's own mark that counts an
  error and a warning, "1 error, 1 warning". The own form with one kind
  and the mixed form beneath a row both stay pinned. A browser check on
  ruling 7's copy, whose `t` holds an error and a warning of its own,
  could pin the title; the unit leaves it.
- `e2e/routes.spec.ts` 189: the three checks went. The notice's `code`
  and its clearing on the next selection moved to the push of `rates`
  over `closed_loop`, and "an output face reads itself" stays on
  `closed_loop`. `e2e/frame.spec.ts` 259: the long notice is now the one
  `>` gives with the canvas focused.
- `session.test.ts`: the copy the audit missed went, its two real pins
  moved to the tests on a push.

## The readings the prototype took

Each stands.

- The session's check that a kept route still resolves went with the
  status message, as code that serves an impossible file alone.
- The notice of a cleared route keeps its words, "no longer resolves in
  this model", which hold for a dropped origin.
- "Fed by" ends in a plain "itself": in a file the core writes, the face
  left is an output.
- The marks' copy takes the local wire `plant/power → ctl/y`, and its
  row is the writer's own, from `probes/mismatch.jl`.
- The draw table of `e2e/draw.spec.ts` gained a row per new fixture,
  from `probes/drawrows.mjs`, whose definitions give back the committed
  rows of `rates`, `timing`, `primitive` and `closed_loop`.

## What the tests pin, with the mutant that turns each red

Run, each red and then restored:

- `focus.test.ts`, an anchor followed by its key: the lookup keeping the
  index.
- `timing.test.ts`, a discrete primitive root reading the root: the
  root's fallback at `D = 2`.
- `timing.test.ts`, the range meeting at equality: the upper count
  rounded up.
- `timing.test.ts`, the hyperperiod past `2^53`: the lcm passed through
  a `Number`.
- `timing.test.ts`, the sort by exact `Δt`: the sort switched off.
- `timing.test.ts`, the pool's order: the pool reversed.
- `rates.test.ts`, the exact tie: `D` compared before the anchor's
  index.
- `diagnostics.test.ts`, the marks: the wire marks skipped, two tests
  red.
- `diagnostics.test.ts`, the error winning: the later severity kept.

Not run: the grid report's lines on `whole_seconds_deployment` and
`anchors` (the prime lines made unconditional), the sink (positions
counted over the whole order), the root input's pin (the root path
ignored), the rekey pair (the face check dropped), `event_root` (the
root excluded from the events), `failure_user_types` (the location
lookup dropped), the notice's clearing (the notice kept on a
selection), and the long notice (the ellipsis removed).

## The gate

At the prototype's last run: 886 unit tests in 31 files, from 836; the
checker clean over 414 files; the build; 845 browser checks passed and 4
skipped, where the roadmap had 833 and 4 at `1e13d72`; 2 checks in `npm run live`; 131 Julia tests;
the drift check showing the five new files alone. The 30 fixtures hold
1,624,091 bytes over 29 structures, and `frontend/MAP.md` stands at 694
lines.

## Bookkeeping

- `workspace.md` answer 8, `deployment_overlay.md` answers 9 and 16 and
  `rules.md`'s two entries, on pinning a property and on a wire mark,
  each amended in place.
- `pending.md`: the bullet "The tests' inline copies" retired, and "A
  mark beside a structure" added.
- `roadmap.md`: the entry "The tests' inline copies".
- `probes/`: the audit's five, and the unit's `build.jl`,
  `mismatch.jl`, `drawrows.mjs` and the two Vitest probes with their
  outputs.

## Out of scope

- The audit's section 3, the structures built whole in a test.
- Whether a wire-pass failure carries a structure, the core's question
  (`pending.md`, "A mark beside a structure").
- A look: the page draws every file the core writes as before.

## The cold review

An independent high-tier agent, over the branch from `1e13d72`. It
checks the rulings against the tree: that no test past the loader's
pins a file the core cannot write, ruling 4's labelled copies apart; that
every inline copy left edits one object; that each removal on the page
changes nothing for a committed fixture; and that each new fixture
shows what its row above says. It runs the mutants not yet run, each on
a scratch copy, and the gate. Empty is acceptable.

## The review's record

The cold review ran on `7ae5d83`. Its verdict: the code holds. A probe
over the 29 fixtures with a structure made 3,265 face selections, every
pin and port on both sides at every level and 981 wires, and checked 824
inputs below the root: each has a route and a producer, so the page's
removals are dead for every file the core writes. The core resolves
`h_max` to at most the frame and then refuses an `h_min` above half of
it, so no legal file reached the clamp. Every mutant listed above as not
run came back red, and so did three of those run. The gate matched the
figures above, runner by runner. Four findings:

- **F1, the rule overstated.** Copies that give a deployment a warning
  of its own stayed, in `diagnostics.test.ts`, `session.test.ts` and
  `e2e/drawer.spec.ts`, where the records said the marks' copy was the
  one copy of a file the core does not write. Ruled as the second half
  of ruling 4: the tests are labelled, and `rules.md`,
  `deployment_overlay.md` answer 16 and the roadmap name both cases.
  `session.test.ts` also gave `descent` the cycle of `failure_cycle` as
  a warning, a file the core cannot write, which the audit had missed;
  its two pins moved onto the `warning` fixture.
- **F2, a lost pin.** With the copies at 720 and 3600 base ticks gone,
  the chart's default threshold was tested nowhere below about 6·10²⁸.
  `timing.test.ts` now calls `chartFit` with no threshold on a joint
  period of 500 base ticks, drawn, and of 501, omitted. Mutant, run and
  red: the default raised to a million.
- **F3, a lost pin, accepted.** The title of a row's own mark that
  counts an error and a warning went with `drawer.spec.ts` 218, named
  under "Each audited site" with the check that could pin it.
- **F4, an invented message.** The marks' copy's warning at `plant`, the
  warning `e2e/overlay.spec.ts` appends at `ctl`, and the build's warning
  in the deployment-warning helper each take the message the core writes
  for a selection over that child, by ruling 7. The last moved from the
  root's path to `staggered`, a child's, so the root is no longer pinned
  as its own mark with a count of two; it stays pinned as its own with
  one, and as not its own with two.

After the fixes: 887 unit tests, the checker clean, and the two specs
touched, `drawer.spec.ts` and `overlay.spec.ts`, at 55 passed and 1
skipped in both browsers.

The delta check ran on `f34e09c`, the reviewer resumed. Each fix holds:
every test that gives a deployment its own warning is labelled, no
record contradicts ruling 4, the three messages match the core's for
their children's faces, and the threshold's mutant is red, as is one
that moves the limit by a tick. One correction, D1: these notes gave a
failing primitive root as what the lost title needs, where ruling 7's
copy would do; the two sentences above now say so. The gate on
`f34e09c`: 131 Julia tests, the drift check empty, 887 unit tests in 31
files, the checker clean over 414 files, the build, 845 browser checks
passed and 4 skipped, and 2 checks in `npm run live`.
