"""Counts the frontend's tests pin on a fixture, read off the descriptor alone: the tree, each named level's blocks,
wires, wire classes, open squares, pinned marks, labelled producer ports and fan-outs, the resolution's tallies and the rows with a continuous part.
Usage: python3 -I pins.py <fixture.json> [level ...]"""
import json, sys
from collections import Counter

d = json.load(open(sys.argv[1])); body = d[d["kind"]]; body = body.get("build", body)
s = body["structure"]; nodes = {n["path"]: n for n in s["nodes"]}
parent = lambda p: p.rsplit("/", 1)[0] if "/" in p else ""
prim = {p: n for p, n in nodes.items() if n["class"] == "primitive"}
asm = {p: n for p, n in nodes.items() if n["class"] == "assembly"}
feeder = {}   # a consumer end as seen on the wire's level -> its producer end; "in" on a level's own path is its input
for a, n in asm.items():
    for w in n["wires"]:
        f, t = w["from"], w["to"]
        feeder[(t["path"], "out" if t["path"] == a else "in", t["port"])] = (f["path"], "in" if f["path"] == a else "out", f["port"])

def terminal(face):
    while True:
        path, side, port = face
        if side == "out" and path in prim: return ("primitive-output", face)
        if side == "in" and path == "": return ("root-input", face)
        if face not in feeder: return ("none", face)
        face = feeder[face]

def kind(end, face):
    path, _, port = face
    faces = nodes[path]["outputs"] if end == "primitive-output" else s["root_inputs"]
    return next(f for f in faces if f["name"] == port)["kind"]["kind"]

CLASS = {"integer": "scalar", "float": "scalar", "number": "scalar", "boolean": "flag", "enum": "flag", "symbol": "flag",
         "vector": "vector", "struct": "struct", "tuple": "struct"}
# container members sit two segments below their level, so a child is a node with no assembly between
kids = lambda a: [p for p in nodes if p and p != a and (a == "" or p.startswith(a + "/")) and
                  not any(q != a and p != q and p.startswith(q + "/") and (a == "" or q.startswith(a + "/")) for q in asm if q)]
print("nodes", len(nodes), "assemblies", len(asm), "primitives", len(prim), "root children", len(kids("")))
tally = Counter()
for a, n in asm.items():
    for f in n["inputs"]: tally["root-input-face" if a == "" else "asm-in->" + terminal((a, "in", f["name"]))[0]] += 1
    for f in n["outputs"]: tally["asm-out->" + terminal((a, "out", f["name"]))[0]] += 1
for p, n in prim.items():
    for f in n["inputs"]: tally["primitive-in->" + terminal((p, "in", f["name"]))[0]] += 1
print("resolution", dict(sorted(tally.items())))
print("consumers", tally["primitive-in->primitive-output"] + tally["primitive-in->root-input"] + len(nodes[""]["outputs"]) * ("" in asm))
cont = {p for p, n in prim.items() if n["tier"] == "continuous"}
allcont = [a for a in asm if (b := [p for p in prim if a == "" or p.startswith(a + "/")]) and all(p in cont for p in b)]
print("continuous primitives", len(cont), "assemblies continuous throughout", allcont)
print("wires in all", sum(len(n["wires"]) for n in asm.values()))
stage1 = {c["path"]: len(c["stage1"]) for c in body.get("outputs", {"components": []})["components"]}
for a in sys.argv[2:]:
    a = "" if a == "." else a
    n = asm[a]
    ends = [terminal((w["from"]["path"], "in" if w["from"]["path"] == a else "out", w["from"]["port"])) for w in n["wires"]]
    ports = Counter((w["from"]["path"], w["from"]["port"]) for w in n["wires"])
    print(repr(a), "blocks", len(kids(a)) + len(n["inputs"]) + len(n["outputs"]), "wires", len(n["wires"]), "pins", len(n["inputs"]), len(n["outputs"]),
          "classes", dict(sorted(Counter(CLASS.get(kind(*e), "invalid") for e in ends).items())),
          "closed", sum(k in asm for k in kids(a)), "stage 1 squares", sum(stage1.get(k, 0) for k in kids(a)),
          "pinned marks", sum(f["pinned"] for k in kids(a) if k in prim for f in prim[k]["inputs"] + prim[k]["outputs"]) +
          (sum(f["pinned"] for f in s["root_inputs"]) if a == "" else 0),
          "continuous beneath", {k: c for k in kids(a) if (c := sum(p == k or p.startswith(k + "/") for p in cont))},
          "labelled", len(ports), "fan-outs", {f"{p}/{q}": c for (p, q), c in ports.items() if c > 1})
