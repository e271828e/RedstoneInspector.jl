#!/bin/bash
# Mutants of the real-server check: each breaks one thing ruling 3 lists, alone,
# in the worktree's src/server.jl or dist/, restored from a copy after the run.
# Usage: live_mutants_build.sh <worktree with a built frontend/dist> <scratch folder>
W=$1
S=$2
cp $W/src/server.jl $S/server.jl.keep
run() { echo "== $1"; (cd $W/frontend && npx playwright test -c live/playwright.config.ts --project=chromium 2>&1 | rg '✓|✘|Error:|Expected|Received' | head -4); }
mutate() { python3 - "$W/src/server.jl" "$1" "$2" <<'PY'
import sys; p = sys.argv[1]
s=open(p).read(); old, new = sys.argv[2], sys.argv[3]; assert s.count(old)==1, old; open(p,'w').write(s.replace(old,new))
PY
}
# 1. a failed request: the favicon missing from the bundle
mv $W/frontend/dist/icon.svg $S/icon.svg.keep; run "favicon missing"; mv $S/icon.svg.keep $W/frontend/dist/icon.svg
# 2. the handshake: the server's own origin refused
mutate 'origin === nothing || origin in own_origins ||' 'origin === nothing ||'; run "own origin refused"; cp $S/server.jl.keep $W/src/server.jl
# 3. a first push: nothing sent to a listening socket
mutate '            HTTP.WebSockets.send(socket, text)' '            nothing'; run "push sends nothing"; cp $S/server.jl.keep $W/src/server.jl
# 4. a second push: sent only while the channel held no descriptor
mutate '        channel.sockets, copy(channel.sockets)' '        channel.sockets, channel.text === nothing ? copy(channel.sockets) : empty(channel.sockets)'; run "second push dropped"; cp $S/server.jl.keep $W/src/server.jl
# 5. a named channel: every push sent to every channel's sockets
mutate '        channel.sockets, copy(channel.sockets)' '        channel.sockets, union((c.sockets for c in values(session.channels))...)'; run "push broadcast"; cp $S/server.jl.keep $W/src/server.jl
cmp $S/server.jl.keep $W/src/server.jl && echo restored
