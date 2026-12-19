const c = context?.res?.check_row || {};
const ne = context?.res?.create_new_endpoints || {};
const ids = [...new Set([...(context?.res?.update_endpoints?.results || []).filter((r) => r?.ok).map((r) => r.id), ...(ne?.module_ids || []), ...(ne?.created_ids || [])])];
if (!c?.go || !ids.length) return { skipped: true };
try {
  const res = await listPages({ inputData: { collection_id: c.collection_id } });
  const pages = res?.data?.pages || res?.pages || [];
  const root = pages.find((p) => p?.type === 0 && !p?.parentId);
  if (!root?.id) return { ok: false, error: 'root page not found' };
  await publishPages({ inputData: { collection_id: c.collection_id, rootParentId: root.id, pageIds: ids } });
  console.log(`### ${c.slug}: published ${ids.length} pages under root ${root.id}`);
  return { ok: true, published: ids.length, rootParentId: root.id };
} catch (err) {
  const error = String(err?.message || JSON.stringify(err) || 'failed').slice(0, 300);
  console.log(`### ${c.slug}: publish FAILED ${error}`);
  return { ok: false, error };
}
