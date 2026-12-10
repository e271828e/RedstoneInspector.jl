# The facts of approach_deployment that the checks pin or could pin, read off the file alone.
#   python3 -I approach.py <fixture.json>
import json, sys, collections
from fractions import Fraction
d = json.load(open(sys.argv[1]))["deployment"]
b = d["build"]; nodes = b["structure"]["nodes"]
fr = lambda q: Fraction(q["num"], q["den"])
ev = [(c["path"], [(e["name"], e["policy"]) for e in c["events"]]) for c in b["events"]["components"] if c["events"]]
print("events", sum(len(e) for _, e in ev), "over", len(ev), "primitives:", ev)
tol = f'{d["localization_tol"]:e}'
mantissa, exponent = tol.split("e")
tol = f'{float(mantissa):g}e{int(exponent)}'
print("head", [f'firing_budget={d["firing_budget"]}', f"localization_tol={tol} × Δt_frame", f'localization_budget={d["localization_budget"]}'])
clocks = {(n["timing"]["anchor"], n["timing"]["D"], n["timing"]["phi"]) for n in nodes
          if n["class"] == "primitive" and n["tier"] == "discrete" and n["path"].startswith("vehicle/")}
print("vehicle's clocks", len(clocks), sorted(clocks))
rows = d["schedule"]["rows"]
print("schedule", len(rows), "rows, periods", sorted({r["D"] for r in rows}), "scopes", [s["path"] for s in b["structure"]["scopes"]], "anchors", len(b["structure"]["anchors"]))
print("dt_frame", fr(d["dt_frame"]), "dt_base", fr(d["dt_base"]), "h_max", fr(d["h_max"]), "frames in one base tick", fr(d["dt_base"]) / fr(d["dt_frame"]))
print("longest path", max((n["path"] for n in nodes), key=len))
