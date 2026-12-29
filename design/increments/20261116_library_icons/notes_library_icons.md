# The icons for the library's new components

This text was the unit's entry in the inspector's roadmap, its only record. It
moved here on 2026-12-29, when the roadmap went. The unit had no brief and no
notes.

## What it did

From `pending.md`'s work order, after the pin to `6afd6fb`, by the user's ruling
of 2026-11-16 that it comes before increment 10. The roster of icons (now §3.8)
takes `Backlash`, `Comparator`, `Fields`, `Fn`, `LimitedDoubleIntegrator`,
`Select` and `Sequence`, and the fixture script's `library` model gains one
instance of each, with two `Constant`s feeding `Fields` and `Select`.

## The landing

Landed on 2026-11-16, without a brief, the user approving at the look pass,
which turned `Switch`'s lever and `Select`'s to face their inputs and chose
`u≥c` for `Comparator`. Facts at the landing: the roster holds 38 keys over 34
ids, of which `library` draws 33 as 40 icons, `constant-opaque` being `kinds`'
alone; `library` has 42 nodes, 41 primitives, 25 with a stage 1 output and 18
with a stage 2 one, 2 in both, 48 wires, 16 feedthrough edges and 13 discrete
primitives; the new `Constant`s are `pair`, a `NamedTuple`, and `gear`, the
`Gear` enum's `up`; a `Junction` over a user function stays `fn`, and `Fn` is
`apply`.
