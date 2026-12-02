# Pin bump to 8f25b20: the last changes' report

Saved by the coordinator, 2026-12-02, condensed from the agent's final message.

- Ruling 12: Synthetic.fine_base(), a Group around one ZOH `hold` keyed at Absolute(1//50), last in synthetic.jl so no location moves. fixtures.jl writes fine_base_deployment with Δt_frame = 1//100, Δt_base = 1//100 (the core refuses a deployment with no frame period). 8,263 bytes. probes/b_fine.ts reads "Δt_base: 1/100 s, coarsest admissible: 1/50 s", no sentence, "50 = 2·5²", one anchor, one chart row; pool one entry, factor 1; one schedule row, hold, D = 2, Φ = 0. Every other fixture byte-identical. draw.spec.ts: LARGE undone; row fine_base_deployment: { "": row(3, 2, 1, 1, 0, 0, 1) } from draw_oracle.py. timing.spec.ts row unchanged.
- Ruling 11: deployment_overlay.md answer 2 states the major alone refuses an older core's file, no structure check; workspace.md answer 10 the same; each with a dated trailing note. Answer 16: title eleven deployments, lead ten join, the new row, a dated note.
- Mutant: coarsestLine printing the admissible tick as Δt_base: timing.spec 1 failed (fine_base_deployment, "1/50 s" for "1/100 s"), 20 passed; restored from saved_timing_r12.ts, cmp equal.
- Gate: Julia 131/131; fixture script twice, identical shasums; npm test 877/877; check 0/0; build ok; e2e Chromium 431, Firefox 424 + 4 skipped, 0 failed; live 2 passed. Logs final_*.log.
- Raised: answer 2's bold "stays at 1.0 until the inspector's first release" untouched; workspace.md answer 10's Why "the structural check is the cheapest thing that does it" kept whole.
