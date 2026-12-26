const c = context?.res?.check_row || {};
if (!c?.go) return { skipped: true };
if (c.dry) return { skipped: true, dry: true };
try {
  const res = await listEndpoints({ inputData: { collection_id: c.collection_id } });
  const live = res?.data || {};
  const hub = await axios.get('https://api.docstar.io/p/getSideBarData', { params: { slug: c.slug }, timeout: 10000 }).then((r) => r?.data).catch(() => null);
  const liveCollection = String(hub?.description ?? '').trim().replace(/^"([\s\S]*)"$/, '$1').trim();
  const eds = c.endpoints.map((x) => ({ id: x.id, name: live[x.id]?.name || x.name || '', old: live[x.id] ? String(live[x.id]?.description || '') : (x.old || ''), description: x.description }));
  const missing = c.endpoints.filter((x) => !live[x.id]).map((x) => x.id);
  const record = { rowid: c.rowid, endpoint_descriptions: eds };
  if (!c.old_description) record.old_description = liveCollection;
  await updateRows({ inputData: { table: 'tbl1222pe', bulkUpdate: true, includeLookupFields: false, addMissingOptions: false, records: JSON.stringify([record]) } });
  console.log(`### ${c.slug}: backed up collection description (${liveCollection.length} chars) and ${eds.length - missing.length} endpoint descriptions${missing.length ? `; ${missing.length} ids not in the collection` : ''}`);
  return { ok: true, saved_old_description: !c.old_description, endpoints: eds.length, missing };
} catch (err) {
  const error = String(err?.message || JSON.stringify(err) || 'failed').slice(0, 300);
  console.log(`### ${c.slug}: backup FAILED ${error}; nothing will be published`);
  return { ok: false, error };
}
