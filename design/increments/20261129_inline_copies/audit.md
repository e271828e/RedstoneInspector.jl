# The tests' inline copies, an audit

A read-only audit of every place in `frontend/` where a test edits a
committed fixture in memory, against `deployment_overlay.md` answer 16's
rule: an inline copy serves where the edit cannot make the file disagree
with itself, and the writer's output serves where sections must agree. A
high-tier agent ran it on 2026-11-29 at `5f21af2`, the third pin bump's
branch before its review fixes, after that bump's cold review found copies
of `containers` that broke the rule. Every line number below is at
`5f21af2`. The text is the agent's report, kept whole.

The user ruled on 2026-11-29 that the third bump drops the two copies of a
discrete deployment with no schedule rows (`timing.test.ts:289`,
`e2e/timing.spec.ts:364`), and that the rest is a unit of its own
(`pending.md`, "The tests' inline copies"). The bump also replaced the
copies of `containers` and moved the checks on `continuous_deployment`
onto writer-built files.

The probes are in `probes/`, with their paths as arguments:

- `probe.jl` and `probe2.jl` build the writer's files for the copies'
  cases: `julia --project=<repo>/scripts probe.jl <repo> <out_dir>`.
- `compare.mjs` replays each copy's edit and diffs it against those files:
  `node compare.mjs <repo>/frontend/fixtures/ <out_dir>/`.
- `unfed.mjs` checks that every input of every fixture is fed, and
  `synth.mjs` whether a fixture shows each synthetic structure's property:
  `node <script> <repo>/frontend/fixtures`.

## Verdicts

- **sound**: the copy is a file the writer could produce, or differs from
  one only where the page cannot see; or it describes a malformed or older
  file on purpose and says so.
- **inconsistent**: the copy contradicts a real file in what it pins.
- **unreachable**: the case cannot occur in any file the writer produces,
  and the test does not say so.
- **stale**: a field that depends on the edit is left disagreeing, the
  pinned function does not read it, and the property holds on a
  writer-built file.

## Probes run

The writer, `src/descriptor.jl` and `structure.jl`, is unchanged between
the pin `ecae8cb` and the core's head at the audit.

| probe | result |
|---|---|
| `timing_deployment` at `Δt_base = 1//600` and at `1//3000` | identical to the copies' anchors, rows, scopes, grid and nodes |
| `library` with `d_limited = Relative(20)`, as build and as deployment | the copies differ only in `d_limited.rates[0].D`: the copy keeps 2, the writer writes 20 |
| `rates` with the `sample_times` keys swapped | the anchors are not reordered; the writer orders anchors by field order |
| `rates` with the fields swapped (`slow` before `fast`) | anchors `[slow, fast]`, `fast/outer/hold` at `(2,2,0)`, nodes in a new walk order |
| `rates` with `fast/outer` unkeyed and `hold = Relative(2, 1)` inside it | `fast/outer/hold.rates[1]` is `{scope: "fast/outer", key: "hold", D: 2, phi: 1}` |
| a discrete root primitive with two inputs, at `Δt_frame = 1//100`, `Δt_base = 1//150` | row `""` at `(1, 0)`; both root inputs pinned by tier, `pinned_by [""/u]` and `[""/d]`; the types row locates `s_init` |
| `Absolute(1//10, 1//300)` beside `Absolute(1//40)` | pool `Δt(A₂)` factor 2, then `τ(A₁)` factor 15 with alternatives |
| one anchor at `1//1099511627791` | `admissible 1/10995116277910`, primes 2, 5 and the cofactor flagged unfactored, suppliers `[2]` |
| two `Absolute(2)` anchors | grid identical to the copy's: admissible 2, factors 1 and 1, primes `[]` |

Core facts used below:

- `UnconnectedInput`, `TwoProducers`, `WireTypeMismatch` and
  `WalkingFaceAtFrozenEntry` are raised before `Structure(...)`
  (`build.jl:787-794`), so no failure file has both marks and a structure
  (`rules.md`, "A wire mark on a fixture").
- `UnconnectedInput` marks a port and no wire (`descriptor.jl:133`).
- An event row's bundle always ends with `t` (`declare.jl:877`).
- An assembly's boundary inputs follow wire order (`structure.jl:1036`).
- `sample_times` keys name children only, so a root primitive is always at
  `(0,1,0)` with `rates: []`.
- The resolved `h_max` is `min(h_max, Δt_frame)`, and `h_min ≤ h_max/2` is
  required (§9.2, D-460, D-463).
- All 23 fixtures with a structure feed every input (`unfed.mjs`). No
  fixture has a sink primitive with empty stage lists, and every
  `outputs.order` covers every component.

## 1. Every copy in scope

### `src/lib/timing.test.ts`

| site | fixture | fields edited | pins | verdict |
|---|---|---|---|---|
| 101 | timing | `grid.pool[1].factor` 1→2 | grid sentences keep pool order, period before offset | stale: the factor disagrees with the anchors, admissible and primes; `gridReport` reads `factor` alone |
| 107 (whole) | library | every `anchors[].dt` = 2, `grid` rewritten | a whole-second grid has no prime line | stale: the grid matches the writer; `noise` and `dss` keep `rates[].dt` 1/10 and 1/50 |
| 114 (big) | library | `grid.primes`, `grid.admissible` | unfactored cofactor printed and flagged | stale: admissible and primes disagree with the anchors and the pool factors |
| 166–175 (slow) | library_deployment, library | `d_limited` `timing.D` = 20; the deployment also `schedule.rows[d_limited].D` = 20 | `componentTable` sorts by exact Δt | stale: `d_limited.rates[0].D` stays 2 where the writer writes 20; two sections kept in agreement by hand |
| 184 | timing_deployment | `schedule.rows` and `scopes` reversed | the join relies on neither order | sound: deliberate, answer 5 |
| 33, used 241, 407, 410 (`primitiveRootDep`) | library_deployment with primitive's build | root `tier` discrete, `timing (0,1,0)`; `dt_base` 1/150, `dt_frame` and `h_max` the frame, one row `""` | `/` as a splitting row; singular counts; joint-period lines | sound for what it pins; stale `root_inputs` (the writer pins `u` and `d` by tier), a types row naming `x_init`, Plant's stage lists |
| 251 | library_deployment | `algorithm` BS3 proposing, `h_min` 1/400 | range "1 to 4", `h_min` and `attempt_budget` shown | sound: answer 16's case, 1/400 ≤ h_max/2 |
| 263 | library_deployment | `algorithm.proposes = true` on `RK4()`, no `h_min` | `attempt_budget` alone | unreachable: the flag contradicts the text, and D-460 refuses a proposing method with no `h_min` |
| 264 | library_deployment | `h_min` 1/400 under RK4 | neither `h_min` nor `attempt_budget` | sound: §9.2 records an unused `h_min` |
| 267 | library_deployment | BS3 proposing, `h_max` 1/150, `h_min` 1/120 | the upper count never below the lower | unreachable: `h_min > h_max/2` is refused (D-463) |
| 275, 304, 402, 417 | library_deployment | `dt_frame` 3/200 | ⌈frame/h_max⌉ = 2, every row splits, joint period, frame-top x | sound: equals a deployment given `h_max = 1//100` |
| 289 | closed_loop_deployment | `schedule.rows = []` | no hyperperiod, joint period or chart rows | unreachable: every discrete primitive has a row. Dropped by the third bump |
| 295 | closed_loop_deployment | rows cut to 3, `D` three primes near 2³¹, `phi` 0 | hyperperiod exact past 2⁵³ | stale: the rows disagree with the nodes' timing and the anchors' counts, and 7 primitives lose their rows; `hyperperiod` reads rows alone |
| 315, 366, 386 | library_deployment | `dt_frame` and `h_max` 1/200, 1/250, 1/1000 | frame lines, the pitch going to the frame or the base tick | sound: answer 16 |
| 354 | timing_deployment | `dt_base` 1/600, every anchor, row and scope count doubled | chart omitted at 720 ticks | sound: identical to the writer; a multi-section edit, which answer 16 assigns to the writer |
| 377 | timing_deployment | `dt_frame` and `h_max` 1/3000 | 10 frames per tick, 360 ticks kept | sound |
| 480 | rates | scope `fast/outer` removed, `hold` `timing (1,2,1)` | the nearest scope can be a grandparent | stale: `hold.rates[1]` keeps `{fast, outer, 2, 0}` where the writer writes `{fast/outer, hold, 2, 1}`; `framesTable` reads only scopes and timing |
| 488 | primitive | root `tier` discrete, `timing (0,2,1)` | a root primitive reads "the root" as its scope | inconsistent: a root has no chain, so its timing is always `(0,1,0)`; the test pins `Dₛ = 2, Φₛ = 1`, which no file can show |
| 29, 220 | containers, continuous_deployment | | | out of scope: replaced by the third bump |

### `src/lib/diagnostics.test.ts`

| site | fixture | fields edited | pins | verdict |
|---|---|---|---|---|
| 14 `synthetic()`, used about 140, 205, 313–320 | failure_cycle | diagnostics: an `UnconnectedInput` at `ctl` with a port mark and a wire mark `""/ref→ctl/ref`; warnings: one `EmptyFaceSelection` at `plant` | port and wire marks drawn; a port mark targets ahead of a wire mark | sound as deliberate (`rules.md`); two flaws beyond the rule: the writer never gives `UnconnectedInput` a wire mark, and the marked wire exists, so the input is fed |
| 54 `withOwnWarning`, used 39, 45, 213, 215 | timing_deployment | `deployment.warnings`; with `build`, `build.warnings` | own warning after the build's, path marked, three lines | sound: answers 4 and 16; nothing depends on warnings |
| 85 | in memory, the cycle of failure_cycle | `wires[0]` replaced by a wrong pair | a pair ending at another producer is left out without throwing | sound: deliberately malformed |
| 157 | failure_probe | `warnings[0].path` = "t" | the error wins on one block | stale: an `EmptyFaceSelection` cannot sit on a primitive, and its message still names `s/g`; the overlay reads path and severity |
| 166 | failure_probe | `diagnostics[0].path` = "", `warnings[0].path` = "s" | a root diagnostic marks only its own tree row | stale: the message and `function` still name `t` |
| 262 | failure_nested | `ctl` `type` → `Main.User.Ctl`; a types row locating `output_wires` | a hop links to its declaring method; one not located stays unlinked | stale: the signature and parameters are Group's, and the row locates no `input_wires` though `ctl` has input wires; the lookup reads `type` and the types row alone |
| 275 | failure_cycle | root `type` → `Main.User.Loop`; a row locating `local_wires` | root-level hops link | stale: the same kind of disagreement |
| 317, 319 | in memory, `synthetic()`'s diagnostic | marks replaced | a pin port on the root's path; a wire mark alone | sound: deliberate, like `synthetic()` |

### `src/lib/events.test.ts`

| site | fixture | edit | pins | verdict |
|---|---|---|---|---|
| 120 | primitive | root's events row given `kick`, localized, `bundle` left `[]` | root's events, pill, count, EVENTS section | stale: the bundle always ends with `t`, and the types row lacks `state_events`; the test pins `bundle: []` in `eventsOf` |
| 169 | events_deployment | every policy → `non_localized` | `firing_budget` alone | sound: the policy field is independent, and §9.2 keeps the tolerances recorded |

### `src/lib/loader.test.ts`

The `edit` helper at 5, used at 39, 67, 73, 77, 84, 110, 114, 118–120,
124–128, 132, 138–141, 145–146, 156–160 and 167, deletes a `name`, sets a
major or minor version, a huge denominator, deletes a body, structure,
grid or schedule, writes a `timing` under the keys `m` and `c`, or deletes
a failure's structure. It pins the loader's refusals, the newer-minor
note, the rounded-integer note and the labels. All sound: each is a
malformed, older or newer file on purpose, and the test names say so. The
core's envelope carries no `name`, so 39 is an unnamed file the core could
write. 132, a cycle failure with no structure, is unreachable but tests
only that the loader accepts it.

### `src/lib/analysis.test.ts`

| site | fixture | edit | pins | verdict |
|---|---|---|---|---|
| 16 `without`, used 132 | closed_loop, in memory | `outputs.order` minus `sensing/altimeter` | no badge for a primitive absent from the order | unreachable: the order always holds every primitive |
| 18 `portless`, used 89 | closed_loop, in memory | `plant`'s and `h_ctl`'s `stage1` and `stage2` emptied | a portless primitive drops out of the groups and the numbering | stale: the nodes still declare outputs and wires leave them; `orderGroups` reads the stage lists alone. A real sink primitive shows the property, but no fixture has one |
| 175 | primitive | root tier discrete; `root_inputs[0]` pinned by `""/u` | a primitive root's own input pins by tier | stale: the writer also pins `d`; the test reads `u` alone |

### `src/lib/rekey.test.ts`, `rates.test.ts`, `focus.test.ts`

| site | fixture | edit | pins | verdict |
|---|---|---|---|---|
| rekey 41 | closed_loop | `sensing.inputs` minus `h` | a pin on a face that is gone is dropped | stale: `sensing`'s wires and the root's wire still name `h`; a real model without `h` would also lose its consumers, or fail as `UnconnectedInput` |
| rates 45 | library | `anchors[1].dt` 3/10, `noise.timing.D` 3 | an exact-period tie broken by anchor index | stale: `noise` declares `A₁`, so it is always `(A₁,1,0)`; `rates[].dt`, the pool factors and the admissible tick are stale; `tripleOrder` reads anchors and timing |
| rates 111 | rates, spread | `slow`'s scope timing → anchor 1 | `blockTriple` ignores the scopes | sound: deliberate |
| focus 109 | rates, spread | anchors swapped, nothing else | `rekeyFocus` follows an anchor by key | inconsistent, section 2.1 |

### e2e specs

| site | fixture | edit | pins | verdict |
|---|---|---|---|---|
| timing 88 | library_deployment | `dt_frame` 3/200 | the splitting-rows item wraps | sound |
| timing 106 | library_deployment | `BS3()` proposing, `h_min` 1/400 | head list and range | sound |
| timing 119 | library_deployment | `h_min` 1/400 | neither item | sound |
| timing 179 | library | as unit 107 | no prime lines | stale (`rates[].dt`) |
| timing 185 | library | admissible and primes by `Object.assign` | unfactored lines | stale (anchors, pool) |
| timing 276 | rates_deployment | `dt_frame` and `h_max` 3/400 | tops between ticks, every row splits | sound: `h_max` lowered below 1/100 as answer 16 says |
| timing 339 | timing_deployment | `dt_base` 1/600, counts ×2 | chart omitted at 720 | sound: identical to the probe |
| timing 350 | timing_deployment | `dt_base` 1/3000, counts ×10 | omitted at 3600, rows kept | sound: identical to the probe |
| timing 364 | closed_loop_deployment | `rows = []` | no hyperperiod and no chart, the head list and four headings kept | unreachable, as unit 289. Dropped by the third bump |
| timing 371, 398 | containers, continuous_deployment | | | out of scope |
| drawer 133 `userCtl`, cursor 664 | failure_nested | as unit 262 | declaration link and its stop | stale |
| drawer 218 | failure_probe | `diagnostics[0].path` = "" | root row red with the warning counted | stale (message and `function` name `t`) |
| drawer 284 `withOwnWarning`, used 291, 306 | timing_deployment | `deployment.warnings` | own warning row, marks, three lines | sound |
| overlay 249 | failure_nested | an `EmptyFaceSelection` warning appended at `ctl` | text cut beside the loop's pill | sound: one independent field, the message self-consistent |
| overlay 291 | failure_cycle | as unit `synthetic()` | mark-port, mark-wire, halos | sound as deliberate (`rules.md`), with the same two flaws |
| events 106 | primitive | root event `kick`, `non_localized`, `bundle []` | pill, section, tab row `/` | stale (bundle, `state_events` location) |
| events 217 | events_deployment | every policy `non_localized` | `firing_budget` alone | sound |
| events 279 | events_deployment | two event names lengthened | long names wrap inside 240 px | sound: one field each |
| routes 189 `unfed`, used 201, 213, 237 | closed_loop | the root wire into `plant/δe` removed | the route cleared on a push; "nothing to trace"; "Fed by" reads nothing | unreachable, section 2.4 |
| frame 259 | closed_loop | the same wire removed | notice ellipsis and title | unreachable, but the unfed face only carries a long notice |
| cursor 212 | closed_loop | `lqr_controller.inputs` reversed | the cursor survives a reorder | sound: a real file also reorders that level's wires, which the page keys by endpoints |
| landing 9, 42, 50, 54; header 7; state 139; live 13; frame 114 | descent, timing_deployment, failure_cycle | major or minor version, a deleted grid or schedule | refusals and the note | sound: older or newer file by design |
| live 30 | closed_loop | re-serialized with indent 4 | the download keeps the bytes | sound: same content |
| detail 734 | primitive | a docstring with raw HTML and a script link | sanitized display | sound: hostile text |
| detail 791 | closed_loop | `@ref` links appended to one docstring | linked target, foreign and bare links as text | sound: the links are what `_targeted_link` writes or leaves |
| frames 158 | containers | | | out of scope |

## 2. The inconsistent and unreachable copies, most consequential first

**2.1 `focus.test.ts:109`, `rekeyFocus` "follows an anchor by its key".**
The spread copy swaps `structure.anchors` and nothing else, so every
`timing.anchor`, scope timing and `grid.pool[].anchor` still points at the
old order. The writer orders anchors by field order, not by
`sample_times` key order. The probe with the fields swapped gives anchors
`[slow, fast]`, `fast/outer/hold` at `(2,2,0)` and the nodes reordered. On
that file `rekeyFocus("1,2,0", rates, swapped)` maps `fast` to index 2 and
finds `"2,2,0"`, so it returns `"2,2,0"`; the test expects `undefined`,
which arises only because the copy's nodes still sit on index 1. The
second assertion, `"2,1,0"` → `"1,1,0"`, holds on both files. The test
still fails an implementation that keeps the index, but its first
expected value is wrong for any real file. Least fix: a writer-built
swapped `rates` (`probe2.jl`'s `rates_fieldswap`), expecting `"2,2,0"`.
Remapping the copy's anchor indices by hand would edit three sections.

**2.2 `timing.test.ts:488`, a discrete primitive root at `timing (0,2,1)`.**
A root primitive has no parent to key it, so its timing is always
`(0,1,0)` with `rates: []`. The copy pins `Dₛ = 2, Φₛ = 1`, values no file
can hold. The property survives: on the probe's root file the scope row
reads "the root" at `Dₛ = 1, Φₛ = 0`. Least fix: keep `timing (0,1,0)` and
expect 1 and 0. The tier edit's stale fields, the `x_init` location and
the unpinned inputs, are invisible to `framesTable`.

**2.3 `timing.test.ts:166-175`, `d_limited` at `Dₐ` 20.** The edit keeps
the node's timing and the schedule row in agreement by hand, the case
answer 16's *Why* names for the writer, and misses a third field:
`d_limited.rates[0].D` should be 20. `componentTable` does not read
`rates`, so the property survives, and an implementation that read the
chain would fail on the copy but pass on a real file. Least fix: also set
`rates[0].D = 20`; the probe confirms the result is then the writer's
file, build and deployment both.

**2.4 Cases the writer never reaches, pinned as behaviour without saying so.**

- `routes.spec.ts:189` (three tests) and `frame.spec.ts:259`: a primitive
  input with no producer. The core refuses that model as
  `UnconnectedInput` in the structure step (`structure.jl:456`), and the
  failure then carries no structure. `workspace.md` answer 9 (amended
  2026-11-17) rules the page's response to "a face with no producer", but
  no file reaches it. Whether the branch should stay is the user's
  question. If it stays, the tests should say the copy is a file the core
  cannot write.
- `timing.test.ts:267`: the clamp "upper never below lower". With a
  resolved `h_max ≤ Δt_frame` and `h_min ≤ h_max/2`,
  ⌊F/h_min⌋ ≥ ⌊2F/h_max⌋ ≥ ⌈F/h_max⌉ always holds. The copy reaches the
  guard only through `h_min 1/120 > h_max 1/150`, which D-463 refuses. A
  legal copy shows the bound at equality: `h_max = 1/120`, `h_min = 1/240`
  at the 1/100 frame gives "2 to 2, as proposed".
- `timing.test.ts:263`: proposing with no `h_min`, under the text
  `RK4()`. D-460 refuses this, and answer 4 says a proposing method always
  carries `h_min`. Drop it, or label it a malformed file.
- `timing.test.ts:289` and `e2e/timing.spec.ts:364`: discrete nodes with
  `schedule.rows = []`. The real no-row case is `continuous_deployment`.
  Dropped by the third bump.
- `analysis.test.ts:16` `without`: an execution order missing a primitive.
  Drop it or label it.
- The marks synthetic (`diagnostics.test.ts:14`, `overlay.spec.ts:291`) is
  the same kind of case, recorded in `rules.md`. Its two avoidable flaws:
  the writer gives `UnconnectedInput` no wire mark, and the marked wire
  `""/ref→ctl/ref` exists in `failure_cycle`, so the input is fed. The
  kind that carries both a port mark and a wire mark is
  `WireTypeMismatch`, which never marks a wire from a root input
  (`build.jl:886`).

**2.5 The grid copies, `timing.test.ts:101, 107, 114` and
`e2e/timing.spec.ts:179, 185`.** They leave fields the writer derives from
the anchors, or the nodes' `rates`, disagreeing. The property survives in
each, since every pinned function reads the edited grid fields alone.
Writer files exist for each case: for 101, `Absolute(1//10, 1//300)`
beside `Absolute(1//40)` gives "Δt(A₂) 2×, τ(A₁) 15×"; for 114 and 185, an
anchor at `1//1099511627791` gives the unfactored flag and supplier `[2]`,
and beside a 1/10 anchor the prime line reads
`2·5·1099511627791 unfactored`; for 107 and 179, two `Absolute(2)` anchors
give exactly the copy's grid, only the nodes' `rates[].dt` being stale.
Least fix: for 107 and 179 also set the two `rates[].dt` to 2; for 101
and 114 a writer-built file if wanted, low risk as they stand.

**2.6 Stale fields the pinned function never reads.** Low consequence,
each a one-line fix if wanted:

- `timing.test.ts:480`: set `hold.rates[1]` to
  `{scope: "fast/outer", key: "hold", D: 2, phi: 1}`; no fixture has a
  grandparent scope.
- `analysis.test.ts:175`: also pin `d`.
- `events.test.ts:120` and `events.spec.ts:106`: give the row the writer's
  bundle; it holds at least `t`, likely `x, u, y, t` for Plant, unprobed.
- `timing.test.ts:295`, `rates.test.ts:45`, `rekey.test.ts:41`.
- `diagnostics.test.ts:157, 166, 262, 275`, `drawer.spec.ts:133, 218`,
  `cursor.spec.ts:664`: align the message and `function` with the moved
  path; for 262, a user type with input wires would also locate
  `input_wires`.
- `primitiveRootDep`: `root_inputs`, the types row and the stage lists.

## 3. Synthetic structures, and whether a fixture now shows the property

| site | property | a fixture shows it? |
|---|---|---|
| `events.test.ts:76` | `eventsBeneath` counts by whole segments (`a` holds `a/x`, not `ab`) | no: no path is a string prefix of an event-declaring sibling |
| `focus.test.ts:87` | CONTINUOUS dropped when the one node without a triple is a mixed assembly | no: every fixture has a continuous primitive |
| `rates.test.ts:121` `inline(false)` | no continuous line when every block has a triple and every other wire leaves a root input | no: no all-discrete fixture |
| `rates.test.ts:121` `inline(true)` | the continuous line first for a continuous primitive on the level | yes: `closed_loop`'s root, `plant` |
| `rates.test.ts:135` `mixedOnly` | a mixed assembly takes the gray; no continuous line | no, as `focus.test.ts:87` |
| `detail.test.ts:287` | an assembly's facts count its own level's wires | yes: the same test also checks `rates`' `fast` and `closed_loop`'s root |
| `rekey.test.ts:60` | fall back to the longest prefix still an assembly | partly: `failure_nested` → `failure_cycle` at `ctl` falls back to the root only; no pair at depth 2 |
| `regions.test.ts:25` | a region under a non-root node, members by key | no: every keyed member below the root is a Group's transparent member |
| `resolve.test.ts:67` | an assembly's input and output faces of one name kept apart | no fixture has one |
| `icons.test.ts:7` | icon by roster type and alias, synthetic nodes | `library` holds one instance of every shipped component; not checked key by key |

## 4. Readers excluded

- e2e: draw 92, drawer 21, order 203, wires 13 and 25, icons 11, open 50,
  overlay 154, landing 70 and 104, help 43, leave 27, live 52, 73, 78, 89
  and 96, detail 465, 472 and 478.
- unit: `fixtures.test.ts` 18, 31 and 35, `model.test.ts` 18,
  `protocol.test.ts` 22, and every `fixtureModel` read in analysis,
  detail, docstring, feedthrough, icons, level, outline, regions, resolve,
  routes, search, tree and wires.

## Left open

- The exact bundle of a Plant root with an event.
- Whether "a face with no producer" (`workspace.md` answer 9) stays a
  ruled case when no file can reach it.
- Whether the verified multi-section copies (`timing.test.ts:354`,
  `e2e/timing.spec.ts:339` and `350`) stay under answer 16's rule or
  become writer-built files.
