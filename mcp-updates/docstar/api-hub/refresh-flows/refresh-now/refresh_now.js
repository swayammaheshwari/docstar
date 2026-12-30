// The "Refresh now" button on docstar.io/admin: checks up to five hub collections straight away and sends
// the changed ones to the writing batch at once, without waiting for the night run.
// Body: {slugs: [..1 to 5]}. Header x-hub-key, which the website verifies (this flow holds no key).
const CHECK_URL = '<check-collection webhook>';
const SUBMIT_URL = '<submit-batch webhook>';
const VERIFY_URL = 'https://docstar.io/api/internal/hub/targets';
const key = String(context?.req?.headers?.['x-hub-key'] || '');
if (key.length < 24) return { ok: false, error: 'unauthorized' };
// An empty body is never a valid event: 400 means the key passed, anything else means it did not.
const auth = await axios.post(VERIFY_URL, {}, { headers: { 'x-hub-key': key }, timeout: 6000, validateStatus: () => true }).then((r) => r.status).catch(() => 0);
if (auth !== 400) return { ok: false, error: 'unauthorized' };
const asked = Array.isArray(context?.req?.body?.slugs) ? context.req.body.slugs : [];
const slugs = [...new Set(asked.map((s) => String(s || '').trim()).filter(Boolean))];
if (!slugs.length || slugs.length > 5) return { ok: false, error: 'send 1 to 5 slugs' };
const results = await Promise.all(slugs.map(async (slug) => {
  const found = await getRows({ inputData: { table: 'tbl1222pe', filter_mode: 'key_value', key_value_columns: ['slug'], key_value_input_groups: { slug }, queryopt: { limit: '20' } } });
  const row = (Array.isArray(found) ? found : (found?.rows || [])).find((r) => r?.slug === slug && r.rowid && r.collection_id);
  if (!row) return { slug, status: 'not_listed' };
  if (row.batch_status === 'submitted') return { slug, status: 'writing' };
  if (row.batch_status === 'queued') return { slug, status: 'sent' };
  // A check that outlasts this wait still finishes by itself; the night run then sends it.
  const res = await axios.post(CHECK_URL, { slug, rowid: row.rowid, force: true }, { timeout: 40000 }).then((r) => r.data).catch(() => null);
  if (res?.result === 'changed') return { slug, status: 'sent' };
  if (res?.result === 'unchanged') return { slug, status: 'unchanged' };
  if (res?.result === 'error') return { slug, status: 'failed', reason: String(res.failure || '').slice(0, 160) };
  return { slug, status: 'checking' };
}));
if (results.some((r) => r.status === 'sent')) await axios.post(SUBMIT_URL, { limit: 20 }, { timeout: 6000 }).catch(() => null);
console.log(`### refresh now: ${results.map((r) => `${r.slug} ${r.status}`).join(', ')}`);
return { ok: true, results };
