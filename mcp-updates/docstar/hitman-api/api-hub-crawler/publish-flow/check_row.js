const ev = context?.req?.body || {};
const evRow = ev?.row || {};
if (!evRow?.rowid) throw new Error('The update event has no row id.');
// {row:{rowid, slug, dry_run:true}} posted to the webhook works out what would change and writes nothing.
// The flag sits in row because the table trigger drops other fields.
const dry = evRow?.dry_run === true || evRow?.dry_run === 'true';
const changed = Array.isArray(ev?.updatedFields) ? ev.updatedFields : null;
if (!dry && changed && !changed.includes('approved')) return { go: false, reason: 'approved not changed', rowid: evRow.rowid, slug: evRow?.slug };
const found = await getRows({ inputData: { table: 'tbl1222pe', filter_mode: 'key_value', key_value_columns: ['slug'], key_value_input_groups: { slug: evRow?.slug || '' }, queryopt: { limit: '20' } } });
// Only what the table holds is published, never text sent in the request.
const row = (Array.isArray(found) ? found : (found?.rows || [])).find((x) => x?.rowid === evRow.rowid);
if (!row) return { go: false, reason: 'row not found in the table', rowid: evRow.rowid, slug: evRow?.slug };
const parse = (v, d) => { if (typeof v === 'string') { try { return JSON.parse(v); } catch (err) { return d; } } return v || d; };
let eds = parse(row?.endpoint_descriptions, []);
eds = (Array.isArray(eds) ? eds : []).filter((x) => x?.id && String(x?.description || '').trim());
const approved = row?.approved === true || row?.approved === 'true';
const done = !changed && row?.published_at && new Date(row.published_at) >= new Date(row?.last_checked || 0);
let reason = '';
if (!approved && !dry) reason = 'not approved';
else if (row?.status === 'error') reason = 'row has status error (no provider docs or a failed step); re-run enrich first';
else if (done && !dry) reason = 'already published after the last check';
else if (!row?.collection_id) reason = 'row has no collection_id';
else if (!String(row?.new_description || '').trim() && !eds.length) reason = 'nothing to publish';
console.log(`### ${row?.slug}: ${reason ? `skip (${reason})` : `${dry ? 'dry run' : 'publish'}: collection description + ${eds.length} endpoint descriptions`}`);
return { go: !reason, dry, reason, rowid: row?.rowid, slug: row?.slug, collection_id: row?.collection_id, new_description: String(row?.new_description || '').trim(), old_description: String(row?.old_description || '').trim(), source_hash: String(row?.source_hash || ''), spec_urls: String(row?.spec_urls || row?.spec_url || '').split('\n').map((s) => s.trim()).filter(Boolean), old_request_fields: parse(row?.old_request_fields, {}), endpoints: eds.slice(0, 150).map((x) => ({ id: x.id, name: x?.name || '', old: x?.old || '', description: String(x.description).trim() })) };
