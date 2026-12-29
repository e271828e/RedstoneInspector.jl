# Draft log entries of chapters 7 and 8

### I-inspect-forms — Let `inspect` take the root, an artifact or an error

**Status.** ratified

**Position.** `inspect` takes a root component, a `Build`, a `Deployment`, a
`DiagnosticError` or an exception stack, and returns `nothing`. The root form
builds a `Build`, and rethrows after it has pushed a failure.

**Spec.** §7.1

**Rationale.** The root form serves the edit loop with one call for each
iteration. The artifact forms serve a user who already holds one, and the error
forms cost a method each. The rethrow keeps the REPL's report beside the drawing
and swallows nothing.

**Rejected.**
- *Artifacts only:* it puts a `try` block or `err` between the user and every
  failure.
- *The root only:* a user who holds a `Deployment` would have to build it again.
- *Deployment keywords on `inspect`:* they repeat the signature of `Deployment`.
- *Returning the artifact:* the REPL would print its whole `show` on every call.
- *Superseded position — four forms, with no exception stack:* the REPL's `err`
  holds a stack, so `inspect(err)` was a `MethodError`.

### I-explicit-update — Change the page only on a call

**Status.** ratified

**Position.** The page's model changes when the user calls `inspect`, and never
because a source file or a build changed.

**Spec.** §7.1

**Rationale.** The live session serves a loop of editing and drawing, where one
call ends each round.

**Rejected.**
- *An update on every build:* it needs a callback hook in the core, which never
  depends on the inspector (§1.2).

### I-one-text — Give the file, the push and the download the same bytes

**Status.** ratified

**Position.** One encoder writes a descriptor for a file and for a push, as
JSON.jl's text at two spaces of indentation with a newline at the end. The page
saves the text that it received.

- `name` stands right after `kind`, and only when one is given.
- The package validates nothing when it writes.

**Spec.** §7.2, §7.5

**Rationale.** The core's tests encode a descriptor with JSON.jl, parse the text
back and validate that. The same encoder gives the page's reader what those
tests checked. The page needs no writer of its own.

**Rejected.**
- *JSON3:* a second encoder, whose text for a `Float64` the core's tests never
  see.
- *A push without the indentation:* it loses the byte match and saves nothing on
  a connection inside one machine.
- *A download that the page writes anew:* JavaScript formats numbers in its own
  way, which breaks the byte match.

### I-fixed-port — Listen on a fixed port, 8601

**Status.** ratified

**Position.** The server tries port 8601 and then the next nine. A keyword on
the call that starts it, or a preference, gives another first port. A keyword
that differs from the running port is a warning.

**Spec.** §7.3, §7.7

**Rationale.** With a fixed port a user excludes the page in Vimium once, a link
to a level is still good the next day, and the address can be typed from memory.

**Rejected.**
- *A free port chosen by the system:* it breaks those three conveniences, on an
  interface where they cost nothing.
- *A restart on the new port when the keyword differs:* it drops every connected
  tab.

### I-loopback — Bind the loopback alone

**Status.** ratified

**Position.** The server binds `127.0.0.1` and no other address. A user reaches
it from another machine by forwarding the port over SSH.

**Spec.** §7.3, §7.8

**Rationale.** The address decides who can connect. A forwarded connection
arrives at the server's own loopback, so the server needs no second case for it.

**Rejected.**
- *Binding every address, `0.0.0.0`:* it gives the model and its source paths to
  anyone on the network, and macOS asks the user to allow it.

### I-channel-not-lock — Let any number of tabs listen on a channel

**Status.** ratified

**Position.** Every tab that greets with a channel's name receives every push to
it. The server opens a tab in the default browser only when the channel has
none.

- The server stores a push before it sends it, and keeps it when a tab closes.
- The channel's name stands in the tab's address and nowhere else in the
  browser.

**Spec.** §7.4

**Rationale.** Several tabs on a channel cost nothing and serve a second
monitor. Storing first removes the race between the push and a browser that is
still starting. With the name in the address, a reload and a duplicated tab need
no rule.

**Rejected.**
- *Refusing a second tab on a name:* it needs a page that says "already open"
  and a rule for which tab is the real one.
- *Replacing the first tab with the second:* it leaves a dead page.
- *A choice of browser:* the system's default is the one that holds the user's
  Vimium exclusions.

### I-ask-for-socket — Let the page learn where it runs by asking for a socket

**Status.** ratified

**Position.** The page always asks for a socket at the host that served it. An
accepted handshake makes it live, and a failed one makes it the hosted copy,
with no second try and no sign of a connection.

**Spec.** §7.5, §8.2

**Rationale.** One build runs in both places, and only the package's server can
answer the question. A browser can delay the failure, so nothing that the page
shows waits for it (§2.2).

**Rejected.**
- *A build flag or a mark in the address for the hosted copy:* a second build in
  all but name.

### I-bare-descriptor — Send a descriptor as its own text

**Status.** ratified

**Position.** A descriptor crosses the socket as the text of a descriptor file,
with nothing around it. A `format_version` at the top tells it from a control
message, which has a `type`.

**Spec.** §7.5

**Rationale.** The page keeps the text for the download and gives it to the
reader that a dropped file goes through. The schema allows no field that it does
not name, so a descriptor never has a `type` at its top.

**Rejected.**
- *The descriptor inside a control message:* it is then either a string encoded
  twice, or an object that the page must write anew for the download.
- *A control message that announces the descriptor after it:* it ties two
  messages together.

### I-julia-editor — Open a location with Julia's own `edit`

**Status.** ratified

**Position.** The server opens a location with `InteractiveUtils.edit`. The
package has no preference for an editor and no code for any one of them.

**Spec.** §7.6

**Rationale.** `edit` is the function behind `@edit`. It reads `JULIA_EDITOR`,
`VISUAL` and `EDITOR`, and knows how the common editors take a line number.

**Rejected.**
- *An editor command in a preference:* it repeats Julia's convention.

### I-origin-check — Accept a socket only from the server's own pages

**Status.** ratified

**Position.** The server accepts a handshake whose `Origin` is its own address
or one that the preference `extra_origins` lists, and one that has no `Origin`.
It refuses any other with the status `403`.

**Spec.** §7.8, §7.7

**Rationale.** A browser lets any site open a socket to the machine it runs on,
so binding the loopback does not keep other sites out. `Origin` is the one
header that a page's code cannot change. The preference admits a development
server's page, and only where a developer lists it.

**Rejected.**
- *A secret token in the address, as Jupyter and Pluto have:* it costs every
  convenience of the fixed port.
- *A development server that rewrites `Origin` to the server's own:* it needs no
  preference, but it lets in any page that can reach the development server.
- *Superseded position — the server's own address alone:* the live page could
  not run under the development server with its instant updates.

### I-one-tag — Ship the page as an artifact of the package's own release

**Status.** ratified

**Position.** One tag holds the package and the page. The package names the
page's tarball by its hashes, and Julia's package manager downloads it on
install. The version stands in `Project.toml` and nowhere else.

**Spec.** §8.1

**Rationale.** The tag names one commit, that commit names one tarball, and the
tarball's page shows that version. The match holds by construction, so the
protocol needs no version of its own.

**Rejected.**
- *The built page committed to the repository, as Pluto has it:* a minified
  build in every commit that changes the page, and a check that the build
  matches its sources.
- *A version in the page's own package file:* a second statement to keep in step
  by hand.

### I-release-by-version — Release when `Project.toml` states an untagged version

**Status.** ratified

**Position.** A push to the main branch releases when the version it states has
no tag. The release takes the build that the checks ran on, writes the hashes
into the package and makes the tag itself.

- A run whose commit is no longer the branch's last releases nothing.

**Spec.** §8.1

**Rationale.** The hashes exist only after the build, and the tagged commit must
already hold them. So whatever makes the build must also make the tag. The
version is stated once, and the commit under the tag is one that was checked,
plus one generated file.

**Rejected.**
- *A release that starts from a pushed tag:* the tagged commit cannot hold the
  hashes of a build made after it.
- *A manual dispatch:* a click that no history records and that can be forgotten
  after a new version. One that takes the version as input states it twice.
- *Building the page again for the release:* the released build could differ
  from the one that the checks ran on.
- *Moving the generated commit onto a branch that has advanced:* it tags code
  that no check ran on.

### I-release-branch — Install from a branch that follows the releases

**Status.** ratified

**Position.** The install line names the branch `release`, which each release
moves to its own commit. The branch goes when the package is registered.

**Spec.** §8.1

**Rationale.** The line is always right and is never edited, in the README and
in the core's tutorial. `Pkg.update()` follows the branch.

**Rejected.**
- *The tag in the line:* it states the version a second time, in two
  repositories.
- *No revision in the line:* it installs the main branch's Julia code with the
  last release's page, and the two can disagree.

### I-one-build — Serve one build at both addresses

**Status.** ratified

**Position.** The hosted copy is the released page, file for file. The page
refers to its own files by relative paths.

**Spec.** §8.2

**Rationale.** The hosted copy stands in a folder of its site, and the live page
at the root of its server. A relative path is right in both.

**Rejected.**
- *One build for each address:* a second build to test and to release, for a
  difference of one prefix.

### I-examples-with-page — Deploy the examples and the images with the page

**Status.** ratified

**Position.** Each release deploys the page, the hosted examples and the images
together. The links to them name the hosted copy.

**Spec.** §8.3

**Rationale.** An example's format is then always the one that the page reads,
and an image always shows the page that the link opens. No image is committed.

**Rejected.**
- *A link to an example on the main branch:* a newer Redstone can move the file
  to a format that the hosted page does not read yet.
- *A link to an example at a tag:* the README would have to state the version.
- *Images committed to the repository:* binaries in the history at every redraw,
  and a step to remember.
- *An automatic commit of the images on each push:* the same binaries, without
  the step.
