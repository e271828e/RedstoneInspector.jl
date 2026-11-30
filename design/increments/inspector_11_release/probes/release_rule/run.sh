#!/bin/bash
# Runs the rule step of a CI.yml under bash -e -o pipefail with the fake git.
# Usage: run.sh <CI.yml> <version> [VAR=value ...]
P=$(cd "$(dirname "$0")" && pwd)
ci=$1; version=$2; shift 2
d=$(mktemp -d "$P/case.XXXX")
awk '/- name: The rule/{f=1} f&&/run: \|/{r=1; next} r&&/^      - /{exit} r{sub(/^          /,""); print}' "$ci" > "$d/rule.sh"
printf 'name = "X"\nversion = "%s"\n' "$version" > "$d/Project.toml"
: > "$d/out"
cd "$d"
env PATH="$P/bin:$PATH" GITHUB_OUTPUT="$d/out" GITHUB_REF=refs/heads/master GITHUB_SHA=aaa MASTER=aaa GHLOG=/dev/null "$@" bash -e -o pipefail rule.sh > "$d/stdout" 2>&1
code=$?
echo "exit=$code | $(tr '\n' ' ' < "$d/stdout")| $(tr '\n' ' ' < "$d/out")"
rm -rf "$d"
