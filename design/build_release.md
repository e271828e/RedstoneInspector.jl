# Build, release and verification: axis 7 of the inspector's stage 1

The record of one session, on 2026-10-29 and 30, that fixed how the
inspector is built, released and verified: the release mechanics, the pin
on Redstone, the repo layout, the TypeScript types generated from the
schema, the front-end tests, the CI, the hosted address and what it fixes,
and the release checklist. It builds on `initial_design.md`'s answers 10,
11 and 14, on the hand-ons of `descriptor_design.md`, `workspace.md` and
`live_session.md`, and on the spike's report, and never restates them;
where it amends one, it says so. Like its parents it is not normative. It
is the last axis of stage 1, so its hand-on list is the stage's: the repo,
the frontend and the package's increment.

The session's register is slower than its siblings', since the tools it
names are the frontend's and not Julia's; each is defined where it first
appears and in the glossary.

## Pending questions

Open items live in `pending.md`.

## Answered questions

1. **Delivery mechanics: the release workflow owns the tag.** The bundle
   is a Pkg artifact, and `Artifacts.toml` names it by two hashes Pkg
   verifies on install, the tree hash of the unpacked files and the SHA-256
   of the tarball:

   ```toml
   [bundle]
   git-tree-sha1 = "…"
       [[bundle.download]]
       url = "https://github.com/e271828e/RedstoneInspector.jl/releases/download/v0.1.0/bundle.tar.gz"
       sha256 = "…"
   ```

   Both hashes exist only after the build, and the tagged commit must
   already contain them, since Pkg reads the file from the package tree at
   the tag. So a workflow that runs on the tag is too late. The order that
   works, the URL being predictable from the version: build the bundle,
   pack it and compute both hashes with `Pkg.Artifacts`, upload the
   tarball to a draft GitHub Release at the tag, write `Artifacts.toml`
   and commit it on master, push master, the `release` branch and the tag
   on that commit in one atomic push, publish the draft, and deploy the
   same bundle to GitHub Pages. A tarball cannot be rebuilt to the same
   SHA-256, so the upload comes before the push. The `release` branch is
   the revision the install line names. The workflow makes the tag; registration is then a
   JuliaRegistrator comment on that commit, and TagBot skips a tag that
   exists. The trigger is the tag-absent rule of answer 6, not a manual
   dispatch. Pages deploys from the release only, so the hosted copy is
   always a released bundle reading a released format major. Between
   releases, `Pkg.add` from master serves the last release's bundle, which
   may lag the frontend; the `bundle_dir` preference is the way to see
   master's.
   *Amended 2026-11-30 (increment 11, C1 and ruling 7): the Release was
   created after the tag, with no draft, and no branch moved with the
   tag.*
   *Why:* the circularity has a clean order once the workflow owns the
   tag, and the version in `Project.toml` stays the one statement of what
   is released. A dispatch taking the version as input states it twice.
   *Rejected:* committing the built bundle into the repo and serving it
   from the package directory, as Pluto does, which removes the
   circularity at the price of a minified build in every frontend commit,
   a second drift check and three recorded answers reversed; a manual
   dispatch, a click nothing in history records, that can be forgotten
   after a bump.

2. **The pin: `[sources]` entries at one revision, in two projects of one
   workspace.** Redstone is unregistered until the first release, which
   the work order puts after this stage, and the examples are a second
   unregistered package inside the core repo at `examples/`, pulling
   ControlSystemsBase with them. The inspector repo is a Pkg workspace
   like the core, the package at the root and a `scripts` project beside
   `test`. The root's `Project.toml` names Redstone under `[deps]` with
   its source the core repo's URL at a commit; the `scripts` project
   names RedstoneExamples the same way with `subdir = "examples"`:

   ```toml
   # Project.toml, the package
   [sources]
   Redstone = {url = "https://github.com/e271828e/Redstone.jl", rev = "839a2ae…"}

   # scripts/Project.toml, the fixture script's environment
   [sources]
   RedstoneInspector = {path = ".."}
   RedstoneExamples = {url = "https://github.com/e271828e/Redstone.jl", subdir = "examples", rev = "839a2ae…"}
   ```

   Checked on 2026-10-29 against the local clone: the workspace resolves
   both into its one manifest at that commit, `using RedstoneExamples`
   works from `scripts` and `using Redstone` from the root, and
   ControlSystemsBase lands in the manifest but never in the package's
   dependency list. The revision is spelled twice because Pkg reads the
   `[sources]` of the workspace's own projects and ignores a dependency's,
   so Redstone cannot ride in through the examples' `path` entry; without
   the root's entry instantiation fails from both projects. Even with it,
   when no manifest exists `Pkg.instantiate()` fails from both members, and
   only the root instantiates, resolving the one manifest every member
   loads; CI and `CONTRIBUTING.md` instantiate from the root. The fixture script
   reads both files and refuses to run when the revisions differ.
   A pin bump is one commit: both revisions, the regenerated fixtures and
   schema copy, and whatever the inspector needs to follow the core. The
   workspace `Manifest.toml` stays unversioned, as the core's does.
   After the first release the root's entry becomes a `[compat]` range,
   `"0.2"`, as a registered package needs and as a user's environment
   requires, since an equality bound there would refuse any other Redstone
   in the environment. The exact pin moves to `scripts/`: the examples'
   revision becomes the release tag, `rev = "v0.2.0"`, and Redstone joins
   its `[deps]` with `[compat] Redstone = "=0.2.0"`, which hurts no user
   because that project is only ever the fixture script's. Pkg satisfies
   the range and the equality at once, so the tests and the fixtures run
   against one Redstone. In both states the pin moves only when a commit
   moves it, which is answer 14's "never silently". The inspector's own
   registration waits for Redstone's.
   When the pin moves follows from what a user installs. A core change
   breaks the inspector when it bumps the major of the descriptor's format
   or renames a name the package calls. Until the core's first release a
   user installs the core's master, so such a change is followed at once
   by a pin bump and a release. After it a user installs registered
   versions, and the core's master may run ahead. The change is then
   followed by a preparatory bump before the next core release, on a
   branch. There both projects name the core by `[sources]` at one
   revision again, as before the first release, with bounds that admit the
   version the core's master states. The branch is not released, since its
   page would read a major that no registered core writes (answer 1).
   Master keeps the registered pin and stays free to release. Each
   breaking core release is followed at once by an inspector release,
   which merges the branch with its entries turned back into the range and
   the tag, and the core's announcement waits for it.
   *Amended 2026-10-30 (increment 1): with the root's entry in place, both
   members were to instantiate. Amended 2026-11-30 (increment 11, C6): the
   README held the instructions for a checkout. Amended 2026-12-10 (the
   user's ruling, in the core's tutorial review): the answer did not say
   when the pin moves, or where a bump ahead of a core release stands.*
   *Why:* `[sources]` with `subdir` is what Pkg offers for exactly this,
   and keeping the examples out of the package's dependencies spares every
   user ControlSystemsBase. The page is the format's only reader, so a
   preparatory bump tests a format change before the core's tag freezes
   it, and it leaves the release day the merge, the range, the tag and the
   release.
   *Rejected:* including the examples' source
   files from `pkgdir(Redstone)/examples`, which the installed tree does
   contain, since their dependencies still need an environment and the
   script would re-implement `subdir`; committing the manifest as the pin,
   which pins HTTP, JSON and everything else too; the preparatory bump on
   master, which holds back every release of the inspector's own until
   the core's.

3. **The repo layout.** The fixtures take their constructors' names, as
   the spike's did.

   ```
   RedstoneInspector.jl/
   ├── Project.toml            the package; workspace projects test and scripts
   ├── Artifacts.toml          written by the release workflow
   ├── README.md, LICENSE
   ├── src/                    RedstoneInspector.jl and its files
   ├── test/
   │   ├── Project.toml
   │   ├── runtests.jl         the suite of live_session.md's answer 10
   │   └── stub_bundle/        one index.html, the bundle_dir the suite serves
   ├── scripts/
   │   ├── Project.toml        the examples at the pin, the inspector by path
   │   ├── fixtures.jl         writes frontend/fixtures/ and frontend/schema/
   │   ├── release.jl          packs the bundle and writes Artifacts.toml
   │   └── synthetic.jl        the repo's own models
   ├── frontend/
   │   ├── package.json, package-lock.json
   │   ├── vite.config.ts, svelte.config.js, tsconfig.json, index.html
   │   ├── PROTOCOL.md
   │   ├── schema/descriptor.json      the committed copy of the schema of record
   │   ├── fixtures/                   the committed descriptors
   │   ├── src/                        App.svelte, lib/, components; unit tests beside their modules
   │   ├── e2e/                        the Playwright checks
   │   └── dist/                       the build, ignored
   └── .github/workflows/CI.yml
   ```

   The fixture roster is one file per model the script builds, named after
   its constructor: `aircraft.json` and `descent.json` from two models the
   script builds itself, since the core's examples dropped them, and
   `flight_modes.json` and `flight_modes_deployment.json` from the
   examples' `flight_modes` deployed, since `descriptor` already renders a
   `Deployment` and the timing tab needs one. `synthetic.jl` widens "the
   repo's own synthetic model" of the earlier records to a family, each a
   function and each written as one fixture: the large model the spike
   measured, 150 components in ten nested assemblies, and the small models
   the front end needs and the examples do not give, a keyed container and
   a name-transparent one for the region grouping, a primitive root, a
   face of every kind marker for the wire styles, an `Absolute` anchor
   with keyed rates for the rate colors, a model with an algebraic cycle
   for `failure_cycle.json`, and one that fails the structure step for
   `failure_structure.json`, which draws the list alone. Four more join
   them: `library.json`, one instance of every shipped component for the
   icons and the legend's forms, and three for the overlay, each ported
   from the core's suite, `failure_nested.json` with the cycle closed one
   level down, `failure_probe.json` with a probe throw beside an
   `EmptyFaceSelection` warning, and `warning.json` with that warning
   alone. The rest of the roster, the deployments and the models for the
   cases that need the writer, is `deployment_overlay.md` answer 16's.
   These cover what the drawing distinguishes; the
   core's suite covers what the format does. The schema copy, the fixtures
   and the lock file are committed, so the frontend builds and tests with
   no Julia; `dist/`, `node_modules/`, the generated types and the
   workspace manifest are ignored. `Artifacts.toml` is committed from the
   start, since the artifact macro refuses to load a package without one,
   and names no bundle until the release workflow writes the entry; until
   then the server finds no bundle and its error names the `bundle_dir`
   preference. The design records live in this repo under `design/`,
   citing the core's spec by its repo-prefixed path; the repo also carries
   `frontend/PROTOCOL.md` and a README documenting the five `inspect`
   methods, `write_descriptor` and the three preferences, with no
   Documenter site in stage 1, the help page inside the bundle being the
   user manual.
   *Amended 2026-10-30 (increment 9): the README was to document four
   `inspect` methods, before `live_session.md` answer 1's `ExceptionStack`
   form. Amended 2026-11-03 (increments 6 and 7, `roadmap.md`): the roster
   stopped at eleven, before `library` and the four overlay models.
   Amended 2026-11-04 (the records' move,
   `design/increments/20261104_design_move/notes.md`): the records stayed
   in the core repo under `design/inspector/`, where they cite the spec.
   Amended 2026-12-02 (the pin bump to `8f25b20`, its rulings 1 to 3 in
   `increments/20261202_pin_8f25b20/`): the examples gave four
   constructors, `aircraft`, `descent`, `closed_loop` and `trimmed`; the
   roster held `closed_loop.json` and `closed_loop_deployment.json` from
   the examples' closed loop deployed, and `failure_dead.json` with a dead
   hop, sixteen in all; and the answer did not say where the fixtures
   that joined later are recorded.*
   *Rejected:* the synthetic models under `test/`, shared by include from
   the script, which ties the package suite to a file that exists for the
   fixtures; a `docs/` folder for two functions and three preferences.

4. **The TypeScript types are generated from the schema copy, by
   `json-schema-to-typescript`.** TypeScript is JavaScript with type
   annotations a checker reads before the code runs; the browser never
   sees them. A type there describes the shape of a JSON object, the way a
   struct declaration describes a value, and a union discriminated by a
   field is what the checker narrows on: inside `if (node.class ===
   "primitive")` a `Node` is a `PrimitiveNode` and `node.tier` is allowed,
   outside it is an error. The frontend is full of such branches, on
   `class`, on a marker's `kind`, on the envelope's `kind`. Writing the
   thirty declarations by hand would make them a second statement of the
   format with nothing stopping drift: a field renamed in the core, the copy
   updated, the hand-written type still naming the old field, the checker
   approving code that reads a field no descriptor carries. A generator
   is a program that writes the declarations from the schema, mechanically,
   as Documenter writes HTML from docstrings. `json-schema-to-typescript`
   is the common one for draft 7: `$ref` definitions become exported named
   types keeping the schema's names, `PrimitiveNode`, `KindMarker`, `Wire`;
   `oneOf` becomes a union, `allOf` an intersection, `const` and `enum`
   literal types; the branch idiom that repeats the identity's fields as
   `true` so that `additionalProperties: false` admits them becomes
   `unknown` and intersects with the identity's `string` to `string`; the
   `not` clauses are ignored, correctly, since they constrain validity and
   not shape. It runs as `npm run types` over `frontend/schema/descriptor.json`
   into `src/lib/descriptor.d.ts`, ignored and regenerated by `pre` hooks
   on `dev`, `check`, `build` and `test`, so the types can never lag the
   copy: a pin bump that renames a field turns every use of the old name
   red at the next check. The generated types are the compile-time half of
   the contract, what `svelte-check` holds the code to; the runtime half is
   ajv validating every committed fixture against the committed copy in the
   test run (answer 5). The page validates nothing at runtime, as
   `workspace.md`'s answer 10 settled. The spike's note on discriminating
   `Node` with `if`/`then`/`else` for quieter ajv errors is independent of
   this: the generator ignores `if` either way, and the generated fixtures
   end the hand transcription the noise reached.
   *Amended 2026-11-16 (the pin to the core's `6afd6fb`, its `c894949`): the
   example's class value was `"leaf"` and its type `LeafNode`.*
   *Why:* the schema stays the one statement of the format and the types
   are derived, never written. *Rejected:* `quicktype`, a multi-language
   tool that renames and restructures; hand-written types; committing the
   generated file, a drift check for a file that costs nothing to
   regenerate.

5. **Front-end tests: unit tests on the pure modules, browser checks on
   the fixtures, the no-CDN rule enforced.** The pure modules, the parent
   rule, the resolution of every face to its terminal producer, the face
   routes, the feedthrough edges, the function that turns one level into
   ELK's graph, the loader's header check, take a descriptor and return
   data, and are tested as the core is: load a fixture, call, compare. The
   runner is Vitest, the frontend's counterpart of `Test` plus
   `runtests.jl`, run by `npm test`, each test file beside its module,
   `routes.test.ts` beside `routes.ts`. These pin the schema's rules on the
   client side: the consumer endpoint unique within a level, a root
   input's producer the empty path, a face name matched against the list
   and never parsed. What the page does, draw, open, select, show, react
   to a key, is checked by running it: Playwright, the tool the spike
   used, starts a headless Chrome, loads the built bundle and lets a script
   click, press keys and read the screen. The checks live in
   `frontend/e2e/`, one file per concern, each loading a fixture through
   the dropped-file path: every fixture draws with its expected block and
   wire counts; an assembly opens by double-click and by Enter and the
   breadcrumb follows; selection fills the detail pane; a face route
   lights the right wires across two levels; the keyboard table of
   `workspace.md`'s answer 11, key by key; the header check refuses a
   major 2 file in words; the hosted-copy path, where the handshake fails
   and the page stays usable with no indicator. Each check saves a
   screenshot, which CI keeps as a downloadable job output, so the result
   of a change is looked at without a local build, answer 11's third
   check made cheap. One check records every network request the page
   makes while loading, dropping a fixture and opening the help page, and
   asserts each address is the page's own origin, so the privacy statement
   rests on a test. A second pins the one file the page fetches of its
   own accord, an example's (`workspace.md` answer 10): a name that could
   leave the page's folder makes none. Before the unit tests, ajv, JSONSchema.jl's
   counterpart in JavaScript, validates every committed fixture against
   the committed schema copy. The live session end to end has a check of
   its own, `npm run live` over `frontend/live/`, kept apart from `e2e/`
   so that `npm run e2e` needs no Julia. Its spec starts `inspect`'s own
   server over the built bundle and checks five things: the page loads
   with no failed request and no console error, the handshake succeeds, a
   first push draws, a second replaces it, and a named channel reaches its
   tab and leaves `/` alone. Open-in-editor and reconnection stay manual,
   and the Julia suite covers each with an HTTP client playing the page.
   *Amended 2026-11-30 (increment 11, ruling 3): the live session end to
   end stayed manual, checked by looking before a release. Amended
   2026-11-30 (the example link): the page fetched no file of its own
   accord, and one check covered every request.*
   *Rejected:* pixel-by-pixel screenshot comparison, which goes red on
   every font tweak and gets ignored; testing through Vite's dev server
   instead of the built bundle, which lets a build-only problem such as
   the spike's lazy-CSS trap through; automating the live session, which
   needs Julia, Node and a browser in one job for paths both suites cover
   from their side.

6. **CI: one workflow, six jobs, the release gated by the four checks.**
   GitHub Actions calls a file handed between jobs an artifact too; here
   "artifact" keeps Pkg's sense and those files are job outputs. The core
   splits its CI into four files because its jobs are independent; the
   inspector's release may run only after every check passed, which
   `needs` expresses inside one file, so there is one `CI.yml`:

   ```yaml
   on:
     push: {branches: [master]}
     pull_request:
     workflow_dispatch:
   jobs:
     julia:      # the package suite, no browser and no bundle
       strategy: {matrix: {os: [ubuntu-latest, windows-latest]}}
       steps: checkout, setup-julia 1.13, julia-actions/cache,
              instantiate from the root, run test/runtests.jl
     fixtures:   # the drift check
       steps: checkout, setup-julia, cache,
              instantiate from the root, run scripts/fixtures.jl,
              git status --porcelain -- frontend/fixtures frontend/schema
              must print nothing
     frontend:   # everything of answer 5 but the live check
       steps: checkout, setup-node with npm cache, npm ci,
              npm run check, npm test, npm run build,
              playwright install chromium firefox, npm run e2e in each,
              upload screenshots, dist/ and the README's images as job outputs
     live:       # the real-server check over frontend's dist/
       needs: frontend
       steps: checkout, setup-julia, cache, instantiate from the root,
              npm ci, playwright install, npm run live
     release:
       needs: [julia, fixtures, frontend, live]
       if: github.event_name != 'pull_request'
       steps: the rule, then the release steps or a resume
     pages:
       needs: release
       if: the release published something
       steps: dist/ with the images as img/ and the examples as examples/,
              deployed to Pages
   ```

   `julia` runs the package suite on Ubuntu and Windows, since the server
   has lines per operating system. `fixtures` is the pin made enforceable:
   it instantiates `scripts`, runs the fixture script and asks git whether
   anything under `frontend/fixtures` or `frontend/schema` changed; a
   difference fails the job showing the diff. `frontend` runs on Ubuntu
   only, installs the pinned Node dependencies from the lock file,
   generates the types, runs the checker, the unit tests with the ajv
   validation, builds the bundle and runs the browser checks against that
   build, keeping the screenshots and handing `dist/` on. One spec,
   `readme.spec.ts`, runs under Chromium alone and frames the README's
   images: a smaller viewport, the detail pane hidden, one fixture each.
   It writes them to a folder of their own, never into `dist/`, since the
   bundle being served is the one the release packs. The job hands them
   on beside it. `live` runs the real-server check of answer 5 over that
   `dist/`. `release` runs on every event but a pull request and starts
   with the rule: read the version from `Project.toml`, and release when
   the tag `v<version>` is absent, the run's ref is master and its commit
   is master's tip. A run whose commit is no longer the tip, or whose ref
   is another, releases nothing, ends green and says why. A version lower
   than the latest plain `vX.Y.Z` tag fails the run. When the tag exists
   and its commit's parent is the run's commit, the run resumes: it
   publishes the draft if it is one still, deploys Pages if `release`
   holds that tag, and packs and pushes nothing. Any other run finds the
   version tagged and stops; that is every ordinary push. A bump opens
   the gap between the version claimed and the versions tagged, and the
   gap is the signal. A failed run before the push is retried by
   re-running the job, which deletes the draft it finds; a forgotten bump
   does nothing. The release takes the
   bundle the `frontend` job built, so the released bytes are the tested
   bytes, and runs `scripts/release.jl` over Pkg's own functions:

   ```julia
   using Pkg.Artifacts
   dist, version, repo = ARGS
   url = "https://github.com/$repo/releases/download/v$version/bundle.tar.gz"
   tree = create_artifact(dir -> cp(dist, dir; force = true))   # the tree hash
   sha = archive_artifact(tree, "bundle.tar.gz")                 # the tarball and its SHA-256
   bind_artifact!("Artifacts.toml", "bundle", tree; download_info = [(url, sha)], force = true)
   ```

   Then it follows answer 1's order: the tarball to a draft Release, the
   commit of `Artifacts.toml`, one atomic push of master, `release` and
   the tag, the draft published. Its last step adds the package at the new
   tag in an empty environment and compares the `index.html` it serves
   with `dist/`'s; it runs after the release is public and cannot gate
   it. `pages` then deploys `dist/` to Pages with GitHub's own Pages
   actions, the images in an `img/` folder beside the page. An
   `examples/` folder beside them holds seven fixtures under their own
   names, `autopilot_deployment.json`, `failure_cycle.json`,
   `approach_deployment.json`, `flight_modes_deployment.json`,
   `longitudinal_deployment.json`, `pitch_hold_deployment.json` and
   `piloted_deployment.json`, taken from the run's commit. The hosted
   page opens each by its link, `?example=autopilot_deployment`
   (`workspace.md` answer 10), so a link's name is the label the page
   shows. One example departs from it. `longitudinal_deployment`'s file
   carries the name `Longitudinal`, the label the page gives a reader's own
   `inspect(deployment)` of that model, which has no name. Its root is a
   primitive, whose one block draws the model's label, so the image shows
   what the reader's own tab shows. The README's three images,
   `hero.png`, `cascade.png` and `diagnostics.png`, link the first two,
   the second at `#level=cascade`, and a line below them links the next
   two. The tutorial's images are `longitudinal.png`, `pitch_hold.png`,
   `cascade.png`, `piloted.png`, `approach.png` and `flight_modes.png`,
   for chapters 1, 4, 5, 6, 7 and 9, each drawn from its chapter's
   example, `cascade.png` at its level and the others at the root. The page and the examples deploy together, so an
   example's format is always the page's, and a link in the README
   reaches a page that reads it only from the release that carries both.
   The core's tutorial cites the hosted files too. Each release hosts the
   chapter-end model of every tutorial chapter that shows the inspector,
   chapters 1, 4, 5, 6, 7 and 9, as one example and one image each. A
   tutorial page embeds the image as the face of a link to the example, so
   neither name changes once the tutorial cites it. The examples and the
   images come from one run at one pin, so an image is as fresh as its
   example, and both lag the tutorial until the next pin bump.
   `pages` alone names the `github-pages` environment, which deploys from
   master alone, and it runs even when the last step failed. The README links each by its Pages
   address, `https://e271828e.github.io/RedstoneInspector.jl/img/hero.png`,
   so every release redraws them from the bundle it ships and no image is
   committed. The runner draws them in its own fonts, DejaVu Sans standing
   in for `system-ui`, as a Linux user's page does. A push made with the
   workflow's token never starts another run, so the commit does not re-run
   CI, and the tag now exists, so a later push finds nothing; the one cost
   is that the tagged commit has no run of its own, its parent does, and
   the two differ by one generated file. Pull requests run the four
   check jobs, pushes to master all six, the dispatch is a second way to
   run the same rule, and concurrency follows the core. No coverage job in
   stage 1. One setting is made by hand once: Pages' source set to
   "GitHub Actions". `CONTRIBUTING.md` gives the procedure and the
   recoveries by hand.
   *Amended 2026-11-16 (the README's images): the release deployed `dist/`
   alone, and the README had no images. Amended 2026-11-30 (increment 11,
   rulings 2 and 3, C1, C13, C14, C19 to C23 and C25): four jobs, the
   release on a push alone, by the absent tag alone, with no resume, no
   guard on a lowered version and no last step, and Pages deployed from
   the release job; the sketch named Chromium alone and a types step.
   Amended 2026-11-30 (v0.1.1, the user's ruling): Pages held no example
   descriptor, and the README offered none to drop on the hosted copy.
   Amended 2026-11-30 (the example link, rulings 8 and 11): the folder
   held the first fixture alone, as `autopilot.json`, which the README
   offered to save and drop. Amended 2026-12-05 (the user's ruling): the
   folder held `autopilot_deployment.json` and `failure_cycle.json`
   alone. Amended 2026-12-10 (the user's ruling, in the core's tutorial
   review): the examples and the images answered to the README alone.
   Amended 2026-12-10 (the pin to `d53fb02`, its notes): the folder held
   four fixtures, and `img/` the README's three images alone. Amended
   2026-12-10 (the user's ruling): every example's label was its link's
   name, `longitudinal_deployment`'s included.*
   *Rejected:* a link to the fixture at master, which a pin bump can move
   past the hosted page's format before the next release; a link at the
   tag, which makes the README state the version; a release workflow
   triggered by the tag, answer 1's circularity; building the bundle again
   in the release job, which could differ from the tested one; browser
   checks on Windows, doubling the slowest job for a page that runs in
   Chrome either way; committing the README's images, binaries in history
   at every redraw and a step to remember; comparing them pixel by pixel
   against committed copies, answer 5's rejection; a bot committing them
   on each push; a font installed on the runner for the capture, showing
   one no user's page has.

7. **The hosted address, and the five facts it fixes.** The hosted copy
   lives at `https://e271828e.github.io/RedstoneInspector.jl/`, the live
   page at `http://localhost:8601/`, and one build serves both.
   - *The base path.* A built `index.html` refers to its script and
     stylesheet by path, absolute by default, `/assets/index-a1b2c3.js`,
     which on Pages resolves one directory too high and loads blank. One
     line in `vite.config.ts`, `base: "./"`, makes every reference
     relative to the page. The socket address follows: the page builds it
     from its own location, `ws://localhost:8601/ws` when live and a
     failing address on Pages, which is how the page learns it is hosted.
   - *The second Vimium pattern.* The help page's keyboard section names
     both exclusions, `http://localhost:8601/*`, which the server also
     prints, and `https://e271828e.github.io/RedstoneInspector.jl/*`, a
     constant written into the bundle at build time.
   - *The docstring links.* The core's docstrings use two `@ref` forms,
     986 and 676 uses over `src/` with two strays. `[component](@ref
     g-component)` is a glossary link, and the docs site's glossary page
     gives every entry that id, so it becomes `<docs>/glossary/#g-component`.
     ``[`init!`](@ref)`` is a bare name, and Documenter anchors each
     docstring on the API page by its qualified binding, `Redstone.x_init`,
     `Redstone.Library.Junction`. The core's writer adds that binding as
     the link's target where the name resolves to an exported one, and a
     link whose target stands under `Redstone.` becomes
     `<docs>/api/#<target>`, in any type's docstring. Until the core's
     export audit the writer adds no target to the core's own links, so
     until then a bare link in the docstring of a type under `Redstone.`
     joins to that type's module. Every other link renders as its text,
     and a glossary link is drawn
     only in the docstring of a type under `Redstone.`
     (`deployment_overlay.md` answer 15). `<docs>` is one constant in the
     bundle, `https://e271828e.github.io/Redstone.jl/dev/` until the core's
     first release and `stable/` after.
   - *The Markdown renderer.* `marked`, small and common, bundled like
     everything else, with the link rule above plugged in as one function.
     Raw HTML inside a docstring is shown as text and never inserted into
     the page, since a dropped file is untrusted input and the live page
     holds a socket.
   - *The schema's `$id`.* A URL that names the schema; ours has only
     local references, so it is identity alone. The core's docs site
     serves it: `make.jl` copies `src/descriptor.json` into the docs build
     as it copies the README, so the schema of record stands at
     `https://e271828e.github.io/Redstone.jl/stable/descriptor.json`, and
     Documenter's versioned folders give every release's schema a
     permanent address, `v0.2/descriptor.json`. This amends
     `descriptor_design.md`'s pending note, which expected the inspector's
     Pages: answer 14 keeps one home for the schema, and the inspector's
     copy is a pinned snapshot that lags the record between bumps, so an
     identity pointing at it would name the wrong file half the time.
   *Amended 2026-11-16 (the pin to the core's `6afd6fb`, D-453): the API
   anchor's example was `Redstone.Blocks.Junction`. Amended 2026-11-20
   (`deployment_overlay.md` answer 15): a bare name took the module of
   the row its docstring belongs to, which left a link from `Library`
   into `Redstone` dead, and a docstring on a type outside `Redstone`
   drew no link. Amended 2026-11-23 (`deployment_overlay.md` answer 15,
   the record at the new pin, the user away): every bare link was to
   render as its text at once, which at the pin is every bare link of
   the core's, the writer's pass rewriting none until the core exports
   names.*
   *Rejected:* two builds, one per address, the second bundle
   `live_session.md`'s answer 5 refused; linking a bare `@ref` to the API
   page without an anchor, a link turned into a search; a `$id` carrying
   the format version, since the file states its version inside and the
   docs folders keep the history.

8. **The version in one place, and the checklist.** `Project.toml` states
   the version and nothing else does. The release job reads it through the
   tag-absent rule; the bundle reads it at build time, `vite.config.ts`
   reading `../Project.toml` and baking it into the page, so the help
   page's about section names the inspector it is, while `package.json`'s
   required version field stays `0.0.0`, never read; the server reads it
   through `pkgversion`. The about section's format version comes from the
   schema copy the same way, the major being a constant in it, so the
   major the page greets with and refuses on is never a hand-kept
   constant. One release is three lines: make sure the pin is where you
   want it, bumping it on its own commit first if the core moved, and look
   at the latest run's screenshots and at the live session once; bump
   `version` in `Project.toml` and push; once green, open every hosted
   example link in Chrome and in Firefox, reloading each a few times past
   the cache, then drop a fixture on the hosted page.
   `CONTRIBUTING.md` holds the three lines. Before the core registers this is already a
   complete release, a user adding the inspector by URL at the `release`
   branch or at the tag, and Pkg fetching the bundle the tag's
   `Artifacts.toml` names. After the core
   registers, the third line gains the registration comment on the commit
   the workflow tagged, which holds the new `Artifacts.toml`, never on the
   bump commit, and the root `[compat]` moves with the pin whenever a bump
   crosses a Redstone minor. "One tag for the package and the bundle"
   then holds by construction: the tag names one commit, whose
   `Artifacts.toml` names one tarball by hash, which sits on the release
   of that tag, and whose page shows that version string.
   *Amended 2026-11-30 (increment 11, ruling 7 and the registration's
   note in `pending.md`): the install line named the tag, and the
   registration comment went on the bump commit. Amended 2026-11-30 (the
   example link, ruling 10): the third line opened the hosted page and
   dropped a fixture, no link opened. Amended 2026-11-30 (the example
   link, ruling 14): the line named no browser and no reload, and
   Firefox's delay on a refused socket shows only in Firefox, after a few
   loads. Amended 2026-12-05 (the user's ruling): the README had three
   example links. Amended 2026-12-10 (the user's ruling): the line named
   the README's five example links, which leave out the three examples
   hosted for the tutorial alone.*
   *Rejected:* a version in `package.json` kept in step by hand; a
   changelog file in stage 1, the release notes being the commits between
   tags, which GitHub drafts.

## Design axes

This session closed axis 7 and with it stage 1's design; what it
handed on has landed or stands in `roadmap.md`'s staging.

## Glossary

Terms are defined in `glossary.md`.
