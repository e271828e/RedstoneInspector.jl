# Pin bump to 8f25b20: the e2e agent's report

Saved by the coordinator, 2026-12-02, condensed from the agent's final message.

## Result
Only frontend/e2e/ changed; no commits; npm run check 0 errors. Chromium 432 passed, 0 failed; Firefox 425 passed, 4 skipped (clipboard), 0 failed. No page bug found: every failure was a stale pin. README images regenerated in frontend/e2e/readme/ (hero, cascade, diagnostics), from autopilot_deployment and failure_cycle. One flake: drawer "large: with the drawer focused, z with j k" failed once in a batch (scroll height 11078 vs 8978), passed in both full runs and a targeted run. npm run live not run.

Sources: a per-level count oracle (levels.py, checked first on every old fixture against the old draw table), a terminal-consumer oracle (route.py), DOM probes on vite preview, counts against probes/core_facts.out.

## Pins that did not carry over
- Root crossings: never pinned by e2e; level.ts:127 comment only. Probe: about 113 segment intersections over 35 wires, unvalidated, unpinned.
- Root input pin order: never pinned at the root; flight_modes draws h_ref, V_ref, δe_pilot, δt_pilot, mode top-down. Declared order stays pinned on actuators in open.spec.
- tracker first under ELK cycle breaking: holds; the check reads tracker/lqr, asserts declaration order, lqr right of its six feeders and left of u_unpack.
- δ in the download's UTF-8 check: holds through δe_pilot; live.spec asserts the text contains it.
- Ten swatches: no fixture has more than two on a row; flight_modes pins three single-swatch rows; library_deployment the two-swatch row.
- h_ref pinned by tier: holds.
- Chord test deleted; members test pins plain span.member[data-path]; help's legend fifteen terms, cross check removed.
- Moved: steps past the eighth to large (b022 #9, b024 #10); own-anchor primitive with no scope row to failure_nested ctl/pi; anchor rows, D₀ 2 and "No assembly is keyed" to events_deployment; unaliased Junction to library's fn; three-link face to sensing's q_meas.
- Held nowhere now: (1) the base grid's first line on a deployment, "Δt_base: 1/100 s, coarsest admissible: 1/50 s", with no sentence (closed_loop_deployment had it; the build-side line stays on failure_cycle); (2) a root port's three-wire trunk (mode had it; h_ref's two wires on one dot pinned instead).

## Mutants (scratch copy, restored from saved copies)
All red: analysis.ts ranges; Canvas.svelte extra class at > STEPS; level.ts MODEL_ORDER; Drawer.svelte data-mode; timing.ts chartRows keyed by Φ; rates.ts wireTriple dropping γ's producer; routes.ts level count -1; Order.svelte position +1; timing.ts framesOf always adding the scope row. STEPS = 9 crashed rate mode, not counted.
