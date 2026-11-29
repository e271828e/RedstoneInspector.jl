# Probe: a continuous-only model with a keyed assembly, written as a build and as a deployment with no Δt_base.
# julia --project=<repo>/scripts probe_keyed_continuous.jl <repo> <out_dir>
using Redstone, RedstoneInspector
import Redstone: Deployment, build, Relative
include(joinpath(ARGS[1], "scripts", "synthetic.jl"))

inner = Redstone.Group((; g = Synthetic.Gain(2.0)); input_wires = ("e" => "g/e",), output_wires = ("g/out" => "y",))
root = Redstone.Group((; inner); input_wires = ("u" => "inner/e",), output_wires = ("inner/y" => "y",),
                      sample_times = (inner = Relative(2, 1),))
b = build(root)
out = ARGS[2]
mkpath(out)
RedstoneInspector.write_descriptor(joinpath(out, "build.json"), b; name = "keyed_continuous")
d = Deployment(b; Δt_frame = 1//100)
println("Δt_base = ", d.Δt_base, ", rows = ", length(d.schedule.rows), ", scopes = ", length(d.schedule.scopes))
RedstoneInspector.write_descriptor(joinpath(out, "deployment.json"), d; name = "keyed_continuous")
show(stdout, MIME"text/plain"(), d)
println()
