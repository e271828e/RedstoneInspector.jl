#!/bin/zsh
# Each mutant alone: back up the file, replace one exact string, run `npm run live`, restore from the copy.
# Usage: live_mutants_review.sh <worktree with a built frontend/dist> <scratch folder> [server|driver|page|all]
W=$1
S=$2
shift 2
B=$S/backup
mkdir -p $B $S/mutlogs
JS=$(fd -e js . $W/frontend/dist/assets)

# name | file | old | new
mutant() {
  local name=$1 file=$2 old=$3 new=$4
  local copy=$B/$(basename $file).orig
  cp $file $copy
  OLD=$old NEW=$new perl -0pi -e 'my $n = s/\Q$ENV{OLD}\E/$ENV{NEW}/g; die "no match\n" unless $n;' $file || { echo "$name: NO MATCH"; cp $copy $file; return; }
  local t0=$(date +%s)
  (cd $W/frontend && npm run live > $S/mutlogs/$name.log 2>&1)
  local code=$?
  cp $copy $file
  cmp -s $copy $file || echo "RESTORE FAILED $file"
  local left=$(pgrep -f 'live/driver.jl' | wc -l | tr -d ' ')
  echo "$name: exit $code in $(( $(date +%s) - t0 ))s, $(rg -o '[0-9]+ (passed|failed|flaky|did not run)' $S/mutlogs/$name.log | tr '\n' ' ') drivers left $left"
}

SRV=$W/src/server.jl
DRV=$W/frontend/live/driver.jl
IDX=$W/frontend/dist/index.html

case ${1:-all} in
server|all)
mutant S1_greet_answers_root_text $SRV 'channel.text === nothing || HTTP.WebSockets.send(socket, channel.text)' 'let c = get(session.channels, "", channel); c.text === nothing || HTTP.WebSockets.send(socket, c.text); end'
mutant S2_push_sent_twice $SRV '            HTTP.WebSockets.send(socket, text)' '            HTTP.WebSockets.send(socket, text); HTTP.WebSockets.send(socket, text)'
mutant S3_greet_ignores_channel $SRV '    name = get(parsed, "channel", nothing)' '    name = get(parsed, "channel", nothing); name isa String && (name = "")'
mutant S4_no_greeting_answer $SRV '        channel.text === nothing || HTTP.WebSockets.send(socket, channel.text)' '        nothing'
mutant S5_rejoin_keeps_old_channel $SRV '        channel_name === nothing || delete!(session.channels[channel_name].sockets, socket)' '        nothing'
;|
driver|all)
mutant D1_driver_ignores_channel $DRV 'name = length(words) > 1 ? String(words[2]) : nothing' 'name = nothing'
mutant D2_driver_answers_before_push $DRV '    inspect(MODELS[words[1]]; name = length(words) > 1 ? String(words[2]) : nothing)
    println("pushed")' '    println("pushed"); flush(stdout)
    inspect(MODELS[words[1]]; name = length(words) > 1 ? String(words[2]) : nothing)'
mutant D3_driver_dies_mid_test $DRV '    words = split(line)' '    words = split(line); words[1] == "second" && exit(3)'
mutant D4_driver_fails_at_start $DRV 'bundle_dir = ARGS[1])' 'bundle_dir = ARGS[1] * "-missing")'
mutant D5_driver_hangs_mid_test $DRV '    words = split(line)' '    words = split(line); words[1] == "second" && sleep(10_000)'
;|
page|all)
mutant P1_socket_path $JS '://${location.host}/ws`' '://${location.host}/wx`'
mutant P2_hello_ignores_tab $JS 'channel:new URLSearchParams(e).get(`tab`)??``' 'channel:``'
mutant P3_console_error $JS 'function dd(e){' 'console.error(`mutant`);function dd(e){'
mutant P4_major_mismatch $JS ',major:1})' ',major:2})'
mutant P5_stylesheet_unlinked $IDX '<link rel="stylesheet" crossorigin href="./assets/style-BySpY2r6.css">' ''
mutant P6_absolute_base $IDX 'src="./assets/' 'src="/assets/'
;|
esac
