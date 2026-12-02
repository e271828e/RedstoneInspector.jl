# Cross-check: the core's own derivations on flight_modes at the pin, printed for the tests' pins.
# julia --project=<repo>/scripts core_facts.jl
using Redstone, RedstoneExamples
import Redstone: Simulation, Deployment, build, trim!, linearize, set, activation
import RedstoneExamples: level_flight, longitudinal_taps, flight_modes

sim = Simulation(RedstoneExamples.Longitudinal(); Δt_frame = 1//100)
report = trim!(sim, level_flight(); baseline = set(u = (δe = 0.0, δt = 0.5)))
lin = linearize(sim, longitudinal_taps())
b = build(flight_modes(report.solution, lin))
edges = Redstone._feedthrough(b.structure, b.outputs, activation(b, Float64).decls)
println("components ", length(b.structure.components))
println("feedthrough ", length(edges))
foreach(e -> println("  ", e), edges)
println("order ", length(b.outputs.order))
show(stdout, MIME"text/plain"(), b); println()
# the tutorial's baseline, set(), against the tests'
sim2 = Simulation(RedstoneExamples.Longitudinal(); Δt_frame = 1//100)
s2 = trim!(sim2, level_flight(); baseline = set()).solution
println("solution same bitwise under set(): ", s2 == report.solution, " ", s2, " ", report.solution)
d = Deployment(b; Δt_frame = 1//400, Δt_base = 1//200)
show(stdout, MIME"text/plain"(), d); println()
