const e = context?.res?.load || {};
const first = context?.res?.find_sources || {};
if (!e.go || first.skipped || first.reused || first.docs_url || first.spec_url) return first;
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
const root = String(e.host || '').split('.').slice(-2).join('.');
let r;
try {
  r = await runAgent({ inputData: { agent_id: '<source finder agent id>', thread_id: `apihub-sources-${e.slug}-retry-${Date.now()}`, user: `Service: ${e.name}\nHub slug: ${e.slug}\nAPI host: ${e.host || 'unknown'}\nRetry: a first search found no usable official link. Search again for "${e.name} API reference" and "${e.name} developer documentation"${root ? `, and look for developer pages on ${root} or its developer subdomain` : ''}.` } });
} catch (err) {
  return { ...first, error: `Retry search failed: ${String(err?.message || JSON.stringify(err) || 'error').slice(0, 200)}` };
}
const text = String(r?.response?.data?.content || '');
let s = {};
try { s = JSON.parse(text.replace(/^\s*```(json)?/i, '').replace(/```\s*$/, '').trim()); } catch (err) { s = {}; }
const keys = ['docs_url', 'spec_url', 'changelog_url', 'github_url'];
const checks = await Promise.all(keys.map(async (k) => {
  if (!s?.[k] || !isOfficial(s[k])) return [k, null];
  try { const res = await axios.get(s[k], { timeout: 8000, maxRedirects: 5, headers: UA, validateStatus: () => true, responseType: 'text', transformResponse: (x) => x }); return [k, res.status < 400 || [401, 403, 405, 429].includes(res.status) ? s[k] : null]; } catch (err) { return [k, null]; }
}));
const ok = Object.fromEntries(checks.map(([k, v]) => [k, v || first[k] || null]));
console.log(`### ${e.slug}: retry found ${keys.filter((k) => ok[k]).join(', ') || 'none'}`);
return { ...first, ...ok, spec_kind: s?.spec_kind || first.spec_kind || 'none', evidence: [...(first.evidence || []), ...(s?.evidence || [])], confidence: s?.confidence || first.confidence || 'low', retry_usage: r?.response?.usage || null, error: (ok.docs_url || ok.spec_url) ? undefined : first.error };
