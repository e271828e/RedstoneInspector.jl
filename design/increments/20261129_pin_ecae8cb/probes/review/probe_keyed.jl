# Probe: the writer's files for a keyed assembly over continuous parts, under Relative(2, 1) and Absolute(1//50).
# julia --project=<repo>/scripts probe_keyed.jl <repo> <out_dir>
const W = ARGS[1]
using Redstone, RedstoneInspector
import Redstone: Deployment, build, Group, Relative, Absolute
import RedstoneInspector: write_descriptor
include(joinpath(W, "scripts", "synthetic.jl"))
using .Synthetic: Gain, Scale
mkpath(ARGS[2])
out(n, x) = open(io -> write_descriptor(io, x; name = n), joinpath(ARGS[2], n * ".json"), "w")
mk(st) = Group((; a = Gain(2.0), scale = Scale((c = Gain(10.0),)));
               input_wires = ("u" => "a/e",), local_wires = ("a/out" => "scale/e",), output_wires = ("scale/out" => "y",),
               sample_times = st)
for (n, st) in [("rel", (scale = Relative(2, 1),)), ("abs", (scale = Absolute(1//50),))]
    try
        b = build(mk(st)); out("keyed_$(n)_build", b)
        d = Deployment(b; Δt_frame = 1//100); out("keyed_$(n)_dep", d)
        println(n, ": Δt_base = ", repr(d.Δt_base)); show(stdout, MIME"text/plain"(), d); println()
    catch err
        println(n, ": ERR ", first(sprint(showerror, err), 400))
    end
end
