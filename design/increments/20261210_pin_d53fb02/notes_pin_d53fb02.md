# The pin to the core's `d53fb02` and the tutorial's models, notes

The pin moves from the core's `ecc8e52` to
`d53fb02da4c03d0c8a2c755c8f8824ef69b31b88`, the core's GitHub master on
2026-12-10, 101 commits on. The core's local checkout stood three
docs-only commits ahead, unpushed, and the pin leaves them out. The
increment is `pending.md`'s bullet "The tutorial's models, hosted": the
pin bump, three more hosted examples, an image for each of the five
tutorial models that had none, and v0.1.7.

A coordinating session ran it on 2026-12-10 while the user was away, by
the user's leave. The names, levels and color modes the bullet left to
rule with the user were ruled here, under rulings 1 to 6. None is a
contract until the core's tutorial cites it, and the user looks at the
images after the release.

## What the core changed that reaches the page

- **The discrete controllers publish `saturated` from stage 2** (the
  core's `5acb3040`, no log entry). `DiscretePID` and
  `DiscreteLQRTracker` compute the code in `y_feedthrough` and no longer
  keep it in a store. Each such controller leaves the order tab's first
  group and keeps its place in the second, its ports now `u, u_raw,
  saturated`. `flight_modes` goes from 16 primitives with a stage 1 port
  to 11, none of them in both groups; `library` from 25 to 23. The second
  group's numbering, the order badges and the feedthrough edges are
  unchanged.
- **The `saturation` inputs' marks now hold back two edges.**
  `cascade/h_ctl/saturation` and `cascade/θ_ctl/saturation` are fed by
  `θ_ctl/saturated` and `q_ctl/saturated`, now stage 2 ports, so 13 of
  `flight_modes`' 16 marked faces are fed at stage 2, where 11 were. The
  marks keep both out of the edges, and the core's own `_feedthrough`
  gives the same edges as before on every model the fixture script
  builds.
- **The schema copy** changes one description, the opaque row for a
  `Real` that is not isbits (D-513). No fixture holds such a `Real`.
- **The library's split** into `src/library/` moves every library
  location to its group's file. No check pins a file name.
- **Two new bare links**, to `UnitDelay` in the `DiscretePID` and
  `DiscreteLQRTracker` docstrings. Both resolve under
  `Redstone.Library`, so `library` sends 8 of its now 107 bare links to
  a dead anchor, as before.
- **Locations and line numbers** moved in every fixture. Nothing else
  changed in the 26 committed fixtures, by a leafwise diff.

The schema's format stays 4.0, the page's code is unchanged, and the
fixture script needed nothing to follow the pin.

## Rulings

1. **The examples' names follow `<constructor>_deployment`**:
   `longitudinal_deployment` for chapter 1's `Longitudinal()`,
   `pitch_hold_deployment` for chapter 4's `pitch_hold(discrete = true)`
   and `piloted_deployment` for chapter 6's `piloted(solution)`. Each is
   the label the page shows. On chapter 1's model, a primitive root,
   the block's first line reads `longitudinal_deployment` too. A name
   for the discrete variant alone, `discrete_pitch_hold_deployment`, was
   passed over, since chapter 4 ends on that variant and the
   constructor is the one name the reader types. *The label of
   `longitudinal_deployment` alone superseded by the user's ruling of
   2026-12-10, `Longitudinal` (`../20261210_tutorial_images/`, ruling
   2).*
2. **Each deployment is its chapter's**: `Δt_frame = 1//100` for
   chapter 1; `Δt_frame = 1//200` with no `Δt_base` for chapter 4, the
   base tick derived; `Δt_frame = 1//400, Δt_base = 1//200` for chapter
   6, its `solution` the trim the script already runs.
3. **The images take the model's constructor's name**:
   `longitudinal.png`, `pitch_hold.png`, `piloted.png`, `approach.png`
   and `flight_modes.png`. Chapter 5's stays `cascade.png`, which its
   page already embeds. A name per chapter number was passed over, since
   the tutorial's chapters may be renumbered and the model may not.
4. **Each new image is drawn at the model's root**, as the defaults said.
   `approach.png`'s root shows the vehicle closed with its `3 clocks`
   pill, so its legend holds one line, `continuous`; its subject, the
   gear, its event and the stop, stands at the root.
5. **Rate colors where the model has more than one rate, tier colors
   otherwise**: tier for `longitudinal.png`, one continuous primitive,
   whose rate legend would hold one line; rate for the other four,
   `pitch_hold.png` showing the continuous plant beside one discrete
   rate of `1/50 s`. *Superseded for `approach.png` by the user's ruling
   of 2026-12-10, tier colors (`../20261210_tutorial_images/`, ruling
   6).*
6. **Chapter 1's image keeps the detail pane open, at 480 px.** The model
   is one block, and what chapter 1 builds is its parameters and faces,
   which the pane shows with nothing selected, the root being the open
   level. At the default 360 px, and at 440, the pane is under its
   420 px container query and stacks each parameter's name over its
   value, which ran the faces off the image; at 480 both tables set in
   columns and fit. The tree stays open, so the reader meets the whole
   frame in the chapter that introduces it. The capture asserts the pane
   open on the root, kind `primitive`, with its parameters section open.
7. **The checks pinned on the old model take their new values from the
   earlier oracles**, each first rerun on the old fixtures to reproduce
   the old pins: `20261204_pin_956242b/probes/stage2.py` for the groups,
   `marked_feeds.py` for the marked faces, `refs.py` for the links,
   `core_edges.jl` for the core's edges, and
   `20261129_inline_copies/probes/drawrows.mjs` for the draw table, which
   gave the three new fixtures' rows too.
8. **"A row in both groups" moves to `primitive`**, its root the one
   component left in both groups across the fixtures. The unit test
   already pinned it there. The browser check gains a test on
   `primitive`, the root's row in each group with that group's port
   alone. The checks on `h_ctl` now pin its move: no first-group row,
   position 9 with `u, u_raw, saturated`. The first group's title check
   moves to `plant`'s first port; the drag check takes `saturated`, now
   the row's last port.
9. **The tutorial's images are drawn by `readme.spec.ts`**, as the brief
   said, its preferences gaining an optional detail pane width. The
   file's name and the map's heading "The README's images" stay; the map
   lists the five new images.

## Findings and open items

1. **`approach_deployment` is not chapter 7's deployment.** The fixture
   runs at `Δt_frame = 1//200, Δt_base = 1//200`; the tutorial's
   `approach.md` makes `Simulation(approach(solution); Δt_frame = 1//400,
   Δt_base = 1//200)`. Left as it is: the timing tests pin it, and the
   brief asked for the three new examples only. A later pin bump can
   move it to the chapter's frame with its oracles. *Ruled by the user on
   2026-12-10 and done (`../20261210_tutorial_images/`, ruling 3).*
2. **The fixture script trims with `baseline = set(u = (δe = 0.0, δt =
   0.5))`** where the tutorial's chapters trim with `baseline = set()`.
   The two may land on solutions that differ in the last digits of the
   parameters `piloted`, `autopilot`, `approach` and `flight_modes`
   carry. Not compared. *Retired on 2026-12-10 with no change, by the
   user's ruling. Both baselines were run and give the same solution bit
   for bit, `(θ = 0.019930198715528237, δe = 0.025058167737049112, δt =
   0.37233719527321874)`. The core's examples testset asserts for chapter
   2 that the two agree, to `1e-12`.*
3. **The release checklist names the README's five links.** This run
   opened the three new ones too; `CONTRIBUTING.md` and
   `build_release.md` answer 8 still name five. *Ruled by the user on
   2026-12-10 and done (`../20261210_tutorial_images/`, ruling 4).*
4. **`longitudinal.png` in CI's fonts.** The runner's DejaVu Sans is
   wider than a Mac's, and with the tree at 280 px and the pane at 480
   the canvas column is about 440 px wide. The hosted image cuts the
   breadcrumb's label to `longitudinal_deployr`, and the drawer's tabs
   "Root inputs 2" and "Execution order 1" wrap onto two lines; the Mac
   capture shows neither. Folding the tree, which holds one row here,
   would give the column 280 px back. Left for the user's look, since a
   redraw needs a release. *Ruled by the user on 2026-12-10 and done, the
   column gaining 256 px, the folded tree keeping 24
   (`../20261210_tutorial_images/`, rulings 1 and 2).*

## The gate

At `333ef4f`, on a fresh manifest: 942 unit tests, 33 more than at the
pin from the tables over every fixture; `npm run check` clean; 886
browser checks passed and 4 skipped over Chromium and Firefox; 2 checks
in `npm run live`; 131 Julia tests.
The fixture script run again changes no byte. At the pin's commit
`6e1cb25` alone: 909 unit tests, the browser checks of the two changed
specs passing in both browsers, the rest unchanged since a full run at
the pin before the fixes, 131 Julia tests and 2 live checks.

## The release

- The push of `a78f427`, the version bump, carried the two records
  commits `3a7d6d8` and `eef3b4f`, the pin's `6e1cb25` and the examples'
  `333ef4f`. Run 48568870002 went green in every job: the four checks,
  the release, whose last step found the installed bundle serving
  `dist/index.html`, and Pages.
- v0.1.7 released: the tag and `release` at the bot's `6256534`, which
  binds the bundle in `Artifacts.toml`; the Release published with
  `bundle.tar.gz`.
- The hosted page, by `probes/hosted.spec.ts` in Chromium and Firefox,
  20 of 20: the eight example links each loaded and reloaded three times
  in a fresh context, drawn at their level with no page error and no
  outcome text; the eight images under `img/` answering 200 as PNGs; the
  about section reading 0.1.7 and major 4; a dropped `flight_modes`
  listing 11 primitives in the order's first group. Of the hosted
  images only `longitudinal.png` was looked at by eye (finding 4). No
  drawing on the hosted page was looked at by eye.
