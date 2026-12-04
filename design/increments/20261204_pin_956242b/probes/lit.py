# What a legend line lights on a level, read off the fixture alone: the children
# that are, or hold beneath, a primitive of that triple ("c" for the continuous
# color: a continuous primitive), and the level's wires whose terminal producer
# is one, by the page's wire id (the consumer's port id: a child's path or
# ⟨out⟩name, then |in|port). python3 -I lit.py <fixture.json> <level> <key>
import json, sys
d = json.load(open(sys.argv[1])); k = d["kind"]
b = d["deployment"]["build"] if k == "deployment" else d[k]
N = {n["path"]: n for n in b["structure"]["nodes"]}
level, key = sys.argv[2], sys.argv[3]
parent = lambda p: p.rsplit("/", 1)[0] if "/" in p else ""
def tkey(n):
    if n["tier"] == "continuous": return "c"
    t = n["timing"]; return f'{t["anchor"]},{t["D"]},{t["phi"]}'
def feeder(path, side, port):
    holder = path if side == "out" else parent(path)
    for w in N[holder].get("wires", []):
        if w["to"]["path"] == path and w["to"]["port"] == port:
            q, qp = w["from"]["path"], w["from"]["port"]
            return (holder, "in", qp) if q == holder else (q, "out", qp)
def terminal(f):
    while f:
        if f[1] == "out" and N[f[0]]["class"] == "primitive": return f
        if f[1] == "in" and f[0] == "": return f
        f = feeder(*f)
def holds(p):
    n = N[p]
    if n["class"] == "primitive": return tkey(n) == key
    return any(q.startswith(p + "/") and N[q]["class"] == "primitive" and tkey(N[q]) == key for q in N)
kids = sorted(p for p in N if p and parent(p) == level and holds(p)) if level != "" else sorted(p for p in N if p and "/" not in p and holds(p))
wires = []
for w in N[level].get("wires", []):
    q, qp = w["from"]["path"], w["from"]["port"]
    src = (level, "in", qp) if q == level else (q, "out", qp)
    if src[0] == level and level == "": t = src
    else: t = terminal(src) if not (src[1] == "out" and N[src[0]]["class"] == "primitive") else src
    if t and not (t[0] == "" and t[1] == "in") and tkey(N[t[0]]) == key:
        to = w["to"]; wid = (f'⟨out⟩{to["port"]}' if to["path"] == level else to["path"]) + "|in|" + to["port"]
        wires.append(wid)
print({"blocks": kids, "wires": sorted(wires)}, len(wires))
