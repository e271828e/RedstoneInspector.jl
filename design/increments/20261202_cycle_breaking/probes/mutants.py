"""Applies each mutant to frontend/src/lib/level.ts alone, runs the two test files, restores the file.
A mutant that leaves every test green survives. Usage: python3 mutants.py <frontend>"""
import subprocess, sys
from pathlib import Path

FRONT = Path(sys.argv[1]).resolve()
SRC = FRONT / "src/lib/level.ts"
MUTANTS = {
    "root options back to GREEDY_MODEL_ORDER": ('"elk.layered.cycleBreaking.strategy": "INTERACTIVE",\n  "elk.spacing', '"elk.layered.cycleBreaking.strategy": "GREEDY_MODEL_ORDER",\n  "elk.spacing'),
    "regions without INTERACTIVE": ('  "elk.layered.cycleBreaking.strategy": "INTERACTIVE",\n};', '};'),
    "every pair forward by declaration order alone": ("loop.get(a) !== loop.get(b) || order.get(a)! < order.get(b)!", "order.get(a)! < order.get(b)!"),
    "within a loop every pair forward": ("loop.get(a) !== loop.get(b) || order.get(a)! < order.get(b)!", "true"),
    "within a loop the later-declared first": ("loop.get(a) !== loop.get(b) || order.get(a)! < order.get(b)!", "loop.get(a) !== loop.get(b) || order.get(a)! > order.get(b)!"),
    "the ready taken in arrival order": ("    ready.sort((a, b) => order.get(a)! - order.get(b)!);\n", ""),
    "the ready taken last-declared first": ("ready.sort((a, b) => order.get(a)! - order.get(b)!)", "ready.sort((a, b) => order.get(b)! - order.get(a)!)"),
    "a member's x absolute": ("x: m.x! - x", "x: m.x!"),
    "a region at x 0": ("children.push({ id: regionNodeId(r.path), x, y: 0", "children.push({ id: regionNodeId(r.path), x: 0, y: 0"),
    "the input pins last": ('b.role === "in" ? 0 : b.role === "out" ? ranks.size + 1', 'b.role === "in" ? ranks.size + 2 : b.role === "out" ? ranks.size + 1'),
    "every block at x 0": ("id: b.id, x: xOf(b), y: 0", "id: b.id, x: 0, y: 0"),
    "the output pins at the last child's x (the review's F1)": ('b.role === "out" ? ranks.size + 1', 'b.role === "out" ? ranks.size'),
    "a region at its first-declared member's x (the review's F2)": ("const x = Math.min(...members.map((m) => m.x!));", "const x = members[0].x!;"),
}
orig = SRC.read_text()
try:
    for name, (old, new) in MUTANTS.items():
        assert orig.count(old) == 1, f"{name}: {orig.count(old)} matches"
        SRC.write_text(orig.replace(old, new))
        r = subprocess.run(["npx", "vitest", "run", "src/lib/level.test.ts", "src/canvas/layout.test.ts"], cwd=FRONT, capture_output=True, text=True)
        failed = [l.strip() for l in r.stdout.splitlines() if l.strip().startswith(("×", "✗", "FAIL"))]
        print(f"{'KILLED ' if r.returncode else 'SURVIVED'} {name}")
        for l in sorted(set(failed))[:6]:
            print("    ", l[:150])
finally:
    SRC.write_text(orig)
