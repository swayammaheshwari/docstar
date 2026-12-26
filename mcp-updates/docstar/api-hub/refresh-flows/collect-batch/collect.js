// gtwy posts {success, response: [{variables: {rowid, slug, run}, batch_id, message_id, data: {content}}]}
const PUBLISH = true; // true: a saved answer is ticked approved, which starts Publish approved
const body = context?.req?.body || {};
const items = Array.isArray(body.response) ? body.response : [];
if (!items.length) throw new Error('No batch results in the request');
const clean = (s) => String(s || '').trim();
const results = [];
for (const item of items) {
  const slug = clean(item?.variables?.slug);
  const rowid = clean(item?.variables?.rowid);
  const run = clean(item?.variables?.run);
  const batchId = clean(item?.batch_id || body.batch_id);
  if (!slug || !rowid) { results.push({ slug, result: 'ignored', reason: 'no rowid or slug' }); continue; }
  const found = await getRows({ inputData: { table: 'tbl1222pe', filter_mode: 'key_value', key_value_columns: ['slug'], key_value_input_groups: { slug }, queryopt: { limit: '20' } } });
  const row = (Array.isArray(found) ? found : (found?.rows || [])).find((x) => x?.rowid === rowid);
  // Only the send this row is waiting for may write to it. Submit keeps its run tag in batch_id.
  const tag = String(row?.batch_id || '');
  const waiting = row?.batch_status === 'submitted' && !!tag && (run ? tag === run : tag === batchId);
  if (!waiting) { results.push({ slug, result: 'ignored', reason: 'row is not waiting for this batch' }); continue; }
  const raw = item?.data?.content;
  let r = null;
  try { r = typeof raw === 'string' ? JSON.parse(raw.replace(/^\s*```(json)?/i, '').replace(/```\s*$/, '').trim()) : (raw || null); } catch (err) { r = null; }
  let descriptions = [];
  let total = 0;
  let failure = '';
  if (body.success === false || item?.success === false || !r) failure = `The writing batch gave no usable answer: ${clean(JSON.stringify(item?.error || raw || body.error || 'empty')).slice(0, 300)}`;
  else if (r.docs_match === false || r.docs_match === 'false') failure = `The docs found do not describe this service, so nothing was kept. ${clean(r.notes)}`.trim();
  else {
    const res = await listEndpoints({ inputData: { collection_id: row.collection_id } });
    const eps = Object.values(res?.data || {});
    total = eps.length;
    const meta = Object.fromEntries(eps.map((x) => [x?.id, x]));
    descriptions = (Array.isArray(r.endpoint_descriptions) ? r.endpoint_descriptions : []).filter((x) => meta[x?.id] && clean(x?.description)).map((x) => ({ id: x.id, name: meta[x.id]?.name || '', old: String(meta[x.id]?.description || ''), description: clean(x.description) }));
    if (!clean(r.collection_description) || !descriptions.length) failure = 'The answer had no collection description or no endpoint descriptions';
  }
  const update = { rowid, last_checked: row.last_checked, approved: false };
  // A failed result keeps no text, so old text from an earlier run can never be approved by mistake.
  // The update action drops '' and null, so the description is blanked with one space.
  if (failure) Object.assign(update, { status: 'error', batch_status: 'failed', new_description: ' ', endpoint_descriptions: [], endpoints_described: false, needs_review: false, notes: failure });
  else Object.assign(update, { status: 'enriched', batch_status: 'done', new_description: clean(r.collection_description), endpoint_descriptions: descriptions, endpoints_described: true, needs_review: true, approved: PUBLISH, notes: [clean(r.notes), row.notes, descriptions.length < total ? `${descriptions.length} of ${total} endpoints described` : ''].filter(Boolean).join('\n') });
  await updateRows({ inputData: { table: 'tbl1222pe', bulkUpdate: true, includeLookupFields: false, addMissingOptions: false, records: JSON.stringify([update]) } });
  results.push({ slug, result: failure ? 'failed' : 'saved', described: descriptions.length, endpoints: total, failure: failure || undefined });
}
console.log(`### collect: ${results.map((x) => `${x.slug} ${x.result}`).join(', ')}`);
return { received: items.length, results };
