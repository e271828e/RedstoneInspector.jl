"""draw.spec.ts's per-level counts for one fixture, from the descriptor alone.

Usage: python3 draw_oracle.py <frontend dir> <fixture>

Per assembly level: blocks (children plus pins), wires, input pins, output pins,
closed assemblies, open squares (a child's outputs that a stage 1 output is or feeds), pinned
marks (a primitive child's pinned faces, and at the root a pinned root input's tag).
"""
import json
import sys
from pathlib import Path

d = json.loads((Path(sys.argv[1]) / "fixtures" / f"{sys.argv[2]}.json").read_text())
b = d["deployment"]["build"] if d["kind"] == "deployment" else d.get("build") or d["failure"]
s = b["structure"]
nodes = {n["path"]: n for n in s["nodes"]}
outs = b.get("outputs")
stage1 = {c["path"]: set(c["stage1"]) for c in outs["components"]} if outs else {}


def parent(p):
    # the parent is the longest proper prefix that is a node
    parts = p.split("/")
    for i in range(len(parts) - 1, 0, -1):
        q = "/".join(parts[:i])
        if q in nodes:
            return q
    return ""


# what feeds each output of an assembly, from the assembly's own wires
feeder = {(p, w["to"]["port"]): (w["from"]["path"], w["from"]["port"])
          for p, n in nodes.items() if n["class"] == "assembly" for w in n["wires"] if w["to"]["path"] == p}


def is_stage1(path, port):
    while nodes[path]["class"] == "assembly":
        path, port = feeder[path, port]
    return port in stage1.get(path, ())


for path, n in nodes.items():
    if n["class"] != "assembly":
        continue
    kids = [m for p, m in nodes.items() if p != "" and p != path and parent(p) == path]
    pinned = sum(f.get("pinned", False) for m in kids if m["class"] == "primitive" for f in m["inputs"] + m["outputs"])
    if path == "":
        pinned += sum(r["pinned"] for r in s["root_inputs"])
    row = dict(
        blocks=len(kids) + len(n["inputs"]) + len(n["outputs"]),
        wires=len(n["wires"]),
        inPins=len(n["inputs"]),
        outPins=len(n["outputs"]),
        closed=sum(m["class"] == "assembly" for m in kids),
        stage1=sum(is_stage1(m["path"], f["name"]) for m in kids for f in m["outputs"]),
        pinned=pinned,
    )
    print(repr(path), row)
