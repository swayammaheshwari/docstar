const e = context?.res?.load || {};
if (!e.go) return { slug: e.slug, result: 'skipped', reason: e.reason };
const src = context?.res?.retry_sources || context?.res?.find_sources || {};
const d = context?.res?.fetch_docs || {};
const usage = [context?.res?.find_sources?.usage, context?.res?.retry_sources?.retry_usage].filter(Boolean);
const parse = (v) => { if (typeof v === 'string') { try { return JSON.parse(v); } catch (err) { return {}; } } return v || {}; };
const now = new Date().toISOString();
const before = parse(e.row.endpoint_hashes);
const after = d.endpoint_hashes || {};
const row = { rowid: e.rowid, last_checked: now, our_endpoint_count: e.count };
if (!src.reused && !src.skipped) Object.assign(row, { docs_url: src.docs_url || null, spec_url: src.spec_url || null, changelog_url: src.changelog_url || null, github_url: src.github_url || null, evidence: (src.evidence || []).map((x) => `${x?.url} (${x?.supports})`).join('\n'), confidence: src.confidence || 'low' });
// Saved links that are not the provider's own are removed, so the next check searches again.
const unofficial = d.unofficial || [];
for (const k of unofficial) row[k] = null;
const ignored = unofficial.length ? `Ignored as not official: ${unofficial.join(', ')}` : '';
let failure = '';
if (!e.count) failure = 'The collection has no endpoints';
else if (!d.used || !d.chars || !d.source_hash) failure = ['No official provider documentation could be read', src.error, ignored, d.warning].filter(Boolean).join('; ');
else if (Object.keys(before).length && !d.provider_ops) failure = 'The spec could not be read this time; kept the last fingerprint';
const firstCheck = !e.row.source_hash;
let result;
let diff = { added: 0, changed: 0, removed: 0 };
let inputChars = 0;
if (failure) {
  result = 'error';
  Object.assign(row, { status: 'error', notes: failure });
  if (src.reused && !d.used) Object.assign(row, { docs_url: null, spec_url: null });
} else if (d.source_hash === e.row.source_hash && e.row.batch_status !== 'failed') {
  result = 'unchanged';
  row.status = 'unchanged';
} else {
  result = 'changed';
  diff = { added: Object.keys(after).filter((k) => !(k in before)).length, changed: Object.keys(after).filter((k) => k in before && before[k] !== after[k]).length, removed: Object.keys(before).filter((k) => !(k in after)).length };
  const input = JSON.stringify({ service: e.name, current_description: e.description, endpoints: String(e.lines).split('\n'), docs_from: d.used, docs_text: d.text });
  inputChars = input.length;
  Object.assign(row, { status: 'changed', last_change: now, source_hash: d.source_hash, endpoint_hashes: after, batch_status: 'queued', batch_id: '', batch_input: input, old_description: e.description, provider_endpoint_count: d.provider_ops ?? null, spec_urls: (d.spec_urls || []).join('\n'), spec_kind: (d.spec_urls || []).length ? ((d.spec_urls || []).some((u) => /github/.test(u)) ? 'github' : 'openapi') : 'docs', notes: [`Docs read from: ${d.used}`, d.provider_ops ? `Spec: ${d.provider_ops} operations` : '', ignored, d.warning || ''].filter(Boolean).join('\n') });
  if (e.row.approved) row.approved = false;
}
const saved = await updateRows({ inputData: { table: 'tbl1222pe', bulkUpdate: true, includeLookupFields: false, addMissingOptions: false, records: JSON.stringify([row]) } });
const out = { slug: e.slug, result, first_check: firstCheck, docs_from: d.used, provider_ops: d.provider_ops, our_endpoints: e.count, diff, fingerprint: d.source_hash, sources_reused: !!src.reused, ignored_unofficial: unofficial, agent_runs: usage.length, usage, input_chars: inputChars, failure: failure || undefined, saved: saved?.message || saved };
console.log(`### ${e.slug}: ${result}${failure ? ` (${failure.slice(0, 120)})` : ''}`);
return out;
