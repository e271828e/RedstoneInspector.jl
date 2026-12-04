# Each face a NoFeedthrough mark withholds, with its terminal producer and that
# port's stage: the edges the mark removes are the faces fed at stage 2.
# python3 -I marked_feeds.py <fixture.json>
import json, sys
d = json.load(open(sys.argv[1])); k = d["kind"]
b = d["deployment"]["build"] if k == "deployment" else d[k]
S = b["structure"]; N = {n["path"]: n for n in S["nodes"]}
comp = {c["path"]: c for c in b["outputs"]["components"]}
parent = lambda p: p.rsplit("/", 1)[0] if "/" in p else ""
def feeder(path, side, port):
    holder = path if side == "out" else parent(path)
    for w in N[holder].get("wires", []):
        if w["to"]["path"] == path and w["to"]["port"] == port:
            q, qp = w["from"]["path"], w["from"]["port"]
            return (holder, "in", qp) if q == holder else (q, "out", qp)
def terminal(path, port):
    f = feeder(path, "in", port)
    while f:
        if f[1] == "out" and N[f[0]]["class"] == "primitive": return f
        if f[1] == "in" and f[0] == "": return f
        f = feeder(*f)
for n in S["nodes"]:
    if n["class"] != "primitive": continue
    for i in n["inputs"]:
        if not i["no_feedthrough"]: continue
        t = terminal(n["path"], i["name"])
        stage = None if t is None or t[0] == "" and t[1] == "in" else (2 if t[2] in comp[t[0]]["stage2"] else 1)
        print(f"{n['path']}/{i['name']}  <-  {t}  stage {stage}  consumer has stage2: {bool(comp[n['path']]['stage2'])}")
