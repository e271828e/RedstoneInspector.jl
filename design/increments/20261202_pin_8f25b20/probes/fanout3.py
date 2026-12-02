# Every producer port with three or more wires on one level, over every fixture's assemblies (and a primitive root's level, which has one wire per face).
import json, glob, os, sys
from collections import Counter
d = sys.argv[1]
for f in sorted(glob.glob(os.path.join(d, "*.json"))):
    j = json.load(open(f)); k = j["kind"]
    s = (j["deployment"]["build"] if k == "deployment" else j[k]).get("structure")
    if not s: continue
    for n in s["nodes"]:
        if n["class"] != "assembly": continue
        c = Counter((w["from"]["path"], w["from"]["port"]) for w in n["wires"])
        for (p, port), m in sorted(c.items(), key=lambda x: -x[1]):
            if m >= 3:
                side = "input pin" if p == n["path"] else "child output"
                print(f"{os.path.basename(f)[:-5]:32s} level={n['path'] or '(root)':24s} {side:12s} {p or '(root)'}/{port}: {m} wires")
