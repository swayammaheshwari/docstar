const ev = context?.req?.body || {};
const evRow = ev?.row || {};
if (!evRow?.rowid) throw new Error('The update event has no row id.');
const found = await getRows({ inputData: { table: 'tbl1222pe', filter_mode: 'key_value', key_value_columns: ['slug'], key_value_input_groups: { slug: evRow?.slug || '' }, queryopt: { limit: '20' } } });
const row = (Array.isArray(found) ? found : (found?.rows || [])).find((x) => x?.rowid === evRow.rowid) || evRow;
let eds = row?.endpoint_descriptions;
if (typeof eds === 'string') { try { eds = JSON.parse(eds); } catch (err) { eds = []; } }
eds = (Array.isArray(eds) ? eds : []).filter((x) => x?.id && String(x?.description || '').trim());
const approved = row?.approved === true || row?.approved === 'true';
const done = row?.published_at && new Date(row.published_at) >= new Date(row?.last_checked || 0);
let reason = '';
if (!approved) reason = 'not approved';
else if (done) reason = 'already published after the last check';
else if (!row?.collection_id) reason = 'row has no collection_id';
else if (!String(row?.new_description || '').trim() && !eds.length) reason = 'nothing to publish';
console.log(`### ${row?.slug}: ${reason ? `skip (${reason})` : `publish collection description + ${eds.length} endpoint descriptions`}`);
return { go: !reason, reason, rowid: row?.rowid, slug: row?.slug, collection_id: row?.collection_id, new_description: String(row?.new_description || '').trim(), endpoints: eds.slice(0, 150).map((x) => ({ id: x.id, description: String(x.description).trim() })) };
