"""Oracle for forwardRanks: each child's rank left to right on every level of every fixture.

Read from the records, not from level.ts: a child pair's direction enters once, whatever its wire count; within a
feedback loop (mutual reachability, here by transitive closure) a pair against declaration order is reversed;
the rank order places, each time, the first declared child whose forward predecessors are all placed.
Usage: python3 ranks.py [fixture ...]   (default: every fixture with a structure)
       python3 ranks.py --json          (every level's rank order, for eval.test.ts)
"""
import json, sys
from pathlib import Path

FIX = Path(__file__).resolve().parents[4] / "frontend" / "fixtures"


def structure(d):
    for key in ("build", "deployment", "failure"):
        body = d.get(key)
        if isinstance(body, dict):
            s = body.get("structure") or (body.get("build") or {}).get("structure")
            if s:
                return s
    return None


def parent(path, paths):
    parts = path.split("/")
    for k in range(len(parts) - 1, 0, -1):
        p = "/".join(parts[:k])
        if p in paths:
            return p
    return "" if path else None


def levels(s):
    nodes = s["nodes"]
    paths = {n["path"] for n in nodes}
    kids = {}
    for n in nodes:
        p = parent(n["path"], paths)
        if p is not None:
            kids.setdefault(p, []).append(n["path"])
    for n in nodes:
        if n["class"] == "assembly":
            yield n["path"], kids.get(n["path"], []), n.get("wires", [])


def ranks(children, wires, level):
    order = {c: i for i, c in enumerate(children)}
    pairs = {(w["from"]["path"], w["to"]["path"]) for w in wires}
    pairs = {(a, b) for a, b in pairs if a != level and b != level and a != b and a in order and b in order}
    reach = {(a, b) for a, b in pairs}
    for k in children:
        for i in children:
            for j in children:
                if (i, k) in reach and (k, j) in reach:
                    reach.add((i, j))
    loop = lambda a, b: (a, b) in reach and (b, a) in reach
    forward = {(a, b) for a, b in pairs if not (loop(a, b) and order[a] > order[b])}
    placed = []
    while len(placed) < len(children):
        for c in children:
            if c not in placed and all(a in placed for a, b in forward if b == c):
                placed.append(c)
                break
        else:
            raise SystemExit(f"no DAG at {level!r}")
    selfwires = sum(1 for w in wires if w["from"]["path"] == w["to"]["path"] != level)
    cyclic = any(loop(a, b) for a, b in pairs)
    return placed, forward, pairs, selfwires, cyclic


def main(names):
    if names[:1] == ["--json"]:
        out = {}
        for name in sorted(p.stem for p in FIX.glob("*.json")):
            s = structure(json.loads((FIX / f"{name}.json").read_text()))
            if s:
                out[name] = {level: ranks(children, wires, level)[0] for level, children, wires in levels(s)}
        print(json.dumps(out, ensure_ascii=False, sort_keys=True))
        return
    names = names or sorted(p.stem for p in FIX.glob("*.json"))
    for name in names:
        s = structure(json.loads((FIX / f"{name}.json").read_text()))
        if not s:
            continue
        for level, children, wires in levels(s):
            placed, forward, pairs, selfwires, cyclic = ranks(children, wires, level)
            reversed_ = sorted(pairs - forward)
            moved = placed != children
            if cyclic or moved or selfwires:
                print(f"{name} {level!r}: cyclic={cyclic} moved={moved} selfwires={selfwires}")
                print(f"  ranks: {placed}")
                print(f"  reversed pairs: {reversed_}")


if __name__ == "__main__":
    main(sys.argv[1:])
