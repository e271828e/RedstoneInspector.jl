# Draft glossary entries of chapters 7 and 8

**Channel.** A name, the last descriptor pushed to it, and the browser tabs that
listen on it. The name `""` is the default channel (§7.4).

**Control message.** A message of the protocol that is not a descriptor. It has a
`type`, which is `hello` or `open_location` (§7.5).

**Hosted copy.** The page on the web. It opens files and examples, and receives
no push (§8.2).

**Live page.** The page served by the package, with a socket to the Julia
process (§7.5).

**Push.** One descriptor sent by `inspect` to every tab of a channel (§7.1).

**Release.** One tag that holds the package and the page built for it (§8.1).

**Server.** The part of the package that serves the page and holds its sockets,
one for each Julia process (§7.3).

Terms used and not defined here, since the core's Appendix D has them: build,
deployment, descriptor, structure. "Label" and "Example" are §2.2's. "Bundle" is
left to `release_rules.md`. The spec says "the page" or "a build of the page",
and the word stands only in the preference `bundle_dir`.
