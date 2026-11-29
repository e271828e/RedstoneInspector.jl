# Probe: each deployment of the fixture script with no Δt_base keyword, at the pin; prints.
# julia --project=<repo>/scripts probe_nokw.jl <repo>
const W = ARGS[1]
using Redstone, RedstoneExamples, RedstoneInspector
import Redstone: Simulation, Deployment, DiagnosticError, build, trim!, linearize, set
import RedstoneExamples: aircraft, level_flight, longitudinal_taps, lqr_gains, closed_loop, approach, autopilot
include(joinpath(W, "scripts", "synthetic.jl"))
descent() = Redstone.Group((; plant = RedstoneExamples.Longitudinal(), gear = RedstoneExamples.GroundContact(),
                              stop = Redstone.Library.StopRequest(reason = "touchdown"));
                           input_wires = ("δe" => "plant/δe", "δt" => "plant/δt"),
                           local_wires = ("plant/h" => "gear/h", "gear/contact" => "stop/u"))
sim = Simulation(aircraft(); Δt_frame = 1//100)
report = trim!(sim, level_flight(); baseline = set(u = (δe = 0.0, δt = 0.5)))
gains = lqr_gains(linearize(sim, longitudinal_taps()))
closed = closed_loop(report.solution, gains)
cases = [
  ("closed_loop_deployment", () -> build(closed), (Δt_frame = 1//100,)),
  ("timing_deployment", () -> build(Synthetic.timing()), (Δt_frame = 1//100,)),
  ("library_deployment", () -> build(Synthetic.library()), (Δt_frame = 1//100,)),
  ("rates_deployment", () -> build(Synthetic.rates()), (Δt_frame = 1//100,)),
  ("approach_deployment", () -> build(approach(report.solution)), (Δt_frame = 1//200,)),
  ("events_deployment", () -> build(Synthetic.events()), (Δt_frame = 1//100, firing_budget = 2, localization_tol = 2.5e-5, localization_budget = 16)),
  ("autopilot_deployment", () -> build(autopilot(report.solution)), (Δt_frame = 1//400,)),
  ("continuous_deployment", () -> build(descent()), (Δt_frame = 1//100,)),
]
for (name, b, kw) in cases
    try
        d = Deployment(b(); kw...)
        println(name, ": Δt_base = ", repr(d.Δt_base), ", warnings = ", length(d.warnings))
    catch err
        m = sprint(showerror, err)
        i = findfirst("DeploymentInvalid", m)
        println(name, ": REFUSED ", typeof(err), " ", i === nothing ? first(m, 300) : m[first(i):min(end, prevind(m, first(i) + 160))])
    end
end
# continuous with a given base tick
d = Deployment(build(descent()); Δt_frame = 1//100, Δt_base = 1//100)
println("continuous with Δt_base=1//100: ", repr(d.Δt_base))
