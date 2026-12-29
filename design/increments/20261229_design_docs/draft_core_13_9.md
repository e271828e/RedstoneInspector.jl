# Draft for the core's §13.9

Three clarifications, checked against the core's `c1be478c`. Nothing in the
format changes, so there is no new entry and no version bump. The user reviews
this text before anything changes in the core's repo.

## 1. Walk order (item 18)

In the bullet on `structure`, after the sentence that ends "and its faces.",
add:

> Walk order is the order in which the structure step enters the components. A
> component comes before the components it holds. Those follow in the order of
> its fields, a container's elements in the container's order, and each is
> followed by everything beneath it before the next one.

Evidence: `_push_nodes!` in `src/descriptor.jl`, `_children` in
`src/assembly.jl`.

## 2. The order of the wires (item 19)

Replace "An assembly node carries its level's wires verbatim, producer to
consumer in declaration order, each endpoint a full path and a port" by:

> An assembly node carries its level's wires verbatim, producer to consumer. The
> `local_wires` entries come first, then the `input_wires` entries, then the
> `output_wires` entries, each in declaration order. An `input_wires` entry with
> several targets is one wire for each. Each endpoint is a full path and a port

The rest of the sentence stays. Evidence: `src/structure.jl`, the comment on
`LevelEntry` and the three loops that fill `level.wires`.

## 3. A primitive root's inputs (item 21)

Replace "and a primitive root is one primitive node" by:

> and a primitive root is one primitive node, whose input faces also stand in
> `root_inputs`

Evidence: `_primitive_node` and `_root_inputs` in `src/descriptor.jl`.

## Not added

- **Item 20, empty collections.** False as a general rule. `alternatives` of the
  grid report and a diagnostic's `marks` are left out when empty. §13.9 already
  says it case by case.
- **Item 22, `name` after `kind`.** `descriptor` never writes `name`. The place
  is this package's choice, and §7.2 here states it.
- **Item 23, `UnknownPort`.** §13.9 lists the kinds that write `marks`, and this
  one is not among them.
- **Item 24, `Simulation`.** §13.9 names the three inputs of `descriptor`.

## Found beside it

The `description` in the core's `src/descriptor.json` still says "Version 6.0"
and does not mention 6.1. The schema itself has `h_max_start`.
