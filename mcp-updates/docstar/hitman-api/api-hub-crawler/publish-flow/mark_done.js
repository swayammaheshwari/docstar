const c = context?.res?.check_row || {};
if (!c?.go) return { skipped: true, reason: c?.reason };
const plan = context?.res?.plan_changes || {};
if (c.dry) return { dry_run: true, slug: c.slug, collection_description: !!c.new_description, spec: plan.spec || plan.error, endpoints_to_update: (plan.items || []).length, field_changes: (plan.items || []).filter((x) => x.old).length, added: (plan.added || []).slice(0, 40), flagged: (plan.flagged || []).slice(0, 40), left_alone_unpublished: plan.blocked || [] };
const bk = context?.res?.backup || {};
if (bk?.ok !== true) { const summary = `Backup of the live text FAILED (${bk?.error || 'no result'}); nothing was published. Untick and tick approved again to retry.`; await updateRows({ inputData: { table: 'tbl1222pe', bulkUpdate: true, includeLookupFields: false, addMissingOptions: false, records: JSON.stringify([{ rowid: c.rowid, publish_result: summary, needs_review: true }]) } }); console.log(`### ${c.slug}: backup failed, nothing published`); return { slug: c.slug, ok: false, summary }; }
const uc = context?.res?.update_collection || {};
const ue = context?.res?.update_endpoints || {};
const pp = context?.res?.publish_pages || {};
const ne = context?.res?.create_new_endpoints || {};
const failed = (ue?.results || []).filter((r) => !r?.ok);
const blocked = plan.blocked || [];
const allOk = plan.ok === true && uc?.ok !== false && !failed.length && pp?.ok !== false && ne?.ok !== false;
const summary = [
  `Collection description: ${uc?.skipped ? 'not changed (empty)' : (uc?.ok ? 'updated' : `FAILED ${uc?.error}`)}`,
  `Endpoints: ${ue?.updated || 0} updated, ${failed.length} failed${failed.length ? ` (${failed.map((f) => `${f.id}: ${f.error}`).join('; ').slice(0, 1500)})` : ''}`,
  plan.ok === true ? `Parameters and bodies (${plan.spec}): ${(plan.added || []).join('; ').slice(0, 1000) || 'nothing added'}` : `Working out changes FAILED ${plan.error || ''}`,
  blocked.length ? `Left alone, not cleanly published (publish them by hand first): ${blocked.join(', ').slice(0, 600)}` : '',
  (plan.flagged || []).length ? `Kept in DocStar but not in the spec: ${plan.flagged.join('; ').slice(0, 1000)}` : '',
  `New endpoints from the spec: ${ne?.skipped ? 'none pending' : `${ne?.created || 0} created, ${ne?.failed || 0} failed${ne?.errors?.length ? ` (${ne.errors.join('; ').slice(0, 600)})` : ''}`}`,
  `Pages published: ${pp?.ok ? pp.published : (pp?.skipped ? 'none' : `FAILED ${pp?.error}`)}`,
  allOk ? `Done ${new Date().toISOString()}` : 'Not complete: untick and tick approved again to retry.'
].filter(Boolean).join('\n');
const record = { rowid: c.rowid, publish_result: summary, needs_review: !allOk || blocked.length > 0 };
if (allOk) record.published_at = new Date().toISOString();
await updateRows({ inputData: { table: 'tbl1222pe', bulkUpdate: true, includeLookupFields: false, addMissingOptions: false, records: JSON.stringify([record]) } });
console.log(`### ${c.slug}: ${allOk ? 'published' : 'partly failed'}`);
return { slug: c.slug, ok: allOk, summary };
