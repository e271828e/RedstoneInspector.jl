# Increment 10's tools

Each was run from here on 2026-11-24, at `5fdec7f`, and again at the pin
to the core's `fcd3660`, whose notation they now read
(`../../20261124_pin_fcd3660/notes_pin_fcd3660.md`), and on 2026-11-27 at
the pin to the core's `318859d`, with `events_deployment` added to
`crosscheck.jl`, and on 2026-11-28 at the pin to the core's `08c38aa`,
where `oracle.py`'s figure for `approach_deployment` follows the
example's rework, with `autopilot_deployment` added to `crosscheck.jl`
and its figure to `oracle.py`. On 2026-11-29, at the pin to the core's
`ecae8cb`, `crosscheck.jl` and `oracle.py` were run again: the first
takes the fixture script's keywords and `continuous_deployment`, the
second reads a deployment with no `dt_base` and checks that fixture and
that `timing_deployment` carries no warning. The look's reading was not
run then, and `look_reading.py` still reads `dt_base` on every
deployment.

- **The oracle**, `oracle.py`, derives every timing fact of the fixtures by
  the record's definitions as of the build, so the look's amendments are
  not in it. `crosscheck.jl` writes the core's own text for it to compare
  with, under `show/`. Both write beside themselves, so copy them out of
  the tree first, then run `crosscheck.jl` and `oracle.py` as their heads
  say. 701 checks, none failed, 28 of them on the heads of `show`'s
  tables; 709 at the pin to `ecae8cb`, none failed.
- **The look's reading**, `look_reading.py`, derives what the page shows
  since the look. `look_modules.test.ts` dumps what the modules give, run
  through `vitest.config.mjs`, and `look_compare.py` compares the two.
  2296 facts over the 23 fixtures, none disagreeing.

The before and after comparison of the page is
`../../20261123_pin_7ea3600/tools/`.
