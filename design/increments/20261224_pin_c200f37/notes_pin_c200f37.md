# The pin to the core's `c200f37`, for format 5.0, notes

The pin moves from the core's `d53fb02` to
`c200f374a5986772676a5b61ca58b02489ecd58f`, the core's GitHub master on
2026-12-24. It was built at `8b190684` first, five commits earlier, which
names the branch. The core then fixed two faults this work found (findings
1 and 2), and the user moved the pin to the fixes. The increment is
`pending.md`'s bullet "The pin bump to format 5.0". The session that
streamlined the core handed it over.

## What the core changed that reaches the page

- **Format 5.0** (the core's D-518). The kind marker loses `symbol` and
  `opaque` and gains `abstract` and `refused`. A build holds `abstract` on
  an input entry alone. Only a failure's structure holds `refused`.
- **One `Discretized`.** `DiscretizedStateSpace` and
  `DiscretizedTransferFunction` are now `Discretized` over a `StateSpace`
  or a `TransferFunction`.
- **`Group` has no type parameters.** Its signature equals its type, so its
  pane has no signature section.
- **The controllers' `saturation`, `engaged` and `v` are parameters or
  ports.** The tutorial's models drop the constants that fed them.
  `flight_modes` loses `cascade/free`, `tracker/free` and three wires, and
  falls from 33 primitives to 31. `approach` and `piloted` lose one block
  each. `autopilot` loses two blocks and seven wires.
- **The execution order.** Stage 2 keeps its size and its edges, 25 on
  `flight_modes` and 14 on `library`. Some independent rows trade places.

## Rulings

The user's, on 2026-12-24, each on the coordinator's recommendation.

1. **`kinds` meets `abstract` on an input.** `fn`, `s` and `p` go. `any`
   reads `v` through `SVector{N, Float64} where {N}` and publishes a
   `Bool`, which keeps the boolean kind.
2. **`failure_refused` meets `refused`.** It takes `fn`, `s` and `p`
   unchanged. The build refuses their types after the structure step, so
   the file has a diagram, and two of its wires draw dotted.
3. **The wire class `opaque` becomes `invalid`**, since neither new kind is
   legal on a producer.
4. **`Discretized` takes its wrapped system's icon**, the discrete twin's,
   by the name in the signature. The name can be bare, since a session that
   imports it prints it so.
   *Amended 2026-12-25, after the cold review:* the two library systems
   alone have a twin, so a user's own system gets no icon. A user's type
   named `StateSpace` or `TransferFunction` that prints bare cannot be told
   apart.

The coordinator's, made while building.

5. **`any` is discrete.** `kinds` stays the one build with a discrete
   primitive and nothing keyed, so no timing check changes its fixture.
6. **A pin on a removed block moves to a block that shows the same.** The
   pinned port and the `Constant`s' values are now `kinds`'. The icon's
   width is now `dtf`'s, `Discretized` being a short name.
7. **The ranking case that `autopilot`'s `engaged` held is built inline.**
   It is a block outside a loop, declared last, that feeds the loop. No
   fixture holds it now.
8. **The two browser checks that refuse a 1.0 file stay.** The older file
   refused by the header is now 4.0 and the newer one 6.0.

## Findings

1. **`Discretized` listed no parameters at `8b190684`.** The core's
   `_parameters` skipped a field that holds a component. The core's D-565
   opens such a field on a primitive into dotted names, as
   `continuous.num`. A transfer function also gains five `realization` rows.
   The page's code is unchanged. The rows lengthen the pane's PARAMETERS,
   and folding them is open to the user.
2. **Two docstrings linked `AsPort` with an unqualified target**, which the
   page shows as text (`deployment_overlay.md` answer 15). The core's
   `c200f37` qualifies both.
3. **`library` sends 8 of its 102 bare links to a dead anchor**, the same
   8 links as before.

## The oracles

- `probes/pins.py`, new, gives the tree, level, wire, resolution and
  continuous counts. It reproduces the old pins on the old fixtures.
- `../20261204_pin_956242b/probes/`: `core_edges.jl`, `stage2.py`,
  `lit.py`, `marked_feeds.py` and `refs.py`, rerun. The core's own
  `_feedthrough` gives the page's edges.
- `../20261207_pin_ecc8e52/probes/kinds_oracle.py`, rerun.

## The mutants

Each page change was undone alone and turned one check red, seven in all.

- `refused` drawn as `scalar`, `abstract` drawn as `scalar`:
  `wires.test.ts`.
- `Discretized` looked up by its own key, its wrapped name kept qualified,
  any wrapped name looked up with `Discrete` in front: `icons.test.ts`.
- The dotted line dropped, the lighter gray dropped: `wires.spec.ts`'s
  check on `failure_refused`.

## The gate

On the branch at the final pin, with the review's fixes: 952 unit tests,
`npm run check` clean, 890 browser checks passed and 4 skipped over
Chromium and Firefox, 2 checks in `npm run live` and 131 Julia tests. The
fixture script run again changes no byte. The 34 fixtures hold 1,779,739
bytes over 33 structures.

## The cold review

One high-tier agent reviewed `40fe7d6` cold on 2026-12-24, in a worktree
of its own. It read the changed counts, orders and links from the fixtures
with its own readers, which first reproduced the old pins, and found none
wrong. For some values of the page, such as the order of the pane's
sections, it relied on the passing suites. It reran the gate and the mutants with the same results. Its three
findings, each checked at its source, are fixed in `610e0cb`, which it then verified.

1. `Discretized` over a user's `Integrator` took the library's icon, since
   the lookup put `Discrete` before any name. It now knows the two library
   systems alone (ruling 4).
2. `rates.test.ts` still asked for `cascade/free`, a block that is gone, so
   the assertion could not fail. It is deleted. `plant` and
   `actuators/δe_lag` hold the property.
3. `descriptor_design.md` answer 10 and the glossary described the
   parameter rows as they were before D-565. Both are amended.

## The release

Moved from the roadmap on 2026-12-29. v0.1.9 released it the same day, at
`7646f91` with the bot's `3a832f7`, every job of run 51691570041 green. On the
hosted page, in Chromium and Firefox, the eight example links each loaded and
reloaded three times with no page error, the eight images answered 200 as PNGs,
the about section read 0.1.9 and major 5, and a dropped `failure_refused` drew
its two dotted wires; the check is
`increments/20261224_pin_c200f37/probes/hosted.spec.ts`. The hosted page and the
installed bundle read 5.0 from then.
