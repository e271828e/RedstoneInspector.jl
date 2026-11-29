# Probe: continuous_deployment's model deployed with and without Δt_base = 1//100; do the files differ in dt_base alone?
# julia --project=<repo>/scripts probe_given_base.jl <out_dir>
using Redstone, RedstoneExamples, RedstoneInspector
import Redstone: Deployment, build
descent() = Redstone.Group((; plant = RedstoneExamples.Longitudinal(), gear = RedstoneExamples.GroundContact(),
                              stop = Redstone.Library.StopRequest(reason = "touchdown"));
                           input_wires = ("δe" => "plant/δe", "δt" => "plant/δt"),
                           local_wires = ("plant/h" => "gear/h", "gear/contact" => "stop/u"))
keyed_descent(sample_time) = Redstone.Group((; craft = descent()); input_wires = ("δe" => "craft/δe", "δt" => "craft/δt"),
                                            sample_times = (craft = sample_time,))
b = build(keyed_descent(Redstone.Relative(2, 1)))
out = ARGS[1]; mkpath(out)
RedstoneInspector.write_descriptor(joinpath(out, "without.json"), Deployment(b; Δt_frame = 1//100); name = "continuous_deployment")
RedstoneInspector.write_descriptor(joinpath(out, "given.json"), Deployment(b; Δt_frame = 1//100, Δt_base = 1//100); name = "continuous_deployment")
let d = Deployment(b; Δt_frame = 1//100, Δt_base = 1//100); show(stdout, MIME"text/plain"(), d); println(); end
let d = Deployment(b; Δt_frame = 1//100); show(stdout, MIME"text/plain"(), d); println(); end
