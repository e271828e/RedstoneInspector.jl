# The pin to the core's `ecf2bb7`

This text was the unit's entry in the inspector's roadmap, its only record. It
moved here on 2026-12-29, when the roadmap went. The unit had no brief and no
notes.

## What it did

Asked by the user on 2026-12-02, after the core renamed the stage `y_direct` to
`y_feedthrough` (D-495) and the integral term `q` of `PID`, `DiscretePID` and
`DiscreteLQRTracker` to `u_int`. The driver, the tests and
`scripts/synthetic.jl` define their stages by the new name, and the drawer's
comment and `pending.md`'s open format item follow. The descriptor's format
carries no stage name and stays at 2.0. The fixtures were rebuilt: the depot
paths and source lines, the controllers' docstrings, and the cycle's message,
which the core's `18958a5e` reworded between the two pins. The pin was resolved
and the fixtures built from the core's local checkout at the same revision,
since the core's commits were not yet pushed. A checkout resolves the pin once
the core is pushed, so the core is pushed first.

## The landing

Landed on 2026-12-02 at `f83a9af` and pushed. The gate stands as the last pin
left it: 878 unit tests, 855 browser checks passed and 4 skipped, 2 checks in
`npm run live` and 131 Julia tests. No release.
