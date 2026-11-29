# The fix's mutants for run.py: the reviewer's M01 to M04, M16, M17 and M22 (copied from ../review/defs.py),
# then the key's three wrong readings and the margin removed.
T = "src/lib/timing.ts"; V = "src/frame/tabs/Timing.svelte"
KEY = "export const hasDiscrete = (model: Model): boolean => !!model.structure?.nodes.some(isDiscretePrimitive);"
M = {
 'M01_tab_key_off': [('src/frame/tabs/Timing.svelte', '{#if !discrete}', '{#if false}')],
 'M02_key_on_dt_base': [('src/lib/timing.ts', 'export const hasDiscrete = (model: Model): boolean => !!model.structure?.nodes.some(isDiscretePrimitive);', 'export const hasDiscrete = (model: Model): boolean => !!model.structure && !(model.descriptor.kind === "deployment" && !model.descriptor.deployment.dt_base) && isDiscretePrimitive !== undefined;')],
 'M03_key_any_primitive': [('src/lib/timing.ts', '!!model.structure?.nodes.some(isDiscretePrimitive);', '!!model.structure?.nodes.some((n) => n.class === "primitive");')],
 'M04_scopeframes_guard': [('src/lib/timing.ts', '  if (!hasDiscrete(model)) return undefined;\n', '')],
 'M16_note_when_none': [('src/frame/tabs/Timing.svelte', '    <p class="empty">No discrete primitives.</p>\n', '    <p class="empty">No discrete primitives.</p>\n    {#if !deployed}<p class="deployment-note">The columns in base ticks and the hyperperiod chart need a deployment.</p>{/if}\n')],
 'M17_head_only_discrete': [('src/frame/tabs/Timing.svelte', '{#if head}<HeadList lines={head} />{/if}', '{#if head && discrete}<HeadList lines={head} />{/if}')],
 'M22_grid_report_when_none': [('src/frame/tabs/Timing.svelte', '  {#if !discrete}\n    <p class="empty">No discrete primitives.</p>\n  {:else}', '  {#if !discrete}\n    <p class="empty">No discrete primitives.</p>\n    {#if report}<div class="grid-report"><p class="coarsest">{coarsest}</p></div>{/if}\n  {:else}')],
 "F1_key_has_anchor": [(T, KEY, "export const hasDiscrete = (model: Model): boolean => !!model.structure && model.structure.anchors.length > 0;")],
 "F2_key_timing_not_base": [(T, KEY, "export const hasDiscrete = (model: Model): boolean => !!model.structure?.nodes.some((n) => n.class === \"primitive\" && (n.timing.anchor !== 0 || n.timing.D !== 1 || n.timing.phi !== 0));")],
 "F3_key_rate_link": [(T, KEY, "export const hasDiscrete = (model: Model): boolean => !!model.structure?.nodes.some((n) => n.class === \"primitive\" && n.rates.length > 0);")],
 "F4_margin_removed": [(V, "  :global(dl.head) + .empty { margin-top: 10px; }\n", "")],
}
