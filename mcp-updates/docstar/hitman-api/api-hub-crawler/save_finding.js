const e = context?.res?.get_endpoints || {};
const src = context?.res?.retry_sources || context?.res?.find_sources || {};
const d = context?.res?.fetch_docs || {};
const ai = context?.res?.ask_ai || {};
if (!e?.collection_id || ai?.abort) { console.log('### nothing saved: get_endpoints failed (bad key or input)'); return { skipped: true }; }
const text = ai?.skipped ? '' : (typeof ai?.content === 'string' ? ai.content : JSON.stringify(ai?.content || ''));
let r = null;
if (!ai?.skipped) { try { r = JSON.parse(text.replace(/^\s*```(json)?/i, '').replace(/```\s*$/, '').trim()); } catch (err) { r = null; } }
const failure = ai?.skipped ? ai.reason : (!r ? `Could not parse the AI answer. Raw: ${text.slice(0, 2000)}` : '');
const metaById = Object.fromEntries((e?.eps_meta || []).map((x) => [x?.id, x]));
const descriptions = (Array.isArray(r?.endpoint_descriptions) ? r.endpoint_descriptions : []).filter((x) => metaById[x?.id] && x?.description).map((x) => ({ id: x.id, name: metaById[x.id]?.name || '', old: metaById[x.id]?.old || '', description: String(x.description).trim() }));
const notes = [failure || (r?.notes || ''), `Docs read from: ${d?.used || 'nothing'}`, d?.provider_ops ? `Spec: ${d.provider_ops} operations, ${d.matched_ops} match our endpoints, ${d.deprecated_ops} marked deprecated` : '', d?.warning || '', e?.count > 150 ? `Only the first 150 of ${e.count} endpoints were described` : '', src?.retried ? 'Sources: second search was needed' : '', src?.dropped?.length ? `Dead links dropped: ${src.dropped.join(', ')}` : '', src?.blocked?.length ? `Bot-blocked links kept: ${src.blocked.join(', ')}` : ''].filter(Boolean).join('\n');
const row = {
  name: e?.name || '', collection_id: e?.collection_id || '', slug: e?.slug || '',
  our_endpoint_count: e?.count || 0, old_description: e?.description || '',
  docs_url: src?.docs_url || null, spec_url: d?.spec_url || null, spec_urls: (d?.spec_urls || []).join('\n'), spec_kind: d?.spec_url ? (/github/.test(d.spec_url) ? 'github' : 'openapi') : (src?.docs_url ? 'docs' : 'none'),
  changelog_url: src?.changelog_url || null, github_url: src?.github_url || null,
  provider_endpoint_count: d?.provider_ops ?? null,
  evidence: (src?.evidence || []).map((x) => `${x?.url} (${x?.supports})`).join('\n'),
  confidence: failure ? 'low' : (src?.confidence || 'low'),
  notes, status: failure ? 'error' : 'enriched', needs_review: true, approved: false, last_checked: new Date().toISOString()
};
if (!failure) Object.assign(row, { new_description: r?.collection_description || '', endpoint_descriptions: descriptions, endpoints_described: descriptions.length > 0 });
else Object.assign(row, { new_description: '', endpoint_descriptions: [], endpoints_described: false });
const found = await getRows({ inputData: { table: 'tbl1222pe', filter_mode: 'key_value', key_value_columns: ['slug'], key_value_input_groups: { slug: row.slug }, queryopt: { limit: '20' } } });
const existing = (Array.isArray(found) ? found : (found?.rows || [])).filter((x) => x?.slug === row.slug && x?.rowid).sort((a, b) => String(b?.last_checked || '').localeCompare(String(a?.last_checked || '')))[0];
let saved;
if (existing?.rowid) saved = await updateRows({ inputData: { table: 'tbl1222pe', bulkUpdate: true, includeLookupFields: false, addMissingOptions: false, records: JSON.stringify([{ rowid: existing.rowid, ...row }]) } });
else saved = await addRecords({ inputData: { table: 'tbl1222pe', bulkAdd: true, includeLookupFields: false, addMissingOptions: false, records: JSON.stringify([row]) } });
console.log(`### ${row.slug}: ${row.status}${failure ? ` (${failure.slice(0, 120)})` : ''}, ${existing?.rowid ? 'updated row ' + existing.rowid : 'added row'}, ${descriptions.length}/${row.our_endpoint_count} described, docs from ${d?.used || 'nothing'}`);
return { slug: row.slug, status: row.status, mode: existing?.rowid ? 'updated' : 'added', saved: saved?.message || saved, credits_used: ai?.credits_used };
