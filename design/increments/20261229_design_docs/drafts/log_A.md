# Draft log entries of chapters 1 and 2

### I-no-authoring — Never write model structure from the page

**Status.** ratified

**Position.** The inspector never writes model structure. Julia source is the
only model.

**Spec.** §1.2

**Rationale.** The core's §8.1 makes a component ordinary Julia, declared by
methods. A second way to state a model is a second source of truth, which drifts
from the first.

**Rejected.**
- *One-way code generation, a diagram that emits Julia source:* the diagram and
  the source are then two models of one system, and the first edit to the source
  parts them.
- *Round-trip editing, a diagram that reads the source and writes it back:* the
  same two models, held together by a program that must edit the user's Julia.

### I-nothing-remote — Load nothing from another site

**Status.** ratified

**Position.** Everything the page loads comes from the address that serves it. A
link can lead to another site, and nothing is fetched from there until the
reader follows it.

**Spec.** §1.2, §5.6, §8.2

**Rationale.** The page then works on a machine with no network, and its privacy
statement holds by construction. A model can be confidential, and a request to
another site tells that site who reads one.

**Rejected.**
- *Libraries from a content delivery network:* the page would fail on an
  isolated machine.
- *An image that a docstring names on another site:* a dropped file would make
  the page send a request.

### I-own-terms — Keep the core's terms in the interface

**Status.** ratified

**Position.** The page uses the core's terms and notation everywhere. The help
page alone maps Simulink's words to them.

**Spec.** §1.3, §5.15

**Rationale.** The diagnostics, the core's spec and the descriptor all use the
core's terms, and a reader meets all of them beside the page.

**Rejected.**
- *Simulink's words in the interface, for users who come from it:* the page and
  a diagnostic would name one thing in two ways. The help page's table serves
  those users.
- *Superseded position — "block" and "leaf" in the page's text:* the core
  retired "block" (its D-453) and says "primitive" for a leaf. The page says
  "component" and "primitive".

### I-header-check — Check the header at run time, and nothing else

**Status.** ratified

**Position.** The page checks that a file is JSON, that its major version is the
one it reads, and that the body its kind names is there with its list of
components. It never validates a file against the schema.

**Spec.** §2.1, §2.2

**Rationale.** A wrong file must fail in words, and this check is the cheapest
one that does it. The core rules that validation is a contract check of its own
tests and never a gate at run time (its D-432).

**Rejected.**
- *Validating against the schema on load:* the schema describes the writer's
  exact output and allows no other field, so it would refuse a newer minor,
  which a reader must accept.
- *Superseded position — a check for each section that an older core did not
  write:* it was needed while the format changed without a new version. Since
  version 2.0 the major refuses every older file first.

### I-example-name — Let a link name an example, never an address

**Status.** ratified

**Position.** `?example=<name>` opens the file of that name in the examples
beside the page. A name is ASCII letters, digits, `_` and `-`. Any other is
refused with no request made.

**Spec.** §2.2, §8.3

**Rationale.** A new reader opens a drawing with one click and no file in hand.
The privacy statement holds by construction, since no name can reach another
site.

**Rejected.**
- *A parameter that holds an address:* it would load another site's file under
  the page's name.
- *An address that names a file on the reader's machine:* a page from the web
  cannot read one by its path.
- *A link to an example on the landing panel:* the page would name a file that
  the hosted copy alone has.

### I-example-at-once — Ask for the example without waiting for the socket

**Status.** ratified

**Position.** The page asks for the example as soon as it loads. The example or
its refusal shows on arrival, unless a model stands or a file was refused
meanwhile.

**Spec.** §2.2

**Rationale.** A browser delays a socket to a host that has just refused one,
and Firefox by up to a minute. On a live page the refusal is true, and the next
push replaces it.

**Rejected.**
- *Superseded position — asking once the socket is refused, which tells the page
  that it is hosted:* in Firefox the hosted link showed the bare landing panel
  for 0.1 to 4.5 s over eight loads.
- *Superseded position — an example at once, and a refusal only once the page
  knows that it is hosted:* under the same delay a bad link showed nothing for
  up to 8.5 s.
- *A deadline on the socket:* a second clock beside the browser's.
- *Telling the hosted copy by its host name:* a forwarded port or another host
  of the same page breaks it.

### I-no-recent-files — Keep no list of recent files

**Status.** ratified

**Position.** The page keeps no list of the files it opened.

**Spec.** §2.2

**Rationale.** A page cannot open a file again from its path, so a list would
have to keep the files themselves.

**Rejected.**
- *A list of recent files on the landing panel:* it stores the models' contents
  in the browser.

### I-key-by-name — Name every element by path and face, never by its index

**Status.** ratified

**Position.** The page names a level, a block, a folder, a pin, a port and a
wire by paths, sides and faces. A wire's name is the consumer it ends at.

**Spec.** §2.6, §5.14

**Rationale.** A push brings a file whose lists may have grown or moved. A path
and a face still point at the same thing, and a consumer has one producer. A
renamed component is a different one to the format, so losing the selection on
it is the honest outcome.

**Rejected.**
- *An index into the file's list:* one wire more in the source moves every index
  after it, and the selection lands on another wire.
