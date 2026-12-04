# Each fixture's input faces marked no_feedthrough. Run from frontend/:
#   python3 -I marks.py
import json,sys,glob,os
for f in sorted(glob.glob('fixtures/*.json')):
    d=json.load(open(f))
    out=[]
    def walk(n):
        if isinstance(n,dict):
            if n.get('class')=='primitive' and 'inputs' in n:
                for i in n['inputs']:
                    if i.get('no_feedthrough'): out.append(n['path']+'/'+i['name'])
            for v in n.values(): walk(v)
        elif isinstance(n,list):
            for v in n: walk(v)
    walk(d)
    print(os.path.basename(f), len(out), out[:12])
