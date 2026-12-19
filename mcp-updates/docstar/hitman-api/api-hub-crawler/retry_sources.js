const e = context?.res?.get_endpoints || {};
const first = context?.res?.find_sources || {};
if (!e?.collection_id || first?.skipped) return { ...first, skipped: true };
if (first?.docs_url || first?.spec_url) return { ...first, retried: false };
const UA = { 'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36', Accept: 'text/html,application/json,text/plain,*/*' };
const root = String(e?.host || '').split('.').slice(-2).join('.');
let r;
try {
  r = await runAgent({ inputData: { agent_id: '6b250a266ad58e50b2266621', thread_id: `apihub-sources-${e?.slug}-retry-${Date.now()}`, user: `Service: ${e?.name}\nHub slug: ${e?.slug}\nAPI host: ${e?.host || 'unknown'}\nRetry: a first search found no usable official link. Search again for "${e?.name} API reference" and "${e?.name} developer documentation"${root ? `, and look for developer pages on ${root} or its developer subdomain` : ''}.` } });
} catch (err) {
  const error = [first?.error, `Retry search failed: ${String(err?.message || JSON.stringify(err) || 'error').slice(0, 200)}`].filter(Boolean).join('; ');
  console.log(`### ${e?.slug}: ${error}`);
  return { ...first, retried: true, error };
}
const text = String(r?.response?.data?.content || '');
let s = {};
try { s = JSON.parse(text.replace(/^\s*```(json)?/i, '').replace(/```\s*$/, '').trim()); } catch (err) { s = {}; }
const keys = ['docs_url', 'spec_url', 'changelog_url', 'github_url'];
const checks = await Promise.all(keys.map(async (k) => {
  if (!s?.[k]) return [k, null, null];
  try { const res = await axios.get(s[k], { timeout: 8000, maxRedirects: 5, headers: UA, validateStatus: () => true, responseType: 'text', transformResponse: (x) => x }); return [k, res.status, res.status < 400 || [401, 403, 405, 429].includes(res.status) ? s[k] : null]; } catch (err) { return [k, 'error', null]; }
}));
const ok = Object.fromEntries(checks.map(([k, , v]) => [k, v || first?.[k] || null]));
const dropped = [...(first?.dropped || []), ...checks.filter(([k, st, v]) => s?.[k] && !v).map(([k, st]) => `${k} (${st}, retry)`)];
console.log(`### ${e?.slug}: retry found ${keys.filter((k) => ok[k]).join(', ') || 'none'}`);
return { ...ok, spec_kind: s?.spec_kind || first?.spec_kind || 'none', evidence: [...(first?.evidence || []), ...(s?.evidence || [])], confidence: s?.confidence || first?.confidence || 'low', dropped, blocked: first?.blocked || [], retried: true, gtwy_cost: (first?.gtwy_cost || 0) + (r?.response?.usage?.cost || 0), error: (ok.docs_url || ok.spec_url) ? undefined : (first?.error || undefined) };
