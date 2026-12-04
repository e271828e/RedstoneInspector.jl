# The diff of two fixtures' nodes, faces and wires, a marked input starred.
#   python3 -I shape.py <old.json> <new.json>
import json,sys
def nodes(d):
    st=d.get('build',d).get('structure') if 'build' in d else None
    return st['nodes']
def show(f):
    d=json.load(open(f)); out=[]
    for n in nodes(d):
        ins=[i['name']+('*' if i.get('no_feedthrough') else '') for i in n['inputs']]; outs=[o['name'] for o in n['outputs']]
        line=f"{n['class'][0]} {n['path'] or '<root>'} {n.get('alias') or n['type']} in={ins} out={outs}"
        out.append(line)
        for w in n.get('wires',[]): out.append(f"    {w['from']['path']}/{w['from']['port']} -> {w['to']['path']}/{w['to']['port']}")
    return out
a=show(sys.argv[1]); b=show(sys.argv[2])
import difflib
for l in difflib.unified_diff(a,b,lineterm='',n=0): print(l)
