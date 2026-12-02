# The fixer's report, condensed by the coordinator, 2026-12-02

Commit 23f4aab "Fix the pin bump's review findings", eight paths.
- A: rates.test.ts, "counts clocks that share a D on different anchors or phases apart, pinned at the root since no assembly below a root has them": clockCount roots of anchors, timing, events_deployment [5, 5, 2]; mixed(events_deployment, "") true. m05 red alone ([3, 4, 1]), restored by cmp.
- B: Help.svelte:155 drops --error and --dash; no reader in the file, no child component.
- C: PROTOCOL.md:46 major 2.
- D1: build_release.md answer 3: opening sentence restated ("The fixtures take their constructors' names, as the spike's did."), since the examples no longer ship aircraft, descent, closed_loop or trimmed; roster names aircraft and descent as built by the script, flight_modes and flight_modes_deployment, no failure_dead; "sixteen in all" dropped since the real roster is 30 files; dated note keeps the old text.
- D2: initial_design.md answer 9 drops "with dead hops marked", dated note.
- D3: failure_descriptor.md answer 2 and visual_grammar.md answer 8 notes rewrapped, text unchanged.
- Record: coarsestLine row "where no pool factor exceeds 1"; conditional mutant keeps the unit suite green (878).
Gate on 23f4aab: Julia 131; drift empty; npm test 878; check 0/0; build ok; e2e 855 + 4 skipped; live 2.
Open: whether answer 3 should list or point to the fixtures joined since (deployment_overlay.md answer 16 holds the deployments).
