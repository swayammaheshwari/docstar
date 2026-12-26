const c = context?.res?.check_row || {};
const plan = context?.res?.plan_changes || {};
if (!c?.go || c.dry || context?.res?.backup?.ok !== true || plan?.ok !== true || !plan?.items?.length) return { skipped: true, results: [] };
const results = [];
for (let i = 0; i < plan.items.length; i += 8) {
  const chunk = plan.items.slice(i, i + 8);
  const done = await Promise.all(chunk.map(async (x) => {
    try { await updateEndpoint({ inputData: x.inputData }); return { id: x.id, ok: true }; } catch (err) { return { id: x.id, ok: false, error: String(err?.message || JSON.stringify(err) || 'failed').slice(0, 200) }; }
  }));
  results.push(...done);
}
const updated = results.filter((r) => r.ok).length;
console.log(`### ${c.slug}: ${updated}/${results.length} endpoints updated`);
return { updated, failed: results.length - updated, results };
