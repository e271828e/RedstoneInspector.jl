# Cycle breaking that counts block pairs, notes

ELK's `GREEDY_MODEL_ORDER` reversed the fewest wires, declaration order
only breaking ties (`../../rules.md`, "ELK's cycle breaking"). On
`flight_modes`' root `selection` sends each controller three wires and
takes two back, so ELK reversed the forward pair and drew `[selection,
sensing]`, `[cascade, tracker, actuators]`, `[plant]`, with `plant →
sensing`'s five wires backward (the user's look on 2026-12-02). The page
now decides which wires run backward, by declaration order within each
feedback loop, and hands ELK that choice; one region shape no fixture has
departs from it (out of scope, below). It meets the work order's first
bullet of `../../pending.md`, "Cycle breaking that counts block pairs, not
wires".

The coordinator ran the unit on 2026-12-02, the user reachable, in the
worktree `~/.julia/dev/RedstoneInspector.jl-cycles`, branch
`probe-cycle-breaking`, from `f83a9af`. The prototype is the
implementation, so this file is the record and there is no brief
(the core's `design/rules/increment_rules.md`, step 3; the user's word).

## Rulings

The user's, on the probe's results.

1. **The page computes the ranks and hands them to ELK's `INTERACTIVE`
   cycle breaking as each block's x.** Within a feedback loop, a strongly
   connected component of the children's pair graph, a pair runs forward
   in declaration order; a pair between loops always runs forward; the
   ranks place, each time, the first declared child whose forward
   predecessors are placed. A pair's wire count never enters. Rejected,
   with the probe's evidence below: ELK's `SCC_CONNECTIVITY` and
   `SCC_NODE_TYPE`, which drew the same as the page wherever they
   finished but ran past two minutes on `large`'s root, nine for
   `SCC_CONNECTIVITY` in the review, and ELK runs on the main thread;
   `MODEL_ORDER`, which reverses pairs on no loop and worsens `cascade`
   and `library`; `DEPTH_FIRST`, `DFS_NODE_ORDER` and
   `BFS_NODE_ORDER`, which scramble the order left to right; the greedy
   heuristic of Eades, Lin and Smyth over pairs, which still starts
   `flight_modes` at `sensing`; per-edge `priority.direction`, which
   carries the page's choice as exactly as positions do but only under a
   greedy breaker; `layerChoiceConstraint`, which ELK ignores here; and
   copying `SCC_CONNECTIVITY`'s own rule (the first and last blocks by
   declaration, the side with fewer wires reversed), which counts wires
   again and is harder to state.
2. **The root input pins' order stays out of this unit.** The ranks move
   `flight_modes`' root pins to `δe_pilot`, `δt_pilot`, `mode`, `h_ref`,
   `V_ref` and swap `large`'s `u2` and `u3`; they already stood out of
   declaration order on `closed_loop`'s root and both `cascade` levels.
   The declared order was given up in increment 6 and again on 2026-11-26
   (`../../rules.md`, "ELK's in-layer constraints"); the look pass judges
   it, and a pending item follows if it bothers the user.
3. **`whole_seconds_deployment` takes the legend check that wants the fit
   at the left**, since `large`'s root now draws as a flat band and fits
   at the bottom. By the probe's recomputation it wins the left candidate
   by about 15 %, where `large` won by 66 %; `anchors` wins by 6 %. A
   synthetic model built tall waits until CI's fonts show the margin too
   thin. `large` keeps the first-fit check, its tall legend now below the
   drawing, which it wins by about 22 %.
4. **A loop through a region is pinned on an inline level**, since no
   fixture has one (`../../rules.md`, "Frontend increments": a unit test
   may build a whole structure inline). Rejected: a synthetic model for a
   property no other check reads.

Discussed and not ruled: a per-level switch among a few named layout
options, kept per tab. The coordinator recommended deciding it only if a
model shows that no single rule serves; the probe found none.

## Who built it

The coordinator alone: the probe, the candidate, the tests, the oracle and
the mutants. The core's `increment_rules.md` has a high-tier agent
prototype while the coordinator keeps out of the worktree; the cold review
below is the independent reading.

## The probe

`probes/cycles.test.ts`, a Vitest file over the real modules, laid out
every assembly level of `flight_modes`, `closed_loop`, `autopilot_deployment`,
`large` and `library` under twelve settings, through `layoutLevel` with a
hook that edits ELK's graph (`probes/layout_hook.patch`). Text was measured
at 0.55 em a character, so sizes are close, not exact. `closed_loop` is
`f52bba2`'s fixture with its header's major set to 2, which loads
unchanged:

```sh
git show f52bba2:frontend/fixtures/closed_loop.json \
  | python3 -c 'import json,sys; d=json.load(sys.stdin); d["format_version"]={"major":2,"minor":0}; print(json.dumps(d,indent=2))' \
  > frontend/fixtures/closed_loop.json
```

Crossings summed over every level (a horizontal segment of one wire
strictly crossing a vertical segment of another, fan-outs excluded), and
the wires drawn backward:

| model | `GREEDY_MODEL_ORDER` | the page's ranks | `MODEL_ORDER` | `DFS_NODE_ORDER` |
|---|---|---|---|---|
| `flight_modes` | 142, 11 back | 106, 10 back | 116, 18 back | 103, 11 back |
| `closed_loop` | 88, 8 back | 88, 8 back | 97, 16 back | 77, 10 back |
| `autopilot_deployment` | 30, 4 back | 30, 4 back | 30, 7 back | 31, 6 back |
| `large` | 622, 26 back | 411, 23 back | 414, 33 back | 472, 20 back |
| `library` | 1, 0 back | 1, 0 back | 2, 8 back | 1, 0 back |

On `flight_modes`' root the page's ranks draw `plant`, `sensing`,
`[cascade, tracker]`, `selection`, `actuators`, 113 crossings to 77;
`large`'s root goes from 11503 by 3684 to 14259 by 2030. `SCC_CONNECTIVITY`
and `SCC_NODE_TYPE` drew exactly the page's picture on every level they
finished, and ran past a two-minute limit on `large`'s root, which every
other setting lays out in about 0.3 s. Their Java source (ELK's master,
`p1cycles/`) loops until no component is left, reversing the first block's
incoming or the last block's outgoing edges each round.

In Chromium at 1600 px, `probes/look.spec.ts` drew both bundles: the
orders above hold at true sizes, and `closed_loop`, `autopilot_deployment`,
both `cascade` levels and `library` keep theirs.

## The shape built

- `src/lib/level.ts`: `forwardRanks(level)`, each child's rank, over a
  pair graph, Tarjan's components and Kahn's order with declaration order
  among the ready; `loopsOf`, the components; `RANK_STEP`, 10 000 units a
  rank, far wider than any block. `elkGraph` gives each block `x` at its
  rank's step, the input pins at 0 and the output pins past the last
  child, `y` 0; a region node sits at its first-ranked member's x and its
  members' x are relative to it. `ROOT_OPTIONS` and `REGION_OPTIONS`
  carry `elk.layered.cycleBreaking.strategy: INTERACTIVE`. ELK reads the
  positions for cycle breaking alone: the review laid out every fixture's
  79 levels with no loop before and after, 6 of them with ranks out of
  declaration order, and all 79 draw identically. `INTERACTIVE` compares
  the blocks' centres, so a pin within a step of the children could fall
  behind a wide block, and ELK then refuses the level: an output pin at
  the last child's x throws "has its layer constraint set to
  LAST_SEPARATE, but has at least one outgoing edge" (the review's F1).
- `frontend/MAP.md`: `level.ts`'s row names `forwardRanks`.
- `e2e/legend.spec.ts`: ruling 3's two checks.
- `e2e/keys.spec.ts`, "zz centres ...": the check measures each target's
  geometry box, `getBBox()` through `getScreenCTM()`, where it read the
  client box. Under the new layout `plant → sensing`'s `h` wire has a jog,
  and Firefox's client box of a path holds its stroke and arrowhead
  unevenly, 2.56 px above and 1.46 px below at the fit, so its centre sat
  1.07 px off after three zoom steps; Chromium's client box is the
  geometry's. The page centres the route's points, the rule the check
  now recomputes. A mutant centring a wire 2 units low turns it red in
  both browsers.

No fixture has a child wired to itself; the rule leaves such a wire out of
the pair graph, and nothing pins it.

## The gate

On the final tree in the worktree, its `Manifest.toml` instantiated
fresh: Julia 131 of 131; the fixture script run and the drift line empty;
`npm test` 902 of 902 in 31 files, 878 before; `npm run check` 0 errors,
0 warnings; `npm run build` ok; `npm run e2e` 431 passed in Chromium and
424 passed with 4 skipped in Firefox, the clipboard checks, as before;
`npm run live` 2 passed. The first full run failed "zz centres ..." in
Firefox alone, three runs of three, before its check measured the
geometry (the shape built, above).

## What the pins rest on

- `probes/ranks.py`, the oracle: loops by transitive closure, not Tarjan,
  and the ranks by placing the first declared child whose forward
  predecessors are placed. `probes/compare.sh <frontend>` runs
  `forwardRanks` over every level of every fixture (`probes/eval.test.ts`)
  and the oracle's `--json`: 91 levels of 29 fixtures, no disagreement.
  The pins' literals are the oracle's.
- `probes/fit.spec.ts`: which candidate the rate-mode fit takes on each
  fixture's root, both bundles, and the margins of ruling 3.

The mutants, `probes/mutants.py <frontend>`, each on `level.ts` alone,
restored after, each red:

| mutant | turned red |
|---|---|
| the root options back to `GREEDY_MODEL_ORDER` | the options pins; the backward-wire pins on `flight_modes`' and `large`'s roots |
| the regions without `INTERACTIVE` | the region options pin; the inline loop through a region |
| every pair forward by declaration order alone | `autopilot_deployment`'s ranks; `cascade`'s; the table on five fixtures |
| within a loop every pair forward | `flight_modes`' root's ranks; the table; the inline region level |
| within a loop the later-declared first | the same |
| the ready taken in arrival order | `autopilot_deployment`'s and `cascade`'s ranks |
| the ready taken last-declared first | the ranks' literals; the table on `large` |
| a member's x absolute | the region's positions on `containers` |
| a region at x 0 | the same, and the inline region level |
| the input pins last | the backward-wire pins; `containers`' layout pins |
| every block at x 0 | the positions pin; the backward-wire pins |
| the output pins at the last child's x (the review's F1) | the positions pin, on `large`'s root since the fix |
| a region at its first-declared member's x (the review's F2) | the inline region whose second member ranks first, since the fix |

## Bookkeeping

- `../../rules.md`, "ELK's cycle breaking": the page's ranks, and the
  trap that `SCC_CONNECTIVITY` and `SCC_NODE_TYPE` run past two minutes
  on `large`'s root.
- `../../pending.md`: the work order's first bullet retires at the close.
- `../../roadmap.md`: an entry at the close.
- `../../rules.md`, "Frontend traps": a path's client box in Firefox.
- The probes the record cites are in `probes/` here. `ranks.py`,
  `compare.sh` with `eval.test.ts` and `vitest.config.mjs`, and
  `mutants.py` take the frontend's path as an argument. The rest ran from
  the worktree and import by relative path: `cycles.test.ts` from
  `frontend/src/probe/`, with `layout_hook.patch` applied and `MODELS`,
  `VARIANTS` and `OUT` in the environment; `look.spec.ts` and
  `fit.spec.ts` from `frontend/probe/look/` under `look.config.ts`
  (there `playwright.config.ts`), which serves `dist-before/`, built from
  `f83a9af`'s `level.ts`, beside `dist/`.

## Out of scope

- The root input pins' order (ruling 2).
- A switch among layout options (discussed, not ruled).
- A wire from a child to itself, which no fixture has.
- `large`'s root fitting smaller, its drawing wider and lower; and
  `flight_modes`' root and its deployment's, whose rate-mode fit scale
  falls from 0.966 to 0.729 with five or six layers where three or four
  stood (the review's F4), for the look pass to judge.
- A region whose members' ranks straddle an outside child on one loop,
  region {`r/x`, `r/y`} and `m` declared between them with `r/x → m →
  r/y → r/x` (the review's F3). The ranks reverse `r/y → r/x` alone; ELK
  lays the region out as one node in its parent's layering, so the
  region's loop with `m` reverses `m → r/y` too, two backward wires where
  `f83a9af` drew one. The acyclic chain `r/x → m → r/y` draws `m → r/y`
  backward too, against the ranks, as `f83a9af` did. No fixture has the
  shape.

## The cold review's charter

An independent high-tier agent over the commit, with an open mind and
"empty is acceptable", probes outside the tree. It runs the gate on the
Julia floor `Project.toml` declares, and the fixture script with the
drift line. It probes:

- a third reading of the rule from this file's ruling 1 against
  `forwardRanks` and `probes/ranks.py`, on every fixture and on levels it
  builds itself: a self-wire, a level of pins alone, two loops joined by a
  pair, a loop inside a region with members outside it;
- that ELK reads the positions for cycle breaking alone: a level with no
  loop draws as before the commit, `f83a9af`, on every fixture;
- the mutants above and any it finds, a survivor being a missing test or
  an acceptable survivor named with its reason;
- the legend checks' margins in Firefox, and whether ruling 3's fixture
  holds the property the old check pinned on `large`;
- the time a layout takes on `large`'s root against `f83a9af`;
- the amended `rules.md` bullet against `../../rules.md`'s "Amending a
  record".

## The review's record

One high-tier agent over `c0bc829`, in a detached worktree, its probes and
scratch copies of both commits outside the tree. Its gate on Julia 1.13.3,
the floor: Julia 131 of 131; the drift line empty; `npm test` 902 of 902;
`npm run check` 0 and 0; `npm run e2e` 431 in Chromium, 424 and 4 skipped
in Firefox; `npm run live` 2. Its third reading of ruling 1 agrees with
`forwardRanks` on 91 levels; inline levels with a self-wire, pins alone,
two joined loops and loops through regions match the ranks but for the
straddling region of F3, which also draws an acyclic chain through `m`
backward, as `f83a9af` did;
every child wire on every fixture level runs backward exactly when its
ranks say; the legend's margins hold in Firefox; a layout of `large`'s
root takes 296 to 307 ms against 345 to 480 at `f83a9af`. Of its 18
mutants 12 died, 3 survived as equivalent (the self-wire kept, Tarjan's
`low[w]` variant, `<=` within a loop), 1 as an acceptable survivor
(`RANK_STEP` 100, which changes ELK's input but draws every fixture
alike, no block being near 100 units of half-width difference), and 2
as missing tests, F1 and F2. The delta review on the fix commit found
each fix meeting its finding, the 13 mutants of `probes/mutants.py`
dead and `npm test` 903 of 903, and corrected this paragraph's wording.

The coordinator's adjudication, the user taking each recommendation:

- F1, the positions pin on `flight_modes`' root, which has no output
  pins: the pin moves to `large`'s root, four input pins and two output
  pins, and its mutant dies.
- F2, no test telling the region's first-ranked member from its first
  declared: an inline region whose second member ranks first, and its
  mutant dies.
- F3 and F4: recorded under "Out of scope".
- F5, `../../rules.md`: the Firefox trap moves to the section's end with
  its date; the cycle-breaking bullet dates only its new facts.
- The notes' "never finish" reads "ran past two minutes, nine in the
  review", in this file and in `../../rules.md`; the positions' reach
  reads verified.

## The close

- The user's look on 2026-12-02 found nothing to adjust, the pin order
  of ruling 2 and the smaller fit of F4 included, so no pending item
  follows.
- The work order's first bullet retired from `../../pending.md`, and
  `../../roadmap.md` took the entry.
- The user pushed master on 2026-12-02, `f83a9af..f7a03d2`, the version
  still 0.1.4, so the run released nothing.
- The scratch is cleared. The prototype's worktree
  `../RedstoneInspector.jl-cycles` held `c0bc829`'s tracked files and
  untracked scratch alone: screenshots, logs, the `closed_loop` copies and
  the probes copied into `probes/`. It went by `git worktree remove`, with
  the branch `probe-cycle-breaking`; the review's, clean and detached,
  went the same way.

## The landing

Moved from the roadmap on 2026-12-29. The unit landed on 2026-12-02 at `c0bc829`
and `e62c515`.
