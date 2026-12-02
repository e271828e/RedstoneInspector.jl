const m = fm("fine_base_deployment");
log("coarsest", M.timing.coarsestLine(m));
const g = M.timing.gridReport(m);
log("entries", g.entries.length, "primes", g.primes);
log("anchors", m.structure.anchors.length, "schedule anchors", m.descriptor ? "" : "");
const d = M.fixtures.fixtureJson("fine_base_deployment");
log("dt", d.deployment.dt_frame, d.deployment.dt_base, "sched anchors", d.deployment.schedule.anchors.length, "admissible", d.deployment.build.structure.grid.admissible);
log("chartRows", M.timing.chartRows(m).length);
