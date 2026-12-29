# Code rules

The rules for the page under `frontend/`, the package under `src/`, the scripts
and the tests. The core's `Redstone.jl/design/rules/code_rules.md` applies here
first, its rules on comments and names above all, and this file adds what it
lacks. What the page and the package do is `design/spec.md`.

## The page's modules

Paths are under `frontend/src/`.

- **A module in `lib/` is pure.** It takes data and returns data, with no DOM,
  no store and nothing measured. `fixtures.ts` is the tests' helper and reads
  files. In `loader.ts` two functions, `fromFile` and `fromExample`, touch the
  browser, and the second makes the page's one `fetch`.
- **Code that touches the DOM lives in `canvas/`, `frame/` and `App.svelte`.**
  `canvas/size.ts` measures text, and `lib/` takes the sizes from its caller. In
  `canvas/`, `layout.ts` is free of the DOM but asynchronous and bound to ELK.
  The canvas is SVG of the page's own, with no diagram library (I-093).
- **`lib/` never imports from `canvas/`.** `rekey.ts` is generic over the
  layout's type for that reason.
- **One module owns each outside thing.** `live/socket.ts` alone touches
  `WebSocket`. `state/prefs.svelte.ts` alone touches local storage.
  `state/session.svelte.ts` alone touches `history` and writes the hash, which
  `App.svelte` also reads. `canvas/palette.ts` alone names a color.
  `lib/docstring.ts` and `lib/help.ts` alone name a web address.
- **The stores are Svelte runes in `state/*.svelte.ts`.** A value there is
  `$state.raw` and each change replaces it, since a deep proxy over hundreds of
  blocks and routes costs time and gives nothing.
- **A pane receives what it shows and calls back what the user does.**
  `Frame.svelte` alone knows where the panes sit, and `App.svelte` alone wires
  them to the stores.
- **Every element is keyed by path and face, never by its index** (I-008).
- **A control that acts is a real button or link**, so the keyboard reaches it
  and the browser presses it. A row of a table that takes a click holds a
  `button.row` for the keyboard. The cursor of the detail pane and of the drawer
  walks these controls (§6.1). The canvas, the tree's rows and the search's
  results are the exceptions, with keys of their own.
- **The types of the format come from `lib/descriptor`**, which is generated.
  Never write one by hand.

### The generated types

`npm run types` turns `frontend/schema/descriptor.json` into
`src/lib/descriptor.d.ts`. The hooks before `dev`, `build`, `check` and `test`
run it, so the types never lag behind the schema copy, and Git ignores the file.
A pin bump that renames a field turns each use of the old name red in `npm run
check`.

`--additionalProperties false` is on the command line because one object of the
schema, `NodeIdentity`, is open, and without the flag it would get an index
signature. A `oneOf` in the core's schema can bring one back, so look at the
generated file when the schema changes.

## Building and running from a checkout

A checkout serves the page of the last release. To serve its own page, build it
and point the package at the build:

```sh
julia --project=. -e 'using Pkg; Pkg.instantiate()'
cd frontend && npm ci && npm run build
```

```julia
using Preferences, RedstoneInspector
set_preferences!(RedstoneInspector, "bundle_dir" => "/path/to/RedstoneInspector.jl/frontend/dist")
```

There are three ways to see an edit of the page.

- **`npm run dev` in `frontend/`, with a fixture dropped on the page.** It needs
  no Julia and serves most work. The page asks nothing before a reload there,
  though it does on a built page (§2.2).
- **`npm run dev` on the live session.** Set the preference `extra_origins` to
  `["http://localhost:5173"]`, open `http://localhost:5173/` and push with
  `inspect`. Vite forwards the socket to port 8601 alone, so the server must run
  on that port.
- **`npx vite build --watch` with `bundle_dir`.** The package's server reads
  each file from the disk on every request, so a reload shows the edit.

`inspect`'s server reads the preferences when it starts (§7.7). Revise reaches a
running server, whose handlers run through `invokelatest`. A change to the
structs of `src/server.jl` needs `RedstoneInspector.stop!()` first, and the next
`inspect` starts a new server.

## The checks

The user does not read the page's code line by line. Three things stand in for
that reading. They are the type checker, the tests over fixtures that the schema
validates, and looking at the result in a browser.

From the root, the package's gate and the fixtures' check:

```sh
julia --project=. -e 'using Pkg; Pkg.instantiate()'
JULIA_LOAD_PATH="@" julia -t auto --startup-file=no --check-bounds=yes --warn-overwrite=yes --depwarn=yes --project=test test/runtests.jl
julia --project=scripts scripts/fixtures.jl
git status --porcelain -- frontend/fixtures frontend/schema
```

The first line runs once, and always from the root. With no manifest, Pkg cannot
instantiate the workspace from `test/` or `scripts/`. The last line must print
nothing. It lists a new fixture until the fixture is committed.

From `frontend/`, the page's:

```sh
npm ci
npx playwright install chromium firefox    # once
npm run check      # svelte-check over src/, e2e/, live/ and playwright.config.ts
npm test           # Vitest, once
npm run build      # into dist/
npm run e2e        # Playwright over dist/, in both browsers
npm run live       # the page of dist/ against inspect's own server
```

`npm run e2e` needs no Julia, and `npm run live` needs the root instantiated.
`-- --project=chromium` runs one browser alone. The gate is all of the above,
and CI runs it too (`release_rules.md`).

- **Build before `npm run e2e` and `npm run live`.** Both serve `dist/`, so a
  stale one tests old code. Outside CI, a server that already holds port 4319 is
  used as it is.
- **Run `npm ci` after a pull that changes `package-lock.json`.** `vite build`
  succeeds with a dependency missing from `node_modules/` and leaves the bare
  import in the page, which then dies on load.
- **`npm install pkg@x.y.z` writes a caret.** The versions in `package.json` are
  exact, so remove it and install again.
- **Tests run on the built page, never on the development server.** A fault can
  come from the build alone.

## The fixtures

`frontend/fixtures/` holds descriptors, and `frontend/schema/` a copy of the
core's schema. `scripts/fixtures.jl` writes both at the pin, and nobody edits
them by hand. They are committed so that the page builds and tests with no
Julia, and so that a pin bump shows the format's changes as a diff.

- **A file has the name of its model**, a function of the core's examples or of
  `scripts/synthetic.jl`, with `_deployment` after it for a deployment. The
  script says beside each what it is for.
- **A fixture joins only for a case that no other shows.** Before you pin a
  property on a fixture, check that the fixture has it.
- **A case that no fixture has gets a model** in `scripts/synthetic.jl` and the
  writer's own file. A test may edit a copy of a fixture only where the edit
  stays within one object and nothing else in the file follows from it.
  Otherwise the copy contradicts itself, and the test checks its author's
  arithmetic.
- **A file that the core cannot write is tested in the loader's tests alone.**
- **Two legal files that the core writes for no model today are such copies,**
  and their tests say so. One has a diagnostic that marks a port or a wire. The
  core raises these before it has a structure, so the copy gives `failure_cycle`
  a `WireTypeMismatch` row. The other has a warning of the deployment's own.
- **A unit test may build a small model inline.** Give it a whole descriptor, or
  at least `descriptor: {kind: "build"}`, which `timing.ts` reads.
- **The script writes the types of its models qualified.** A type name that it
  imports into `Main` prints bare in every `signature`.

## Tests

- **A test's name states what it pins.** No other file lists the tests.
- **A unit test sits beside its module**, `routes.test.ts` beside `routes.ts`,
  and reads fixtures by name through `lib/fixtures.ts`. A browser check is
  `e2e/<concern>.spec.ts` over the helpers of `e2e/fixtures.ts`.
- **A rule on every fixture runs over all of them**, in a loop on
  `fixtureNames()`.
- **A geometric check recomputes its rule from the DOM.** It never pins a
  number, or an outcome that the width of a font decides. CI's fonts are wider
  than a Mac's.
- **A check on dimming reads the effective opacity**, the product up to the svg,
  through `effectiveOpacity`. An element's own value misses a dim on a group
  above it.
- **No check pins a color's value or compares screenshots pixel by pixel.** The
  first is for the eye to tune. The second goes red at every change of a font
  and is then ignored.
- **A rule over nodes is also tested at the root**, which has a row in the tree
  and no block.
- **The package's suite needs no browser and no built page.** It starts the
  server on port 0 with `open_browser = false` over `test/stub_bundle/`, and
  HTTP.jl's client plays the page. A stand-in editor comes through
  `JULIA_EDITOR`.
- **Screenshots go to `e2e/screenshots/`**, which Git ignores and CI uploads.
  `shot` names each `<fixture>__<level>.png`, with the check's name before it
  where another check than the drawing's takes it, and puts Firefox's in a
  folder of their own.
- **`help.spec.ts` compares the help page's keys with the table of §6.2.** A row
  added to one alone turns it red. §6.2 must hold no second table.
- **The hosted copy is what a check runs on**, unless it calls `live`, the mock
  of the socket. `vite preview` refuses the socket at once, as GitHub Pages
  does. A check that needs a folder of a site routes `/hosted/`, and one that
  needs an example routes `**/examples/**`.

## Traps

Each of these was hit while building the page. A trap that one file alone can
spring is a comment in that file, unless it can return elsewhere.

### TypeScript, the schema and Vitest

- ajv's strict mode refuses the schema, whose `not` clauses trip
  `strictRequired`. The test runs ajv at its default.
- A discriminant typed `"in" | "out"` does not narrow through a chain of
  ternaries. Two types do, as `InPin` and `OutPin`.
- The generator turns a branch of the schema spelled `true` into `unknown`, so
  the core's schema spells them out. The three bodies of the envelope still get
  an optional `kind?:`. Narrowing works through the `kind` at the top.
- `tsconfig.json` limits `types` to Vite's. A module that reads files needs `///
  <reference types="node" />`.
- Vitest hides what a passing test prints, so a probe writes to a file.
- Node warns when code touches its experimental `localStorage`, and it has no
  `history`. The stores check that `window` exists first.
- `session.svelte.ts` is one module for a whole test file. A test starts from
  `load(undefined)` and closes the help page that it opened.

### Svelte and Vite

- An `{:else if}` on a union's discriminant does not narrow the branches after
  it. The detail pane narrows with `"signature" in facts`.
- Svelte drops a space at the start of an `{#if}`. Build such a line as one
  string, or write `{", "}`.
- `&#10;` in an SVG `<title>` does not survive the compiler. Write a template
  literal with `\n`.
- Svelte's `onwheel` may be passive, and then `preventDefault` does nothing. The
  canvas adds its own listener.
- An effect that draws a stored layout reads the view and the size under
  `untrack`. Without it the effect fits the level again at every resize.
- A keyed `each` moves its elements, and the browser blurs a focused element
  that moves, though it stays connected. `App.svelte` gives the focus back.
- The minifier keeps a template literal over a constant as it is, so a search of
  `dist/` for the whole string finds nothing. `help.ts` writes the Vimium
  patterns out.
- `vite preview` answers a missing file with `index.html` and status 200, where
  Pages answers 404. A check on a missing example answers 404 itself.
- `vite preview` takes over the socket if it inherits a proxy, even an empty
  one. `vite.config.ts` gives it none.

### ELK

- ELK packs unconnected parts of a level in an order of its own unless
  `considerModelOrder.components` is `MODEL_ORDER`.
- The cycle breaking named `MODEL_ORDER` reverses every wire that runs against
  the declaration, on a loop or not. The page ranks the blocks itself, in
  `forwardRanks`, and hands the ranks to `INTERACTIVE` as positions (I-010).
- `SCC_CONNECTIVITY` and `SCC_NODE_TYPE` ran for more than two minutes on
  `large`'s root. ELK runs on the main thread, so the page hangs meanwhile.
- `layerChoiceConstraint`, `inLayerSuccOf` and `inLayerPredOf` change nothing in
  elkjs 0.12.0. `semiInteractive` keeps the declared order of the pins and adds
  crossings (I-011).
- An edge label without `text` is ignored, and no option moves a label at the
  tail of a wire to its other side.
- A layout takes a fresh graph. One that ELK already laid out gives corrupt
  routes.
- A region needs `INCLUDE_CHILDREN`. The points and the labels of an edge are
  then in the coordinates of its `container`.
- `junctionPoints` already gives the splits of a trunk.
- ELK is most of the page's one script, which passes Vite's warning at 500 kB.
  It is not split.

### The canvas

- A shape with `fill="none"` takes a click on its stroke alone. `.shape` has
  `pointer-events: visible`.
- An arrowhead in units of the stroke's width grows with the wire. The markers
  are in user units, one for each color, and a double line's is on its core.
- A wire over a region's outline takes the click there. The outline takes one
  from 5.5 units outside its edge to 0.5 inside, so a check aims 2.5 outside,
  clear of the wires, or at the caption.
- A pan starts on the bare svg alone, by the left button. A right press gives
  `contextmenu` and never `click`.
- The canvas closes its menu from a listener in the capture phase and stops the
  Escape there, before the shell's own.
- The legend is drawn from the level's state, so a fit in the same turn as a new
  level measures no legend. The first fit waits one `tick()`, and `data-ready`
  waits for the fit.
- **The rate palette is constructed, and measured in CIEDE2000.** ΔE76
  overstates the distance between greens. A palette found by search passed the
  measure and gave hues that nobody can name. Eight light fills that stay apart
  under every simulated color vision do not exist (I-024).

### The panes' layout

- Chromium does not break a line after a slash, and Firefox does. A path takes a
  `<wbr>` after each slash. A look in Firefox alone shows no fault.
- `overflow-wrap: anywhere` lets a cell of a table shrink to one character, so a
  type's cell has a `min-width`. A check of the pane's width runs at its
  narrowest, 240 px, since CI's fonts overflow where a Mac's do not.
- An automatic table squeezes every column that can wrap. In the timing table a
  value is two spans that do not wrap, and it breaks after its equals sign only
  in a narrow pane.
- The detail pane opens at 360 px, under the 420 px where its rows stack, so a
  first load shows the stacked rows.
- `text-transform: uppercase` draws `Δt` as `ΔT` and `τ` as `Τ`. A symbol beside
  a heading stands outside the `h3`.
- The labels of the chart are one sticky element in a row of `width:
  max-content`, so they stay while the tab scrolls sideways. Their gap is their
  own padding, so that their background covers it.
- The root element of a side pane fills the pane's body. In one that is shorter,
  a click below it focuses the document and the pane loses the keyboard.

### Focus, selection and the browsers' differences

- WebKit gives no focus to a button or a link that is clicked, and the root of
  the pane takes it instead. Its `focus()` also clears a text selection. CI runs
  no WebKit, so no check shows either.
- Chromium fires the same `focusout` when a focused element is removed and when
  the user clicks a place that takes no focus. One microtask later the removed
  element is disconnected, which tells them apart. Firefox fires no `focusout`
  at a removal, so `App.svelte` also watches the pane for removed nodes. Only
  Firefox's run tests that path.
- Chromium keeps `:focus-visible` on an element that keeps the focus through a
  press. A `focus()` from a key's handler matches it too.
- Chromium keeps a text selection through a click on the selected text and drops
  it after the `click`. A guard on a row's click therefore compares the
  selection at the press with the one at the click (`rowClick.ts`).
- `inert` does not stop the window's `keydown`. The shell keeps the keys from
  the panes under the help page.
- macOS may not report the release of `z` while Cmd is down, and may report it
  as another character under Alt. Either key ends the hold (§6.3).
- A click on a link to `#help` fires `popstate` with a null state in Chromium.
  `openFromHistory` stamps the entry, or closing the page would leave two equal
  entries.
- Firefox delays a socket to a host that has just refused one, and doubles the
  delay up to a minute. On the hosted copy every load is such a refusal, so
  nothing may wait for it (I-006). Playwright's Firefox shows no delay unless
  `firefoxUserPrefs` sets `network.websocket.delay-failed-reconnects` to true,
  so a check holds the socket undecided with a stub in an init script.

### Playwright

- **Waiting.** `expect(await locator.count())` can read before Svelte updates.
  `await expect(locator).toHaveCount(n)` retries. `textContent()` of an absent
  element waits for its whole timeout, so a probe reads through `evaluate`.
- **The drop.** Playwright cannot drop a file from outside. `drop` dispatches a
  `DragEvent` with a `DataTransfer` on the window. Under the help page no canvas
  appears, and the window's title is the sign that the file loaded.
- **Preferences.** The page takes few keys before a model loads. A check that
  needs a folded pane or a color mode at the drop writes
  `redstone-inspector/prefs` in an init script. Local storage lasts for a whole
  test, so a second drop opens in the first one's color mode.
- **Layouts.** `data-ready` is absent while ELK runs. A `MutationObserver` on it
  shows that no layout ran.
- **Resizes.** After a pane folds, the `viewBox` follows the canvas a moment
  later. Poll until its aspect matches that of `.viewport`.
- **Boxes.** `boundingBox()` of an SVG group is far larger than what it draws,
  so read the client rectangle of its `.shape`. Firefox's client box of a path
  holds the stroke and the arrowhead, so read `getBBox()` through
  `getScreenCTM()`. Firefox pads the `getBBox()` of a text, so read
  `getExtentOfChar(0)` for where it begins.
- **Clicking.** The middle of a wire's box is often off the wire, and
  `wirePoint` finds a point on it. The middle of a face's row can be a link, so
  click `.face-name`.
- **The pointer stays where it clicked.** A block under it keeps its hover after
  Escape.
- **The focus after a click.** A click on a row of the tree puts the focus in
  the tree, where `h j k l` are the tree's. A check that wants the canvas's keys
  presses `w` first.
- **`openPath` passes over a keyed container's field**, which has no block.
- **Text.** The `textContent` of an icon includes its `<title>`, so read the
  text nodes alone.
- **A closed section keeps its content in the DOM.** `toHaveText` and
  `toHaveCount` pass on it, so assert that it is visible. `openSection` returns
  before the `toggle` event reaches the session.
- **Zoom.** One press of `-` can pass two of the scales of §3.9, and the fonts
  decide whether it does. A check that stops between them turns the wheel 40 px
  at a time.
- **Letters.** `press("N")` sends no Shift, so the page reads `n`. Press
  `Shift+N`.
- **The clipboard.** Chromium reads it after `grantPermissions`. Firefox has no
  such permission, and those checks skip it.
- **The question on leaving.** Chromium asks only after a real input. With a
  listener that dismisses it, `page.goBack()` never settles, so the check gives
  it a timeout and catches the error.
- **The file chooser.** Playwright intercepts one only while the page has a
  listener for it, and does not wait until the browser knows. A key pressed
  right after can come first, so a check keeps one listener from its start.
- **The browser's menu is not visible to it.** A check dispatches a cancelable
  `contextmenu` and reads the result of `dispatchEvent`.
- **The mock socket.** Set `routeWebSocket` before `goto`. To show that the page
  dropped a message, send a descriptor after it and wait for that one.
- **"connected" comes before the greeting is read.** The page shows it when the
  socket opens, so a first push can arrive as the answer to `hello`. A check of
  a push to a joined tab uses the second one.
- **App modules do not import cleanly into a check.** It copies the constant, or
  reads the file that holds it.
- **The favicon.** Headless Chromium asks for none, so only Firefox shows a
  missing one.
- **Firefox on macOS** stops with "Could not find profile folder", since macOS
  keeps a terminal's processes out of its folder. `playwright.config.ts` gives
  it an empty home.
- **Playwright's WebKit** goes back in history on Backspace, which Safari does
  not. The check of the keys under the help page fails there.
- **A probe outside the tree** needs a symlink to `node_modules` beside it and a
  `package.json` with `{"type": "module"}`.
- **The retired words of the help page's check** match "leaves" as well as
  "leaf", so the verb trips it.

### The package

- The page's folder is looked up with `artifact_hash` and `artifact_path` when
  the server starts. The macro `artifact"bundle"` refuses to load the package
  where `Artifacts.toml` has no entry.
- `inspect` and `write_descriptor` are not exported. A script imports them by
  name.
