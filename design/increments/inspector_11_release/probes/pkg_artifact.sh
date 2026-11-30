#!/bin/bash
# Q2 and Q3: does the root's Pkg.instantiate install the package's own artifact,
# and does Pkg download an artifact from a file:// address? A clone of the worktree
# packs dist with scripts/release.jl, its url rewritten to file://, under a scratch depot.
# Usage: pkg_artifact.sh <worktree with a built frontend/dist> <scratch folder, emptied>
set -euo pipefail
W=$1
P=$2
rm -rf "$P"; mkdir -p "$P/serve"
git clone -q --no-hardlinks "$W" "$P/repo"
cp "$W/scripts/release.jl" "$P/repo/scripts/"
cp "$W/Manifest.toml" "$P/repo/"
export JULIA_DEPOT_PATH="$P/depot:" JULIA_PKG_PRECOMPILE_AUTO=0
cd "$P/repo"
julia --startup-file=no scripts/release.jl "$W/frontend/dist" 0.1.0 e271828e/RedstoneInspector-rehearsal
mv bundle.tar.gz "$P/serve/"
sed -i '' "s|https://github.com/.*/bundle.tar.gz|file://$P/serve/bundle.tar.gz|" Artifacts.toml
/bin/cat Artifacts.toml
H=$(julia --startup-file=no -e 'using Artifacts; print(bytes2hex(artifact_hash("bundle", "Artifacts.toml").bytes))')
echo "packed tree in scratch depot: $(test -d "$P/depot/artifacts/$H" && echo yes || echo no)"
rm -rf "$P/depot/artifacts/$H"
julia --startup-file=no --project=. -e 'using Pkg; Pkg.instantiate()' 2>&1 | tail -3
echo "Q2 root instantiate installed own artifact: $(test -d "$P/depot/artifacts/$H" && echo yes || echo no)"
rm -rf "$P/depot/artifacts/$H"
git add Artifacts.toml scripts/release.jl && git -c user.name=probe -c user.email=probe@localhost commit -qm "Probe bundle"
julia --startup-file=no -e "using Pkg; Pkg.activate(temp = true); Pkg.add(url = \"$P/repo\")" 2>&1 | tail -4
echo "Q3 Pkg.add by path downloaded the file:// artifact: $(test -f "$P/depot/artifacts/$H/index.html" && echo yes || echo no)"
