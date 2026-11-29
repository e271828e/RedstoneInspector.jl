# The reviewer's mutant runner over defs.py: edits the given frontend's sources, runs the checks, restores from saved copies.
# python3 -I run.py <worktree>/frontend <out_dir> <mutant>...
import sys, os, shutil, subprocess, re, json
if len(sys.argv) < 3:
    sys.exit("usage: python3 -I run.py <worktree>/frontend <out_dir> <mutant>...")
FE = os.path.abspath(sys.argv[1])
OUT = os.path.abspath(sys.argv[2]); os.makedirs(OUT, exist_ok=True)
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE); from defs import M
SPECS = os.environ.get("SPECS", "e2e/timing.spec.ts e2e/frames.spec.ts e2e/drawer.spec.ts").split()
PROJ = os.environ.get("PROJ", "chromium")
def sh(cmd, log):
    p = subprocess.run(cmd, cwd=FE, shell=True, capture_output=True, text=True)
    open(log, "w").write(p.stdout + p.stderr); return p.returncode, p.stdout + p.stderr
for name in sys.argv[3:]:
    edits = M[name]; saved = {}
    for f, old, new in edits:
        path = os.path.join(FE, f)
        if path not in saved:
            saved[path] = os.path.join(OUT,"orig_" + f.replace("/", "_"))
            shutil.copy(path, saved[path])
        s = open(path).read(); n = s.count(old)
        assert n == 1, f"{name}: {f} has {n} matches"
        open(path, "w").write(s.replace(old, new))
    res = {}
    try:
        rc, out = sh("npx vitest run 2>&1 | tail -40", os.path.join(OUT,f"{name}.unit.log"))
        m = re.search(r"Tests\s+(.*)", out); res["unit"] = m.group(1).strip() if m else "?"
        res["unit_failed"] = sorted(set(re.findall(r"FAIL\s+(\S+)", out)))[:6]
        if os.environ.get("CHECK"):
            rc, out = sh("npx svelte-check --tsconfig ./tsconfig.json 2>&1 | tail -3", os.path.join(OUT,f"{name}.check.log"))
            m = re.search(r"(\d+) ERRORS", out); res["check_errors"] = m.group(1) if m else "?"
        if not os.environ.get("NOE2E"):
            rc, out = sh("npx vite build > /dev/null 2>&1 && npx playwright test --project=" + PROJ + " " + " ".join(SPECS) + " 2>&1 | tail -60", os.path.join(OUT,f"{name}.e2e.log"))
            res["e2e"] = " / ".join(re.findall(r"^\s*(\d+ (?:passed|failed|flaky|skipped))", out, re.M))
            res["e2e_failed"] = [l.strip()[:150] for l in out.splitlines() if re.match(r"\s*\d+\) \[", l)][:8]
    finally:
        for path, copy in saved.items(): shutil.copy(copy, path)
        d = subprocess.run("git diff --stat", cwd=FE, shell=True, capture_output=True, text=True).stdout.strip()
        res["restored_clean"] = d == ""
    print(name, json.dumps(res, ensure_ascii=False), flush=True)
