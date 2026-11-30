#!/bin/bash
# Runs C25's cases against the rule of each CI.yml given.
P=$(cd "$(dirname "$0")" && pwd)
cases=(
"no-tag|0.1.0|TAGS="
"above|0.1.9|TAGS=v0.1.0 v0.1.7 v0.1.8"
"below|0.1.7|TAGS=v0.1.0 v0.1.8"
"equal|0.1.8|TAGS=v0.1.0 v0.1.8|TAGC=ttt|PARENT=zzz"
"0.1.10-vs-v0.1.9|0.1.10|TAGS=v0.1.8 v0.1.9"
"failed-listing|0.1.9|FAIL_TAGS=1|TAGS=v0.1.8"
"rc1-then-0.2.0|0.2.0|TAGS=v0.1.8 v0.2.0-rc1"
"vendor-0.1.9|0.1.9|TAGS=v0.1.8 vendor"
"vendor-only-0.0.1|0.0.1|TAGS=vendor"
"foo/v9-0.1.9|0.1.9|TAGS=v0.1.8 foo/v9"
"below-other-ref|0.1.7|TAGS=v0.1.8|GITHUB_REF=refs/heads/x"
"below-with-noise|0.1.7|TAGS=v0.1.8 vendor v0.2.0-rc1 foo/v9"
)
for ci in "$@"; do
  echo "##### $ci"
  for c in "${cases[@]}"; do
    IFS='|' read -r -a parts <<< "$c"
    printf '%-20s %s\n' "${parts[0]}" "$("$P/run.sh" "$ci" "${parts[1]}" "${parts[@]:2}")"
  done
done
