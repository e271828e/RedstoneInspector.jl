# The inspector's later stages

Three stages follow the static inspector that `design/spec.md` describes, in
this order. They are the bridge, the live inspector and the cockpit. Nothing here
is built, and nothing here is normative. The spec takes a stage's rules when the
stage lands, and a ruling that touches the framework lands in the core's spec and
log first. The text comes from the sessions of September to December 2026. Check
it against the core before a stage opens. A `D-nnn` is an entry of the core's
log.

## What holds for every stage

- **One client, two sources.** The client is the page. Its sources are the
  descriptor, which is a serialized projection of an immutable artifact, and the
  bridge, which is an ordinary device serving the handle over a socket.
  Everything the client knows comes from one of the two.
- **Each stage is a visible result**, and the next one discards nothing of it.
- **No graphical authoring, and an independent core** (§1.2).
- **The handle-only rule.** The bridge reaches the framework through the device
  handle and nothing else, so what it needs is what every client needs. A
  feature that a front end needs and the handle lacks is added to the handle
  first.
- **The descriptor is the bridge's payload on connect.** So it keeps three
  properties. Components are named by slash path and faces by name. The document
  is complete in itself, as a file or as a message. A later stage can add to it,
  a value type schema for one, by a minor version.
- **Parked.** A Julia GUI built into the core (D-310).
- **Open and not scheduled: the plots view.** It would plot the log after a run,
  with trace scrubbing and the comparison of runs. Makie is the right tool for
  it.

## What stage 1 keeps free for them

- **The outer end of a root input's tag** is a blank space (§3.4). Stage 2 puts
  the claim badge there. It is a glyph for the claiming device with the device's
  name on hover, the inspector's own mark where its widget holds the claim, and
  nothing on an unclaimed input. The claim is a fact of one run, fixed at
  `attach!`, so no descriptor can carry it and it comes over the bridge. Stage 3
  hangs the input's widget from the same end.
- **The root inputs tab** (§5.10) takes a column with the claiming writer in
  stage 2 and the input widgets in stage 3. The detail pane states the claim of a
  selected root input too.
- **The panes know nothing of their position** (§5.1). The cockpit's dock can
  host each as a node and replaces the grid alone.
- **The protocol tells messages apart by their `type`** (§7.5). Stage 2 adds the
  types subscribe, stage, control and history, and binary messages for values. It
  also weighs a token in the address and a version of the protocol, which one
  release for both ends makes needless today (I-087, §7.5).
- **The format can grow by a minor version.** Stage 2 may want the markers of a
  struct's fields and of a tuple's elements, and the value type schema. Stage 3
  may want a descriptor for the core's `StepError`. Stage 4 may want `min` and
  `max` on an integer marker.

## Stage 2: the bridge

An ordinary device that serves the handle over a socket, so that the page stage
1 built can follow a running simulation and, in stage 4, command it.

### Settled

- **An ordinary device.** It subtypes `AbstractDevice`, attaches under a binding
  like any other, and runs its loop on a spawned task. It reads `latest(handle)`
  or waits on the next snapshot, writes through `stage!`, and touches nothing
  else. The handle-only rule is literal.
- **The greedy binding, `should_abort` clear.** It declares `is_input` and
  `is_greedy`, stakes the computed claim over everything unclaimed, and declares
  no `reads`, since its read set changes as clients subscribe. A dropped
  connection is a client reconnecting, not a run ending. The same device
  attaches with explicit claims beside other front ends.
- **Session-level server, per-simulation attach.** The inspector's server and
  tab exist before any simulation and outlive runs and rebuilds. A simulation
  joins the session by one `attach!` of the device, which the roster keeps
  across that simulation's runs, and `inspect(sim)` is the sugar that attaches
  and pushes the deployment descriptor in one call. `gui = true` is withdrawn
  (D-310).
- **What goes over the bridge on connect.** The descriptor, the run-start facts
  (the port-view table with each port's liveness verdict and incumbent, and the
  claim partition) and the format version. The port view and the orphan fact are
  D-270's values, consumed by the device instead of a drawing context. The
  client composes the peek, as below.
- **Newest wins.** Values go at each subscription's rate, coalesced to the
  latest snapshot, the same rule the snapshot already follows. A slow client
  skips frames and never queues.
- **The peek rule crosses the bridge intact.** The client keeps one pending map
  keyed by root-input face, the mirror of the staging cell, and a widget shows
  its own pending value if any, else the latest received. Two ports resolving to
  one face read the same entry. How the client learns that the loop has taken a
  write, and drops its entry, is a pending question below. The core withdrew
  `pending(handle, slot)`, which the device could have echoed (D-546).
- **Physical inputs stay in-process.** A joystick is a device of its own, never
  routed through the browser.

### Pending questions

- The message set, one per handle primitive: descriptor and run-start facts on
  connect, subscribe and unsubscribe, values, stage, report, control, history
  query over the log tail.
- The subscription rate model: per-subscription rate, latest-snapshot sampling
  against log-tail delivery.
- Serialization of snapshot values. The candidate: binary frames for values, a
  `Float64` array in the order fixed at subscription so decoding is free, and
  JSON for structure. The field walk for custom structs, the value type schema
  that a minor version can add, opaque leaves, the eltype. Under the core's
  D-518 every leaf is an isbits `Real` or an enum, so no opaque leaf remains,
  and a snapshot can cross a process boundary as bytes.
- The log-tail view: a per-step copy of the reference vector, or a bounded tail
  accessor, with its torn-free guarantee against the loop's append and
  compaction (the core's §11.2). Whether the compiled `Reader` of the core's
  §14.4 is the right per-snapshot extractor, and what it costs to hold one per
  subscribed path. The spec home is the core's §11.2. Every reader now resolves
  through one resolver, and `series(sim, read_set)` reads the log as typed
  columns, a mask over `t` standing in for a window (D-406, D-407, D-414); the
  core's §14.4 names snapshot inspection and log extraction among the readers. A
  subscription is then a read set resolved once at subscription time, the
  inspection route D-409 keeps open, and the history message is the bridge's
  form of `series`.
- The index the value and history messages key on. The core's §11.2 names a
  post-run inspector among the holders that index a snapshot by its
  published-boundary ordinal, reset per trajectory, and the log is bounded by
  count with a doubling stride and kept endpoints (D-368, D-377).
- Control from a device. The core's §12.1 rules that the handle carries no
  pause, and the device must issue pause, resume, pace and margin from a client
  message. Either the handle gains the four verbs, a few lines since it holds
  the control block by reference, or the device holds the simulation, against
  the handle-only rule. Stop is already an operator channel from a handle.
  `overlay!(sim, condition)` writes a condition onto a stopped run and continues
  it (D-429), a fifth verb on the simulation and not the handle, for the same
  question.
- `inspect(sim)` called twice. Identity is the instance and a second `attach!`
  is `AlreadyAttached` (D-375), so the sugar reads the roster before attaching;
  while stopped, `attach!` only registers, and the task appears at the next
  `run!` (D-389).
- `inspect(sim)` on an open run. The core fixes a run's roster from its door to
  the next and refuses `attach!` in `initialized` (D-522), so `inspect(sim)` is
  legal while `built` or `stopped`. On an open run the way round is `stop!(sim)`
  and `step!(sim)`, which close the run with no step taken, then `inspect(sim)`
  and a door, `init!` again or `restore!` of a checkpoint taken first. Whether
  the sugar names that sequence itself or passes the core's refusal on is open.
- The acknowledgement of a staged write. The core withdrew `pending`, which
  would have told it (D-546). The client holds the value it sent, so the bridge
  owes it one fact: that the loop has taken its writes, after which the client
  drops its pending entries. A candidate, sketched in a session of the core and
  unverified:
  1. The client numbers its writes, and the bridge stages them.
  2. The bridge later reads its staging cell empty. Every write so far was
     drained at some step's start.
  3. The next snapshot the bridge receives was published after that drain, so it
     carries those writes.
  4. With that snapshot the bridge names the last number applied, and the client
     drops its entries up to it.

  A loop that orders its two reads has no window between a drain and the
  publication that follows it, at that step's first boundary, which the core's
  §11.7 admits for an in-process peek. For a device that stages from one task
  the fact is one atomic load of the cell's word, with no allocation. Open in
  it:
  - An empty cell is not always an applied write. A door drops a pending batch
    and replay discards it, and the candidate does not say what the bridge tells
    the client across a door.
  - It assumes one staging task. With a second one a busy word is a drain or a
    merge, and one load cannot tell which.
  - The handle has no such read today. By the handle-only rule the core adds it
    first, ruled when this stage reaches it (`Redstone.jl/design/pending.md`,
    "The inspector, stages 2 to 4").
  - A rival needs nothing from the core. The device is the only writer of its
    claimed faces, so a face's value in a snapshot is the device's last drained
    write, and the client compares. It fails on a quick change from A to B and
    back to A.
- Several clients at once with disjoint claims (the core's §11.6), and one
  client with several tabs. D-370 makes several front ends with explicit
  disjoint claims legal at the framework level; what remains is the bridge's own
  multiplexing.
- Transport and security assumptions: `localhost` first, nothing else promised.
- The protocol document's home and its versioning against the descriptor's.
- What proves it works: the stage 3 client is the reference client, and whether
  a conformance suite is wanted beside it.

### Precedents

Simulink's external mode and Simulink Real-Time keep the engine and the
instrumentation in separate processes over a subscription-and-tune protocol,
even on the desktop. Foxglove's WebSocket protocol is the model for
subscriptions and schemas, FlightGear's Phi for an aircraft cockpit in a
browser, and NASA's Open MCT and OpenC3 COSMOS for commanding from a page. In
Julia, Pluto, Bonito and Stipple already run a process serving a reactive page
over WebSocket.

## Stage 3: the live inspector

The stage 1 page connected to the stage 2 device: the diagram stays, and the run
appears on it.

### Pending questions

- Values on wires and faces, at subscription rate, with the kind marker choosing
  the rendering.
- Boundary highlighting: which blocks ran at the last boundary, by rate scope.
- The status marks on the tree: orphaned inputs, dead device tasks, build and
  deployment warnings, diagnostic counters (the core's §11.8). An orphan reads
  its label from the incumbent's writer record, as the core's §11.7 rules. A
  dead device stays rostered to run end with its claims, an `init!` failure
  included (D-374, D-396), and the heartbeat is advisory, never a kill trigger
  (D-395).
- The roster panel with liveness: each writer's heartbeat, task state and claim.
  The published status carries, per writer, `recent`, `suppressed`, `totals` and
  `heartbeat` (D-369); a device id is monotonic per `Simulation` (D-375);
  liveness is run-scoped (D-389).
- The run-control panel: pause, resume, stop, pace, margin; whether partial
  advance (the core's §12.6) is exposed as a step control. It waits on stage 2's
  control question.
- Stop requests (D-316): the requesters marked on the diagram, the ignored ones
  of the current advance shown as such, and the requester a `ModelRequestedStop`
  names shown with its reason when the run ends.
- The diagnostics drawer going live: the per-writer accounts of the core's §11.8
  as they change.
- Click-to-open from the diagram to the component's panel, which stage 4 fills.

## Stage 4: the cockpit

Panels over the bridge, so that the page commands the model it shows.

### Settled

- **Three panel sources, by how much the author writes.** A generic panel
  derived from the descriptor's faces and kind markers, shown for every
  component with nothing authored. A declarative panel authored in Julia as
  data, a method on the component type that returns a description the descriptor
  carries, such as `panel(::Type{LowPassFilter}) = Column(Slider(:cutoff),
  Readout(:y), Plot(:y))`. A custom panel in TypeScript, keyed by component type
  name, for what data cannot express: instruments drawn on a canvas, maps, 3D
  views. The declarative form is the core's §11.7's per-type method with its
  drawing replaced by data, and that amendment is this stage's spec work
  (D-310).
- **The widget rules, enforced once in the client.** A widget is live exactly
  when its port's view says so, read-only otherwise with its source labelled,
  and an orphaned incumbent is shown in the label. Value widgets stage the new
  level on edit, edge widgets stage a level computed from the peek on
  activation, and held buttons do not re-stage. The generic renderer is written
  against the same widget layer, so authored and generic panels share one look
  and one liveness handling.
- **Plots read the log.** A plot walks the log's tail through stage 2's history
  message, at boundary-rate fidelity, and says so when the log is off or the
  window is sparse. In process the same read is `series` (D-407). uPlot on a
  canvas is the candidate renderer.
- **Workspace.** A docking layout over the stage 1 page, the model tree as the
  navigator, and the fixed framework panels of stage 3. Authored panels are
  content inside a dock node the client owns.

### Pending questions

- The panel description's vocabulary: the widget set, layout primitives, ranges
  and units, how a panel embeds the generic panel or a child's. The core's §11.7
  says assembly panels compose children by path, a constraint no decision entry
  rules yet.
- Discovery of the panel method: its name and signature on the component type,
  subject to the exported-name audit in the core's `pending.md`, and how the
  description reaches the descriptor.
- The generic panel's editable-type set (numbers, Booleans, enums, ranged
  values) and the recursive field walk for struct faces, with text for leaves it
  does not understand.
- Per-node view state, keyed by path, for what outlives a tick: plot windows, a
  map's zoom. Its lifetime: per run, per session, or persisted.
- The raw-view affordance: the generic panel for a component that has an
  authored one, as an entry in the tree or a toggle on the panel.
- Browser input devices through the gamepad API, for teleoperation-grade latency
  only, never in place of an in-process device.
- Whether FlightApps panels are worth porting as a test of the convention.
  Migration is not a priority.
