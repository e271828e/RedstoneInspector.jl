// Copies a built page with its fonts replaced by files, to draw it on a Mac as CI's Linux runner does, where
// DejaVu Sans stands in for `system-ui` and DejaVu Sans Mono for `ui-monospace`.
//   node wide_font.mjs <dist> <out> <sans.ttf> <sans bold.ttf> <mono.ttf>
// Both families are renamed in the bundle's script and stylesheet, and an inline script ahead of them registers the
// fonts from their bytes, so they are loaded before the page measures any text.
import { cpSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const [dist, out, sans, bold, mono] = process.argv.slice(2);
rmSync(out, { recursive: true, force: true });
cpSync(dist, out, { recursive: true });
for (const f of readdirSync(join(out, "assets"))) {
  const path = join(out, "assets", f);
  writeFileSync(path, readFileSync(path, "utf8").replaceAll("ui-monospace", "ProbeMono").replaceAll("system-ui", "ProbeSans"));
}
const face = (family, weight, file) =>
  `{ const f = new FontFace("${family}", Uint8Array.from(atob("${readFileSync(file).toString("base64")}"), (c) => c.charCodeAt(0)), { weight: "${weight}" }); document.fonts.add(f); }`;
const script = `<script>${face("ProbeSans", "100 500", sans)}${face("ProbeSans", "501 900", bold)}${face("ProbeMono", "100 900", mono)}</script>`;
const index = join(out, "index.html");
writeFileSync(index, readFileSync(index, "utf8").replace("<head>", () => `<head>${script}`));
