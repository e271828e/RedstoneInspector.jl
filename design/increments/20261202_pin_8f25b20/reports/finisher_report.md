# Pin bump to 8f25b20: the finisher's report

Saved by the coordinator, 2026-12-02, condensed from the agent's final message.

## Ruling 5
loader.ts: the grid, schedule and timing.D checks out with the older, structure and at helpers; the "says 1.0 too" and D-478 comments out; the header comment reads "The header check and the label rule (workspace.md answer 10)". loader.test.ts: OLDER and five tests out (grid, schedule, m/c timing, nodes refusal ahead of grid's, failure with no structure). landing.spec.ts: two older-file checks and OLDER out. MAP.md's loader.ts row follows. PROTOCOL.md holds nothing.
Record text still describing it: deployment_overlay.md answer 2 (lines 66-95, with its 2026-11-23 amendment); workspace.md answer 10 (lines 451-453; the amendment at 486 is history); roadmap.md:508 (history).

## Ruling 7
fine_base_deployment: Synthetic.large() with Δt_frame = 1//100, Δt_base = 1//100; coarsest admissible 1/50; every pool factor 1. Shows "Δt_base: 1/100 s, coarsest admissible: 1/50 s", no sentence, prime line "50 = 2·5²", 43 anchors, one chart row; checked by probes/b_fine.ts and the raw JSON. 447 KB. large was the only existing synthetic with coarsest 1/50 and no sentence. fixtures.jl one line; timing.spec.ts row beside failure_cycle; draw.spec.ts TABLE gains it through a shared LARGE constant. Record to follow: deployment_overlay.md answer 16's table (~line 989), "Nine deployments" becomes ten.

## Ruling 8
Many ports with three or more wires exist (probes/fanout3.py, validated on the old fixtures): flight_modes cascade's input pin engaged (4) and selection/latch/y (4); library constant/y (3) and pack/y (7); timing fast/outer/in (3); approach_deployment vehicle/selection/latch/y (3); large up to 6. None at flight_modes' root. Pinned cascade's engaged in wires.spec.ts where mode's trunk was: 4 wires, 1 to 3 dots, each dot on at least two of the port's wires; probe shows two dots in both browsers. Replaces the e2e agent's h_ref stand-in (two wires, exactly one dot). rootWires became levelWires(fixture, path = ""), its orphaned doc comment moved onto it.

## Mutants
timing.ts coarsestLine printing the admissible tick as Δt_base: the new pin red alone (timing.spec 1 failed, 20 passed; unit 877 green). layout.ts junctions: kept only for multi-point edges (0 dots), drawn twice (4 dots), moved 3 px (1 wire under the dot): all red on the engaged pin.

## Gate on the final tree
Julia 131/131; fixture script twice, identical shasums; npm test 877/877 in 31 files; check 0/0; build ok; e2e Chromium 441 passed, Firefox 434 passed and 4 skipped; live 2 passed. The drawer flake did not recur. No servers left.
