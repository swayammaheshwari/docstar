// The daily run of the API Hub collection refresh. Cron: every 5 minutes, 1-5 AM IST.
// 01:00-03:55 checks today's collections a few at a time (01:00 also adds new hub collections).
// 04:00-05:55 sends what changed to the writing batch; publishing follows from Collect batch.
// Pausing this flow stops the refresh. Body for manual runs: {mode: 'check'|'submit', count, dry_run}.
const DAYS = 14; // every hub collection is checked once in this many days
const SPARE = 20; // room for table rows the hub count leaves out
const RUNS = 36; // check runs a night: 01:00-03:55
const CHECK_URL = '<check-collection webhook>';
const SUBMIT_URL = '<submit-batch webhook>';
const SYNC_URL = '<sync-collections webhook>';
const TABLE = 'tbl1222pe';
const body = context?.req?.body || {};
const ist = new Date(Date.now() + 330 * 60000);
const hour = ist.getUTCHours();
const slot = (hour - 1) * 12 + Math.floor(ist.getUTCMinutes() / 5);
const mode = body.mode || (hour >= 1 && hour <= 3 ? 'check' : hour === 4 || hour === 5 ? 'submit' : 'idle');
const post = (url, data) => axios.post(url, data, { timeout: 45000 }).then((r) => r.data).catch((e) => ({ error: String(e?.message || 'call failed').slice(0, 200) }));
const rowsFor = async (inputData) => { const f = await getRows({ inputData: { table: TABLE, ...inputData } }); return Array.isArray(f) ? f : (f?.rows || []); };
const busy = (r) => r.batch_status === 'queued' || r.batch_status === 'submitted';

if (mode === 'submit') {
  // A batch that has not answered in 48 hours is put back in the queue.
  let requeued = [];
  if (slot === RUNS && !body.dry_run) {
    const sent = await rowsFor({ filter_mode: 'key_value', key_value_columns: ['batch_status'], key_value_input_groups: { batch_status: 'submitted' }, queryopt: { limit: '100' } });
    requeued = sent.filter((r) => r?.rowid && r.batch_status === 'submitted' && Date.now() - Number(String(r.batch_id || '').split('-')[1] || Date.now()) > 48 * 3600000);
    if (requeued.length) await updateRows({ inputData: { table: TABLE, bulkUpdate: true, includeLookupFields: false, addMissingOptions: false, records: JSON.stringify(requeued.map((r) => ({ rowid: r.rowid, batch_status: 'queued' }))) } });
  }
  const submit = await post(SUBMIT_URL, { limit: 20, ...(body.dry_run ? { dry_run: true } : {}) });
  console.log(`### submit: ${JSON.stringify(submit).slice(0, 300)}`);
  return { mode, requeued: requeued.map((r) => r.slug), submit };
}
if (mode !== 'check') return { mode: 'idle' };

// A day's share is the whole hub divided by DAYS, spread over the check runs.
const hub = await axios.get('https://api.docstar.io/p/global-hub', { params: { limit: 1 }, timeout: 8000 }).then((r) => r.data).catch(() => null);
const total = (Number(hub?.total) || 1889) + SPARE;
const perDay = Math.ceil(total / DAYS);
const inSlot = slot >= 0 && slot < RUNS;
const before = inSlot ? Math.floor((slot * perDay) / RUNS) : 0;
const count = body.count ? Math.min(Number(body.count) || 0, 10) : inSlot ? Math.floor(((slot + 1) * perDay) / RUNS) - before : 0;
const sync = slot === 0 && !body.mode ? post(SYNC_URL, { limit: 50 }) : null;
const usable = (r) => r?.rowid && r.slug && r.collection_id && !busy(r);
const picked = [];
if (count) {
  // Never-checked rows first, in random order so that one that keeps failing cannot block the rest.
  const fresh = (await rowsFor({ filter_mode: 'key_value', key_value_columns: ['status'], key_value_input_groups: { status: 'pending' }, queryopt: { limit: '100' } })).filter((r) => usable(r) && !r.last_checked);
  while (picked.length < count && fresh.length) picked.push(fresh.splice(Math.floor(Math.random() * fresh.length), 1)[0]);
}
if (picked.length < count) {
  // Nothing new left: go through the table by position, one DAYS-th of it each day.
  const day = Math.floor(ist.getTime() / 86400000);
  const page = await rowsFor({ filter_mode: 'list_all', queryopt: { limit: String(count - picked.length), offset: String(((day % DAYS) * perDay + before + picked.length) % total) } });
  const old = (r) => !r.last_checked || Date.now() - new Date(r.last_checked).getTime() > 20 * 3600000;
  picked.push(...page.filter((r) => usable(r) && old(r) && !picked.some((p) => p.rowid === r.rowid)).slice(0, count - picked.length));
}
if (body.dry_run) return { mode, slot, perDay, count, picked: picked.map((r) => r.slug) };
const checked = await Promise.all(picked.map(async (r) => {
  const res = await post(CHECK_URL, { slug: r.slug, rowid: r.rowid });
  return { slug: r.slug, result: res?.result || res?.error || 'no result', failure: res?.failure ? String(res.failure).slice(0, 160) : undefined };
}));
const synced = sync ? await sync : undefined;
console.log(`### check ${slot}: ${checked.map((c) => `${c.slug} ${c.result}`).join(', ') || 'nothing'}${synced ? ` | sync ${JSON.stringify(synced).slice(0, 160)}` : ''}`);
return { mode, slot, perDay, count, checked, synced };
