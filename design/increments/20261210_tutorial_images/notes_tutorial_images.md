# The tutorial's images after the user's look, notes

The user looked at the images v0.1.7 hosts on 2026-12-10 and gave seven
rulings. This increment carries them out. The user then looked at the six
images redrawn in the probe's wide font below and approved them all, on
2026-12-10, and v0.1.8 released them the same day.

## The rulings

All seven are the user's own, of 2026-12-10.

1. **`longitudinal.png` folds the tree.** The detail pane stays open at
   480 px. The tree holds one row there, so folding it loses nothing and
   gives the diagram 256 px more, 692 in place of 436. In CI's fonts
   v0.1.7's image cut the title above the diagram and wrapped two drawer
   tabs.
2. **Chapter 1's example is labelled `Longitudinal`.** Its file name, its
   address and its image's name stay; only the envelope's `name` changes.
   The page gives a reader's own unnamed `inspect(deployment)` that
   label, and a primitive root draws the model's label on its one block,
   so the image shows what the reader's own tab shows. The other examples
   keep their names as labels. `build_release.md` answer 6 records the
   exception.
3. **`approach_deployment` moves to chapter 7's deployment**,
   `Δt_frame = 1//400, Δt_base = 1//200`. `deployment_overlay.md` answer
   16's roster follows.
4. **The release checklist names no count.** `CONTRIBUTING.md`'s step 3
   and `build_release.md` answer 8 say every hosted example link.
5. **The trim baseline finding is retired with no change.** Recorded
   where the finding is, finding 2 of
   `../20261210_pin_d53fb02/notes_pin_d53fb02.md`.
6. **`approach.png` is drawn in tier colors**, so that its one-line
   legend does not show. This supersedes ruling 5 of the same notes for
   this one image. Ruled after the first five, while they were being
   made.
7. **`flight_modes.png` folds the tree too**, so that its face names show
   in CI's fonts; the detail pane stays folded. Ruled after the first
   six, on the observation that v0.1.7's image shows none. With the tree
   open the fit's scale is 0.691 in the probe's fonts below and 0.702 in
   a Mac's, either side of the 0.7 under which the page drops face names,
   so a Mac's capture never showed the fault.

## What each ruling reached

- **Ruling 1.** `readme.spec.ts`: an image that opens the detail pane
  folds the tree. Every capture now also checks the two flaws, that the
  level's path is whole and that no drawer tab wraps. So CI's own run
  turns red before a release if its fonts bring either back, on any of
  the eight images.
- **Ruling 2.** The fixture script, the fixture's one line, and
  `loader.test.ts`, whose check on every fixture assumed a label equal to
  the file's name. `longitudinal_deployment` leaves it for a test of its
  own, which also pins that the label is the one the page gives the same
  file with no name. `longitudinal.png`'s test pins the block's first line.
- **Ruling 3.** The fixture's diff is two lines, the denominators of
  `dt_frame` and `h_max`, the second following the first since the
  deployment gives no `h_max`. **No pinned value changed**, so none was
  renewed. `probes/approach.py`, `drawrows.mjs`
  (`../20261129_inline_copies/probes/`) and `clocks.py`
  (`../20261204_pin_956242b/probes/`) each reproduce the pins on the old
  fixture and give the same on the new: the draw table's nine rows, the
  one event over one primitive, the head's `firing_budget=4`,
  `localization_tol=1e-6 × Δt_frame` and `localization_budget=8`, and
  `vehicle`'s three clocks. The tolerance is pinned as a multiple of
  `Δt_frame`, so the frame does not show in it.
- **The frame equal to the base tick.** No check pinned it on
  `approach_deployment`. `library_deployment` carries it in
  `timing.test.ts` and `timing.spec.ts`, whose caption reads "1 frame in
  one base tick", and `events_deployment` has it too. Nothing moved.
- **Ruling 6.** `readme.spec.ts`, whose captures now also check that a
  legend shows in rate mode and none in tier mode, and the map's
  paragraph. No legend shows on `approach.png`. The `3 clocks` pill
  leaves the vehicle with the rate colors; the `1 event` pill stays.
- **Ruling 7.** `readme.spec.ts`, whose images now name the panes they
  fold, and the map's paragraph. The fit's scale rises to 0.889 in the
  probe's fonts and 0.888 in a Mac's. The image's test checks that the
  level is drawn at `full`, with its face names. The tree left open turns
  that check red in the probe's fonts and leaves it green in a Mac's.
  Next nearest the floor is `piloted.png`, at 0.735 in the probe's fonts.

## CI's fonts, imitated

A Mac's capture never showed ruling 1's flaws. `probes/wide_font.mjs`
copies a built page with `system-ui` and `ui-monospace` replaced by the
font files it is given, DejaVu Sans, its bold and DejaVu Sans Mono, and
installs none. `probes/wide_font.config.ts` runs `readme.spec.ts` over
that copy.

- **The probe reproduces CI.** On v0.1.7's page and spec it drew both
  flaws as the hosted image has them, the title cut at
  `longitudinal_deployr` and the same two tabs on two lines, with the
  blocks and panes in the same places. The two images still differ in
  the text's rasterization and in a pixel or two of its height.
- **The new images are clean in it.** All eight captures pass, the new
  checks included, and `longitudinal.png`, `approach.png`, `piloted.png`
  and `flight_modes.png` were read by eye.
- **The checks go red.** In the probe's fonts, the tree left open fails
  the check on the tabs, at 28 px where one line stays under 20. The old
  label with it fails the check on the path, cut by 33 px. Both pass in
  the Mac's fonts, which is why they went unseen.

The release's run confirmed the probe. The new checks passed in the
runner's own fonts, and the hosted images draw as the probe drew them.

## The gate

At `d185abe`, the last commit that is not a record: 942 unit tests;
`npm run check` clean; 886 browser checks passed and 4 skipped over
Chromium and Firefox; 2 checks in `npm run live`; 131 Julia tests. The
fixture script run again changes no byte. The counts are those of the pin
to `d53fb02`.

Ruling 7 came after, at `6659a47`, and touches one browser check and the
map alone: `npm run check` clean, 886 browser checks passed and 4 skipped,
and all eight captures passing in the probe's fonts.

## The release

- The push of `a763708`, the version bump, carried the ten commits
  `f4b6f8d` to `133ccc5`, the first being the records of v0.1.7. Run
  48625978860 went green in every job: the four checks, the release,
  whose last step found the installed bundle serving `dist/index.html`,
  and Pages.
- v0.1.8 released: the tag and `release` at the bot's `5571375`, which
  binds the bundle in `Artifacts.toml`; the Release published with
  `bundle.tar.gz`.
- The hosted page, by `probes/hosted.spec.ts` in Chromium and Firefox,
  22 of 22: the eight example links each loaded and reloaded three times
  in a fresh context, drawn at their level under their label with no page
  error and no outcome text; the eight images under `img/` answering 200
  as PNGs; the about section reading 0.1.8 and major 4; a dropped
  `flight_modes` listing 11 primitives in the order's first group; the
  hosted `approach_deployment` at a frame of `1/400 s`.
- The six hosted tutorial images, looked at by eye. `longitudinal.png`
  has its title whole, its tabs on one line, its tree folded and the
  label `Longitudinal`; `approach.png` is in tier colors with no legend;
  `flight_modes.png` has its tree folded and its face names drawn.
  `pitch_hold.png`, `piloted.png` and `cascade.png` are byte for byte
  v0.1.7's, as are the README's `hero.png` and `diagnostics.png`.
