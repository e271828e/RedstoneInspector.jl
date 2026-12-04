# The core's own feedthrough edges, `_feedthrough`, on each model the fixture
# script builds. From the repo root:
#   julia --project=scripts <this file> $PWD > core_edges.txt
using Redstone, RedstoneExamples
import Redstone: Simulation, build, trim!, linearize, set
import RedstoneExamples: level_flight, longitudinal_taps, flight_modes, approach, autopilot
include(joinpath(ARGS[1], "scripts", "synthetic.jl"))
sim = Simulation(RedstoneExamples.Longitudinal(); Δt_frame = 1//100)
report = trim!(sim, level_flight(); baseline = set(u = (δe = 0.0, δt = 0.5)))
modes = flight_modes(report.solution, linearize(sim, longitudinal_taps()))
show_edges(name, b) = (e = Redstone._feedthrough(b.structure, b.outputs); println(name, " ", length(e)); foreach(x -> println("  ", x), e))
show_edges("flight_modes", build(modes))
show_edges("approach", build(approach(report.solution)))
for n in ("large", "containers", "primitive", "kinds", "rates", "library", "warning", "timing", "anchors")
    show_edges(n, build(getfield(Synthetic, Symbol(n))()))
end
