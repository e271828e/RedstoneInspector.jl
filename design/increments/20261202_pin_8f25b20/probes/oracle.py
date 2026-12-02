# An independent reading of a descriptor's wiring for the unit tests' pins: the resolution's tally, the routes,
# each level's wire classes, labelled ports and fan-outs. python3 -I oracle.py <fixture.json> [level ...]
import json, sys
from collections import Counter
d = json.load(open(sys.argv[1]))
b = d[d["kind"]]; b = b["build"] if d["kind"] == "deployment" else b
S = b["structure"]; N = {n["path"]: n for n in S["nodes"]}
parent = lambda p: p.rsplit("/", 1)[0] if "/" in p else ""
def feeder(face):
    path, side, port = face
    holder = path if side == "out" else parent(path)
    for w in N[holder].get("wires", []):
        if w["to"]["path"] == path and w["to"]["port"] == port:
            q, qp = w["from"]["path"], w["from"]["port"]
            return (holder, "in", qp) if q == holder else (q, "out", qp)
    return None
def terminal(face):
    chain = []
    f = feeder(face) if not (face[1] == "out" and N[face[0]]["class"] == "primitive") else face
    while f:
        chain.append(f)
        if f[1] == "out" and N[f[0]]["class"] == "primitive": return f, "primitive-output", chain
        if f[1] == "in" and f[0] == "": return f, "root-input", chain
        f = feeder(f)
    return None, "none", chain
t = Counter(); deepest = 0
for n in S["nodes"]:
    if n["class"] == "assembly":
        for f in n["inputs"]:
            if n["path"] == "": t["root-input-face"] += 1; continue
            _, e, c = terminal((n["path"], "in", f["name"])); t["asm-in->" + e] += 1; deepest = max(deepest, len(c))
        for f in n["outputs"]:
            _, e, c = terminal((n["path"], "out", f["name"])); t["asm-out->" + e] += 1; deepest = max(deepest, len(c))
    else:
        for f in n["inputs"]:
            _, e, c = terminal((n["path"], "in", f["name"])); t["primitive-in->" + e] += 1; deepest = max(deepest, len(c))
print("tally", dict(t), "deepest", deepest)
consumers = Counter(); root_cons = 0
for n in S["nodes"]:
    faces = [(n["path"], "in", f["name"]) for f in n["inputs"]] if n["class"] == "primitive" else ([("", "out", f["name"]) for f in n["outputs"]] if n["path"] == "" else [])
    for f in faces:
        p, e, _ = terminal(f)
        if p: consumers[p] += 1; root_cons += e == "root-input"
print("route consumers", sum(consumers.values()), "root-input consumers", root_cons, "largest fan-out", max(consumers.values(), default=0), consumers.most_common(3))
RI = {r["name"]: r for r in S["root_inputs"]}
def info(face):
    p, e, _ = terminal(face) if not (face[1] == "out" and N[face[0]]["class"] == "primitive") else (face, "primitive-output", [])
    if e == "root-input": return RI[p[2]]
    if e == "primitive-output": return next(f for f in N[p[0]]["outputs"] if f["name"] == p[2])
cls = lambda k: {"integer": "scalar", "float": "scalar", "number": "scalar", "boolean": "flag", "enum": "flag", "symbol": "flag", "vector": "vector", "struct": "struct"}.get(k["kind"], "opaque")
for lv in sys.argv[2:] or [""]:
    lv = "" if lv == "root" else lv
    ws = N[lv]["wires"]; c = Counter(); ports = Counter()
    for w in ws:
        q, qp = w["from"]["path"], w["from"]["port"]
        pf = (lv, "in", qp) if q == lv else (q, "out", qp)
        i = info(pf) if pf != ("", "in", qp) else RI[qp]
        c[cls(i["kind"]) if i else "opaque"] += 1; ports[pf] += 1
    print(f"level {lv or 'root'}: wires {len(ws)} classes {dict(c)} labelled ports {len(ports)} fan-outs {sum(1 for v in ports.values() if v > 1)} {[(k, v) for k, v in ports.items() if v > 1]}")
