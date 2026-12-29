# 7. The package and the live session

A modeler edits Julia source, builds, and wants to see the result without
leaving the REPL. The package gives two functions for it. One sends a model to
the page and the other writes it to a file. This chapter says what each does,
how the server behind the first one lives, and what the server and the page say
to each other.

The package exports neither name, so a user imports them:

```julia
import RedstoneInspector: inspect, write_descriptor
```

In the examples below, `model` is the root component of §2.3.

## 7.1 `inspect`

A user at the REPL holds a component tree, an artifact built from it, or the
error of a build that failed. `inspect` takes any of them and draws it.

**One function takes the root, an artifact or an error, and returns
`nothing`** (I-inspect-forms).

| call | what it does |
|---|---|
| `inspect(root)` | builds the root and pushes the build |
| `inspect(build)` | pushes the `Build` |
| `inspect(deployment)` | pushes the `Deployment` |
| `inspect(err)`, a `DiagnosticError` | pushes the failure |
| `inspect(err)`, an exception stack | pushes the last `DiagnosticError` in the stack |

A push is one descriptor sent to the page. When the build of a root fails with a
`DiagnosticError`, the first form pushes the failure and then rethrows the
error. The REPL's report then stands beside the drawing. The last form exists
because the REPL's `err` holds an exception stack. It throws an `ArgumentError`
when the stack has no `DiagnosticError`.

The root form makes a `Build` and never a `Deployment`. A user who wants the
seconds of a clock on the base grid (§4.2) builds the deployment and passes it:

```julia
inspect(model)                                          # build and draw
inspect(model; name = "trial")                          # the same, in a tab of its own
inspect(Deployment(build(model); h_max = 1//100))       # draw a deployment
inspect(err)                                            # draw the error the REPL just showed
```

Every form takes two keywords. `name` labels the model (§2.2) and picks the
channel that the push goes to (§7.4). It can be a `Symbol`. `port` chooses the
server's port on the call that starts the server (§7.3).

**The page changes only when the user calls `inspect`** (I-explicit-update). An
edit to the source, or a new build, sends nothing on its own.

The call that starts the server prints one line through `@info`, and later calls
print nothing:

```
RedstoneInspector 0.1.10 at http://localhost:8601/ — Vimium users: exclude http://localhost:8601/*
```

Vimium is a browser extension that takes single keys for itself, as the page
does. The second address is the pattern that turns it off there. The help page
says the same for both of the page's addresses (§5.15).

## 7.2 `write_descriptor`

A file carries a model to someone who has no Julia session with it. The hosted
copy opens it (§8.2), and so does any live page.

```julia
write_descriptor("model.json", model; name = "trial")   # to a file, which is overwritten
write_descriptor(io, build(model))                      # to an `IO`
```

The first argument is a path or an `IO`. The second is a root component, a
`Build`, a `Deployment` or a `DiagnosticError`. Unlike `inspect`, the function
takes no exception stack. When the build of a root fails, it writes the failure
and rethrows the `DiagnosticError`. It starts no server.

**A file, a push and a download of the same artifact and name are the same
bytes** (I-one-text). The text is what `descriptor` returns (the core's §13.9),
as JSON indented by two spaces with a newline at the end. With a `name` the
header holds it right after `kind`, and without one the header has no such
field:

```json
{
  "format_version": {
    "major": 6,
    "minor": 0
  },
  "redstone_version": "0.1.0",
  "kind": "build",
  "name": "trial",
  "build": {
```

So a named and an unnamed descriptor of one model differ by one line. The
package does not validate what it writes. The core's tests hold the format's
writer to the schema.

## 7.3 The server

A page in a browser cannot accept a connection, so the Julia side must be the
server. It gives the browser the page's files and keeps a socket open to each
tab.

A Julia process has one server. The first `inspect` starts it, and it ends with
the process. No public function starts or stops it. If the server dies, the next
`inspect` starts a new one, which prints its line again and begins with no
channels.

**The server listens on port 8601 unless told otherwise** (I-fixed-port). The
port is the `port` keyword of the call that starts the server, or else the
preference (§7.7). When that port is taken, the server tries the nine after it
in turn and prints the one it got. With all ten taken the call throws. A fixed
port lets a user write the Vimium pattern once, type the address from memory and
open yesterday's link to a level. Once the server runs, a `port` that differs
from its own is ignored with a warning, since a restart would drop every open
tab.

**The server binds `127.0.0.1` alone** (I-loopback). No other machine can reach
it. The address it prints and opens spells the same host as `localhost`. To look
at a model on a remote machine, a user turns `open_browser` off there (§7.7) and
forwards the port:

```sh
ssh -L 8601:localhost:8601 host
```

The page then opens at `http://localhost:8601/` on the user's own machine. The
two ports must be equal, since the server checks the address that a page came
from (§7.8).

The server answers two kinds of request. A handshake for a socket goes to the
rules of §7.5, and any other request gets a file of the page or a 404. It sends
the files with `Cache-Control: no-cache`, so a reload after an update shows the
new page. The server shares the process with the user's own work, and a long
computation at the REPL can delay its answers.

## 7.4 Channels

A user compares two variants of a model side by side, or keeps one tab on each
of two monitors. A push must reach the right tabs, and a tab opened late must
still get its model.

A channel is a name, the text of the last descriptor pushed to it, and the tabs
that listen on it. The name is the `name` keyword, and the channel without one
is the default. A tab's address says which channel it is on:

| call | the tab's address |
|---|---|
| `inspect(model)` | `http://localhost:8601/` |
| `inspect(model; name = "trial")` | `http://localhost:8601/?tab=trial` |

The open level stays in the address's hash (§5.3). Nothing about the channel is
kept in the browser, so a reload, a duplicated tab and a pasted address all
reach it.

**A channel takes any number of tabs, and a push goes to all of them**
(I-channel-not-lock). A push does three things in order. It stores the text,
sends it to each tab on the channel, and opens a browser tab if there was none.
Tabs on other channels receive nothing.

The text is stored first, so the new tab finds it however long the browser takes
to start. It stays when the tab closes, and opening the address again brings the
model back. A channel holds the last text alone, and loses it with the process.

The browser is the system's default. If it cannot be started, the server warns
and gives the address to open by hand. The preference `open_browser` turns the
opening off (§7.7).

## 7.5 The protocol

The page and the server speak over one WebSocket for each tab. This section
gives every message, so that either side could be written again from it. The
request to open a source location is in §7.6.

### Opening the socket

One build of the page serves both the live session and the hosted copy (§8.2),
so the page must find out which it is. **It asks for a socket as soon as it
loads, and the answer decides** (I-ask-for-socket). It asks at `/ws` on the host
that served it, with `ws://`, or `wss://` for a page served over HTTPS.

- The server accepts, and the page is live.
- The handshake fails, and the page is the hosted copy. It does not try again,
  and says nothing about a connection.

The server refuses a handshake whose `Origin` it does not know with the status
`403` (§7.8). A browser can hold the attempt back before it fails, Firefox for
up to a minute. Nothing that the page shows waits for the answer.

### Telling messages apart

Every message is text and holds one JSON object. An object with
`format_version` at its top is a descriptor. One with `type` at its top is a
control message. No descriptor has a `type` there, since the schema allows no
field that it does not name.

| message | from | when |
|---|---|---|
| `hello` | the page | first, on every socket that opens |
| a descriptor | the server | in answer to `hello`, and on each push |
| `open_location` | the page | on a click on a source location (§7.6) |

The page drops anything it receives that is not a descriptor. The server drops a
binary message, a text that is not a JSON object and an object whose `type` it
does not know, each with a warning at the REPL. The socket stays open.

### `hello`

The page greets with its channel and the format it reads:

```json
{"type": "hello", "channel": "trial", "major": 6}
```

- `channel` is the value of `tab` in the page's address, and `""` without one.
- `major` is the major version of the format that the page reads (§2.1).

The server joins the socket to the channel and sends the channel's text, if it
has one. Otherwise it sends nothing. A second `hello` on the same socket moves
it to the new channel. A `hello` whose `channel` is not a string is dropped with
a warning.

When `major` is not the major version that the package writes, the server warns
at the REPL and sends the text all the same. The page then refuses the
descriptor in words, as it refuses such a file (§2.2). The two differ when the
environment holds another Redstone than the one the release was tested with
(§8.1), or when `bundle_dir` serves another build of the page.

### The descriptor

**The server sends a descriptor as its own text, wrapped in nothing**
(I-bare-descriptor). One message holds the whole text that `write_descriptor`
would write (§7.2). The page reads it as it reads a file (§2.2), and §5.14 says
what it keeps of the model before.

The page keeps the text that it received. While the model on the page is a
pushed one, the status bar offers a `Download` button, which saves that text
under the model's label, as `trial.json`. A model opened from a file has no such
button.

### A lost connection

A socket that closes after it was open means that the server went away. The page
keeps the model and tries again after 1 s, then after twice as long each time,
up to 30 s. When a server answers, the page greets again and takes the text it
is sent. A new Julia process on the same port can so take over the tabs of the
last one. Its first `inspect` can open one more tab, if no old tab has returned
by then.

There is no keepalive message. A tab that closes says so through its socket, and
the server forgets a tab when a send to it fails. No message carries a version
of the protocol, since one release holds both ends (§8.1).

### What the status bar says

The state of the connection stands at the right of the status bar (§5.1):

| state | text |
|---|---|
| not known yet, or the hosted copy | nothing |
| live, no descriptor received yet | "connected, waiting for `inspect`" |
| live | "connected" |
| lost | "disconnected, retrying" |

## 7.6 Opening a source location

The page names the methods that declare a component, each with its file and line
(§5.5). A reader who wants to change one needs it in an editor, which a page
cannot start. On a live page a click on a location sends a request:

```json
{"type": "open_location", "file": "/home/me/src/Plant.jl", "line": 12}
```

`file` and `line` are copied from an entry of `locations` in the descriptor's
`types` table (the core's §13.9). `line` is an integer.

The server opens the location only if the last descriptor pushed to the socket's
channel holds that very pair of file and line in its `types` table. The table
stands in the structure, which a deployment holds inside its build. The server
drops any other request with a warning at the REPL. That includes:

- a known file with another line;
- a request from a socket that has not sent `hello`;
- a request on a channel whose descriptor has no structure (§2.7).

So a page can open nothing that the user did not push. The server never answers
an `open_location`, and the page does not learn what came of it.

**Julia's own `edit` opens the file** (I-julia-editor). It takes the editor from
`JULIA_EDITOR`, `VISUAL` or `EDITOR`, as `@edit` does. The editor starts on the
machine that runs Julia. If it cannot start, the server warns at the REPL. An
editor that keeps `edit` waiting does not hold up the server.

The line is the one that the build saw. After an edit to the source it can be a
few lines off, until the next push.

## 7.7 Preferences

Some choices belong to a machine and not to a call. The package reads four
preferences:

| key | default | what it sets |
|---|---|---|
| `port` | `8601` | the port to try first (§7.3) |
| `open_browser` | `true` | whether a push to a channel with no tab opens one (§7.4) |
| `bundle_dir` | none | a folder with another build of the page, served in place of the release's |
| `extra_origins` | none | origins whose pages may open a socket besides the server's own (§7.8) |

```julia
using Preferences, RedstoneInspector
set_preferences!(RedstoneInspector, "open_browser" => false)
```

The server reads them when it starts, so a change made after the first `inspect`
waits for the next Julia session. The last two serve work on the page itself.
The files of `bundle_dir` are read from the disk on every request, so a reload
shows a new build. When the package finds no page to serve, `inspect` throws an
error that names `bundle_dir`.

## 7.8 What is not promised

A browser lets a page from any site open a socket to the machine it runs on.
Binding the loopback does not stop that, because the browser is on the machine
too. Such a page could read a pushed model and ask for the editor.

**The server accepts a socket only from its own pages** (I-origin-check). A
browser states the site a page came from in the handshake's `Origin` header,
which the page's code cannot change. The server accepts these and refuses any
other:

- `http://localhost:<port>` and `http://127.0.0.1:<port>`, with its own port;
- an origin that the preference `extra_origins` lists;
- a handshake with no `Origin`, which does not come from a browser.

Nothing else is protected. There is no TLS and no login. Any program on the
machine can connect, on a channel of its choice, and read what was pushed there.

# 8. Distribution

A user installs the inspector with Julia's package manager, or opens it on the
web with nothing installed. Both must get a page that fits the descriptors they
have. This chapter says what a release holds and what the hosted copy offers.
The steps of a release are in `rules/release_rules.md`.

## 8.1 One release

The page is built with tools that a Julia user does not have. The build must
reach them with the package, and it must be the build that belongs to it.

**The package and the page ship under one tag** (I-one-tag). The package names
its page by a hash, and the package manager downloads that page on install and
checks it. A user needs neither Node nor npm. The two ends of the protocol
(§7.5) are therefore always of one release.

`Project.toml` states the version, and nothing else does. **A release happens
when a push to the main branch states a version that has no tag**
(I-release-by-version). The checks run first, and a failed one stops the
release. The page has the version built in. The about section of the help page
shows it as "inspector", and beside it the major version of the format that the
page reads, as "format". That number comes from the copy of the schema that the
page was built with.

**The install line names the branch `release`** (I-release-branch), which always
stands at the latest release:

```julia
Pkg.add(url = "https://github.com/e271828e/RedstoneInspector.jl", rev = "release")
```

A tag, as `rev = "vX.Y.Z"`, gives a fixed release. The main branch can be ahead
of the page it names.

Each release is tested against one revision of Redstone, which its
`Project.toml` names. An environment without Redstone gets that revision. An
environment that has one keeps it, and its format may then have another major
version than the page reads (§7.5).

## 8.2 The hosted copy

Someone who receives a descriptor may have no Julia. The hosted copy opens it at
<https://e271828e.github.io/RedstoneInspector.jl/>.

**The hosted copy and the live page are one build** (I-one-build). The page
refers to its files by relative paths, so it works at the root of the package's
server and in a folder of a web site. It learns where it runs from the socket
alone (§7.5).

The hosted copy draws what the live page draws. It differs where a server would
have to answer:

| | live | hosted |
|---|---|---|
| dropped and picked files | yes | yes |
| pushes, and the `Download` button | yes | no |
| a click on a source location | opens the editor (§7.6) | copies the location |
| the state of the connection | in the status bar | not shown |
| the examples of §8.3 | no | yes |

A model opened on the hosted copy stays in the browser (§1.2). Only a release
updates the hosted copy, so its page is always a released one. It reads the one
major version of the format that the latest release reads.

## 8.3 The hosted examples

A new reader wants to see a drawing before installing anything, and the core's
tutorial shows its models as the inspector draws them. The hosted copy keeps
seven descriptors for links to open, as `?example=<name>` (§2.2):

| example | the model | its images |
|---|---|---|
| `longitudinal_deployment` | the tutorial's chapter 1 | `longitudinal.png` |
| `pitch_hold_deployment` | chapter 4 | `pitch_hold.png` |
| `autopilot_deployment` | chapter 5 | `hero.png`, and `cascade.png` of the level `cascade` |
| `piloted_deployment` | chapter 6 | `piloted.png` |
| `approach_deployment` | chapter 7 | `approach.png` |
| `flight_modes_deployment` | chapter 9 | `flight_modes.png` |
| `failure_cycle` | a build that fails on an algebraic loop | `diagnostics.png` |

Each image stands beside the page at `img/<image>`. The README shows
`hero.png`, `cascade.png` and `diagnostics.png`. The tutorial shows one image
for each of its chapters in the table, as the face of a link to the example,
with `cascade.png` for chapter 5. Each such model is the chapter's at its end.

The name of an example or an image does not change once the core's tutorial
cites it.

**A release deploys the page, the examples and the images together**
(I-examples-with-page). The examples are written at the revision of Redstone
that the release names, so the page always reads their format. The images are
drawn by the page that the release ships. Both can lag behind the tutorial until
a release takes a newer Redstone.

An example's label is its link's name, with one exception.
`longitudinal_deployment` is labelled `Longitudinal`. Its root is a primitive,
and the label stands on its one block (§2.2). A reader who follows chapter 1 and
calls `inspect(deployment)` sees that same word.
