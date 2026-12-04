# The search's hits by workspace.md answer 5's rules, read off a fixture: a node
# matches a path: term by its path, a type: term by its type and alias, a bare
# term by either, and no face: term; a face matches a path: or type: term by its
# owner, a face: or bare term by its name. Case-insensitive substrings.
# python3 -I search.py <fixture.json> <query> [assembly ...]
import json, sys, collections
d = json.load(open(sys.argv[1])); k = d["kind"]
b = d["deployment"]["build"] if k == "deployment" else d[k]
nodes = b["structure"]["nodes"]
terms = []
for w in sys.argv[2].split():
    f, _, t = w.partition(":")
    terms.append((f, t.lower()) if t and f in ("path", "type", "face") else (None, w.lower()))
tt = lambda n: (n["type"] + " " + n.get("alias", "")).lower()
def node_hit(n):
    return all(False if f == "face" else n["path"].lower().find(t) >= 0 if f == "path" else t in tt(n) if f == "type"
               else t in n["path"].lower() or t in tt(n) for f, t in terms)
def face_hit(n, name):
    return all(t in n["path"].lower() if f == "path" else t in tt(n) if f == "type" else t in name.lower() for f, t in terms)
nh = [n["path"] for n in nodes if node_hit(n)]
fh = [(n["path"], s, f["name"]) for n in nodes for s, fl in (("in", n["inputs"]), ("out", n["outputs"])) for f in fl if face_hit(n, f["name"])]
print("nodes", len(nh), nh)
print("faces", len(fh), fh[:6], "... total", len(nh) + len(fh))
marked = set(nh) | {p for p, _, _ in fh}
under = collections.Counter()
for m in marked:
    p = m
    while p:
        p = p.rsplit("/", 1)[0] if "/" in p else ""
        under[p] += 1
print("beneath", {a: under.get(a, 0) for a in sys.argv[3:]})
kids = [n["path"] for n in nodes if n["path"] and "/" not in n["path"]]
print("root: block hits", [p for p in kids if p in nh] + [f"⟨in⟩{x}" for p, s, x in fh if p == "" and s == "in"],
      "under", sorted(p for p in kids if p not in nh and under.get(p, 0) > 0 and any(n["path"] == p and n["class"] == "assembly" for n in nodes)),
      "ports", len([1 for p, s, x in fh if p in kids]))
