# The example link, notes

The unit is `design/pending.md`'s bullet "An example opened by a link" as
it stood at `fbd47b0`, with the README's opening section folded in by the
user. The prototype is the implementation, so this file is the record and
there is no brief. It is the branch `example-link` in
`~/.julia/dev/RedstoneInspector.jl-worktrees/example-link`, from `fbd47b0`,
uncommitted.

## Rulings

The user ruled on 2026-11-30, taking every recommendation.

1. **The parameter names a file, never an address.** `?example=<name>`
   fetches `examples/<name>.json` beside the page. A name is letters,
   digits, `_` and `-`. So the privacy statement holds by construction,
   and a link cannot show another site's file under the page's name.
2. **Only the hosted copy reads it.** The page fetches once its socket is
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
7. **The fetch waits for the refused handshake.** Expected negligible on
   Pages, not measured.
8. **A second example, `algebraic_loop`,** the fixture `failure_cycle`,
   which the README's third image is drawn from. One `cp` line in the
   `pages` job.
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
- `.github/workflows/CI.yml`: the `pages` job copies `failure_cycle.json`
  to `examples/algebraic_loop.json`.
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

Two survivors, both accepted. The guard `!session.model` covers a race no
check stages. The download reading `source !== "file"` shows nothing
either, since `live.text` is empty on the hosted copy.

The gate in the worktree, 2026-11-30, on macOS: `npm test` 836 passed in
31 files, `npm run check` no error, `npm run build`, `npm run e2e` 817
passed and 4 skipped over both browsers, the new file's 18 among them,
`npm run live` 2 passed. The Julia suite and the fixtures' drift check
were not run: nothing under `src/`, `test/`, `scripts/` or
`frontend/fixtures/` changed.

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
