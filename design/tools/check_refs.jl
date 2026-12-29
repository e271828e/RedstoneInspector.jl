# Checks the citations of the design's files and of the source.
#
#   julia --startup-file=no design/tools/check_refs.jl
#
# - Every `§N`, `§N.M` and `Appendix A` names a heading of `design/spec.md`.
# - Every `I-nnn` names an entry of `design/log.md`.
# - Every bold ruling's entry is cited by the spec, and an entry's **Spec.** field
#   names a section that cites it.
# - No file outside the past increments names a file that the spec replaced.
# - The contents of the spec and the index of the log match their headings.
#
# A test that quotes a message of the core keeps its sections, so the strings
# after `message:` and `title:` are skipped in the tests.
#
# A citation of the core reads "the core's §N", and the check skips it, with the
# list that follows it ("the core's §13.2 and §13.9").

include("contents.jl")

const ROOT = normpath(joinpath(@__DIR__, "..", ".."))
const RETIRED = r"\b(?:initial_design|descriptor_design|visual_grammar|workspace|live_session|failure_descriptor|build_release|deployment_overlay|glossary|roadmap|rules|MAP|PROTOCOL|CONTRIBUTING)\.md\b"
const SECTION = r"§(\d+(?:\.\d+)?)"
const CORE = r"core(?:'s|’s)\s+§\d+(?:\.\d+)?(?:(?:,\s+|\s+and\s+|,\s+and\s+|\s+to\s+)§\d+(?:\.\d+)?)*"

const QUOTED = r"\b(?:message|title): \"[^\"]*\""

# The past increments and the retired prototype keep the citations of their day.
checked(path) = path == "design/increments/roadmap_later_stages.md" ||
                !startswith(path, r"design/(?:increments|prototypes)/")
text_file(path) = any(endswith(path, e) for e in (".md", ".jl", ".ts", ".svelte", ".mjs", ".js", ".html", ".css", ".yml", ".toml"))

function main()
    spec = read(joinpath(ROOT, "design/spec.md"), String)
    log = read(joinpath(ROOT, "design/log.md"), String)
    sections = Set(m[1] for m in eachmatch(r"^#{1,3} (\d+(?:\.\d+)?)\.? "m, spec))
    entries = [m[1] for m in eachmatch(r"^### (I-\d{3}) — "m, log)]
    faults = String[]
    allunique(entries) || push!(faults, "design/log.md: an entry's number stands twice")

    files = filter(p -> checked(p) && text_file(p) && isfile(joinpath(ROOT, p)),
                   split(readchomp(`git -C $ROOT ls-files --cached --others --exclude-standard`), '\n'))
    count = 0
    for path in files
        text = read(joinpath(ROOT, path), String)
        line(offset) = Base.count(==('\n'), SubString(text, 1, prevind(text, offset + 1))) + 1
        # Spaces of the same length keep the offsets.
        own = replace(text, CORE => s -> replace(s, '§' => "  "))
        if endswith(path, ".spec.ts") || endswith(path, ".test.ts")
            own = replace(own, QUOTED => s -> replace(s, '§' => "  "))
        end
        for m in eachmatch(SECTION, own)
            count += 1
            m[1] in sections || push!(faults, "$path:$(line(m.offset)): §$(m[1]) is no section")
        end
        for m in eachmatch(r"\bI-\d{3}\b", text)
            count += 1
            m.match in entries || push!(faults, "$path:$(line(m.offset)): $(m.match) is no entry")
        end
        path == "design/tools/check_refs.jl" && continue
        for m in eachmatch(RETIRED, text)
            startswith(SubString(text, max(1, prevind(text, m.offset, min(8, length(text, 1, m.offset) - 1))), m.offset), "Redstone") && continue
            push!(faults, "$path:$(line(m.offset)): $(m.match) is gone")
        end
    end

    # The log's **Spec.** fields against the spec's own citations.
    cited = Dict{String,Set{String}}()
    section = ""
    for l in eachline(IOBuffer(spec))
        h = match(r"^#{1,3} (\d+(?:\.\d+)?)\.? ", l)
        h === nothing || (section = h[1])
        for m in eachmatch(r"\bI-\d{3}\b", l)
            push!(get!(cited, m.match, Set{String}()), section)
        end
    end
    for m in eachmatch(r"^### (I-\d{3}) — .*?(?=^### |\z)"ms, log)
        field = match(r"^\*\*Spec\.\*\* (.*?)\n\n"ms, m.match)
        haskey(cited, m[1]) || (push!(faults, "design/log.md: $(m[1]) is cited nowhere in the spec"); continue)
        field === nothing && continue
        named = Set(s[1] for s in eachmatch(SECTION, field[1]))
        isdisjoint(named, cited[m[1]]) &&
            push!(faults, "design/log.md: $(m[1]) names $(join(sort!(collect(named)), ", ")), and the spec cites it in $(join(sort!(collect(cited[m[1]])), ", "))")
    end

    for name in ("spec.md", "log.md")
        stale(name) && push!(faults, "design/$name: its list of headings is out of date, run design/tools/contents.jl")
    end

    foreach(println, faults)
    println("$(length(files)) files, $count citations, $(length(faults)) faults")
    exit(isempty(faults) ? 0 : 1)
end

main()
