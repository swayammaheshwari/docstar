// Adds hub collections missing from collection_findings (tbl1222pe). Inserts only; never updates or deletes.
const TABLE = 'tbl1222pe';
const LIMIT = Math.min(Math.max(Number(context?.req?.body?.limit) || 100, 1), 200);
const started = Date.now();
const HUB = 'https://api.docstar.io/p/global-hub';
const getJson = async (url, params) => { for (let i = 0; i < 3; i += 1) { try { const res = await axios.get(url, { params, timeout: 20000, maxContentLength: 80000000 }); return res.data; } catch (err) { if (err?.response?.status === 404 || i === 2) return null; await new Promise((r) => setTimeout(r, 1000 * (i + 1))); } } return null; };

// Read the table first: if it cannot be read, insert nothing (that would create duplicates).
const rows = [];
const seen = new Set();
for (let off = 0; off < 20000; off += 100) {
  const f = await getRows({ inputData: { table: TABLE, filter_mode: 'list_all', queryopt: { limit: '100', offset: String(off) } } });
  const page = Array.isArray(f) ? f : f?.rows;
  if (!page) { if (off > 0 && f?.message) break; throw new Error(`Could not read ${TABLE}: ${JSON.stringify(f || {}).slice(0, 200)}`); }
  const fresh = page.filter((r) => r?.rowid && !seen.has(r.rowid));
  fresh.forEach((r) => { seen.add(r.rowid); rows.push(r); });
  if (!fresh.length || page.length < 100) break;
}
const have = new Set(rows.map((r) => r?.slug).filter(Boolean));
if (!have.size) throw new Error(`Read no slugs from ${TABLE}; nothing added`);

const first = await getJson(HUB, { page: 1, limit: 50 });
if (!first?.collections) throw new Error('Could not read the global hub');
const total = Number(first.total) || 0;
const pages = Math.ceil(total / 50);
const hub = [...first.collections];
for (let p = 2; p <= pages; p += 5) {
  const batch = await Promise.all(Array.from({ length: Math.min(5, pages - p + 1) }, (_, i) => getJson(HUB, { page: p + i, limit: 50 })));
  if (batch.some((b) => !b?.collections)) throw new Error('A global hub page failed to load; nothing was added');
  batch.forEach((b) => hub.push(...b.collections));
}
const bySlug = new Map(hub.filter((c) => c?.slug).map((c) => [c.slug, c]));
const missing = [...bySlug.values()].filter((c) => !have.has(c.slug));
const picked = missing.slice(0, LIMIT);

const out = [];
for (let i = 0; i < picked.length; i += 5) {
  const got = await Promise.all(picked.slice(i, i + 5).map(async (c) => {
    const d = await getJson('https://api.docstar.io/p/getSideBarData', { slug: c.slug });
    return { name: c.name || c.slug, slug: c.slug, collection_id: d?.id || '', status: 'pending', approved: false, ...(d?.id ? {} : { notes: 'collection_id lookup failed' }) };
  }));
  out.push(...got);
}

let added = 0;
for (let i = 0; i < out.length; i += 25) {
  const chunk = out.slice(i, i + 25);
  await addRecords({ inputData: { table: TABLE, bulkAdd: true, includeLookupFields: false, addMissingOptions: false, records: JSON.stringify(chunk) } });
  added += chunk.length;
}
const notInHub = [...have].filter((s) => !bySlug.has(s));
const summary = { hub_total: total, hub_unique: bySlug.size, rows_before: rows.length, added, without_id: out.filter((x) => !x.collection_id).length, remaining: missing.length - added, not_in_hub: notInHub.slice(0, 50), not_in_hub_count: notInHub.length, seconds: Math.round((Date.now() - started) / 1000) };
console.log(`### sync: ${JSON.stringify(summary)}`);
return summary;
