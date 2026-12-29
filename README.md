# RedstoneInspector.jl

[![CI](https://github.com/e271828e/RedstoneInspector.jl/actions/workflows/CI.yml/badge.svg?branch=master)](https://github.com/e271828e/RedstoneInspector.jl/actions/workflows/CI.yml?query=branch%3Amaster)

A browser inspector for [Redstone.jl](https://github.com/e271828e/Redstone.jl)
models. It draws a model as a block diagram you can navigate, color by rate,
search and trace.

**[Try it in your browser](https://e271828e.github.io/RedstoneInspector.jl/?example=autopilot_deployment)**,
with nothing to install. Press `c` to color by rate and `?` for help.

[![The core's autopilot example, colored by rate](https://e271828e.github.io/RedstoneInspector.jl/img/hero.png)](https://e271828e.github.io/RedstoneInspector.jl/?example=autopilot_deployment)

The inspector reads the model and never edits it. It lays out each level from
the model's declarations, so two readers of one model see the same diagram.
Here is the autopilot's cascade level, colored by rate.

[![The cascade level of the autopilot, colored by rate, with its legend](https://e271828e.github.io/RedstoneInspector.jl/img/cascade.png)](https://e271828e.github.io/RedstoneInspector.jl/?example=autopilot_deployment#level=cascade)

A failed build shows its diagnostics on the diagram.

[![A failed build: an algebraic loop drawn on the diagram and listed in the diagnostics tab](https://e271828e.github.io/RedstoneInspector.jl/img/diagnostics.png)](https://e271828e.github.io/RedstoneInspector.jl/?example=failure_cycle)

Two more of the core's examples: [an approach that ends at touchdown](https://e271828e.github.io/RedstoneInspector.jl/?example=approach_deployment)
and [two controllers under a mode switch](https://e271828e.github.io/RedstoneInspector.jl/?example=flight_modes_deployment).

The inspector shows a model as built, before any simulation runs. Watching and
controlling a running simulation will come in later releases.

## Getting started

```julia
using Pkg
Pkg.add(url = "https://github.com/e271828e/Redstone.jl")
Pkg.add(url = "https://github.com/e271828e/RedstoneInspector.jl", rev = "release")
```

The `release` branch always holds the latest release, and `Pkg.update()`
follows it. For a fixed release, pass `rev = "vX.Y.Z"` instead.

Each release is tested against the Redstone revision its `Project.toml`
names, which a fresh environment gets. A Redstone already in the environment
is used as it is.

Then draw a model:

```julia
import RedstoneInspector: inspect
inspect(model)
```

## Inspecting a model

```julia
using Redstone
import Redstone: build, Deployment
import RedstoneInspector: inspect

inspect(model)                                                          # build the root and draw it
inspect(model; name = "flight_modes")                                   # the same, labelled flight_modes in its own tab
inspect(Deployment(build(model); h_max = 1//100, Δt_base = 1//100))  # draw a deployment
inspect(broken)                                                         # draw the failure, then rethrow
inspect(err)                                                            # draw the DiagnosticError in the REPL's last error
```

The first call starts a local server on `http://127.0.0.1:8601/` and opens the
page in your browser. Later calls push to the open tab. Each `name` is its own
channel: `inspect(x; name = "variant")` draws at `/?tab=variant`. The page
shows `name` as the model's label and names its download after it; without a
`name` the label is the root's type, `Group` for a root built with `Group`.

Press `?` in the page for the legend, the timing notation and the keyboard. A
click on a source location opens it in your editor through
`InteractiveUtils.edit`.

On a remote machine, set `open_browser` to `false`, forward the port with
`ssh -L 8601:localhost:8601 host` and open `http://localhost:8601/` locally.

### Writing a descriptor file

The page also opens a descriptor file, by drop or by Cmd-O:

```julia
RedstoneInspector.write_descriptor("model.json", model; name = "my model")
```

It takes a root component, a `Build`, a `Deployment` or a `DiagnosticError`, and
an `IO` in place of the path. The hosted copy at
<https://e271828e.github.io/RedstoneInspector.jl/> opens a descriptor file in
the browser, with no Julia running.

### Preferences

Set with `Preferences.set_preferences!(RedstoneInspector, key => value)`, read
when the server starts:

| Key | Default | |
|---|---|---|
| `port` | `8601` | The server tries the nine ports after it when it is taken. |
| `open_browser` | `true` | `false` on a remote machine. |
| `bundle_dir` | the release's page | Another build's folder, read from disk on every request. |
| `extra_origins` | none | Origins whose pages may open the socket beside the server's own. |

### Security

The server binds `127.0.0.1` and accepts a socket only from a page it served
itself, or from an origin `extra_origins` lists. There is no TLS and no login.
Any program on the machine, another user's included, can connect and read the
models you pushed. The page reads a dropped file in the browser and uploads
nothing.

## Design

[`design/spec.md`](https://github.com/e271828e/RedstoneInspector.jl/blob/master/design/spec.md)
says what the inspector does, and
[`design/log.md`](https://github.com/e271828e/RedstoneInspector.jl/blob/master/design/log.md)
holds the decisions behind it with the alternatives they rejected. The two are
also published together as one PDF,
[spec-log.pdf](https://github.com/e271828e/RedstoneInspector.jl/releases/download/design-pdf/spec-log.pdf),
rebuilt on every push that changes them.

## License

MIT, in `LICENSE`.
