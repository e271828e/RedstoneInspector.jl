# route.py <fixture> <path> <port>: an output's terminal consumers, or ('in' third arg) an input's producer; '' path a root input.
import json, sys
f = sys.argv[1]
d = json.load(open(f)); k = d['kind']
b = d['deployment']['build'] if k == 'deployment' else d[k]
s = b['structure']; nodes = {n['path']: n for n in s['nodes']}
asm = [p for p, n in nodes.items() if n['class'] == 'assembly']
def parent(p):
    best = None
    for a in asm:
        if a != p and (a == '' or p.startswith(a + '/')):
            if best is None or len(a) > len(best): best = a
    return best
def consumers(path, port, levels):
    # wires from (path, port) on the level holding path as a child, or inside path when path is an assembly's input
    out = []
    lvl = parent(path) if path != '' else ''
    levels.add(lvl)
    for w in nodes[lvl]['wires']:
        if w['from']['path'] == path and w['from']['port'] == port:
            t = w['to']
            if t['path'] == lvl and lvl != '':
                out += consumers(lvl, t['port'], levels)  # leaves by the level's output
            elif nodes[t['path']]['class'] == 'assembly':
                out += inner(t['path'], t['port'], levels)
            else:
                out.append(t['path'] + '/' + t['port'])
    return out
def inner(a, port, levels):
    levels.add(a)
    out = []
    for w in nodes[a]['wires']:
        if w['from']['path'] == a and w['from']['port'] == port:
            t = w['to']
            if t['path'] == a: out += consumers(a, t['port'], levels)
            elif nodes[t['path']]['class'] == 'assembly': out += inner(t['path'], t['port'], levels)
            else: out.append(t['path'] + '/' + t['port'])
    return out
path, port = sys.argv[2], sys.argv[3]
levels = set()
r = consumers(path, port, levels) if path != '' else inner('', port, levels)
print(len(r), r, 'levels', sorted(levels))
