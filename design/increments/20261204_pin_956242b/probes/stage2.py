# The order tab's and badges' pins read off a fixture's outputs alone, the edges
# from the core's own `_feedthrough` (core_edges.jl's output, given as the second
# argument). python3 -I stage2.py <fixture.json> <core_edges.txt> <model label>
import json, sys
d = json.load(open(sys.argv[1])); k = d["kind"]
b = d["deployment"]["build"] if k == "deployment" else d[k]
o = b["outputs"]; comp = {c["path"]: c for c in o["components"]}
s1 = [p for p in o["order"] if comp[p]["stage1"]]
s2 = [p for p in o["order"] if comp[p]["stage2"]]
print("sizes", [len(o["order"]), len(s1), len(s2), len(set(s1) & set(s2))])
print("stage2", [(i + 1, p) for i, p in enumerate(s2)])
pos = {p: i + 1 for i, p in enumerate(s2)}
def runs(xs):
    xs = sorted(xs); out = []; i = 0
    while i < len(xs):
        j = i
        while j + 1 < len(xs) and xs[j + 1] == xs[j] + 1: j += 1
        out.append(str(xs[i]) if i == j else f"{xs[i]}–{xs[j]}"); i = j + 1
    return ", ".join(out) or None
def badge(prefix):
    return runs([v for p, v in pos.items() if p == prefix or p.startswith(prefix + "/")])
for a in sys.argv[4:]: print("badge", a, badge(a))
edges = {}; cur = None
for line in open(sys.argv[2]):
    if not line.startswith(" "): cur = line.split()[0]; continue
    if cur != sys.argv[3]: continue
    frm, to = line.strip().split(" → ")
    edges.setdefault(to.rsplit("/", 1)[0], []).append((frm, to))
print("edges", sum(map(len, edges.values())))
for p in s2:
    if p in edges: print("  ", pos[p], p, len(edges[p]), edges[p])
