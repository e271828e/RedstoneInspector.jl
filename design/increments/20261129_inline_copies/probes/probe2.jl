# Probe 2: rates with slow's field before fast's, so the anchors' order follows.
# julia --project=<repo>/scripts probe2.jl <repo> <out_dir>
using Redstone, RedstoneInspector
import RedstoneInspector: write_descriptor
const REPO = ARGS[1]
text = read(joinpath(REPO, "scripts", "synthetic.jl"), String)
for (a, b) in ("rates() = Group((; src = Ramp()," => "rates() = Group((; src = Ramp(), slow = held(),",
               "sample_times = (outer = Relative(2),)),\n                   slow = held());" => "sample_times = (outer = Relative(2),)));")
    occursin(a, text) || error("no match: $a")
    global text = replace(text, a => b)
end
m = Module(:fieldswap)
Base.include_string(m, "using Redstone\n" * text, "synthetic_fieldswap.jl")
S = Base.invokelatest(getfield, m, :Synthetic)
open(io -> write_descriptor(io, Base.invokelatest(S.rates); name = "rates_fieldswap"), joinpath(ARGS[2], "rates_fieldswap.json"), "w")
println("wrote rates_fieldswap")
