const e = context?.res?.get_endpoints || {};
if (!e?.collection_id) return { skipped: true, reason: 'get_endpoints failed' };
const UA = { 'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36', Accept: 'text/html,application/json,text/plain,*/*' };
let r;
try {
  r = await runAgent({ inputData: { agent_id: '6b250a266ad58e50b2266621', thread_id: `apihub-sources-${e?.slug}-${Date.now()}`, user: `Service: ${e?.name}\nHub slug: ${e?.slug}\nAPI host: ${e?.host || 'unknown'}` } });
} catch (err) {
  const error = `Source search failed: ${String(err?.message || JSON.stringify(err) || 'error').slice(0, 200)}`;
  console.log(`### ${e?.slug}: ${error}`);
  return { spec_kind: 'none', evidence: [], confidence: 'low', dropped: [], blocked: [], error };
}
const text = String(r?.response?.data?.content || '');
let s = {};
try { s = JSON.parse(text.replace(/^\s*```(json)?/i, '').replace(/```\s*$/, '').trim()); } catch (err) { s = {}; }
const keys = ['docs_url', 'spec_url', 'changelog_url', 'github_url'];
const checks = await Promise.all(keys.map(async (k) => {
  if (!s?.[k]) return [k, null, null];
  try { const res = await axios.get(s[k], { timeout: 8000, maxRedirects: 5, headers: UA, validateStatus: () => true, responseType: 'text', transformResponse: (x) => x }); return [k, res.status, res.status < 400 || [401, 403, 405, 429].includes(res.status) ? s[k] : null]; } catch (err) { return [k, 'error', null]; }
}));
const ok = Object.fromEntries(checks.map(([k, , v]) => [k, v]));
const blocked = checks.filter(([, st, v]) => v && st >= 400).map(([k, st]) => `${k} (${st})`);
const dropped = checks.filter(([k, st, v]) => s?.[k] && !v).map(([k, st]) => `${k} (${st})`);
console.log(`### ${e?.slug}: sources found ${keys.filter((k) => ok[k]).join(', ') || 'none'}${dropped.length ? `; dropped ${dropped.join(', ')}` : ''}${blocked.length ? `; kept but bot-blocked ${blocked.join(', ')}` : ''}`);
return { ...ok, spec_kind: s?.spec_kind || 'none', evidence: s?.evidence || [], confidence: s?.confidence || 'low', dropped, blocked, gtwy_cost: r?.response?.usage?.cost, error: text ? undefined : 'Source search returned no answer' };
