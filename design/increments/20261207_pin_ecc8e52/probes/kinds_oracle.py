"""Counts the frontend's tests pin on the kinds fixture, read straight off the descriptor.
Usage: python3 kinds_oracle.py <kinds.json>"""
import json, sys
from collections import Counter
d = json.load(open(sys.argv[1]))
st, outs = d["build"]["structure"], d["build"]["outputs"]
nodes = st["nodes"]
root = next(n for n in nodes if n["path"] == "")
children = [n for n in nodes if n["path"] and "/" not in n["path"]]
assemblies = [n for n in nodes if n["class"] == "assembly"]
wires = root["wires"]
stage1 = {c["path"]: set(c.get("stage1", [])) for c in outs["components"]}
prims = {n["path"]: n for n in nodes if n["class"] == "primitive"}
def cls(k):
    kind = k["kind"]
    return {"integer": "scalar", "float": "scalar", "number": "scalar", "boolean": "flag", "enum": "flag",
            "symbol": "flag", "vector": "vector", "struct": "struct", "tuple": "struct"}.get(kind, "opaque")
# a root-level wire's class is its terminal producer's kind; at kinds' root every producer is a primitive child
tally = Counter(cls(next(f for f in prims[w["from"]["path"]]["outputs"] if f["name"] == w["from"]["port"])["kind"]) for w in wires)
faces = [(p, f) for p, n in prims.items() for f in n["inputs"] + n["outputs"]]
stage1_ports = sum(len(stage1.get(p, ())) for p in prims)
pinned = sum(f["pinned"] for _, f in faces)
print("nodes", len(nodes), "assemblies", len(assemblies), "root children", len(children))
print("root level: blocks", len(children) + len(root["inputs"]) + len(root["outputs"]), "wires", len(wires),
      "in pins", len(root["inputs"]), "out pins", len(root["outputs"]))
print("stage1 ports", stage1_ports, "pinned faces", pinned, "faces", len(faces))
print("consumers reached", len(wires))
print("classes", dict(sorted(tally.items())))
print("kinds", sorted({f"{p}.{f['name']}": f["kind"]["kind"] for p, f in faces}.items()))
