# The pin to the core's `ecc8e52`, for format 4.0

This text was the unit's entry in the inspector's roadmap, its only record. It
moved here on 2026-12-29, when the roadmap went. The unit had no brief and no
notes. The probes are in `probes/`, beside this file.

## What it did

Asked by the user on 2026-12-07, after the core's D-512 moved the descriptor to
4.0: a tuple the leaf walk opens is marked `{"kind": "tuple", "length": N}`,
where it was a `struct` whose fields were its positions. A tuple's wire draws as
a struct's, the double line, ruled by the user on 2026-12-06, and the help
page's wire term says the double line stands for a struct, a NamedTuple or a
tuple. The detail pane and the root inputs' table read `tuple of 2`. `kinds`
gains `tup`, a `Constant` of `(1.0, 2.0)`, so the page's checks meet the new
kind. Its counts moved by one child, one wire, one output pin and one struct
wire. Each new value came from
`increments/20261207_pin_ecc8e52/probes/kinds_oracle.py`, which first reproduces
the old pins on the old fixture. The refused older file is now a 3.0 one, the
format before the core's D-512, and the newer one 5.0. The core's commits
between the two pins add nothing else the page reads.

## The landing

Landed on 2026-12-07 at `48dde9d` and pushed, its CI green. Facts at the
landing: the gate stands at 909 unit tests, 859 browser checks passed and 4
skipped, 2 checks in `npm run live` and 131 Julia tests; the 30 fixtures hold
1,717,703 bytes; `kinds` has 10 children, 11 root wires and two struct wires.
v0.1.6 released it on 2026-12-07, at `daa71c1` with the bot's `34d24db`. The
run's Pages job failed fetching its artifact, and a re-run of that job alone
deployed it. On the hosted page, in Chromium and Firefox, the README's five
example links each loaded and reloaded three times with no page error, the about
section read 0.1.6 and major 4, and a dropped `kinds` drew its tuple's double
line; the check is `increments/20261207_pin_ecc8e52/probes/hosted.spec.ts`. The
hosted page and the installed bundle read 4.0 from then.
