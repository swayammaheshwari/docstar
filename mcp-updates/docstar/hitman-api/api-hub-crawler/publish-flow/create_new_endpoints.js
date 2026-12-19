// Publish flow step: create_new_endpoints (after update_endpoints, before publish_pages).
// Creates the pending rows of new_endpoints (tbl52ug13) for this collection in DocStar:
// one module page per tag (reused when a module with that name exists), then the endpoints, 8 at a time.
// Idempotent: an endpoint already in that module with the same name and method is reused, not duplicated.
// Tick "skip" on a row to leave it out. Writes status, docstar_id and error back to each row.
const TABLE = 'tbl52ug13';
const c = context?.res?.check_row || {};
if (!c?.go || context?.res?.backup?.ok !== true) return { skipped: true, created_ids: [], module_ids: [] };
const found = [];
for (let off = 0; off < 2000; off += 100) { const f = await getRows({ inputData: { table: TABLE, filter_mode: 'key_value', key_value_columns: ['slug'], key_value_input_groups: { slug: c.slug }, queryopt: { limit: '100', offset: String(off) } } }); const page = Array.isArray(f) ? f : (f?.rows || []); found.push(...page); if (page.length < 100) break; }
const rows = found.filter((x) => x?.slug === c.slug && x?.rowid && ['pending', 'failed'].includes(x?.status || 'pending') && !(x?.skip === true || x?.skip === 'true'));
if (!rows.length) return { skipped: true, reason: 'no pending new endpoints', created_ids: [], module_ids: [] };
const res = await listPages({ inputData: { collection_id: c.collection_id } });
const pages = res?.data?.pages || res?.pages || [];
const root = pages.find((p) => p?.type === 0 && !p?.parentId);
if (!root?.id) return { ok: false, error: 'root page not found', created_ids: [], module_ids: [] };
const key = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
const modules = new Map(pages.filter((p) => p?.type === 1 && p?.parentId === root.id).map((p) => [key(p.name), p.id]));
const moduleIds = [];
for (const tag of [...new Set(rows.map((r) => r?.tag || 'Other'))]) {
  const k = key(tag);
  if (modules.has(k) || modules.has(k.replace(/s$/, '')) || modules.has(`${k}s`)) { if (!modules.has(k)) modules.set(k, modules.get(k.replace(/s$/, '')) || modules.get(`${k}s`)); continue; }
  try {
    const pg = await createPage({ inputData: { collection_id: c.collection_id, page_id: root.id, name: tag } });
    const id = pg?.id || pg?.data?.id || pg?.page?.id;
    if (id) { modules.set(k, id); moduleIds.push(id); }
  } catch (err) { console.log(`### ${c.slug}: could not create module ${tag}: ${String(err?.message || JSON.stringify(err)).slice(0, 150)}`); }
}
const existingEp = new Map(pages.filter((p) => p?.type === 4).map((p) => [`${p.parentId}|${key(p.name)}|${String(p['endpoint.requestType'] || '').toUpperCase()}`, p.id]));
const S = (v) => (typeof v === 'string' ? v : JSON.stringify(v ?? {}));
const results = [];
for (let i = 0; i < rows.length; i += 8) {
  const chunk = rows.slice(i, i + 8);
  const done = await Promise.all(chunk.map(async (r) => {
    let p = r?.payload;
    if (typeof p === 'string') { try { p = JSON.parse(p); } catch (err) { p = null; } }
    const pageId = modules.get(key(r?.tag || 'Other'));
    if (!p || !pageId) return { rowid: r.rowid, ok: false, error: !p ? 'payload missing' : `no module for tag ${r?.tag}` };
    const dup = existingEp.get(`${pageId}|${key(p.name)}|${String(p.requestType).toUpperCase()}`);
    if (dup) return { rowid: r.rowid, ok: true, id: dup, pageId, reused: true };
    try {
      const ep = await createEndpoint({ inputData: { collection_id: c.collection_id, page_id: pageId, name: p.name, requestType: p.requestType, URL: String(p.URL || '').replace(/#[^/?]*$/, ''), description: p.description, body: S(p.body), headers: S(p.headers), params: S(p.params), additional_fields: ['pathVariables', 'bodyDescription', 'sampleResponse', 'docViewData'], pathVariables: S(p.pathVariables), bodyDescription: S(p.bodyDescription), sampleResponse: S(p.sampleResponse || []), docViewData: S(p.docViewData || []) } });
      const id = ep?.id || ep?.data?.id;
      return id ? { rowid: r.rowid, ok: true, id, pageId } : { rowid: r.rowid, ok: false, error: 'no id returned' };
    } catch (err) { return { rowid: r.rowid, ok: false, error: String(err?.message || JSON.stringify(err) || 'failed').slice(0, 300) }; }
  }));
  results.push(...done);
}
const now = new Date().toISOString();
const updates = results.map((x) => (x.ok ? { rowid: x.rowid, status: 'created', docstar_id: x.id, parent_page_id: x.pageId, created_in_docstar_at: now, error: '' } : { rowid: x.rowid, status: 'failed', error: x.error }));
for (let i = 0; i < updates.length; i += 25) { try { await updateRows({ inputData: { table: TABLE, bulkUpdate: true, includeLookupFields: false, addMissingOptions: false, records: JSON.stringify(updates.slice(i, i + 25)) } }); } catch (err) { console.log(`### ${c.slug}: updateRows failed at ${i}: ${String(err?.message || err).slice(0, 150)}`); } }
const created = results.filter((x) => x.ok);
const failed = results.filter((x) => !x.ok);
console.log(`### ${c.slug}: new endpoints ${created.length} created (${created.filter((x) => x.reused).length} already there), ${failed.length} failed, ${moduleIds.length} new modules`);
return { ok: !failed.length, created: created.length, failed: failed.length, errors: failed.slice(0, 10).map((x) => x.error), created_ids: created.map((x) => x.id), module_ids: moduleIds };
