# The real-server check's Julia half (`server.spec.ts`, increment 11 ruling 3):
# `inspect`'s own server on a free port over the bundle in ARGS[1], opening no
# browser. It prints `port <n>` once bound, then reads lines `<model> [channel]`,
# pushes `first` or `second` with `inspect` on that channel, `""` when absent,
# and prints `pushed`. The end of standard input stops it.
#
#   julia --project=<repo root> live/driver.jl <dist>

using Redstone, RedstoneInspector
import RedstoneInspector: inspect, start!, stop!
import Redstone: AbstractComponent, x_init, s_init, u_types, y_types, y_state, y_feedthrough,
    x_deriv, s_update, Absolute, Group

# The core README's quick start: a plant under a discrete PI controller.
struct Plant <: AbstractComponent
    ω::Float64
    ζ::Float64
end

x_init(::Plant) = (q = 0.0, v = 0.0)
u_types(::Plant) = Float64
y_types(::Plant) = (y = Float64, power = Float64)

y_state(::Plant, (; x)) = (y = x.q,)
y_feedthrough(::Plant, (; x, u)) = (power = u * x.v,)
x_deriv(p::Plant, (; x, u)) = (q = x.v, v = -p.ω^2 * x.q - 2p.ζ * p.ω * x.v + u)

struct PI <: AbstractComponent
    k_p::Float64
    k_i::Float64
end

s_init(::PI) = 0.0
u_types(::PI) = (ref = Float64, y = Float64)
y_types(::PI) = Float64

y_feedthrough(c::PI, (; s, u)) = c.k_p * (u.ref - u.y) + s
s_update(c::PI, (; s, u, Δt)) = s + c.k_i * Δt * (u.ref - u.y)

# `first` is the closed loop, `second` the plant alone: the second has no `ctl`.
const MODELS = Dict(
    "first" => Group((plant = Plant(2.0, 0.3), ctl = PI(3.0, 2.0));
                     local_wires = ("ctl/y" => "plant/u", "plant/y" => "ctl/y"),
                     input_wires = "ref" => "ctl/ref",
                     output_wires = "plant/y" => "y",
                     sample_times = (ctl = Absolute(1//50),)),
    "second" => Group((plant = Plant(2.0, 0.3),);
                      input_wires = "u" => "plant/u",
                      output_wires = "plant/y" => "y"))

session = start!(; port = 0, open_browser = false, bundle_dir = ARGS[1])
println("port ", session.port)
flush(stdout)
for line in eachline(stdin)
    words = split(line)
    inspect(MODELS[words[1]]; name = length(words) > 1 ? String(words[2]) : nothing)
    println("pushed")
    flush(stdout)
end
stop!()
