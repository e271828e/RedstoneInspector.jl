#!/bin/sh
# Runs the probe $1 (a JS body; M.<module>, fm, ser, S and log in scope) from the frontend $2, printing its log.
# sh run.sh <probe.ts> <frontend>
P=$(cd "$(dirname "$0")" && pwd)
OUT=$(mktemp)
(cd "$2" && OUT="$OUT" FRONTEND="$2" BODY="$1" DUMP="$P/eval.test.ts" npx vitest run --config "$P/vitest.config.mjs" >"$OUT.log" 2>&1) || { tail -30 "$OUT.log"; }
cat "$OUT"
