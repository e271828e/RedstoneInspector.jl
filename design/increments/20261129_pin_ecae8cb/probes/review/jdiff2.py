# Diffs two folders of descriptors as values with the package folders' hashes normalized, locations counted apart.
# python3 -I jdiff2.py <old_dir> <new_dir> [-v]
import json, sys, os, re
from collections import Counter
def norm(s): return re.sub(r"packages/(Redstone|RedstoneExamples)/[A-Za-z0-9]{5}/", r"packages/\1/X/", s) if isinstance(s, str) else s
def walk(a, b, p, out):
    if type(a) != type(b): out.append((p, a, b)); return
    if isinstance(a, dict):
        for k in sorted(set(a) | set(b)):
            if k not in a: out.append((p + "/" + k, "<absent>", b[k]))
            elif k not in b: out.append((p + "/" + k, a[k], "<absent>"))
            else: walk(a[k], b[k], p + "/" + k, out)
    elif isinstance(a, list):
        if len(a) != len(b): out.append((p + f"[len {len(a)}->{len(b)}]", None, None))
        for i, (x, y) in enumerate(zip(a, b)): walk(x, y, f"{p}[{i}]", out)
    elif norm(a) != norm(b): out.append((p, a, b))
old, new = sys.argv[1], sys.argv[2]
for f in sorted(os.listdir(new)):
    if not f.endswith(".json") or not os.path.exists(os.path.join(old, f)): continue
    a = json.load(open(os.path.join(old, f))); b = json.load(open(os.path.join(new, f)))
    out = []; walk(a, b, "", out)
    loc = [o for o in out if "/locations[" in o[0]]
    rest = [o for o in out if "/locations[" not in o[0]]
    cats = Counter(re.sub(r"\[\d+\]", "[]", o[0]) for o in loc)
    print(f"== {f}: {len(loc)} location diffs {dict(cats)}; {len(rest)} other")
    for p, x, y in rest:
        print(f"  {p}\n    - {json.dumps(x)[:300]}\n    + {json.dumps(y)[:300]}")
    if "-v" in sys.argv:
        for p, x, y in loc[:8]: print(f"   L {p}: {x} -> {y}")
