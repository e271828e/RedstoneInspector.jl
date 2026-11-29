# Probe: each deployment of the fixture script without Δt_base and with its keyword, at the pin; prints.
# julia --project=<repo>/scripts probe_keywords.jl <repo>
using Redstone, RedstoneExamples
import Redstone: Simulation, Deployment, DiagnosticError, build, trim!, linearize, set, diagnostic, diagnostics
import RedstoneExamples: aircraft, level_flight, longitudinal_taps, lqr_gains, closed_loop, approach, autopilot
include(joinpath(ARGS[1], "scripts", "synthetic.jl"))

descent() = Redstone.Group((; plant = RedstoneExamples.Longitudinal(), gear = RedstoneExamples.GroundContact(),
                              stop = Redstone.Library.StopRequest(reason = "touchdown"));
                           input_wires = ("δe" => "plant/δe", "δt" => "plant/δt"),
                           local_wires = ("plant/h" => "gear/h", "gear/contact" => "stop/u"))

sim = Simulation(aircraft(); Δt_frame = 1//100)
report = trim!(sim, level_flight(); baseline = set(u = (δe = 0.0, δt = 0.5)))
gains = lqr_gains(linearize(sim, longitudinal_taps()))
closed = closed_loop(report.solution, gains)

cases = [
    ("closed_loop_deployment", () -> build(closed), 1//100, 1//100),
    ("timing_deployment", () -> build(Synthetic.timing()), 1//100, nothing),
    ("library_deployment", () -> build(Synthetic.library()), 1//100, 1//100),
    ("rates_deployment", () -> build(Synthetic.rates()), 1//100, 1//200),
    ("approach_deployment", () -> build(approach(report.solution)), 1//200, 1//200),
    ("events_deployment", () -> build(Synthetic.events()), 1//100, 1//100),
    ("autopilot_deployment", () -> build(autopilot(report.solution)), 1//400, 1//200),
    ("continuous_deployment", () -> build(descent()), 1//100, nothing),
]

for (name, mk, frame, given) in cases
    b = mk()
    for kw in (nothing, given)
        label = kw === nothing ? "absent" : "Δt_base = $kw"
        try
            d = kw === nothing ? Deployment(b; Δt_frame = frame) : Deployment(b; Δt_frame = frame, Δt_base = kw)
            println(rpad(name, 24), rpad(label, 20), "Δt_base = ", d.Δt_base,
                    "  rows = ", length(d.schedule.rows), "  warnings = ", length(Redstone.warnings(d)))
        catch err
            err isa DiagnosticError || rethrow()
            println(rpad(name, 24), rpad(label, 20), "refused: ", join(nameof.(typeof.(vcat(Redstone.diagnostics(err)))), ","))
        end
        kw === nothing && given === nothing && break
    end
end
# :derive retired
try
    Deployment(build(Synthetic.timing()); Δt_frame = 1//100, Δt_base = :derive)
    println("timing :derive accepted")
catch err
    println("timing :derive refused: ", typeof(err), err isa DiagnosticError ? " " * string(join(nameof.(typeof.(vcat(Redstone.diagnostics(err)))), ",")) : "")
end
