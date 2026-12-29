# Claims of chapters 7 and 8

Sources: `ls` is `live_session.md`, `br` is `build_release.md`, `id` is
`initial_design.md`, `ws` is `workspace.md`, each with its answer, `pr` is
`frontend/PROTOCOL.md` with its heading, `map` is `frontend/MAP.md`, "The live
tab", `n09` and `n11` are the notes of increments 9 and 11. Evidence: `sv` is
`src/server.jl`, `ri` is `src/RedstoneInspector.jl`, `ts` is
`test/test_server.jl`, `rt` is `test/runtests.jl`, `lv` is
`frontend/e2e/live.spec.ts`, `nw` is `frontend/e2e/network.spec.ts`, `ex` is
`frontend/e2e/example.spec.ts`, `pt` is `frontend/src/lib/protocol.test.ts`,
`real` is `frontend/live/server.spec.ts`, `so` is `frontend/src/live/socket.ts`,
`ci` is `.github/workflows/CI.yml`, with line numbers at `6e514bb`. "Read" marks
a rule checked in the code and pinned by no test I found. No test was run.

## 7.1

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 1 | five forms: root, `Build`, `Deployment`, `DiagnosticError`, `ExceptionStack` | ls 1 | 7.1 | ts 265 |
| 2 | the root form pushes the failure and rethrows | ls 1 | 7.1 | ts 266 |
| 3 | the stack form takes the last `DiagnosticError`, and throws an `ArgumentError` without one | ls 1; n09 reading 14 | 7.1 | ts 279 to 291 |
| 4 | returns `nothing` | ls 1 | 7.1 | ts 207, 268, 274 |
| 5 | the root form builds a `Build` alone | ls 1 | 7.1 | read, `ri` 100 |
| 6 | keywords `name` and `port` on every form; a `Symbol` name | ls 1, 3 | 7.1 | ts 206; read, `ri` 94 to 111 |
| 7 | nothing updates without a call | id 8 | 7.1 | read, `sv` 113 is the one push |
| 8 | neither name is exported | n09, "The builder's departures" | 7 | read, `ri` |
| 9 | one `@info` line with the version, the URL and the Vimium pattern, when the server starts | ls 3, 7 | 7.1 | ts 98; the version read, `sv` 53 |
| 10 | later calls print nothing | ls 3 | 7.1 | read, `sv` 85 |
| 11 | nothing detects the extension; `@info` and not `println` | ls 7 | dropped: no rule a user relies on beyond 9 | |
| 12 | the failure bump lands before the package | ls 7 | dropped: an order of work | |
| 13 | stage 2 adds `inspect(sim)` | ls 1 | dropped: a later stage | |

## 7.2

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 14 | path or `IO` first; the file is overwritten | ls 2 | 7.2 | rt 84 |
| 15 | root, `Build`, `Deployment`, `DiagnosticError`; the root form writes the failure and rethrows | ls 2 | 7.2 | rt 66, 90 |
| 16 | the same arguments as `inspect` | ls 2 | 7.2, corrected: no exception stack | read, `ri` 27 to 42 |
| 17 | two spaces, a trailing newline, JSON.jl | ls 2 | 7.2; the encoder in the log | rt 66 |
| 18 | `name` right after `kind`, absent when not given | ls 2; `descriptor_design.md` 1 | 7.2 | rt 66 to 78 |
| 19 | file, push and download are one text | ls 2, 5 | 7.2, 7.5 | ts 211 to 249; lv 38 |
| 20 | nothing is validated at run time | ls 2 | 7.2 | read, `ri` |
| 21 | it starts no server | ls 3 | 7.2 | read, `ri` |
| 22 | the package rebuilds the core's envelope with `name` | ls 2 | dropped: a mechanism | |

## 7.3

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 23 | one server per process, started by the first `inspect`, ended by the process | ls 3 | 7.3 | ts 96 to 120 |
| 24 | no public verb to start or stop it | ls 3 | 7.3 | read, `sv` 36, 99 |
| 25 | a dead server is replaced at the next `inspect`, with the line again | ls 3; n09 reading 9 | 7.3 | ts 126 to 141 |
| 26 | the new one has no channels | unruled | 7.3 | read, `sv` 28 |
| 27 | port 8601, a keyword on the first call, a preference | ls 3 | 7.3, 7.7 | ts 145; the default read, `sv` 36 |
| 28 | the next nine ports are tried | n09 reading 4 | 7.3 | ts 163; the count read, `sv` 75 |
| 29 | an error when all ten are taken | unruled | 7.3 | read, `sv` 79 |
| 30 | a later `port` that differs is a warning | n09 reading 4 | 7.3 | read, `sv` 89 |
| 31 | binds `127.0.0.1`, spells `localhost` | ls 3 | 7.3 | read, `sv` 74, 77; the URL ts 98 |
| 32 | SSH forwarding for a remote machine | ls 3 | 7.3 | by construction; the equal ports follow from 63 |
| 33 | the page's files with `Cache-Control: no-cache`; 404 otherwise | ls 3 | 7.3 | ts 178 |
| 34 | the page answers while the REPL is busy in a multi-threaded session | ls 3 | rewritten: "can delay its answers"; see the report | read, HTTP.jl 2.18's `Server` docstring |
| 35 | HTTP.jl, spawned tasks, Revise through `invokelatest`, `stop!` | ls 3, 8 | dropped: code; for `code_rules.md` | |
| 36 | port 0 takes a free port | ls 10 | dropped: the suite's device | ts 7 |

## 7.4

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 37 | a channel is a name, its last text and its tabs | ls 4 | 7.4 | ts 211 |
| 38 | `/?tab=<name>`, the default at `/`; the level in the hash | ls 4 | 7.4 | pt 5; lv 115; real 67 |
| 39 | stored, then sent, then a tab opened when there was none | ls 4 | 7.4 | ts 218; the order and the opening read, `sv` 113 to 133 |
| 40 | every tab on the channel receives, others nothing | ls 4 | 7.4 | ts 224 to 234; real 67 |
| 41 | the text survives a closed tab | ls 4 | 7.4 | ts 236 |
| 42 | the page titles itself by the name | ls 4 | dropped: the label, 2.2 | |
| 43 | the system's browser; a failure is a warning with the URL | ls 4 | 7.4 | read, `sv` 241 |
| 44 | `open_browser = false` | ls 4 | 7.4, 7.7 | ts 9, by use |

## 7.5

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 45 | the page always tries `/ws` at its own host, `wss` under HTTPS | ls 5; map | 7.5 | nw 11; `wss` read, `so` 12 |
| 46 | accepted is live; refused before any open is hosted, with no retry and no indicator | ls 5 | 7.5 | lv 121; the retry nw 11 |
| 47 | Firefox delays; nothing waits for the answer | ls 5 | 7.5 | ex 184, 195 |
| 48 | one JSON object per message; `format_version` or `type` at the top | ls 5; pr, "Telling frames apart" | 7.5 | pt 20 to 32 |
| 49 | the page drops all but a descriptor | map | 7.5 | lv 98 |
| 50 | the server drops a binary, a non-object and an unknown `type`, with a warning, the socket open | pr, "Other messages" | 7.5 | ts 294 to 311; the warnings read |
| 51 | `hello`, its fields, the first message on every open | ls 4; pr, "`hello`" | 7.5 | pt 5; lv 18; real 67 |
| 52 | the stored text in answer, or nothing | ls 4 | 7.5 | ts 212 to 222 |
| 53 | a second `hello` moves the socket | pr | 7.5 | ts 253 |
| 54 | a `hello` with no string `channel` is dropped with a warning | pr | 7.5 | read, `sv` 202 |
| 55 | another `major` is a warning, and the text is sent | ls 4 | 7.5 | ts 312; the page's refusal lv 67 |
| 56 | the majors differ only in the development loop | ls 4, 8 | 7.5, corrected by n11 ruling 5 and "A user's own core wins" | read, `sv` 207 |
| 57 | the descriptor's text, unwrapped | ls 5; pr, "The descriptor frame" | 7.5 | ts 211 to 249 |
| 58 | the page keeps the raw text for the download, named by the label; only for a pushed model | ls 5; ws 10 | 7.5 | lv 38, 72; ex 216; pt 42 |
| 59 | a lost server is retried, and greeted again | ls 5 | 7.5 | lv 59 to 65 |
| 60 | 1 s, doubling, 30 s at most | map | 7.5 | pt 35 |
| 61 | the model stays on the page meanwhile | unruled | 7.5 | read, `so` 34 |
| 62 | tabs of an earlier process rejoin, and the first `inspect` can open one more | unruled | 7.5 | read, `sv` 113, `so` 34 |
| 62a | no keepalive; a failed send drops the socket; no protocol version | ls 5 | 7.5 | read, `sv` 125, `so` |
| 62b | the status bar's texts | ls 4; map | 7.5 | lv 23, 34, 61; real 67 |

## 7.6 to 7.8

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 63 | `Origin` is `localhost` or `127.0.0.1` with the server's port, or listed; else `403`; none is accepted | ls 6; pr | 7.8 | ts 192, 150 |
| 64 | `open_location`, `file` and `line` | ls 6; pr | 7.6 | pt 14; lv 50 |
| 65 | only a pair of the channel's current `types` table | ls 6 | 7.6 | ts 317 to 368 |
| 66 | dropped: another line, no `hello`, no structure | pr | 7.6 | ts 325 to 343 |
| 67 | `line` is an integer | n09, departure 9 | 7.6 | read, `sv` 226 |
| 68 | the table under `build` for a deployment | n09 fact 5 | 7.6 | ts 346 |
| 69 | no reply | pr | 7.6 | read, `sv` 223 |
| 70 | `InteractiveUtils.edit`, on a task of its own; a failure is a warning | ls 6 | 7.6 | ts 317; the warning read, `sv` 235 |
| 71 | the line is the build's | ls 6 | 7.6 | by construction |
| 72 | an unknown editor loses the line; `define_editor` for Zed | n09 reading 8 | dropped: Julia's behaviour | |
| 73 | the preferences, read when the server starts | ls 8; n09 reading 3 | 7.7, four of them | ts 52, 145; the defaults read, `sv` 36 to 39 |
| 74 | three preferences | br 3 | corrected: four, since `extra_origins` of 2026-11-26 | `sv` 36 to 39 |
| 75 | `bundle_dir` read from disk on each request | ls 8 | 7.7 | read, `sv` 41 |
| 76 | no page to serve is an error that names `bundle_dir` | ls 8; br 3 | 7.7 | ts 155 |
| 77 | no TLS, no login, a local process connects | ls 6; pr | 7.8 | ts 193, no `Origin` |
| 78 | "as it could read the files anyway" | ls 6; pr | dropped: false for another user of a shared machine; see the report | |
| 79 | the help page's about section says so | ls 6 | dropped: it does not | read, `Help.svelte` 238 |
| 80 | the development loop, Vite's proxy, Revise | ls 8 | dropped: `code_rules.md` | |
| 81 | the HTML export | ls 9 | dropped: `pending.md` | |
| 82 | the package's dependencies, its suite, the fixture script, the schema's place | ls 10 | dropped: `code_rules.md`, the core | |

## 8

| # | rule | source | section | evidence |
|---|---|---|---|---|
| 83 | one tag for both; the page an artifact named by its hashes | id 10, 14; br 1, 8 | 8.1 | `Artifacts.toml`; ci "Install the release" |
| 84 | Node only to build | id 10 | 8.1 | |
| 85 | a release when the version has no tag; the checks first | br 1, 6 | 8.1 | read, ci "The rule" |
| 86 | the version in `Project.toml` alone, baked into the page | br 8 | 8.1 | `help.spec.ts` 119 |
| 87 | the about section's format from the schema copy | br 8 | 8.1 | `help.spec.ts` 120 |
| 88 | `release` is the install line's branch | br 1; n11 ruling 7 | 8.1 | read, ci "Push master" |
| 89 | master may be ahead of the page | br 1 | 8.1 | by construction |
| 90 | tested against `[sources]`; a core in the environment wins | n11, facts and ruling 6 | 8.1 | the probes of n11 |
| 91 | the order of the job, the draft, the resume, the tip, the lowered version | br 1, 6 | dropped: `release_rules.md`; the reasons in I-release-by-version | |
| 92 | the pin's form and when it moves | br 2 | dropped: `release_rules.md` | |
| 93 | the checklist, the registration | br 8 | dropped: `release_rules.md` | |
| 94 | the CI's jobs | br 6 | dropped: `release_rules.md` | |
| 95 | the hosted address; one build; relative paths | br 7 | 8.2 | nw 44 |
| 96 | the second Vimium pattern | br 7 | dropped: 5.15 | |
| 97 | the docstring links, the renderer | br 7 | dropped: 5.6 | |
| 98 | the schema's `$id` | br 7 | dropped: the core's | |
| 99 | a location copies its label on the hosted copy | ls 6; ws 4 | 8.2, home 5.5 | lv 135 |
| 100 | Pages deploys from a release only | br 1 | 8.2 | read, ci `pages` |
| 101 | nothing loads from another site | id 10; ws 10 | dropped: 1.2 | nw 11 |
| 102 | the seven examples and the eight images | br 6 | 8.3 | read, ci `pages`; `readme.spec.ts` 52 to 105 |
| 103 | a name does not change once the tutorial cites it | br 6 | 8.3 | |
| 104 | every example's format is the page's | br 6 | 8.3 | by construction |
| 105 | the label is the link's name, `Longitudinal` excepted | br 6 | 8.3 | `loader.test.ts` 33, 38 |
| 106 | the images in the runner's fonts, their settings | br 6 | dropped: `release_rules.md` | |
| 107 | files, the header check, the label, the leave prompt | ws 10; id 8 | dropped: 2.2 | |
| 108 | the tab keeps its view across pushes | id 8 | dropped: 5.14 | |
