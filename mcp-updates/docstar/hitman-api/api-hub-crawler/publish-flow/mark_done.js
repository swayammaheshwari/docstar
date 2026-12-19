const c = context?.res?.check_row || {};
if (!c?.go) return { skipped: true, reason: c?.reason };
const bk = context?.res?.backup || {};
if (bk?.ok !== true) { const summary = `Backup of the live text FAILED (${bk?.error || 'no result'}); nothing was published. Untick and tick approved again to retry.`; await updateRows({ inputData: { table: 'tbl1222pe', bulkUpdate: true, includeLookupFields: false, addMissingOptions: false, records: JSON.stringify([{ rowid: c.rowid, publish_result: summary, needs_review: true }]) } }); console.log(`### ${c.slug}: backup failed, nothing published`); return { slug: c.slug, ok: false, summary }; }
const uc = context?.res?.update_collection || {};
const ue = context?.res?.update_endpoints || {};
const pp = context?.res?.publish_pages || {};
const ne = context?.res?.create_new_endpoints || {};
const failed = (ue?.results || []).filter((r) => !r?.ok);
const allOk = uc?.ok !== false && !failed.length && pp?.ok !== false && ne?.ok !== false;
const summary = [
  `Collection description: ${uc?.skipped ? 'not changed (empty)' : (uc?.ok ? 'updated' : `FAILED ${uc?.error}`)}`,
  `Endpoint descriptions: ${ue?.updated || 0} updated, ${failed.length} failed${failed.length ? ` (${failed.map((f) => `${f.id}: ${f.error}`).join('; ').slice(0, 1500)})` : ''}`,
  `New endpoints from the spec: ${ne?.skipped ? 'none pending' : `${ne?.created || 0} created, ${ne?.failed || 0} failed${ne?.errors?.length ? ` (${ne.errors.join('; ').slice(0, 600)})` : ''}`}`,
  `Pages published: ${pp?.ok ? pp.published : (pp?.skipped ? 'none' : `FAILED ${pp?.error}`)}`,
  allOk ? `Done ${new Date().toISOString()}` : 'Not complete: untick and tick approved again to retry.'
].join('\n');
const record = { rowid: c.rowid, publish_result: summary, needs_review: !allOk };
if (allOk) record.published_at = new Date().toISOString();
await updateRows({ inputData: { table: 'tbl1222pe', bulkUpdate: true, includeLookupFields: false, addMissingOptions: false, records: JSON.stringify([record]) } });
console.log(`### ${c.slug}: ${allOk ? 'published' : 'partly failed'}`);
return { slug: c.slug, ok: allOk, summary };
