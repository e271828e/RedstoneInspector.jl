#!/bin/bash
# The Pkg half of ruling 1: a bare repo on disk stands in for GitHub, a directory for
# the GitHub Release. The job's steps by hand: pack with scripts/release.jl, the url
# made file://, commit, tag, one atomic push of master, release and the tag; then
# Pkg.add by the bare repo's path at `release` in an empty environment under a scratch
# depot, and `inspect`'s server serving the installed bundle, compared file by file
# with dist. A second bump, 0.1.1, then Pkg.update() in that environment.
# Usage: local_rehearsal.sh <worktree on a branch, dist built> <scratch folder, emptied>
set -euo pipefail
W=$1
L=$2
DIST=$W/frontend/dist
BRANCH=$(git -C "$W" branch --show-current)
rm -rf "$L"; mkdir -p "$L/releases"
git clone -q --no-hardlinks --bare --branch "$BRANCH" --single-branch "$W" "$L/remote.git"
git -C "$L/remote.git" branch -m "$BRANCH" master
git clone -q "$L/remote.git" "$L/work"
cd "$L/work"
git -c user.name=rehearsal -c user.email=rehearsal@localhost commit -q --allow-empty -m "Stand in for the run's commit"
git push -q origin HEAD:refs/heads/master
release() {  # the job's release path, for the version in Project.toml
  local version tag
  version=$(sed -nE 's/^version[[:space:]]*=[[:space:]]*"([^"]+)".*/\1/p' Project.toml); tag="v$version"
  JULIA_DEPOT_PATH="$L/pack-depot:" julia --startup-file=no scripts/release.jl "$DIST" "$version" e271828e/RedstoneInspector-rehearsal
  mkdir -p "$L/releases/$tag"; mv bundle.tar.gz "$L/releases/$tag/"
  sed -i '' "s|https://github.com/e271828e/RedstoneInspector-rehearsal/releases/download/$tag/bundle.tar.gz|file://$L/releases/$tag/bundle.tar.gz|" Artifacts.toml
  git add Artifacts.toml
  git -c user.name=rehearsal -c user.email=rehearsal@localhost commit -q -m "Bind the bundle of $tag in Artifacts.toml"
  git tag "$tag"
  git push -q --atomic origin HEAD:refs/heads/master HEAD:refs/heads/release "refs/tags/$tag"
  echo "released $tag at $(git rev-parse --short HEAD); remote release -> $(git -C "$L/remote.git" rev-parse --short release)"
}
release
/bin/cat Artifacts.toml
export JULIA_DEPOT_PATH="$L/depot:"
mkdir -p "$L/env"
cat > "$L/serve.jl" <<'JL'
# Start the installed package's server and compare every file of dist with what it serves.
using RedstoneInspector, Downloads
dist = ARGS[1]
session = RedstoneInspector.start!(; port = 0, open_browser = false)
for (directory, _, files) in walkdir(dist), file in files
    path = relpath(joinpath(directory, file), dist)
    served = take!(Downloads.download("http://127.0.0.1:$(session.port)/$path", IOBuffer()))
    served == read(joinpath(dist, path)) || error("served $path differs from dist's")
    println("served ", path, " ", length(served), " bytes, equal to dist's")
end
println("version ", pkgversion(RedstoneInspector), ", bundle ", RedstoneInspector._bundle_directory(nothing))
JL
time julia --startup-file=no --project="$L/env" -e "using Pkg; Pkg.add(url = \"file://$L/remote.git\", rev = \"release\"); Pkg.status()" 2>&1 | rg -v '^\s+(\[|@)|Precompiling|✓' | tail -12
julia --startup-file=no --project="$L/env" "$L/serve.jl" "$DIST"
echo "artifacts in the scratch depot: $(/bin/ls "$L/depot/artifacts" | tr '\n' ' ')"
echo "~/.julia untouched by the bundle: $(test -d ~/.julia/artifacts/$(/bin/ls "$L/pack-depot/artifacts" | head -1) && echo NO || echo yes)"
# The second bump, in a commit of the work clone, then Pkg.update() where the first was added.
sed -i '' 's/^version = "0.1.0"/version = "0.1.1"/' Project.toml
git -c user.name=rehearsal -c user.email=rehearsal@localhost commit -q -am "Bump the version to 0.1.1"
release
julia --startup-file=no --project="$L/env" -e 'using Pkg; Pkg.update(); Pkg.status()' 2>&1 | rg 'RedstoneInspector|Updating|release' | head -5
julia --startup-file=no --project="$L/env" "$L/serve.jl" "$DIST" | tail -1
# The last step's mutant: a dist whose index.html differs from the installed bundle's.
cp -R "$DIST" "$L/dist-mutant"; printf '<!-- changed -->\n' >> "$L/dist-mutant/index.html"
julia --startup-file=no --project="$L/env" "$L/serve.jl" "$L/dist-mutant" 2>&1 | rg 'ERROR|differs' | head -2 || true
