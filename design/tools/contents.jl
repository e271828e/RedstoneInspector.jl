# Writes the "Contents" of `design/spec.md` and the "Index" of `design/log.md` from
# their headings. Run it after a heading or a **Status.** line changes.
#
#   julia --startup-file=no design/tools/contents.jl
#
# `check_refs.jl` includes this file and fails when either list is out of date.

const DESIGN = normpath(joinpath(@__DIR__, ".."))

"""The anchor that GitHub gives a heading."""
slug(heading) = replace(lowercase(filter(c -> isletter(c) || isdigit(c) || c in " -_", heading)), ' ' => '-')

function spec_contents(text)
    lines = String[]
    for m in eachmatch(r"^(#|##) ((?:\d|Appendix ).*)$"m, text)
        push!(lines, "  "^(length(m[1]) - 1) * "- [$(m[2])](#$(slug(m[2])))")
    end
    "## Contents\n\n" * join(lines, '\n') * "\n\n"
end

function log_index(text)
    rows = ["| $("[$(m[1])](#$(slug("$(m[1]) — $(m[2])")))") | $(m[2]) | $(m[3]) |"
            for m in eachmatch(r"^### (I-\d{3}) — (.*)\n\n\*\*Status\.\*\* (.*)$"m, text)]
    "## Index\n\n| ID | Title | Status |\n|---|---|---|\n" * join(rows, '\n') * "\n\n"
end

"""`text` with its list replaced, or added ahead of `first_heading`."""
function with_list(text, title, list, first_heading)
    old = match(Regex("^## $title\\n.*?(?=^$first_heading)", "ms"), text)
    old === nothing || return replace(text, old.match => list; count = 1)
    at = match(Regex("^$first_heading", "m"), text).offset
    text[1:prevind(text, at)] * list * text[at:end]
end

updated(name) = (text = read(joinpath(DESIGN, name), String);
                 name == "spec.md" ? with_list(text, "Contents", spec_contents(text), "# 1\\. ") :
                                     with_list(text, "Index", log_index(text), "### I-"))
stale(name) = updated(name) != read(joinpath(DESIGN, name), String)

if abspath(PROGRAM_FILE) == @__FILE__
    for name in ("spec.md", "log.md")
        stale(name) && (write(joinpath(DESIGN, name), updated(name)); println("wrote design/$name"))
    end
end
