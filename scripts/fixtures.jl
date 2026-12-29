# Writes the committed descriptors into frontend/fixtures/ and the schema of
# record into frontend/schema/. From the repository root:
#   julia --project=scripts scripts/fixtures.jl

using TOML

const REPO = normpath(joinpath(@__DIR__, ".."))

let redstone_rev = TOML.parsefile(joinpath(REPO, "Project.toml"))["sources"]["Redstone"]["rev"],
    examples_rev = TOML.parsefile(joinpath(@__DIR__, "Project.toml"))["sources"]["RedstoneExamples"]["rev"]
    redstone_rev == examples_rev ||
        error("the pin's revisions differ: Redstone at $redstone_rev in Project.toml, " *
              "RedstoneExamples at $examples_rev in scripts/Project.toml")
    manifest_deps = TOML.parsefile(joinpath(REPO, "Manifest.toml"))["deps"]
    for pkg in ("Redstone", "RedstoneExamples")
        manifest_rev = manifest_deps[pkg][1]["repo-rev"]
        manifest_rev == redstone_rev ||
            error("the manifest is stale: $pkg at $manifest_rev in Manifest.toml, pinned at " *
                  "$redstone_rev; delete Manifest.toml and instantiate from the repo root")
    end
end

using Redstone, RedstoneExamples, RedstoneInspector
import Redstone: Simulation, Deployment, DiagnosticError, build, trim!, linearize, set
import RedstoneExamples: level_flight, longitudinal_taps, flight_modes, approach, autopilot, pitch_hold, piloted
import RedstoneInspector: write_descriptor
include("synthetic.jl")

const FIXTURE_DIR = joinpath(REPO, "frontend", "fixtures")
const SCHEMA_DIR = joinpath(REPO, "frontend", "schema")

# Method locations are absolute and differ per machine, so the repo root and
# then the depot become labels; the repo may sit under the depot.
labelled(text) = replace(replace(text, REPO => "<repo>/"), DEPOT_PATH[1] => "<depot>")

save(base_name, io) = write(joinpath(FIXTURE_DIR, base_name * ".json"), labelled(String(take!(io))))

function write_fixture(base_name, x; name = base_name)
    io = IOBuffer()
    write_descriptor(io, x; name)
    save(base_name, io)
end

function write_failure_fixture(base_name, root)
    io = IOBuffer()
    try
        write_descriptor(io, root; name = base_name)
    catch err
        err isa DiagnosticError || rethrow()
        return save(base_name, io)
    end
    error("the build of `$base_name` succeeded")
end

# The core's examples dropped these two models, so the script builds them
# (`design/rules/code_rules.md`, "The fixtures"). The types stay qualified: a name imported
# here would print bare in `signature`. The aircraft behind the root's two
# controls, the smallest group over a real model, written without a name.
aircraft() = Redstone.Group((; plant = RedstoneExamples.Longitudinal()); input_wires = ("δe" => "plant/δe", "δt" => "plant/δt"))
# The aircraft with the ground and a stop request.
descent() = Redstone.Group((; plant = RedstoneExamples.Longitudinal(), gear = RedstoneExamples.GroundContact(),
                              stop = Redstone.Library.StopRequest(reason = "touchdown"));
                           input_wires = ("δe" => "plant/δe", "δt" => "plant/δt"),
                           local_wires = ("plant/h" => "gear/h", "gear/contact" => "stop/u"))
# `descent` as the child `craft` of a group keying it in `sample_times`: a rate scope over continuous parts.
keyed_descent(sample_time) = Redstone.Group((; craft = descent()); input_wires = ("δe" => "craft/δe", "δt" => "craft/δt"),
                                            sample_times = (craft = sample_time,))

mkpath(FIXTURE_DIR)
mkpath(SCHEMA_DIR)

# The trim and the linearization of the core's tutorial, as its examples' tests make them.
sim = Simulation(RedstoneExamples.Longitudinal(); h_max = 1//100)
report = trim!(sim, level_flight(); baseline = set(u = (δe = 0.0, δt = 0.5)))
modes = flight_modes(report.solution, linearize(sim, longitudinal_taps()))

write_fixture("aircraft", aircraft(); name = nothing)
write_fixture("descent", descent())
write_fixture("flight_modes", modes)
# The tutorial's deployment of the model, its `loop_deployment` (the core's examples/test/test_longitudinal.jl).
write_fixture("flight_modes_deployment", Deployment(build(modes); h_max = 1//400, Δt_base = 1//200))

for base_name in ("large", "containers", "primitive", "kinds", "rates", "library", "warning", "timing", "anchors")
    write_fixture(base_name, getfield(Synthetic, Symbol(base_name))())
end
# `design/rules/code_rules.md`, "The fixtures": each deployment shows what no other does.
write_fixture("timing_deployment", Deployment(build(Synthetic.timing()); h_max = 1//100))
write_fixture("library_deployment", Deployment(build(Synthetic.library()); h_max = 1//100, Δt_base = 1//100, localization_abstol = 5e-7))
write_fixture("rates_deployment", Deployment(build(Synthetic.rates()); h_max = 1//100, Δt_base = 1//200))
# The core tutorial's chapter 7, as the chapter deploys it.
write_fixture("approach_deployment", Deployment(build(approach(report.solution)); h_max = 1//400, Δt_base = 1//200))
# Increment 10b's notes, C1: the events' cases, the event parameters set off their defaults.
write_fixture("events_deployment", Deployment(build(Synthetic.events()); h_max = 1//100, Δt_base = 1//100,
                                              firing_budget = 2, localization_reltol = 2.5e-5, localization_budget = 16))
# Increment 11's notes, C4: chapter 5's loop states no seconds, so the deployment gives the tick, the
# tutorial's `loop_deployment` (the core's examples/test/test_longitudinal.jl).
write_fixture("autopilot_deployment", Deployment(build(autopilot(report.solution)); h_max = 1//400, Δt_base = 1//200))
# The chapter-end models of the core tutorial's chapters 1, 4 and 6, deployed as each chapter deploys them, hosted
# beside the three above (§8.3). Chapter 1's is labelled as a reader's own unnamed `inspect` labels it.
write_fixture("longitudinal_deployment", Deployment(build(RedstoneExamples.Longitudinal()); h_max = 1//100); name = "Longitudinal")
write_fixture("pitch_hold_deployment", Deployment(build(pitch_hold(discrete = true)); h_max = 1//200))
write_fixture("piloted_deployment", Deployment(build(piloted(report.solution)); h_max = 1//400, Δt_base = 1//200))
# The core's D-484: nothing discrete and no keyword, so no base tick, the relative key a scope row.
write_fixture("continuous_deployment", Deployment(build(keyed_descent(Redstone.Relative(2, 1))); h_max = 1//100))
# An absolute key over continuous parts: an anchor and a derived base tick, still nothing discrete.
write_fixture("anchored_continuous_deployment", Deployment(build(keyed_descent(Redstone.Absolute(1//50))); h_max = 1//100))
# The inline copies unit's ruling 5: cases the tests once held as copies of a fixture edited in place.
write_fixture("whole_seconds_deployment", Deployment(build(Synthetic.whole_seconds()); h_max = 1//100, Δt_base = 1//1))
write_fixture("discrete_root_deployment", Deployment(build(Synthetic.ZOH()); h_max = 1//100, Δt_base = 1//150))
write_fixture("event_root", Synthetic.Bouncer(0.8))
# The pin to 8f25b20's rulings 7 and 12: a Δt_base finer than the coarsest admissible, every factor 1.
write_fixture("fine_base_deployment", Deployment(build(Synthetic.fine_base()); h_max = 1//100, Δt_base = 1//100))
# The same model under a method that proposes its steps, with a floor and a bound on the first step.
write_fixture("adaptive_deployment", Deployment(build(Synthetic.fine_base()); h_max = 1//100, h_min = 1//400,
                                                h_max_start = 1//200, algorithm = Redstone.BS3()))
for base_name in ("failure_cycle", "failure_structure", "failure_nested", "failure_probe", "failure_user_types", "failure_refused")
    write_failure_fixture(base_name, getfield(Synthetic, Symbol(base_name))())
end

write(joinpath(SCHEMA_DIR, "descriptor.json"), read(joinpath(pkgdir(Redstone), "src", "descriptor.json")))
