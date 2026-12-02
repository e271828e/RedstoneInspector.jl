# Pin bump to 8f25b20: the cold review's report

Saved by the coordinator, 2026-12-02, condensed from the reviewer's final message. Review at 89a0eab.

## Findings
A (test, medium). m05: rates.ts clocksBeneath (line 127) keyed by D alone survives the suite (877 unit, 431 Chromium); red at f52bba2 on two closed_loop unit tests. No non-root assembly in any fixture has two clocks sharing a D; roots do (anchors 5 triples on 3 D, timing 5 on 4, events_deployment 2 on 1, ...). Proposed: rates.test.ts pins clockCount on anchors, timing, events_deployment roots = [5, 5, 2] and mixed(events_deployment, "") true; scratch run passes, red under the mutant ([3, 4, 1]).
B (page, low). Help.svelte:155 still sets --error and --dash, read only by the removed .sample .chord and .cross.
C (doc, low). PROTOCOL.md:46 hello example says major 1; the bundle sends 2.
D (records, low). build_release.md answer 3 (126-176) names closed_loop, closed_loop_deployment, failure_dead with a dead hop; initial_design.md answer 9 (149) "with dead hops marked"; descriptor_design.md answer 1 (26, 31) example major 1, probably history; two new notes past the wrap width (failure_descriptor answer 2, visual_grammar answer 8).
Note: the record's coarsestLine mutant must have been conditional; libDep's unit pin at timing.test.ts:70 holds the unconditional form.

## Mutants
m01-m04, m06-m14, m16, m18a/b, m19, m20 red; m05 survives (finding A).

## Gate
Julia 1.13.3 131/131; fixture script twice byte-identical, drift empty; npm test 877; check 0/0; build ok; e2e 855 passed, 4 skipped; live 2.

## Sound
No reader of the dropped fields; 1.0/3.0 refused, 2.1 loads with note; ruling 5 leaves no hole (2.0 schema requires grid, schedule, D); each replacement checks the old property or a stronger one; third readings agree; fixtures match the core; screenshots right; MAP.md, README, docstring, pin.
