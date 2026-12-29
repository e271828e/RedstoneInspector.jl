# The release's pack (`design/rules/release_rules.md`, "What the workflow does"): the built bundle as a Pkg
# artifact. It binds `bundle` in the root's `Artifacts.toml` to the tree hash and
# to the tarball on the GitHub Release `v<version>` of `repo`, and leaves that
# tarball, `bundle.tar.gz`, at the root. A second pack of the same files gives
# another SHA-256, so the file uploaded must be this one.
#
#   julia scripts/release.jl <dist> <version> <owner/repo>

using Pkg.Artifacts

dist, version, repo = ARGS
root = dirname(@__DIR__)
tarball = joinpath(root, "bundle.tar.gz")
url = "https://github.com/$repo/releases/download/v$version/bundle.tar.gz"
tree_hash = create_artifact(directory -> cp(dist, directory; force = true))
tarball_sha256 = archive_artifact(tree_hash, tarball)
bind_artifact!(joinpath(root, "Artifacts.toml"), "bundle", tree_hash;
               download_info = [(url, tarball_sha256)], force = true)
println("bundle: tree $(bytes2hex(tree_hash.bytes)), sha256 $tarball_sha256, $url")
