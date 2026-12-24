# The descriptor: axes 1 and 2 of the inspector's stage 1

The record of one session, on 2026-10-26, that designed the descriptor's
schema (axis 1) and its core integration (axis 2) together, as the working
order in `initial_design.md` asked. It builds on that record's answers 4 to
7, 13 and 16 to 18 and never restates them; where it amends one, it says so.
Like its parent it is not normative. What it rules for the framework lands in
`spec.md` and `log.md` first, in one docs commit, and the code follows
as an increment.

The scope is version one of the format: what the core tier of the inspector
draws. The session widened it in one place, carrying the `Structure`'s timing
rows now, and kept everything else the working order deferred: the
deployment overlay, state events, the failure descriptor, and stage 2's
extensions.

## Pending questions

Open items live in `pending.md`.

## Answered questions

1. **The envelope: a header and one body.** Every descriptor is one object
   with `format_version`, `redstone_version`, `kind`, an optional `name`,
   and the body under a key named by the kind, `build`, `deployment` or
   `failure`. `format_version` is an object, `{"major": 1, "minor": 0}`,
   and `redstone_version` a string for information only. `name`, right
   after `kind`, labels the model; the inspector package writes it and
   `descriptor` never does.
   ```json
   {"format_version": {"major": 1, "minor": 0}, "redstone_version": "0.3.1",
    "kind": "deployment", "deployment": {"build": {…}}}
   ```
   *Amended 2026-10-27 (`visual_grammar.md` answer 10, commit 86ff8cc): the
   envelope had no `name`. Amended 2026-10-28 (`failure_descriptor.md`
   answer 1): the `failure` kind was still to come.*
   *Why:* a deployment descriptor embeds its build descriptor whole and a
   failure descriptor embeds a `Structure` projection, so the embedded thing
   is a body, the same object whether it stands alone or nested, and one
   schema definition serves both places. A flat, kind-tagged object would
   give the embedded build either a second version stamp or no header. The
   version as an object follows answer 16's reasoning for the kind marker: a
   reader compares integers and parses nothing. *Rejected:* three unrelated
   schemas, which give up the shared version check the bridge will rely on.
2. **The build body mirrors the artifact.** A `structure` section projects
   the `Structure`, an `outputs` section projects `Outputs`, `warnings`
   holds the `Build`'s own warnings, an empty array when none, and an
   `events` section projects `Events`. The deployment body adds its
   parameters, a `schedule` section and its own warnings, and `structure`
   holds the grid report, derived from the anchors. What the body carries
   is set by the parity rule (`deployment_overlay.md` answers 1 and 4 to
   7). The failure body
   embeds `structure` unchanged when the carrier holds one. Face types and
   kind markers live in `structure`: the declaration reader takes an
   instance and its tier, both held by the `Structure`, so they exist
   after the structure step without the nominal activation. Only the port
   classes come from probing, and they live in `outputs`. This corrects
   `initial_design.md`'s axis 2 note, which had `descriptor` read the
   types from the activation's tables.
   *Amended 2026-10-28 (`failure_descriptor.md` answer 1): the build body
   had no `warnings`. Amended 2026-11-20 (`deployment_overlay.md` answers
   1 and 4 to 7): `events` and the deployment's sections were left to
   later bumps, and no rule set the body's content.*
   *Why:* the boundary falls where the build's own steps fall, so what a
   failure descriptor can carry is what the schema says it carries, with no
   subset rule to maintain. *Rejected:* flat concept sections at the body
   level, with the failure body copying a subset.
3. **Type identity: the qualified base name.** A node's `type` is
   `parentmodule` and `typename` joined, `Redstone.Library.PID`,
   `RedstoneExamples.Longitudinal`, `Main.Aircraft` for a REPL definition.
   It keys the `types` table, labels the diagram by its last segment and
   matches answer 15's icons. Beside it each node carries `signature`, the
   instance's full printed type, untruncated, for the detail pane.
   *Amended 2026-10-27 (`visual_grammar.md` answer 7, commit 86ff8cc): the
   alias was a cost accepted as lost. Amended 2026-11-16 (the pin to the
   core's `6afd6fb`, D-453): the library's module was `Redstone.Blocks`.*
   *Why:* the docstring and the declaration methods attach to the
   unparameterized name, so stripping is what makes the lookup work, and a
   heavily parameterized component would otherwise print its parameters on
   the diagram. A bare name would collide across modules. *Cost accepted:* a
   `const` alias such as `SumJunction{V, N}` is a `Junction` to `typename`,
   so the node's `type` says `Redstone.Library.Junction` and carries that
   docstring. The optional node `alias` of answer 4 recovers the name,
   `Redstone.Library.SumJunction`, by `visual_grammar.md` answer 7's rule,
   and the diagram's label and icon key on it ahead of `type`.
4. **The node entry.** One object per component in walk order, assemblies
   included (answer 17): `path`, `field`, `key`, `class`, `tier`, `type`,
   `alias`, `signature`, `timing`, `rates`, `inputs`, `outputs`, `wires`
   and `parameters`.
   ```json
   {"path": "aircraft/loops/l1", "field": "loops", "key": "l1",
    "class": "primitive", "tier": "continuous",
    "timing": {"anchor": 0, "D": 4, "phi": 1},
    "rates": [{"scope": "", "key": "aircraft", "D": 4, "phi": 1}],
    "type": "Redstone.Library.PID", "signature": "PID{Float64, …}",
    "inputs":  [{"name": "r", "type": "Float64",
                 "kind": {"kind": "float"}, "pinned": false}, …],
    "outputs": [{"name": "u", "type": "Float64",
                 "kind": {"kind": "float"}, "pinned": false}, …],
    "parameters": [{"name": "fixed", "value": "(Kp = 2.0, Ki = 0.5, …)"}]}
   ```
   `field` is the field that contributed the node and `key`, present only
   for a container element, its key within the container, a string even
   when the container is a vector. The three memberships then read: no
   `key` is a component field; a `key` with the segment `field/key` is a
   keyed container; a `key` equal to the segment is a name-transparent one.
   The root has `path` `""` and neither `field` nor `key`. An assembly node
   has `class` `"assembly"`, no `tier`, `timing` or `rates`, name-only
   faces and its `wires` (answer 5); a primitive node has `class`
   `"primitive"`, typed faces, its rate chain under `rates` (answer 9)
   and no `wires`. `alias` is present only when a `const` of the
   type's own module binds a parameterization of it, as answer 3 says.
   Two conventions fixed here for the whole format. *Omission:* a field that
   does not apply is left out, never written as `null`, so presence is the
   test and the schema can require fields per class; an empty collection
   that applies is an empty array. *Face objects on both classes:* an
   assembly's faces are `{"name": …}` objects, not bare strings, so a later
   bump can add fields without a second shape; the schema defines
   `PrimitiveFace` and `AssemblyFace` apart, and `class` says which a node
   uses. A primitive's input face is a `PrimitiveInputFace`: an output
   face's fields and `no_feedthrough`, true when a `NoFeedthrough` mark
   withholds the face from `y_feedthrough` (the core's §8.2 and D-500).
   *Amended 2026-10-27 (`visual_grammar.md` answer 7, commit 86ff8cc): the
   node had no `alias`. Amended 2026-11-16 (the pin to the core's `6afd6fb`,
   its `c894949` and D-453): the class value was `"leaf"`, the face
   `LeafFace` and the library's module `Redstone.Blocks`. Amended
   2026-11-23 (`deployment_overlay.md` answers 5 and 10, the record at
   the new pin, the user away): a primitive node had no `rates`, which
   the core's D-467 added. Amended 2026-11-24 (the pin bump to the core's
   `fcd3660`, the user away): a `timing`'s keys were `m` and `c`, and a
   `Relative` link's `K` (the core's D-478). Amended 2026-12-04 (the pin
   bump to the core's `956242b`, format 3.0, the user away): every
   primitive face was a `PrimitiveFace`, and an input face had no
   `no_feedthrough`.*
   *Why:* `segment` and `membership` were in the first sketch and were
   dropped as derivable: the parent is the longest node path that is a
   proper prefix, which skips a container's non-node path such as
   `aircraft/loops`, and the segment is the remainder. `field` is the one
   fact the path loses: under a transparent container the field name
   appears nowhere in `aircraft/1`, and without it the client could not
   group the elements nor tell that `1` is one.
5. **Wires: full-path endpoints on the assembly node.** Each wire is two
   endpoint objects, producer to consumer, verbatim from the level row:
   ```json
   {"from": {"path": "aircraft/engine", "port": "thrust"},
    "to":   {"path": "aircraft/loops/l1", "port": "y"}}
   ```
   A boundary face is spelled with the level's own path, so an input wire's
   `from` or an output wire's `to` reads `{"path": "aircraft", "port":
   "throttle"}`, and a root input is a producer at path `""`. The order is
   the row's: local wires, then input wires, then output wires, each in
   declaration order, an input entry fanning out being one wire per target.
   The class is not tagged; it reads off which side carries the level's
   path. The wires hang on the assembly node, and no `levels` section
   exists.
   *Why:* a face name may contain a dot (D-418), so level-relative strings
   such as `engine.thrust` would need objects anyway, and the client
   rebuilds full paths for resolution and for stage 2's subscriptions; full
   paths are the canonical addressing answer 4 promised. A separate
   `levels` array would key by the assembly's path and hold nothing else,
   since the children list is the node order. A primitive root is a root
   node with no `wires` key.
6. **The kind marker's rule.** Computed from the declared face type as the
   tier reader yields it at `Float64`, a `NoFeedthrough` entry unwrapped
   first and setting an input face's `no_feedthrough`, then a `Pinned` one
   setting the face's `pinned` flag, by one classification in test order,
   the first tests subsuming the later ones:

   | test on `T` | marker |
   |---|---|
   | `T <: Bool` | `{"kind": "boolean"}` |
   | `T <: Enum`, concrete | `{"kind": "enum", "values": ["NO_STOP", "STOP_REQUESTED"]}` |
   | `T <: Function`, or a concrete type that is not isbits | `{"kind": "refused"}` |
   | `T <: Integer` | `{"kind": "integer"}` |
   | `T <: AbstractFloat` | `{"kind": "float"}` |
   | `T <: Real` | `{"kind": "number"}` |
   | `T <: SArray` with a known shape | `{"kind": "vector", "shape": [3], "element": {…}}` |
   | an isbits tuple with elements | `{"kind": "tuple", "length": 2}` |
   | an isbits `NamedTuple` or struct with fields | `{"kind": "struct", "fields": ["x", "y"]}` |
   | `T` not a concrete type | `{"kind": "abstract"}` |
   | anything else | `{"kind": "refused"}` |

   This amends answer 16's vocabulary: `number` splits into `integer`,
   `float` and the `number` fallback for the other `Real`s, `Rational`, the
   irrationals and user types subtyping `Real` directly; `shape` replaces
   `length` so a static matrix reads `[3, 3]`; `values` carries an enum's
   instance names; `element` recurses. The `struct` row is an isbits
   value, what the leaf walk opens. A parametric field handle such as
   `ISAField` is isbits and reads `struct`. A static array that is no
   `SArray`, a `FieldVector` subtype among them, takes the struct row like
   any struct. `abstract` holds a declaration that is not a concrete type
   and that no earlier row matches: `Any`, an abstract `Enum`, an abstract
   field-handle type such as `AbstractTerrainField`, and an `SArray` whose
   size is a free parameter, such as `SVector{N, Float64} where N`. Such a
   declaration sits on an input entry, and the build gives the cell its
   producer's concrete type. An abstract declaration a row matches, such
   as `AbstractFloat`, takes that row. `refused` holds a function type,
   a concrete type that is not isbits and an isbits type with no leaf. The
   third row takes the first two. `Symbol` and `String` meet it, and
   `BigInt` and `BigFloat` meet it ahead of the numeric rows. The last row
   takes an isbits type with no leaf, such as an empty tuple, a struct
   with no fields or a `Char`. The build refuses each of these as a port
   type, so only a failure descriptor's structure holds a `refused`
   marker. The converse does not hold: the marker describes the declared
   type alone, so a struct with a `Char` field reads `struct` and an
   `AbstractString` entry reads `abstract`, though the build refuses both.
   *Amended 2026-10-26 (D-433): the `struct` row took any `NamedTuple` or
   concrete struct with fields, with no opaque row ahead of it. Amended
   2026-12-04 (the pin bump to the core's `956242b`, its D-507, the user
   away): the `vector` row took every `StaticArray`, and a `FieldVector`
   subtype read `vector`; no entry carried a `NoFeedthrough` mark. Amended
   2026-12-07 (the pin bump to the core's `ecc8e52`, its D-512): a tuple
   took the `struct` row, its `fields` its positions, `"1"`, `"2"`.
   Amended 2026-12-14 (the core's D-518, format 5.0): the table had a
   `symbol` row, joined because a mode signal spelled as a `Symbol` was in
   use, and no `abstract` or `refused` kind. `opaque` held a function
   type, a field handle with bulk data, `String`, `Any` and the abstract
   declarations no row matched, an `SArray` whose size was free or whose
   elements were not isbits, and whatever the struct test rejected. The
   page reads 5.0 since the pin bump to the core's `c200f37`.*
   *Why the marker exists at all:* the type string stays beside it, but a
   client cannot evaluate `Angle <: Real`, reflect `fieldnames(Pose)` or
   call `instances(FlightPhase)`, and printed type names are not stable
   keys, aliases and `Pinned` wrappers among them. The marker is the core
   answering the questions only Julia can answer. *Why per-subtype kinds
   stop at integer and float:* those are the two cuts a widget or a wire
   style acts on; finer ones would restate the type string. *Why two kinds
   where `opaque` was one:* a failure descriptor carries the faces of a
   tree whose types the build refused. With one kind, a refused
   `Vector{Float64}` would read as a declaration with no shape (the core's
   D-518).
7. **Root inputs: a section of primitive faces.** `structure.root_inputs` is
   an array of primitive-face objects, `name`, `type`, `kind` and `pinned`,
   in the artifact's order, typed from `root_types`. A row's `pinned` is
   the fan-out meet's, and the row also holds `pinned_by`, the consumers
   that cause it, each an endpoint (`deployment_overlay.md` answer 14).
   The root node's own
   `inputs` stay name-only like any assembly's, joined by name.
   *Amended 2026-11-23 (`deployment_overlay.md` answer 14, the record at
   the new pin, the user away): the row had no `pinned_by`, and its
   `pinned` was false in every file until the core's D-468.*
   *Why:* §11.3 makes root inputs a concept of their own, the primary data
   and the write surface the bridge's liveness table keys on, and a list
   the bridge and the detail pane read without walking to the root. A
   primitive root duplicates its inputs in both places, a toy case.
   *Rejected:* typing the root node's faces as the one assembly exception.
8. **The `outputs` section mirrors `Outputs`.** `order`, an array of
   primitive paths in execution order, and `components`, one row per
   primitive with its `stage1` and `stage2` port names:
   ```json
   "outputs": {"order": ["aircraft/engine", "aircraft/loops/l1", …],
               "components": [{"path": "aircraft/loops/l1",
                               "stage1": [], "stage2": ["u"]}, …]}
   ```
   Faces carry no stage, and the feedthrough edges `show(::Build)` prints
   are not carried: the client derives them as wires whose terminal
   producer's port is stage 2, into a face not marked `no_feedthrough` of
   a component with a stage 2, from the resolution it already does.
   *Amended 2026-12-04 (the pin bump to the core's `956242b`, format 3.0,
   the user away): no face was marked, and every input of a component
   with a stage 2 fed by a stage-2 port took an edge.*
   *Why:* the port class comes from probing, which the failure descriptor
   never has, so a `stage` field on the primitive face would be present only
   when the build completed, the subset rule answer 2 avoids. Carrying the
   edges would be the redundancy answer 18 rejected for wires.
9. **Timing and the chain.** Each primitive node carries `timing`,
   the anchor it hangs from with its `Dₐ` and `Φₐ` in that anchor's ticks,
   and `structure` carries `anchors` and `scopes`:
   ```json
   "anchors": [{"dt": {"num": 1, "den": 100}, "tau": {"num": 0, "den": 1},
                "scope": "aircraft", "key": "loops"}],
   "scopes":  [{"path": "aircraft", "key": "loops",
                "timing": {"anchor": 1, "D": 1, "phi": 0}}]
   ```
   Anchor 0, the base grid, has no row, as in the artifact. Rationals are
   `{"num", "den"}` objects. The chain came with the deployment overlay.
   Each primitive node carries `rates`, its chain of `sample_times`
   links from the root down. A link holds the declaring `scope` and its
   `key`, with `D` and `phi` for a `Relative` entry or `dt` and `tau`
   for an `Absolute` one. The deployment's side is the `schedule` section
   (`deployment_overlay.md` answer 5).
   *Amended 2026-11-20 (`deployment_overlay.md` answers 3 and 5): the
   anchor's period had the key `T`. Amended 2026-11-23
   (`deployment_overlay.md` answers 5 and 10, the record at the new pin,
   the user away): the chain was not carried. The core's D-467 put it on
   the node, since a client cannot derive it from the timings. Amended
   2026-11-24 (the pin bump to the core's `fcd3660`, the user away): the
   title read "Timing now, the chain later". A timing's keys were `m` and
   `c`, and a `Relative` link's `K` (the core's D-478).*
   *Why:* this widens the working order, which deferred the timing tables,
   because answer 9's core tier colors blocks by rate and a block's rate is
   its timing row. The rows are in the `Structure` the section mirrors, and
   the deployment's side, concrete `Δt`, the schedule and the hyperperiod
   chart, is the overlay the deferral meant. Objects over `"1//100"`
   strings or floats: exact and parse-free.
10. **Instance context: three rules.**
    - *Docstring.* The type's docstring as its Markdown source, one string
      in the `types` row, from the docsystem's entry for the base name;
      absent when the type has none. The writer adds a target to each bare
      `@ref` link whose name resolves to an exported binding and changes
      nothing else (`deployment_overlay.md` answer 15). The client renders
      the Markdown.
    - *Locations.* Julia records no location for a `struct`, so the row
      carries the declaration methods' locations, found by `methods(f,
      Tuple{T})` for each the type defines, in this fixed order: `u_types`,
      `y_types`, `x_init`, `s_init`, `m_init`, `sample_times`,
      `local_wires`, `input_wires`, `output_wires`, `stop_reason`,
      `transparent_container`, with `state_events` joining the list at the
      place the core's §13.9 gives it (`deployment_overlay.md` answer 7).
      Each is `{"function", "file", "line"}`, the
      file as Julia reports it, uncleaned, since the live session's open-in-
      editor wants it absolute and the hosted copy only displays it.
    - *Parameter summary.* Per node, `parameters` lists each inert field, with
      `repr` under `:compact` and `:limit` cut at 80 characters with an
      ellipsis. An assembly's inert fields are those that hold none of its
      children. Every field of a primitive is inert. A `NamedTuple`, or a
      component in a primitive's field, opens into one entry per field,
      named by the dotted path, a nested one in turn. A `PID` lists
      `fixed.Kp` and its other fixed values, and a `Discretized` over a
      transfer function lists `continuous.num`.

    *Amended 2026-11-20 (`deployment_overlay.md` answers 7 and 15): the
    docstring was the source unchanged, and `state_events` was not among
    the located declarations. Amended 2026-12-25 (the core's D-439 and
    D-565): a `NamedTuple` was one entry, a `PID`'s `fixed`, and a field
    holding a component was left out on a primitive too.*
    *Why:* docstrings and locations are per type and summaries per instance,
    which is answer 2's `types` table. The cut exists so a `Constant`
    holding a lookup table never swells the file, and the summary stays
    display text a program never rebuilds values from (answer 5).
11. **`NamedTuple`s and `Vector`s, with named arrays.** `descriptor` returns
    a tree of `NamedTuple`s for objects and `Vector`s for arrays, strings,
    numbers and Booleans, nothing else. Every object has the fixed key set
    the schema names, so a `NamedTuple` fits, and every collection keyed by
    data is an array of objects with a `name` field: the `types` table and
    the parameter summary among them. Key order in the file is the field
    order, which any JSON encoder preserves.
    *Why:* answer 7 wants two descriptors to diff structurally, which needs
    a fixed key order, and `Dict` has none. `OrderedDict` would give it at
    the price of a dependency in a core that keeps its list short on
    purpose. The named-array rule is one JSON Schema prefers anyway, `items`
    and `required` over `additionalProperties` patterns. The compile cost is
    a dozen fixed shapes built once per call at the REPL. The question was
    reopened once and kept, on the dependency alone.
12. **The schema: home, dialect, strictness, test.**
    - *Home.* `src/descriptor.json`, beside the writer, shipped with the
      package, read by the inspector from `pkgdir(Redstone)` with no
      accessor function. A minor bump edits it in place; a major bump, if
      one ever comes, adds a second file beside it.
    - *Dialect.* Draft 7, which JSONSchema.jl and ajv both cover.
    - *Strictness.* The schema describes the writer's exact output:
      `additionalProperties: false` on every object and `required` per
      class. Validation is a contract check at CI time, in the core's suite
      and in the inspector's fixture pipeline against its pinned Redstone,
      never a runtime gate; a reader at runtime checks the major version
      and ignores unknown fields, as answer 7 rules.
    - *Test.* JSON and JSONSchema join `test/Project.toml` only. The suite
      runs `descriptor`, encodes the value to text, parses the text back
      into generic `Dict`s and validates those. The parsed value is the
      test's alone; `descriptor` never sees text.

    *Why:* the writer and the schema must change in the same commit, which
    is where the schema lives. The round trip validates the bytes a client
    reads, so an encoder rendering a `Rational` wrongly or leaking `null`
    against the omission rule fails here, where validating the Julia value
    directly would not catch it. The inspector repo generates its
    TypeScript types from the same file at build time.
13. **Three methods in version one.** `descriptor(build::Build)` returns
    the build envelope, `descriptor(deployment::Deployment)` the
    deployment envelope, whose body holds the `Deployment`'s fields, the
    build's body under `build` among them (`deployment_overlay.md` answer
    4), and `descriptor(err::DiagnosticError)` the failure envelope of
    any carrier, a build's with its structure or a service's with its list
    alone. All three return the value of answer 11, with
    `redstone_version` from `pkgversion`. The core offers no text, no file
    and no `Simulation` method; `write_descriptor` and `inspect` are the
    inspector package's under axis 6, and stage 2's `inspect(sim)` reaches
    the deployment through the simulation. The code is a new
    `src/descriptor.jl` beside `show.jl`, included after the deployment's
    file.
    *Amended 2026-10-28 (`failure_descriptor.md` answer 3): two methods,
    the failure method waiting for its bump. Amended 2026-11-24 (the pin
    bump to the core's `fcd3660`, the user away): the deployment's body
    held `build` alone until the overlay's bump, which the core's D-467
    made.*
    *Why:* the deployment envelope costs one method and exercises the
    embedding and the `kind` tag from the first fixture, and a deployment
    is what a user has in hand.
14. **The spec's home and the ruling.** A new §13.9, "The descriptor: an
    artifact rendered to data", at the end of chapter 13, with one sentence
    in §9.2 beside `show`'s pointing to it. One entry, D-432, in the bundled
    shape of D-406: `descriptor` renders a `Build` or a `Deployment` to data
    under a published, versioned format beside `show`'s rendering to text,
    and a rendering to data is not the accessor D-257 rejects. An accessor
    returns the artifact's internals for a program to navigate, binding the
    fields D-261's artifact rule keeps free; the descriptor returns a
    projection under a contract of its own, whose stability is the format's
    and never the fields'. Bundled: the envelope and the two kinds, the
    additive-minor and breaking-major rule, the schema's home and the
    round-trip test, the `NamedTuple` shape with the named-array rule, the
    kind marker's table, the instance context's three rules, the carrier
    field, and the name provisional. D-257 gets an annotation. The section
    states what each kind carries and the rules; `src/descriptor.json`
    is the shape of record, cited from it, and the spec carries no
    field-by-field prose.
    *Why:* chapter 13 holds the tooling contracts with external clients and
    a new last section disturbs no number; §9.2 defines the artifacts and a
    sentence there is right for the fact that they render to data too.
15. **The carrier change: a third field.** `DiagnosticError` gains
    `structure`, `nothing` everywhere except on a throw past the structure
    step, where it holds the complete `Structure`. One site fills it: the
    build's door, whose one catch rebuilds every carrier leaving it past
    the structure step with the warnings and the structure, a throw from
    an activation requested at build included, so no probe or cycle site
    changes. §13.2 states it as built, and the failure descriptor is its
    first consumer. No raw user exception escapes a probe: D-248 frames
    every user-authored method the build invokes, so a throw arrives
    inside the carrier as a `UserCodeFraming` diagnostic.
    *Amended 2026-10-28 (`failure_descriptor.md`'s preamble and answer 3):
    the field was recorded and unbuilt, the door caught the carrier
    leaving the nominal step alone, and a raw user exception escaping a
    probe was left to the failure bump.*
    *Why:* it follows `warnings`' pattern on the same carrier (D-250) and
    keeps §13.2's one-carrier rule. *Rejected:* a wrapper exception for build
    failures, a second type; a build door returning the structure on
    failure, a second calling convention.
16. **Fixtures.** The core's suite gains `test_descriptor.jl`, running
    `descriptor` on fixture models that together cover every case the
    schema distinguishes, a primitive root, keyed and transparent
    containers, an `Absolute` anchor with keyed rates, a `Pinned` face and
    a face of every kind in answer 6's table, each validated after the
    round trip, with content assertions beside: node order is the walk
    order, every wire endpoint names a node or the level's own path, every
    node type has a `types` row. The inspector's CI generates descriptors
    from the examples package and from a small synthetic model in its own
    repo, commits the JSON so the front end's tests run without Julia, and
    fails when regeneration against the pinned Redstone differs. Axis 4's
    spike runs on a descriptor written by hand against the schema and
    validated with ajv, retired when the generated fixtures land.
    *Why:* the core has no reader to serve, and committed generated files
    there would churn on every structural commit; the inspector repo is the
    one place that reads them, and a pin bump then shows the format's
    changes as a reviewed diff.

## Design axes

This session closed axes 1 and 2; what it handed on has landed or
stands in `roadmap.md`'s staging.

## Glossary

Terms are defined in `glossary.md`.
