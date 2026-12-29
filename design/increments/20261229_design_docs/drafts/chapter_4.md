# 4. Timing

A discrete component runs on a clock, which is a period and a phase. This
chapter says how the page names a clock, what it computes about it, and where
it shows it. The timing tab lists every clock of the model, and the detail
pane explains one.

## 4.1 The notation

A discrete component's timing is one period and one phase. The author declares
the pair in one unit, the build compiles it in a second, and a deployment
binds it in a third. The reader must see which of them each number is.

**The page names every timing quantity by its symbol** (I-one-notation). The
symbols are those of the core's §6.3, which `show` prints too. The pair is
stated in four frames. A frame here is the unit a pair is stated in, such as
the ticks of an anchor.

| frame | pair | unit | known to |
|---|---|---|---|
| rate scope | `(Dₛ, Φₛ)` | ticks of the enclosing rate scope, as declared | a build |
| anchor | `(Dₐ, Φₐ)` | ticks of the anchor | a build |
| base grid | `(D₀, Φ₀)` | base ticks | a deployment |
| seconds | `(Δt, τ)` | seconds | a build, except on the base grid |

A rate scope here is an assembly that a `sample_times` entry keys. The
`Relative` entries of its children count its ticks. An anchor is the exact
pair in seconds that an `Absolute` entry declares. The base grid is the
lattice of base ticks, `Δt_base` apart, and it counts as anchor `A₀`. `τ` is
the time from `t₀` to the first tick.

A subscript names the ticks that a count is in. An argument names the node
that a symbol belongs to, as in `D₀(i)` and `Δt(A₁)`. A table, a legend line
and a chart label leave the argument out, since the row says whose value it
is.

One law links the frames, for a component or a scope `i` on an anchor `a` (the
core's D-478):

```
in seconds:      Δt(i) = Dₐ(i) · Δt(a)      τ(i)  = τ(a)  + Φₐ(i) · Δt(a)
in base ticks:   D₀(i) = Dₐ(i) · D₀(a)      Φ₀(i) = Φ₀(a) + Φₐ(i) · D₀(a)
linked by:       Δt(a) = D₀(a) · Δt_base    τ(a)  = Φ₀(a) · Δt_base
hence:           Δt(i) = D₀(i) · Δt_base    τ(i)  = Φ₀(i) · Δt_base
```

An anchor reads `A₁ (key)`, by its number and the `sample_times` key that
declares it. The base grid reads `A₀ (base)`. The number is the identity,
since two assemblies can declare the same key. The hover title gives the key
and the declaring assembly, as `hold at pods/a` or `fast at the root`, and
`the base grid` for `A₀`.

The notation holds on the timing tab, in the detail pane, in the legend and in
their hover titles. The words "phase", "offset" and "multiple" do not stand
there. The one exception is the heads of the frames table (§4.5). The help
page defines each symbol in words and states the law (§5.15).

This declaration serves as an example below. The root's scope holds a
component `staggered` and an assembly `fast`, which holds an assembly `outer`,
which holds a component `hold`:

```julia
# the root's sample_times
(staggered = Absolute(1//10, 1//300), fast = Absolute(1//50))
# fast's
(outer = Relative(2, 1),)
# outer's
(hold = Relative(3, 1),)
```

Here `staggered` is on `A₁` at `(Dₐ, Φₐ) = (1, 0)`, and `hold` is on `A₂` at
`(6, 3)`. A deployment at `Δt_base = 1/300 s` puts `hold` at
`(D₀, Φ₀) = (36, 18)`, which is `(3/25 s, 3/50 s)`.

## 4.2 Derived quantities

The file holds each anchor's seconds and each component's `(Dₐ, Φₐ)`. A
deployment's file adds `Δt_base` and every `(D₀, Φ₀)` (the core's §13.9). The
page computes three things from them, which are a row's seconds, the pair in
scope ticks and the hyperperiod.

**The page computes every timing value as an exact fraction**
(I-exact-timing). A product of floats can miss the nearest float, and three
ticks of 1/10 s would then read 0.30000000000000004 s. A value prints in
lowest terms, as `1/50 s`, `3 s` or a bare `0`. An integer in the file is
exact below 2⁵³. A file that holds a larger one still loads, with a note that
timing values may show rounded (§2.2).

The seconds of a row on a deployment are `D₀ · Δt_base` and `Φ₀ · Δt_base`. On
a build they follow from the anchor's seconds by the law of §4.1. A build does
not know `Δt_base`, so a row on `A₀` shows a multiple of the symbol, such as
`2·Δt_base`, `Δt_base` or `0`.

The pair in scope ticks, `(Dₛ, Φₛ)`, stands in the file only on the entries of
a primitive's chain (§4.5). The page derives it alike for every component and
scope `i`, from the nearest enclosing rate scope `s`:

```
Dₛ(i) = Dₐ(i) / Dₐ(s)
Φₛ(i) = (Φₐ(i) − Φₐ(s)) / Dₐ(s)
```

An assembly that no entry keys ticks as its parent does, so the page looks
past it, and `s` can lie several levels up. Where no keyed assembly encloses
`i`, the scope is the root, at `(1, 0)` on `A₀`, and its ticks are base ticks.
Where the anchors of `i` and `s` differ, `i` has an `Absolute` entry of its
own and no pair in scope ticks. The result is the component's own `Relative`
entry, or `(1, 0)` where it has none. In the example of §4.1, `outer` is at
`(2, 1)` on `A₂`, so `hold` at `(6, 3)` gives `(3, 1)`, as declared.

The hyperperiod is the span after which the pattern of ticks repeats. It is
the least common multiple of the `D₀` of the discrete primitives, exact at any
size. The page shows it in base ticks with the seconds in parentheses,
`hyperperiod: 360 base ticks (6/5 s)`. A build has none.

## 4.3 The timing tab

The drawer's timing tab lists every clock of the model, so that a reader can
compare them and go from one to its component. A build and a deployment
describe the same clocks, and the tab must show what the deployment adds.

**A deployment adds columns to the tables of a build, and no table of its
own** (I-one-set-of-tables). A cell that reads `2·Δt_base` on a build reads
`1/50 s` on a deployment, in the same row. Take a model whose root keys
`noise = Absolute(1//10)`, `dss = Absolute(1//50)`, `zoh = Relative(2)` and
`d_pid = Relative(2, 1)`, deployed at `Δt_base = 1/100 s`:

```
build                                       deployment
anchor      Δt        τ                     anchor      Δt       τ   D₀  Φ₀
A₀ (base)   Δt_base   0                     A₀ (base)   1/100 s  0   1   0
A₁ (noise)  1/10 s    0                     A₁ (noise)  1/10 s   0   10  0
A₂ (dss)    1/50 s    0                     A₂ (dss)    1/50 s   0   2   0

path   anchor      Dₐ Φₐ Δt         τ        path   anchor      Dₐ Φₐ D₀ Φ₀ Δt      τ
noise  A₁ (noise)  1  0  1/10 s     0        noise  A₁ (noise)  1  0  10 0  1/10 s  0
dss    A₂ (dss)    1  0  1/50 s     0        dss    A₂ (dss)    1  0  2  0  1/50 s  0
zoh    A₀ (base)   2  0  2·Δt_base  0        zoh    A₀ (base)   2  0  2  0  1/50 s  0
d_pid  A₀ (base)   2  1  2·Δt_base  Δt_base  d_pid  A₀ (base)   2  1  2  1  1/50 s  1/100 s
```

A deployment's tab holds, from the top, the head list, the hyperperiod with
its chart (§4.4), the anchors, the base grid, the rate scopes and the
components. A build's holds the last four. A failure that carries a structure
shows what a build shows.

### The head list

The head list gives the deployment's parameters in one or two lines. The
method's quantities stand together on the first, and the base tick stands on
the second:

```
algorithm: BS3(reltol = 1.0e-6, abstol = 1.0e-9)   h_max: 1/100 s   h_min: 1/400 s   attempt_budget: 7
Δt_base: 1/100 s
```

**`h_min` and `attempt_budget` show only under an algorithm that proposes its
steps** (I-head-list). A fixed-step method uses neither, although `show`
prints both where the deployment holds them. The second line is absent where
the deployment binds no base tick. The event parameters head the events tab
(§5.12).

### The anchors

The anchors table starts with `A₀` and follows the order of the file. Its last
column, "declared in", names the assembly whose `sample_times` holds the
entry.

### The base grid

A user who chooses `Δt_base` needs to know which values the anchors admit, and
which entry forces a fine one. The core answers both in its grid report (the
core's §9.2). **The page words the report in a section of its own, under the
anchors** (I-base-grid-section). In the example of §4.1 it reads:

```
Δt_base: 1/300 s, coarsest admissible: 1/300 s
τ(A₁) = 1/300 s (staggered) makes the grid 6× finer. With τ(A₁) = 0 or 1/50 s,
the coarsest admissible Δt_base would be 1/50 s.

Prime factors of the denominator, 300 = 2²·3·5²
  2²: τ(A₁) (staggered)
  3: τ(A₁) (staggered)
  5²: Δt(A₂) (fast), τ(A₁) (staggered)
```

- The first line sets the deployment's base tick beside the coarsest
  admissible one, equal or not. On a build it reads
  `coarsest admissible Δt_base: 1/300 s`.
- A sentence follows for each period or phase that refines the grid, in the
  report's order. One whose factor is 1 gets none.
- A second sentence gives the values to declare in its place, where the report
  has some, and the coarsest tick that they would allow.
- The prime factors stand apart under their own label, a row for each prime
  power with the entries that supply it. A factor that the core left
  unfactored says `unfactored`. A grid whose coarsest tick is a whole number
  of seconds has no such rows.

A model with no anchor but `A₀` has no such section.

### The rate scopes and the components

The rate scopes' table has a row for each assembly that `sample_times` keys,
with its key after its path. Without one, a sentence says that nothing is
keyed in `sample_times`, or that every key names a primitive.

The components' table has a row for each discrete primitive, in walk order.
Each row starts with a swatch, a small box of its color in rate mode (§3.10),
whichever color mode is on. A button, `by Δt`, sorts the rows by period, and a
second press restores the walk order. A deployment sorts by the exact `Δt`. A
build cannot, since `Δt` is a symbol on `A₀`, so it takes the order of the
palette, which puts those rows first. Ties take the palette's order in both.
The sort survives a switch of tab (§5.14).

A click on a row selects a component on the canvas (§5.8). A primitive's row
selects the primitive, a scope's row its assembly, and an anchor's row the
assembly that declares it. The row of `A₀` and that of an anchor declared at
the root select nothing.

A build's tab ends with a sentence that says what is missing: "The columns in
base ticks and the hyperperiod chart need a deployment." A failure without a
structure shows one sentence alone, "No timing: the descriptor carries no
structure."

## 4.4 The chart

Two components on different anchors can still tick together, and only the
deployment decides whether they do. The chart shows what coincides with what
over one hyperperiod. It stands on the timing tab under the hyperperiod's
line. For the deployment of §4.3 it reads:

```
hyperperiod: 10 base ticks (1/10 s)
D₀ 2 · Φ₀ 0    ■ ■   2 primitives   ●·●·●·●·●·
D₀ 2 · Φ₀ 1    ■     1 primitive    ·●·●·●·●·●
D₀ 10 · Φ₀ 0   ■     1 primitive    ●·········
```

**The chart has one row for each distinct `(D₀, Φ₀)`** (I-chart-rows). A row
is everything that ticks together. It shows its pair, a swatch for each triple
`(a, Dₐ, Φₐ)` that lands on it, and its count of primitives. In the example,
`dss` on `A₂` and `zoh` on `A₀` have different colors and share the first row.
The rows run fastest first, by `D₀` and then by `Φ₀`, and the swatches in the
palette's order.

A swatch is a button that focuses its rate, as a line of the legend does
(§3.11). Its hover title gives the anchor, `Dₐ`, `Φₐ` and `Δt`. The focus
exists only in rate mode, so a press in tier mode turns rate mode on first. A
second press clears the focus. The rest of the row takes no click.

Each base tick is a stroke of 6 px in the lighter text color, and a dot marks
each tick where the row is due. A mark sits at its tick's instant, so base
tick 0 is at the left end.

**The timeline is drawn whole or not at all** (I-chart-whole). One hyperperiod
is the complete pattern, and a part of it is a sample.

- Up to 500 base ticks the timeline is drawn. It fills the tab's width when
  that gives each tick at least 10 px.
- Otherwise each tick gets 10 px, and the tab scrolls sideways. The rows'
  labels stay in view.
- Past 500 base ticks the timeline is omitted and the rows stay. The
  hyperperiod's line then ends in "chart omitted".

## 4.5 The frames table

The timing tab compares clocks and leaves out the pair in scope ticks, which
is what the author wrote. A reader who asks when one component runs needs all
four frames, beside the declaration they come from. The detail pane gives them
in its section TIMING (§5.5).

**The pane states a clock as a table with a row for each frame**
(I-frames-table). A deployment shows `hold`, of the example in §4.1, as:

```
                     period        phase
scope fast/outer     Dₛ = 3        Φₛ = 1        ticks of fast/outer
anchor A₂ (fast)     Dₐ = 6        Φₐ = 3        ticks of A₂
base grid            D₀ = 36       Φ₀ = 18       base ticks
seconds              Δt = 3/25 s   τ = 3/50 s
fast = Absolute(1//50, 0//1) → outer = Relative(2, 1) → hold = Relative(3, 1)
```

- The column heads are the words "period" and "phase", since each head covers
  four symbols. The hover title of a row's head states its pair and unit.
- A build has no base grid row. Its seconds on `A₀` are multiples of `Δt_base`
  (§4.2).
- The scope row reads "the root" and "base ticks" where no keyed assembly
  encloses the component. The anchor row on `A₀` counts in "base ticks" too.
- A component with an `Absolute` entry of its own has no scope row, since it
  has no pair in scope ticks.

The line under the table is the chain, the `sample_times` entries that lead to
the component, outermost first and its own last. It is spelled as `show`
spells it. An explicit `Relative(1)` changes no value of the table and shows
in the chain alone, as `Relative(1, 0)`. A component that no entry reaches has
no line.

A discrete primitive has the section. So does a rate scope, both as the open
level and when selected as a block. Its table is derived in the same way and
has no chain, which the file gives for primitives alone. A continuous
primitive has none, since no rate gates it.

The table fits the narrowest pane without a sideways scroll. A value may then
break after its equals sign.

## 4.6 Models with nothing discrete

Nothing ticks in a model whose primitives are all continuous. Its file can
still hold anchors and rate scopes, when `sample_times` keys an assembly of
continuous parts. A rate scope times only the discrete components beneath it,
so those rows say nothing about the run.

**A model with no discrete primitive shows no clock** (I-nothing-discrete).

- The timing tab reads "No discrete primitives." It has no table, no base grid
  section, no chart and no closing sentence. On a deployment the head list
  stands above the sentence.
- No node's pane has the section TIMING, a keyed assembly's included.
- The legend has the continuous line at most (§3.11).

The rule looks at the primitives and not at `Δt_base`. A deployment of such a
model can still hold a base tick, given by the user or derived from an anchor,
and the head list then shows it. The `sample_times` entries stay readable
among the parameters of the assembly that declares them (§5.5).
