# The example link, notes

The unit is `design/pending.md`'s bullet "An example opened by a link" as
it stood at `fbd47b0`, with the README's opening section folded in by the
user. The prototype is the implementation, so this file is the record and
there is no brief. It is the branch `example-link` in
`~/.julia/dev/RedstoneInspector.jl-worktrees/example-link`, from `fbd47b0`:
`27deb5c` for the records, `47e4482` for the code, then the review's fixes.

## Rulings

The user ruled on 2026-11-30, taking every recommendation.

1. **The parameter names a file, never an address.** `?example=<name>`
   fetches `examples/<name>.json` beside the page. A name is ASCII
   letters, digits, `_` and `-`. So the privacy statement holds by construction,
   and a link cannot show another site's file under the page's name.
2. **Only the hosted copy reads it.** (Replaced by ruling 12.) The page fetches once its socket is
   refused, which is how it already learns it is hosted. A live tab
   ignores the parameter, the server does nothing with it, and no fetch
   races a push. The bundle stays as it is: `examples/` is the `pages`
   job's folder.
3. **The model's source replaces `pushed`.** The shell held one boolean
   that decided the leave prompt and the download. An example is a third
   case, so the boolean became `source`, `file`, `socket` or `example`.
   The prompt asks for a file alone, since a reload fetches the example
   again. The download stays the socket's alone.
4. **The label stays the envelope's.** The fixture's `name` is
   `autopilot_deployment`, and the title reads that, as it does for the
   same file saved and dropped. An example without one takes the link's
   name.
5. **A drop over the example leaves the address alone.** A reload then
   brings the example back, which the leave prompt already warns of, and
   `?tab=` behaves the same.
6. **No link on the landing.** It would make the bundle name an example
   that Pages alone serves.
7. **The fetch waits for the refused handshake.** (Replaced by ruling 12.) Expected negligible on
   Pages, not measured.
8. **A second example,** the fixture `failure_cycle`, which the README's
   third image is drawn from, beside the first in the `pages` job's `cp`
   line.
9. **The README's opening.** Three short paragraphs, each over the image
   it speaks of, and the images out of "Inspecting a model", where they
   stood between the code and its explanation. The link "Try it in your
   browser" stands above the first image and names `c` and `?`, since the
   images are in rate colors and a new visitor's page opens in tier
   colors: the color mode is per browser and no link sets it. Each image
   links its live view, the second at `#level=cascade`. "Always" is not
   said of two readers seeing the same diagram: the page measures text in
   the reader's fonts, so the order is the same and the pixels are not.
   The icons sentence is cut. The plain link to the hosted copy stays in
   "Writing a descriptor file", where the reader gets a file to open.
   The status line became "The inspector shows a model as built, before
   any simulation runs. Watching and controlling a running simulation
   will come in later releases."
10. **The release checklist opens the links.** Its third line reads "open
    the README's three example links, then drop a fixture on the hosted
    page" (`build_release.md` answer 8, `CONTRIBUTING.md`). The drop stays,
    since no link exercises it.
11. **The examples keep their fixtures' names** (the user, on the
    review's finding 6). Pages serves `autopilot_deployment.json` and
    `failure_cycle.json`, and the links read `?example=autopilot_deployment`
    and `?example=failure_cycle`, so a link's name is the label the page
    shows. The branch first served them as `autopilot.json` and
    `algebraic_loop.json`. `examples/autopilot.json`, which v0.1.1 served,
    is no longer deployed.

Three readings the coordinator took, shown to the user in the diff:

- **One refusal for both failures.** A name that is no plain word and a
  name with no file both read `This page serves no example named
  "<name>".`, the name through `JSON.stringify`.
- **A file opened while the example loads stays.** The shell takes the
  example only while no model stands.
- **`build_release.md` answer 5 names the second network check**, and the
  glossary's "Hosted copy" names the link.

## The shape built

- `frontend/src/lib/loader.ts`: `exampleOf(search)`, the parameter's
  value; `examplePath(name)`, `examples/<name>.json` for a plain name,
  else none; `fromExample(name)`, the page's one `fetch`, refusing a name
  with no path unasked and a response that is not `ok`, else
  `parseDescriptor` with `<name>.json` as the file name.
- `frontend/src/App.svelte`: `source` in place of `pushed`; an effect on
  `live.state === "hosted"` that loads the example through `accept`.
- `.github/workflows/CI.yml`: the `pages` job copies the two fixtures
  into `examples/` under their own names.
- `README.md`, `CONTRIBUTING.md`, `workspace.md` answer 10,
  `build_release.md` answers 5, 6 and 8, `glossary.md`, `frontend/MAP.md`,
  `pending.md`.

The hash and the help page needed nothing: `urlOf` keeps the search text,
and `load` lets a hash that names a level win.

## What the checks pin

`loader.test.ts` pins `exampleOf` and `examplePath`. `e2e/example.spec.ts`
runs on the preview server, which is the hosted copy, with a route in
Pages' place. Each mutant below was applied alone, rebuilt and run in
Chromium, then restored from a copy.

| mutant | the check that goes red |
|---|---|
| `examplePath` accepts any name | "a name that could leave the folder or the site is refused with no request made", and the unit test |
| the effect runs on any settled `live.state` | "a live tab does not read the parameter" |
| the leave prompt asks unless `source` is `socket` | "the example leaves without asking" |
| `fromExample` passes no file name | "an example with no envelope name is labelled by the name in its link" |
| the guard `!session.model` removed | "a file dropped while the example loads stays", both cases, both browsers |
| the download offered unless `source` is `example` | `live.spec.ts`, "a file dropped over a pushed model offers no download" |
| `fetch("/" + path)` | "under a base path, as Pages serves the hosted copy, the example comes from the page's own folder" |
| `!response?.ok` read as `!response` | "a name with no file is refused on the landing in words" |

The last four are the review's: it found the first two unpinned, and the
checks were added. Three survivors are accepted as equivalent. The
download reading `source !== "file"` and the example accepted as `socket`
show nothing, since `live.text` is empty on the hosted copy. The file
name passed without `.json` gives the same label.

The gate in the worktree, 2026-11-30, on macOS: `npm test` 836 passed in
31 files, `npm run check` no error, `npm run build`, `npm run e2e` 817
passed and 4 skipped over both browsers, the new file's 18 among them,
`npm run live` 2 passed. The Julia suite and the fixtures' drift check
were not run: nothing under `src/`, `test/`, `scripts/` or
`frontend/fixtures/` changed. On the fix commit `73c93e9`: `npm test` 836
passed, `npm run check` no error, `npm run build`, `npm run e2e` 823
passed and 4 skipped, the example file's 22 among them, `npm run live` 2
passed.

## The cold review

One independent reviewer on `47e4482`, 2026-11-30. Its gate matched the
figures above. It loaded 26 hostile values of the parameter in both
browsers, and none made a request for a `.json` file, under `examples/`
or to another origin; a repeated parameter takes its first value. Under a
base path the fetch stays in the page's folder, with and without
`index.html`. `probes/` beside this file holds its probe of both,
`escape.mjs`, which takes a preview server's origin and the fixture's
path, and its eleven mutants as diffs, `M1.diff` to `M11.diff`. Seven findings, adjudicated by the coordinator:

1. **The race deserves a check: fixed.** With the guard removed, a file
   dropped while the example loads is replaced by the example, or
   unloaded by its refusal, and the leave prompt goes with it. The check
   holds the example's answer, drops a file and releases it, for a 200
   and a 404.
2. **The download after a drop over a push was unpinned: fixed.** The gap
   stood at `fbd47b0` too, on the line the increment rewrote.
3. **Answer 5 called the fetch "the one request the page makes of its own
   accord": fixed.** The socket is another. It now reads "the one file
   the page fetches".
4. **Stale text: fixed.** The `pages` job's permissions comment, and this
   file's "uncommitted".
5. **The preview server answers a missing file with the page and 200:**
   a trap in `design/rules.md`, no code change. Pages answers 404, where
   the record's sentence applies.
6. **Visitors see the fixtures' names: ruled, ruling 11.** The link
   `?example=algebraic_loop` opened a page titled `failure_cycle`, and
   `?example=autopilot` one titled `autopilot_deployment`. The links now
   carry the fixtures' names.
7. **"Letters" is ASCII letters: fixed** in answer 10, the map and the
   code's comment.

The reviewer checked the delta on `73c93e9`. The two new checks go red
under their mutants in both browsers and passed 20 of 20 in each over ten
repeats. The race check waits 200 ms in the page after the example's
answer; on a machine too slow for that, its later steps still fail under
the mutant, the click on a block for a refused example and the leave
prompt for one that arrives.

## After the release: Firefox

v0.1.2 shipped ruling 2 as written, and the user found the same day that
the README's link opened the bare landing in Firefox, where Chrome drew
the example. Firefox delays a socket to a host that just refused one and
doubles the delay at each failure, and the page asked for the example
only once its socket was refused. `probes/ws.mjs` loads the hosted link
in one browser several times. With Firefox's default,
`network.websocket.delay-failed-reconnects` true, eight loads asked for
the example after 1.4, 0.1, 0.5, 0.6, 1.1, 1.6, 2.9 and 4.5 s; with it
false, within 0.3 s each; in Chromium, ten loads within 0.05 s after the
first. Playwright's Firefox showed no delay until the probe set the
preference, so the gate, the review's probes and the look at the hosted
page all passed.

12. **The page asks for the example at once** (the user, 2026-11-30, on
    the coordinator's reading). It replaces rulings 2 and 7. (Its
    refusal half is replaced by ruling 13.) An example that
    arrives loads unless a model stands, whatever the socket's state. A
    refusal shows only once the page knows it is hosted, so a live tab
    shows none: the inspector's server has no `examples/` folder, and a
    push replaces an example as it replaces any model. Rejected: a
    deadline on the socket, a second clock beside the browser's; telling
    the hosted copy by its host name, which a forwarded port or another
    host of the bundle breaks.
13. **A refusal shows at once too** (the user, on the second review's
    finding 1). It replaces the refusal's half of ruling 12, which never
    shipped. On a live tab the sentence is true and the next push
    replaces it. The shell no longer reads the socket's state for the
    example at all.
14. **The checklist's third line names the browsers** (the user, on the
    second review's finding 4): "in Chrome and in Firefox, reloading each
    a few times past the cache".

The shape as first built, under ruling 12 alone: `App.svelte` asks on
mount and holds the answer in `example`; an effect takes an example at
once and a refusal once `live.state` is `hosted`. Three checks in `e2e/example.spec.ts`: the example draws while
a stubbed socket never settles; a live tab shows no refusal for a missing
file; on a live tab whose folder holds the example it draws and a push
replaces it. The mutants, each alone, in both browsers: the old wait
restored turns the first and the third red; a refusal taken at once turns
the second red. Against a `vite preview` of the fix with Firefox's delay
on, `probes/ws.mjs` saw eight loads ask within 0.23 s and draw within
0.45 s, two of them while the socket was still undecided. The gate on the
fix, in its worktree: `npm test` 836 passed, `npm run check` no error,
`npm run build`, `npm run e2e` 827 passed and 4 skipped, `npm run live` 2
passed.

A second cold review, on `d5cd38e`, a fresh reviewer. Its gate matched.
Under Firefox's delay, fourteen loads of the fix asked within 0.23 s and
drew within 0.34 s, four while the socket was undecided. A live tab's
reconnect is not slowed by Firefox's delay. Every reader of `live.state`
was traced: the example's refusal alone waits on `hosted`. Four findings:

1. **A missing example's refusal still waits for the socket: ruled,
   ruling 13.** Under Firefox's delay ten loads of a bad link showed the
   sentence after 0.2 to 8.5 s, the bare landing until then. The
   reviewer would show a refusal at once: on a live tab the sentence is
   true and the next push replaces it, and the `example` state and its
   effect then go. Ruling 12 holds the refusal back, so the trap in
   `design/rules.md` was narrowed to say what the code does.
2. **A file refused during the wait lost its words to the example's
   refusal, 11 s later in the reviewer's run: fixed.** The example, or
   its refusal, now gives way to a refused file as to a loaded one, and a
   check holds the example's answer, drops a file that is no JSON and
   releases it, for a 200 and a 404. With the guard removed both cases
   go red in both browsers.
3. **Stale text: fixed.** The shell's and the spec's header comments, the
   probe's, `frontend/PROTOCOL.md` and `live_session.md` answer 5, which
   took the refusal to reach the page at once, and rulings 2 and 7 above.
4. **The release checklist names no browser: ruled, ruling 14.** The
   look that would have caught this is a real Firefox reloaded a few
   times. Pages serves the page with `cache-control: max-age=600`, read
   at v0.1.2's release, so the look reloads past the cache.

The reviewer checked the delta on `18365e2` and ran the gate there: 836
unit tests, no checker error, 831 browser checks passed and 4 skipped, 2
in `npm run live`. The four held-answer checks passed 80 of 80 over ten
repeats in each browser. The guard skips an example in two cases only, a
file refused while it loaded and, on a live tab, a push refused before
it arrived; a skipped example does not come back until a reload.

The shape after ruling 13: `App.svelte` asks on mount and takes the
answer in the promise's own callback, unless a model or a file's refusal
stands; `example` and its effect are gone. The checks changed with it: a
missing file is refused while a stubbed socket never settles, and a live
tab shows the refusal, which a push replaces.

The reviewer checked this last delta on `99264ef` and ran the gate there:
836 unit tests, no checker error, 833 browser checks passed and 4 skipped,
2 in `npm run live`. Three mutants, each alone, in both browsers: without
the refused file's guard its two checks go red; without the model's guard
the two race checks; with the fetch behind `hosted` again, as v0.1.2 had
it, four checks. `probes/order.mjs`, the reviewer's, times a bad link
under Firefox's delay: ten loads showed the refusal within 0.41 s, where
ruling 12's page took 0.2 to 8.5 s. Ten loads of `probes/ws.mjs` drew the
example within 0.40 s, three before the socket had closed.

## Out of scope

- The version bump and the release. The README's links reach a page that
  reads them only once Pages deploys, so the bump goes in the same push
  as the merge.
- The roadmap's entry, written at the release with the run and the tag's
  commit.
- A measurement of the handshake's refusal on Pages, and a check of the
  three links against the deployed page. Both are the release's look.

## The cold review's charter

Open mind, empty is acceptable. Read `workspace.md` answer 10 as amended
and `frontend/MAP.md`, then try to make the hosted page ask for anything
outside `examples/` through the parameter, in both browsers. Check the
relative fetch under a base path with and without a trailing `index.html`.
Stage the race the guard covers, a file dropped before a slow example
answers, and say whether it deserves a check. Revert each of the four
fixes alone on a scratch copy and confirm the table. Read the README as
GitHub renders it.
