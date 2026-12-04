# Each assembly's discrete primitives by timing triple (anchor, D, phi), and each
# primitive's. python3 -I clocks.py <fixture.json> [assembly ...]
import json, sys, collections
d = json.load(open(sys.argv[1])); k = d["kind"]
b = d["deployment"]["build"] if k == "deployment" else d[k]
N = b["structure"]["nodes"]
for a in sys.argv[2:]:
    c = collections.defaultdict(list)
    for n in N:
        if n["class"] == "primitive" and (a == "" or n["path"].startswith(a + "/")):
            t = n["timing"]
            key = (t["anchor"], t["D"], t["phi"]) if n["tier"] == "discrete" else "continuous"
            c[key].append(n["path"])
    print(a or "<root>", {str(k): v for k, v in c.items()})
