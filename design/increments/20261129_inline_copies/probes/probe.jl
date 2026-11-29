# Audit probes: writer-built files for the inline copies' cases, at the pin.
# julia --project=<repo>/scripts probe.jl <repo> <out_dir>
using Redstone, RedstoneInspector
import Redstone: Deployment, build, Absolute, Relative, Group, AbstractComponent, s_init, u_types, y_types, y_direct
import RedstoneInspector: write_descriptor

const REPO = ARGS[1]
const OUT = ARGS[2]
mkpath(OUT)
const SOURCE = read(joinpath(REPO, "scripts", "synthetic.jl"), String)

# synthetic.jl with text replaced, evaluated into a fresh module
function variant(tag, pairs...)
    text = SOURCE
    for (a, b) in pairs
        occursin(a, text) || error("$tag: no match for $a")
        text = replace(text, a => b)
    end
    m = Module(Symbol(tag))
    Base.include_string(m, "using Redstone\n" * text, "synthetic_$tag.jl")
    getfield(m, :Synthetic)
end

function out(name, x)
    open(io -> write_descriptor(io, x; name), joinpath(OUT, name * ".json"), "w")
    println("wrote ", name)
end

S = variant("base")
# P1: timing_deployment at a finer given base tick
out("timing_dep_600", Deployment(build(S.timing()); Δt_frame = 1//100, Δt_base = 1//600))
out("timing_dep_3000", Deployment(build(S.timing()); Δt_frame = 1//100, Δt_base = 1//3000))

# P2: library with d_limited at Relative(20)
L = variant("slow", "d_limited = Relative(2)," => "d_limited = Relative(20),")
out("library_slow", L.library())
out("library_slow_dep", Deployment(build(L.library()); Δt_frame = 1//100, Δt_base = 1//100))

# P4: rates with its two anchors declared in the other order
R = variant("swap", "sample_times = (fast = Absolute(1//50), slow = Absolute(1//10)))" =>
                    "sample_times = (slow = Absolute(1//10), fast = Absolute(1//50)))")
out("rates_swapped", R.rates())

# P7: rates with fast/outer unkeyed and hold keyed inside it at Relative(2, 1)
G = variant("grand", "sample_times = (outer = Relative(2),)),\n" => "),\n",
            "held() = Group((; hold = ZOH()); input_wires = (\"in\" => \"hold/in\",), output_wires = (\"hold/out\" => \"out\",))" =>
            "held() = Group((; hold = ZOH()); input_wires = (\"in\" => \"hold/in\",), output_wires = (\"hold/out\" => \"out\",), sample_times = (hold = Relative(2, 1),))")
out("rates_grand", G.rates())

module P
using Redstone
import Redstone: AbstractComponent, s_init, u_types, y_types, y_direct, Group, Absolute
"A discrete stateless root with two inputs."
struct Z2 <: AbstractComponent end
s_init(::Z2) = nothing
u_types(::Z2) = (u = Float64, d = Float64)
y_types(::Z2) = (y = Float64, power = Float64)
y_direct(::Z2, (; u)) = (y = u.u, power = u.d)
"A discrete stateless one-input primitive."
struct Z1 <: AbstractComponent end
s_init(::Z1) = nothing
u_types(::Z1) = (in = Float64,)
y_types(::Z1) = (out = Float64,)
y_direct(::Z1, (; u)) = (out = u.in,)
order() = Group((; a = Z1(), b = Z1()); input_wires = ("in" => ("a/in", "b/in"),),
                output_wires = ("a/out" => "a", "b/out" => "b"),
                sample_times = (a = Absolute(1//10, 1//300), b = Absolute(1//40)))
big() = Group((; a = Z1(), b = Z1()); input_wires = ("in" => ("a/in", "b/in"),),
              output_wires = ("a/out" => "a", "b/out" => "b"),
              sample_times = (a = Absolute(1//10), b = Absolute(1//1099511627791)))
whole() = Group((; a = Z1(), b = Z1()); input_wires = ("in" => ("a/in", "b/in"),),
                output_wires = ("a/out" => "a", "b/out" => "b"),
                sample_times = (a = Absolute(2), b = Absolute(2)))
end

# P3: a discrete primitive root, deployed at Δt_base = 1//150
out("root_discrete", P.Z2())
out("root_discrete_dep", Deployment(build(P.Z2()); Δt_frame = 1//100, Δt_base = 1//150))
# P5, P6: the grid report's order, an unfactored cofactor and a whole-second grid on writer files
out("grid_order", P.order())
for (name, f) in (("grid_big", P.big), ("grid_whole", P.whole))
    try
        out(name, f())
    catch err
        println(name, " refused: ", sprint(showerror, err)[1:min(end, 600)])
    end
end
