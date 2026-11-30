# The writer's row for a WireTypeMismatch on failure_cycle's wire plant/power -> ctl/y: failure_cycle with the
# plant's power declared Int64. julia --project=<repo>/scripts mismatch.jl <repo>
using Redstone, RedstoneInspector
import Redstone: AbstractComponent, x_init, u_types, y_types, y_state, y_direct, x_deriv, Group, Absolute, DiagnosticError
import RedstoneInspector: write_descriptor
include(joinpath(ARGS[1], "scripts", "synthetic.jl"))
struct IntPlant <: AbstractComponent end
x_init(::IntPlant) = (q = 0.0, v = 0.0)
u_types(::IntPlant) = (u = Float64, d = Float64)
y_types(::IntPlant) = (y = Float64, power = Int64)
y_state(::IntPlant, (; x)) = (y = x.q,)
y_direct(::IntPlant, (; x, u)) = (power = round(Int, u.u * x.v),)
x_deriv(::IntPlant, (; x, u)) = (q = x.v, v = u.u + u.d)
root = Group((plant = IntPlant(), ctl = Synthetic.PI(3.0, 2.0)); local_wires = ("ctl/y" => "plant/u", "plant/power" => "ctl/y"),
             input_wires = ("ref" => "ctl/ref", "d" => "plant/d"), output_wires = "plant/y" => "y", sample_times = (ctl = Absolute(1//50),))
io = IOBuffer()
try
    write_descriptor(io, root; name = "mismatch")
catch err
    err isa DiagnosticError || rethrow()
end
print(String(take!(io)))
