// Evaluates the body file BODY with the frontend's lib modules bound by name (M.<module>) and fixtureModel in scope.
import { readFileSync, writeFileSync } from "node:fs";
import { test } from "vitest";
const L = `${process.env.FRONTEND}/src/lib/`;
const names = ["tree", "resolve", "feedthrough", "level", "model", "outline", "detail", "search", "rekey", "rates", "events", "focus", "diagnostics", "routes", "wires", "icons", "regions", "analysis", "timing", "loader", "fixtures", "help", "navigate"];
const M: Record<string, any> = {};
for (const n of names) M[n] = await import(L + n + ".ts");
const S = await import(`${process.env.FRONTEND}/src/state/session.svelte.ts`).catch(() => undefined);
const ser = (x: unknown) => JSON.stringify(x, (_, v) => (typeof v === "bigint" ? `${v}n` : v instanceof Map ? Object.fromEntries(v) : v instanceof Set ? [...v] : v));
test("probe", async () => {
  const fm = M.fixtures.fixtureModel;
  const body = readFileSync(process.env.BODY!, "utf8");
  const lines: string[] = [];
  const log = (...a: unknown[]) => lines.push(a.map((x) => (typeof x === "string" ? x : ser(x))).join(" "));
  const fn = new Function("M", "fm", "ser", "S", "log", body);
  await fn(M, fm, ser, S, log);
  writeFileSync(process.env.OUT!, lines.join("\n") + "\n");
});
