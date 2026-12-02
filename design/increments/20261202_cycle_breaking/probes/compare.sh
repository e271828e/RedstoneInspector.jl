#!/bin/sh
# Compares forwardRanks with the oracle on every level of every fixture: sh compare.sh <frontend>
P=$(cd "$(dirname "$0")" && pwd)
T=$(mktemp)
(cd "$1" && FRONTEND="$1" OUT="$T.ts.json" npx vitest run --config "$P/vitest.config.mjs" >"$T.log" 2>&1) || { tail -30 "$T.log"; exit 1; }
(cd "$1/.." && python3 "$P/ranks.py" --json >"$T.py.json") || exit 1
python3 - "$T.ts.json" "$T.py.json" <<'PY'
import json, sys
a, b = (json.load(open(f)) for f in sys.argv[1:3])
print("fixtures", len(a), len(b), "levels", sum(map(len, a.values())), sum(map(len, b.values())))
bad = [(f, l) for f in set(a) | set(b) for l in set(a.get(f, {})) | set(b.get(f, {})) if a.get(f, {}).get(l) != b.get(f, {}).get(l)]
print("disagreements", len(bad), bad[:10])
PY
