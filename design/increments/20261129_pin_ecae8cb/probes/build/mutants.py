# The builder's mutant runner over mutants.json, editing the sources of the frontend it is given.
# python3 -I mutants.py <worktree>/frontend <out_dir> [name ...]
# Each mutant edits one source file in place from a copy saved first, runs the named checks, and restores
# the file from the copy (design/rules.md, "Reverting a mutant", "A mutant runner in place"). Nothing else
# may read or edit src/ until it has restored the last one. Writes mutants.log and mutant_save/ to <out_dir>.
import json, os, shutil, subprocess, sys

if len(sys.argv) < 3:
    sys.exit("usage: python3 -I mutants.py <worktree>/frontend <out_dir> [name ...]")
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.abspath(sys.argv[2])
SAVE = os.path.join(OUT, "mutant_save")
LOG = os.path.join(OUT, "mutants.log")
os.chdir(sys.argv[1])

M = json.load(open(os.path.join(HERE, "mutants.json")))
names = sys.argv[3:] or list(M)


def run(cmd):
    p = subprocess.run(cmd, shell=True, capture_output=True, text=True)
    return p.returncode, (p.stdout + p.stderr)[-3000:]


os.makedirs(SAVE, exist_ok=True)
with open(LOG, "a") as log:
    for name in names:
        m = M[name]
        path = m["file"]
        saved = os.path.join(SAVE, path.replace("/", "__"))
        shutil.copyfile(path, saved)
        try:
            text = open(path).read()
            assert text.count(m["old"]) == 1, f"{name}: the mutant's text is not in {path} once"
            open(path, "w").write(text.replace(m["old"], m["new"]))
            results = []
            if m.get("build"):
                code, out = run("npm run build")
                assert code == 0, f"{name}: the build failed\n{out}"
            for check in m["checks"]:
                code, out = run(check)
                results.append((check, code, out))
        finally:
            shutil.copyfile(saved, path)
        red = all(code != 0 for _, code, _ in results)
        log.write(f"=== {name}: {'RED' if red else 'SURVIVED'}\n  {m['file']}: {m['old']!r} -> {m['new']!r}\n")
        for check, code, out in results:
            tail = [l for l in out.splitlines() if any(w in l for w in ("✘", "FAIL", "failed", "passed", "Tests "))][-8:]
            log.write(f"  [{code}] {check}\n    " + "\n    ".join(tail) + "\n")
        log.flush()
        print(name, "RED" if red else "SURVIVED")
    if any(M[n].get("build") for n in names):
        code, out = run("npm run build")
        log.write(f"--- rebuilt dist from the restored sources: exit {code}\n")
