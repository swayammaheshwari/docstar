const c = context?.res?.check_row || {};
if (!c?.go || context?.res?.backup?.ok !== true || !c?.endpoints?.length) return { skipped: true, results: [] };
const results = [];
for (let i = 0; i < c.endpoints.length; i += 8) {
  const chunk = c.endpoints.slice(i, i + 8);
  const done = await Promise.all(chunk.map(async (x) => {
    try { await updateEndpoint({ inputData: { endpointId: x.id, description: x.description } }); return { id: x.id, ok: true }; } catch (err) { return { id: x.id, ok: false, error: String(err?.message || JSON.stringify(err) || 'failed').slice(0, 200) }; }
  }));
  results.push(...done);
}
const updated = results.filter((r) => r.ok).length;
console.log(`### ${c.slug}: ${updated}/${results.length} endpoint descriptions updated`);
return { updated, failed: results.length - updated, results };
