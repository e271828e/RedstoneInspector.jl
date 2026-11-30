# Builds the candidate fixtures from a worktree's scripts/synthetic.jl into a scratch folder.
# julia --project=<repo>/scripts build.jl <repo> <out_dir>
using Redstone, RedstoneInspector
import Redstone: Deployment, DiagnosticError, build
import RedstoneInspector: write_descriptor
const REPO, OUT = ARGS[1], ARGS[2]
mkpath(OUT)
include(joinpath(REPO, "scripts", "synthetic.jl"))
function out(name, x)
    io = IOBuffer()
    try
        write_descriptor(io, x; name)
    catch err
        err isa DiagnosticError || (println(name, " threw ", sprint(showerror, err)[1:min(end, 800)]); return)
    end
    write(joinpath(OUT, name * ".json"), take!(io))
    println("wrote ", name, " ", filesize(joinpath(OUT, name * ".json")))
end
out("anchors", Synthetic.anchors())
out("whole_seconds_deployment", Deployment(build(Synthetic.whole_seconds()); Δt_frame = 1//100, Δt_base = 1//1))
out("discrete_root_deployment", Deployment(build(Synthetic.ZOH()); Δt_frame = 1//100, Δt_base = 1//150))
out("event_root", Synthetic.Bouncer(0.8))
out("failure_user_types", Synthetic.failure_user_types())
