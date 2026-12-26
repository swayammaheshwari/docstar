// Sources are searched once; later checks reuse what is saved on the row.
const e = context?.res?.load || {};
if (!e.go || !e.count) return { skipped: true };
if (e.row.docs_url || e.row.spec_url) return { reused: true, docs_url: e.row.docs_url || null, spec_url: e.row.spec_url || null, changelog_url: e.row.changelog_url || null, github_url: e.row.github_url || null };
// Official = the provider's own domain (the API host's, or one carrying its name) or its own GitHub org.
const isOfficial = (u) => {
  const m = String(u || '').toLowerCase().match(/^https?:\/\/(?:www\.)?([^/:?#]+)(?:\/([^/?#]*))?/);
  if (!m) return false;
  const h = m[1];
  const parts = h.split('.');
  const root = parts.slice(/^(co|com|net|org)$/.test(parts[parts.length - 2] || '') ? -3 : -2).join('.');
  const flat = (s) => String(s || '').replace(/[^a-z0-9]/g, '');
  const named = (x) => x.length >= 3 && (e.names || []).some((n) => n === x || (n.length >= 4 && x.includes(n)) || (x.length >= 4 && n.startsWith(x)));
  if (h === 'github.com' || h === 'raw.githubusercontent.com') return named(flat(m[2]));
  if (/^(github\.io|readme\.io|gitbook\.io|readthedocs\.io|herokuapp\.com|amazonaws\.com|appspot\.com|azurewebsites\.net|vercel\.app|netlify\.app|onrender\.com)$/.test(root)) return named(flat(h.slice(0, -root.length)));
  return root === e.hostRoot || named(flat(root.split('.')[0])) || named(flat(root));
};
const UA = { 'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36', Accept: 'text/html,application/json,text/plain,*/*' };
let r;
try {
  r = await runAgent({ inputData: { agent_id: '<source finder agent id>', thread_id: `apihub-sources-${e.slug}-${Date.now()}`, user: `Service: ${e.name}\nHub slug: ${e.slug}\nAPI host: ${e.host || 'unknown'}` } });
} catch (err) {
  return { spec_kind: 'none', evidence: [], confidence: 'low', dropped: [], error: `Source search failed: ${String(err?.message || JSON.stringify(err) || 'error').slice(0, 200)}` };
}
const text = String(r?.response?.data?.content || '');
let s = {};
try { s = JSON.parse(text.replace(/^\s*```(json)?/i, '').replace(/```\s*$/, '').trim()); } catch (err) { s = {}; }
const keys = ['docs_url', 'spec_url', 'changelog_url', 'github_url'];
const checks = await Promise.all(keys.map(async (k) => {
  if (!s?.[k]) return [k, null, null];
  if (!isOfficial(s[k])) return [k, 'not official', null];
  try { const res = await axios.get(s[k], { timeout: 8000, maxRedirects: 5, headers: UA, validateStatus: () => true, responseType: 'text', transformResponse: (x) => x }); return [k, res.status, res.status < 400 || [401, 403, 405, 429].includes(res.status) ? s[k] : null]; } catch (err) { return [k, 'error', null]; }
}));
const ok = Object.fromEntries(checks.map(([k, , v]) => [k, v]));
const dropped = checks.filter(([k, st, v]) => s?.[k] && !v).map(([k, st]) => `${k} (${st})`);
console.log(`### ${e.slug}: sources ${keys.filter((k) => ok[k]).join(', ') || 'none'}`);
return { ...ok, spec_kind: s?.spec_kind || 'none', evidence: s?.evidence || [], confidence: s?.confidence || 'low', dropped, usage: r?.response?.usage || null, error: text ? undefined : 'Source search returned no answer' };
