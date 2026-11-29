# Diffs two folders of descriptors as values, file by file, and names the files only the new one has.
# python3 -I jdiff.py <old_dir> <new_dir> [max_lines]
import json, sys, os
def walk(a, b, p, out):
    if type(a) != type(b):
        out.append((p, a, b)); return
    if isinstance(a, dict):
        for k in sorted(set(a) | set(b)):
            if k not in a: out.append((p + "/" + k, "<absent>", b[k]))
            elif k not in b: out.append((p + "/" + k, a[k], "<absent>"))
            else: walk(a[k], b[k], p + "/" + k, out)
    elif isinstance(a, list):
        if len(a) != len(b): out.append((p + f"[len {len(a)}->{len(b)}]", None, None))
        for i, (x, y) in enumerate(zip(a, b)): walk(x, y, f"{p}[{i}]", out)
    elif a != b: out.append((p, a, b))
old, new = sys.argv[1], sys.argv[2]
for f in sorted(os.listdir(new)):
    if not f.endswith(".json"): continue
    if not os.path.exists(os.path.join(old, f)): print(f"== {f}: NEW"); continue
    a = json.load(open(os.path.join(old, f))); b = json.load(open(os.path.join(new, f)))
    out = []; walk(a, b, "", out)
    print(f"== {f}: {len(out)} differences")
    for p, x, y in out[:int(sys.argv[3]) if len(sys.argv) > 3 else 12]:
        sx, sy = json.dumps(x)[:160], json.dumps(y)[:160]
        print(f"  {p}\n    - {sx}\n    + {sy}")
