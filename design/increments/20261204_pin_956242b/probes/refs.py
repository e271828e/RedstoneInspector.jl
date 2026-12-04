# The @ref links in a fixture's docstrings by class: a glossary id, an explicit
# target, a bare link. python3 -I refs.py <fixture.json>
import json, re, sys, collections
d = json.load(open(sys.argv[1])); k = d["kind"]
b = d["deployment"]["build"] if k == "deployment" else d[k]
c = collections.Counter(); gl = collections.Counter()
for t in b["structure"]["types"]:
    for m in re.finditer(r"\]\(@ref(?: ([^)]*))?\)", t.get("docstring") or ""):
        tgt = m.group(1)
        if tgt is None: c["bare"] += 1
        elif tgt.startswith("g-"): c["glossary"] += 1; gl[tgt] += 1
        else: c["explicit"] += 1
print(dict(c), "total", sum(c.values()))
if len(sys.argv) > 2: print(sorted(gl.items()))
