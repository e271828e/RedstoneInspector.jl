# Structural difference of one fixture, old against new: nodes, wires, rows, scopes, anchors.
#   python3 -I structdiff.py <old.json> <new.json>
import json, sys
def st(d):
    if d["kind"] == "deployment": return d["deployment"]["build"]["structure"], d["deployment"]
    if d["kind"] == "build": return d["build"]["structure"], None
    return d["failure"].get("structure"), None
a, da = st(json.load(open(sys.argv[1]))); b, db = st(json.load(open(sys.argv[2])))
if a is None or b is None: print("structure", a is not None, "->", b is not None); sys.exit()
na = {n["path"]: n for n in a["nodes"]}; nb = {n["path"]: n for n in b["nodes"]}
print("nodes", len(na), "->", len(nb))
print("  removed:", sorted(set(na) - set(nb)))
print("  added:", sorted(set(nb) - set(na)))
def wires(s): return {(n["path"], w["from"]["path"] + "/" + w["from"]["port"], w["to"]["path"] + "/" + w["to"]["port"]) for n in s["nodes"] for w in n.get("wires", [])}
wa, wb = wires(a), wires(b)
print("wires", len(wa), "->", len(wb))
for x in sorted(wa - wb): print("  -", x)
for x in sorted(wb - wa): print("  +", x)
def faces(n): return ([f["name"] for f in n["inputs"]], [f["name"] for f in n["outputs"]])
for p in sorted(set(na) & set(nb)):
    if faces(na[p]) != faces(nb[p]): print("faces", p or "(root)", faces(na[p]), "->", faces(nb[p]))
    ta, tb = na[p].get("timing"), nb[p].get("timing")
    if ta != tb: print("timing", p or "(root)", ta, "->", tb)
    if na[p].get("type") != nb[p].get("type"): print("type", p, na[p].get("type"), "->", nb[p].get("type"))
print("anchors", len(a["anchors"]), "->", len(b["anchors"]), "; scopes", [s["path"] for s in a["scopes"]], "->", [s["path"] for s in b["scopes"]])
print("root inputs", [(r["name"], r["pinned"]) for r in a["root_inputs"]], "->", [(r["name"], r["pinned"]) for r in b["root_inputs"]])
if da and db:
    ra = {r["path"]: (r["D"], r["phi"]) for r in da["schedule"]["rows"]}; rb = {r["path"]: (r["D"], r["phi"]) for r in db["schedule"]["rows"]}
    print("rows", len(ra), "->", len(rb))
    for p in sorted(set(ra) | set(rb)): print("  ", p, ra.get(p), "->", rb.get(p))
    print("dt_base", da.get("dt_base"), "->", db.get("dt_base"), "; dt_frame", da["dt_frame"], "->", db["dt_frame"])
    print("warnings", [w["kind"] for w in da["warnings"]], "->", [w["kind"] for w in db["warnings"]])
