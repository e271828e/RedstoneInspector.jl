# Per-level counts: blocks, wires, inPins, outPins, closed, stage1, pinned.
import json, sys
def load(f):
    d = json.load(open(f))
    k = d['kind']
    b = d['deployment']['build'] if k == 'deployment' else d[k]
    return d, b
def levels(f):
    d, b = load(f)
    s = b['structure']; nodes = {n['path']: n for n in s['nodes']}
    asm = [p for p, n in nodes.items() if n['class'] == 'assembly']
    stage1 = {}
    outs = (b.get('outputs') or {}).get('components') or []
    for c in outs: stage1[c['path']] = set(c['stage1'])
    def parent(p):
        best = None
        for a in asm:
            if a != p and (a == '' or p.startswith(a + '/')):
                if best is None or len(a) > len(best): best = a
        return best
    def out_stage1(path, port):
        n = nodes[path]
        if n['class'] == 'primitive': return port in stage1.get(path, set())
        for w in n['wires']:
            if w['to']['path'] == path and w['to']['port'] == port:
                return out_stage1(w['from']['path'], w['from']['port'])
        return False
    res = {}
    lv = asm if asm else ['']
    for L in lv:
        n = nodes[L]
        if n['class'] == 'primitive':
            continue
        kids = [p for p in nodes if p != L and parent(p) == L]
        ins = s['root_inputs'] if L == '' else n['inputs']
        outs_ = n['outputs']
        closed = sum(1 for k in kids if nodes[k]['class'] == 'assembly')
        st1 = sum(1 for k in kids if nodes[k]['class'] == 'primitive' for o in nodes[k]['outputs'] if o['name'] in stage1.get(k, set()))
        pinned = (sum(1 for r in s['root_inputs'] if r['pinned']) if L == '' else 0) + sum(1 for k in kids if nodes[k]['class'] == 'primitive' for side in ('inputs', 'outputs') for p in nodes[k][side] if p.get('pinned'))
        res[L] = (len(ins) + len(outs_) + len(kids), len(n['wires']), len(ins), len(outs_), closed, st1, pinned)
    return res
if __name__ == '__main__':
    for f in sys.argv[1:]:
        for L, r in levels(f).items(): print(f.split('/')[-1], repr(L), r)
