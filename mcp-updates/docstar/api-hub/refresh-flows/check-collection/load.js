// One collection per call: {slug, rowid} from collection_findings. The rowid stands in for a key.
const body = context?.req?.body || {};
const slug = String(body.slug || '');
const rowid = String(body.rowid || '');
if (!slug || !rowid) throw new Error('Send {slug, rowid} from collection_findings');
const found = await getRows({ inputData: { table: 'tbl1222pe', filter_mode: 'key_value', key_value_columns: ['slug'], key_value_input_groups: { slug }, queryopt: { limit: '20' } } });
const row = (Array.isArray(found) ? found : (found?.rows || [])).find((x) => x?.rowid === rowid);
if (!row) throw new Error('No row with that slug and rowid');
const age = row.last_checked ? Date.now() - new Date(row.last_checked).getTime() : Infinity;
if (age < 20 * 3600 * 1000 && body.force !== true) return { go: false, slug, reason: 'checked in the last 20 hours' };
if (!row.collection_id) return { go: false, slug, reason: 'row has no collection_id' };
const res = await listEndpoints({ inputData: { collection_id: row.collection_id } });
const eps = Object.values(res?.data || {});
const clean = (s) => String(s || '').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').split('?')[0];
const lines = eps.map((e) => `${e?.id} | ${e?.requestType} | ${clean(e?.URL)} | ${e?.name}`);
const host = (clean(eps[0]?.URL).match(/^https?:\/\/([^/:]+)/) || [])[1] || '';
const hub = await axios.get('https://api.docstar.io/p/global-hub/search', { params: { q: slug, limit: 20 }, timeout: 8000 }).then((r) => r?.data).catch(() => null);
const listed = (hub?.collections || []).find((c) => c?.slug === slug);
const description = String(listed?.description ?? '').trim().replace(/^"([\s\S]*)"$/, '$1').trim();
// Used to tell the provider's own sites apart from everyone else's.
const flat = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
const names = [...new Set([flat(row.name || slug), flat(slug.split('_')[0])])].filter((n) => n.length >= 3);
const labels = host.toLowerCase().split('.');
const hostRoot = labels.slice(/^(co|com|net|org)$/.test(labels[labels.length - 2] || '') ? -3 : -2).join('.');
console.log(`### ${slug}: ${eps.length} endpoints`);
return { go: true, rowid, slug, name: row.name || slug, collection_id: row.collection_id, host, hostRoot, names, description, count: eps.length, lines: lines.join('\n'), row: { source_hash: row.source_hash || '', endpoint_hashes: row.endpoint_hashes || null, batch_status: row.batch_status || '', approved: row.approved === true || row.approved === 'true', docs_url: row.docs_url || '', spec_url: row.spec_url || '', changelog_url: row.changelog_url || '', github_url: row.github_url || '' } };
