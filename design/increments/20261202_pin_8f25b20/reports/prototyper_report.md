# Pin bump to 8f25b20: the prototyper's handover report

Saved by the coordinator, 2026-12-02. The full text is the prototyper's final message; this copy keeps its sections.

## Status
Stopped at the context limit, before e2e and live. Julia suite 131/131, npm test 871/871, npm run check 0 errors. build, e2e (both browsers) and live not run. A second high-tier agent it launched re-derives frontend/e2e/ in the same worktree. Nothing committed. Notes: progress.md beside this file.

## Readings
- aircraft: built in the script beside descent, Group((; plant = RedstoneExamples.Longitudinal()); input_wires = (δe, δt)), name = nothing; aircraft.json moves only in the major and the Group docstring. Rejected: bare Longitudinal() (the tutorial's form), which drops the one unnamed Group-root fixture that the label, push (state.spec), level-facts and tree/level/outline/draw pins use.
- failure_dead: dropped with Piecewise in synthetic.jl. Chord and members tests go with D-493; its chain, overlay, tree-mark and target pins duplicate failure_cycle's. Its only unique shape, a loop of all-continuous members, no longer matters to the page.
- flight_modes_deployment: Δt_frame = 1//400, Δt_base = 1//200, the tutorial's and the examples' loop_deployment. show: 20 schedule rows on D 1, 4, 20; hyperperiod 20; two frames per base tick.
- Trim baseline kept as set(u = (δe = 0.0, δt = 0.5)); set() gives the bitwise same solution.
- Trap: an imported Longitudinal printed bare in signatures; the script qualifies it.
- Pins that moved: ten swatches -> three single-swatch rows (8, 5, 7), multi-swatch row pinned on library_deployment; #9/#10 extras -> large; grid "every factor 1" -> large and anchored_continuous_deployment; anchorTitle off root -> events_deployment "hold at pods/a"; mode's fan-out of 7 -> selection/cascade_engaged/y, 4 consumers over 3 levels; cross-level route -> sensing/air_data/h_meas/y, 3 consumers over 5 levels; h_ref (and V_ref) pinned by tier still holds. Root crossings, root input pin order, tracker first, δ in the UTF-8 download check: e2e agent's, unverified.

## Shape
Code: both pins; fixtures.jl (aircraft in script, qualified Longitudinal, flight_modes and flight_modes_deployment, no failure_dead); synthetic.jl (Piecewise, failure_dead out); fixtures closed_loop, closed_loop_deployment, failure_dead deleted, flight_modes*.json new and untracked, rest and schema regenerated; diagnostics.ts (no Chord, members string[]); Canvas.svelte, size.ts, Help.svelte, help.ts (chord and cross out, fifteen legend terms); Drawer.svelte (plain span.member[data-path]); MAJOR unchanged in source, from the schema copy through the build define; tests moved to 2.0, loader.test pins the 1.0 refusal sentence and a 3.0.
Text: README and src docstring name = "flight_modes"; MAP.md. Records (design/ only): visual_grammar answer 8; glossary (Chord out, Cycle section); failure_descriptor answers 2 and 4; deployment_overlay answer 16 (lead, row, keyword bullet).
Left as history, proposed: rules.md's closed_loop traps; level.ts:127 comment; navigate.test.ts hand boxes; deployment_overlay's Why/Rejected/To-check.

## Fixtures' difference
Major 2 everywhere; Group docstring everywhere; the three cycle failures lose classification, dead, traced and their message changes; library* PID/DiscretePID/LQRTracker/DiscreteLQRTracker docstrings (glossary links 260 -> 258); synthetic.jl lines -14 in anchors, containers, event_root, events, failure_probe, failure_user_types, library*, timing*, warning; autopilot/approach: INS gains γ_meas and γ_noise, sensing gains γ in and γ_meas out, Measurement input signal -> truth, longitudinal.jl lines; flight_modes: 44 nodes, 9 assemblies, depth 2, five root inputs (mode an enum), 32 feedthrough edges.

## Tests' pins
No mutants run. Cross-checks: the core's show and feedthrough (probes/core_facts.out), a Python wiring oracle (probes/oracle.py) that reproduces the old closed_loop pins first, regex counts. Search pins are the module's output, hand-checked on "h".

## Open
1. Collect the e2e sweep; run build, e2e both browsers, live.
2. Mutants for the pins.
3. Screenshots (readme.spec.ts): hero.png shows sensing's γ port and wire; cascade.png unchanged in the node, image not compared; diagnostics.png loses modes and "presumed". The core's chapter 5 link shows sensing without γ until the release.
4. The loader's older-file checks (missing grid, schedule, timing.D): the major check now refuses such files first; retire them? loader.ts's "says 1.0 too" comment is stale.
5. Confirm the closed_loop citations in Why paragraphs and rules.md traps stay as history.
