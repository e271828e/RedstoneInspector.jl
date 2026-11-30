#!/bin/bash
# Usage: readme_mutant.sh <frontend folder> <scratch folder holding base/> <name> <grep-filter> <perl-substitution>
# Applies the substitution to readme.spec.ts, runs the filtered tests, compares images with base/, restores the spec.
set -u
F=$1; S=$2; name=$3; filter=$4; sub=$5
cd "$F"
rm -rf e2e/readme
perl -0pi -e "$sub" e2e/readme.spec.ts
if git diff --quiet -- e2e/readme.spec.ts; then echo "$name: SUBSTITUTION DID NOT APPLY"; exit 1; fi
out=$(npx playwright test readme.spec.ts -g "$filter" 2>&1)
if echo "$out" | rg -q "passed" && ! echo "$out" | rg -q "failed"; then verdict=green; else verdict=RED; fi
mkdir -p "$S/$name"
echo "$out" > "$S/$name/log.txt"
diffs=""
for f in hero cascade diagnostics; do
  if [ -f e2e/readme/$f.png ]; then
    cp e2e/readme/$f.png "$S/$name/"
    cmp -s e2e/readme/$f.png "$S/base/$f.png" && diffs="$diffs $f:same" || diffs="$diffs $f:DIFF"
  fi
done
git checkout -- e2e/readme.spec.ts
echo "$name: $verdict |$diffs | $(echo "$out" | rg -m1 -o 'Error: .*' || true)"
