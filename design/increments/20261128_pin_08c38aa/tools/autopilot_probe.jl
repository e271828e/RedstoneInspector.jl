# Probe: autopilot and approach deployments at the pin, written to <out_dir>.
#   julia --startup-file=no --project=<worktree>/scripts autopilot_probe.jl <out_dir>
using Redstone, RedstoneExamples, RedstoneInspector
import Redstone: Simulation, Deployment, build, trim!, set
import RedstoneExamples: aircraft, level_flight, autopilot, approach
import RedstoneInspector: write_descriptor

out = ARGS[1]
mkpath(out)
sim = Simulation(aircraft(); Δt_frame = 1//100)
report = trim!(sim, level_flight(); baseline = set(u = (δe = 0.0, δt = 0.5)))
w(name, x) = open(io -> write_descriptor(io, x; name), joinpath(out, name * ".json"), "w")
w("autopilot_deployment", Deployment(build(autopilot(report.solution)); Δt_frame = 1//400, Δt_base = 1//200))
w("autopilot_frame200", Deployment(build(autopilot(report.solution)); Δt_frame = 1//200))
w("approach_loop", Deployment(build(approach(report.solution)); Δt_frame = 1//400, Δt_base = 1//200))
d = Deployment(build(autopilot(report.solution)); Δt_frame = 1//400, Δt_base = 1//200)
show(stdout, MIME("text/plain"), d); println()
show(stdout, MIME("text/plain"), d.build.structure); println()
