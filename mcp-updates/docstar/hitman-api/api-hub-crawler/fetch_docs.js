const src = context?.res?.retry_sources || context?.res?.find_sources || {};
const e = context?.res?.get_endpoints || {};
if (!e?.collection_id) return { used: '', skipped: true, text: '' };
const UA = { 'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36', Accept: 'application/json,text/plain,text/markdown,text/html,*/*' };
const get = async (url, timeout = 10000) => { try { const res = await axios.get(url, { timeout, headers: UA, maxContentLength: 60000000, validateStatus: () => true, responseType: 'text', transformResponse: (x) => x }); return res.status < 400 ? String(res.data || '') : ''; } catch (err) { return ''; } };
const getJson = async (url) => { try { const res = await axios.get(url, { timeout: 10000, headers: { ...UA, Accept: 'application/vnd.github+json' }, validateStatus: () => true }); return res.status < 400 ? res.data : null; } catch (err) { return null; } };
const originOf = (u) => (String(u || '').match(/^https?:\/\/[^/]+/) || [])[0] || '';
const resolve = (base, href) => /^https?:/i.test(href) ? href : (href.startsWith('/') ? originOf(base) + href : base.replace(/[^/]*$/, '') + href);
const isHtml = (t) => /<html|<!doctype html/i.test(String(t).slice(0, 500));
const strip = (t) => String(t).replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const tryJson = (t) => { try { return JSON.parse(t); } catch (err) { return null; } };
const METHODS = ['get', 'post', 'put', 'patch', 'delete'];
const opsOfJson = (spec) => Object.entries(spec?.paths || {}).flatMap(([p, ops]) => Object.entries(ops || {}).filter(([m]) => METHODS.includes(m)).map(([m, op]) => ({ m: m.toUpperCase(), p, t: `${op?.summary || ''} ${String(op?.description || '').replace(/\s+/g, ' ').slice(0, 300)}`.trim(), dep: !!op?.deprecated })));
const opsOfYaml = (raw) => {
  const lines = String(raw).split(/\r?\n/);
  const start = lines.findIndex((l) => /^paths:\s*$/.test(l));
  if (start < 0) return [];
  const ind = (l) => l.match(/^ */)[0].length;
  const out = [];
  let pathInd = null; let methInd = null; let curPath = null; let cur = null;
  for (let i = start + 1; i < lines.length; i += 1) {
    const l = lines[i];
    if (!l.trim() || /^\s*#/.test(l)) continue;
    const n = ind(l);
    if (n === 0) break;
    if (pathInd === null) pathInd = n;
    if (n === pathInd) { const m = l.match(/^\s*['"]?(\/[^'"]*?)['"]?\s*:\s*$/); curPath = m ? m[1] : null; methInd = null; cur = null; continue; }
    if (!curPath) continue;
    if (methInd === null && n > pathInd) methInd = n;
    if (n === methInd) { const m = l.match(/^\s*(get|post|put|patch|delete)\s*:\s*$/); cur = m ? { m: m[1].toUpperCase(), p: curPath, t: '', dep: false } : null; if (cur) out.push(cur); continue; }
    if (cur && n > methInd) { const sm = l.match(/^\s*summary:\s*['"]?(.*?)['"]?\s*$/); if (sm && !cur.t) cur.t = sm[1]; if (/^\s*deprecated:\s*true/.test(l)) cur.dep = true; }
  }
  return out;
};
const parseSpec = (raw) => { const j = tryJson(raw); if (j?.paths) return opsOfJson(j); if (/^\s*(openapi|swagger)\s*:/m.test(String(raw).slice(0, 5000))) return opsOfYaml(raw); return []; };
const stopWords = new Set(['https', 'http', 'www', 'api', 'apis', 'v1', 'v2', 'v3', 'list', 'get', 'create', 'update', 'delete', 'com', 'json', 'the', 'and', 'for', 'with', 'oauth', 'token']);
const apiTokens = [...new Set(String(e?.lines || '').toLowerCase().split('\n').flatMap((l) => `${(l.split(' | ')[2] || '').replace(/^https?:\/\/[^/]+/, '')} ${l.split(' | ')[3] || ''}`.split(/[^a-z]+/)).filter((w) => w.length > 3 && !stopWords.has(w)))];
const warnings = [];
const githubSpecFiles = async (url) => {
  const m = String(url).match(/^https?:\/\/github\.com\/([^/]+)\/([^/#?]+)(?:\/(?:blob|tree)\/([^/]+)\/?(.*))?/i);
  if (!m) return [];
  const [, o, rp, branchIn, sub] = m;
  const repo = rp.replace(/\.git$/, '');
  if (branchIn && /\.(json|ya?ml)$/i.test(sub)) return [`https://raw.githubusercontent.com/${o}/${repo}/${branchIn}/${sub}`];
  let branch = branchIn || (await getJson(`https://api.github.com/repos/${o}/${repo}`))?.default_branch || '';
  let paths = null;
  if (branch) { const tree = await getJson(`https://api.github.com/repos/${o}/${repo}/git/trees/${branch}?recursive=1`); if (Array.isArray(tree?.tree)) paths = tree.tree.filter((f) => f?.type === 'blob').map((f) => f.path); }
  if (!paths) {
    for (const b of branch ? [branch] : ['main', 'master']) {
      const j = await getJson(`https://data.jsdelivr.com/v1/packages/gh/${o}/${repo}@${b}?structure=flat`);
      if (Array.isArray(j?.files)) { paths = j.files.map((f) => String(f?.name || '').replace(/^\//, '')); branch = b; break; }
    }
  }
  if (!paths) { warnings.push(`GitHub file list unavailable for ${o}/${repo} (GitHub rate limit, and jsDelivr could not list it)`); return []; }
  const files = paths.filter((f) => /\.(json|ya?ml)$/i.test(f) && (!sub || f.startsWith(sub)) && /openapi|swagger|spec|api/i.test(f) && !/package|tsconfig|\.github\/|node_modules|(^|\/)(tests?|examples?|fixtures?)|schema\.json$/i.test(f)).map((path) => ({ path }));
  const tok = (p) => { const segs = p.toLowerCase().split(/[^a-z]+/); return apiTokens.filter((w) => segs.includes(w)).length; };
  const rank = (p) => (/ghes|ghec|next|preview|beta|canary|deprecated|dereferenced|sdk/i.test(p) ? 100 : 0) + (/\.json$/i.test(p) ? 0 : 10) - tok(p) * 20 + p.length / 100;
  return files.map((f) => f.path).sort((a, b) => rank(a) - rank(b)).slice(0, 4).map((p) => `https://raw.githubusercontent.com/${o}/${repo}/${branch}/${p}`);
};
const norm = (p) => String(p || '').toLowerCase().replace(/\{[^}]*\}|:[a-z_]+/gi, '{}').replace(/\/+$/, '');
const ourOps = String(e?.lines || '').split('\n').map((l) => ({ m: String(l.split(' | ')[1] || '').trim().toUpperCase(), p: norm((l.split(' | ')[2] || '').replace(/^https?:\/\/[^/]+/, '')) })).filter((x) => x.p);
const deep = (p) => p.split('/').filter(Boolean).length >= 2;
const matches = (op) => { const n = norm(op?.p); return n && ourOps.filter((x) => x.m === op?.m).map((x) => x.p).some((o) => o === n || (deep(n) && o.endsWith(n)) || (deep(o) && n.endsWith(o)) || (o.split('/').filter(Boolean).length > 1 && n === `/${o.split('/').filter(Boolean).slice(1).join('/')}`)); };
let used = '';
let ops = [];
let specUrl = '';
const specUrls = [];
const githubish = [src?.spec_url, src?.github_url].filter((u) => /github\.com\//i.test(u || ''));
let candidates = src?.spec_url && !/github\.com\//i.test(src.spec_url) ? [src.spec_url] : [];
for (const g of githubish.slice(0, 1)) candidates = candidates.concat(await githubSpecFiles(g));
if (!candidates.length) candidates = [src?.docs_url, e?.host ? `https://${e.host}` : ''].filter(Boolean).map((u) => `${originOf(u)}/openapi.json`);
const fromRepo = candidates.some((c) => /raw\.githubusercontent\.com/.test(c));
for (const cand of [...new Set(candidates)].slice(0, 4)) {
  if (ops.length && !fromRepo) break;
  const raw = await get(cand, 20000);
  if (!raw) continue;
  const found = parseSpec(raw);
  if (found.length) { ops = ops.concat(found); used = 'spec'; specUrl = specUrl || cand; specUrls.push(cand); continue; }
  if (ops.length) continue;
  if (isHtml(raw)) {
    const links = [...new Set((raw.match(/href=["']([^"']+\.(json|ya?ml))["']/gi) || []).map((h) => h.replace(/^href=["']|["']$/g, '')))].slice(0, 3).map((h) => resolve(cand, h));
    const specs = await Promise.all(links.map(async (l) => parseSpec(await get(l, 15000))));
    ops = specs.flat();
    links.forEach((l, i) => { if (specs[i]?.length) specUrls.push(l); });
    if (ops.length) { used = 'spec'; specUrl = specUrls[0]; }
  }
}
ops = [...new Map(ops.map((o) => [`${o.m} ${norm(o.p)}`, o])).values()];
const matched = ops.filter((o) => matches(o));
const ordered = [...matched, ...ops.filter((o) => !matches(o))];
let text = ordered.map((o) => `${o.m} ${o.p}: ${o.dep ? '[DEPRECATED] ' : ''}${o.t}`).join('\n');
const pages = [];
if (text.length < 1500 && src?.docs_url) {
  const llmsRaw = await get(`${originOf(src.docs_url)}/llms.txt`);
  const llms = llmsRaw && !isHtml(llmsRaw) ? llmsRaw : '';
  const tokens = apiTokens;
  if (llms) {
    const links = [...llms.matchAll(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g)].map((m) => ({ t: m[1], u: m[2], s: tokens.filter((w) => `${m[1]} ${m[2]}`.toLowerCase().includes(w)).length + (/reference|api/i.test(m[2]) ? 1 : 0) })).filter((x) => x.s > 1).sort((a, b) => b.s - a.s);
    const top = [...new Map(links.map((x) => [x.u, x])).values()].slice(0, 3);
    const got = await Promise.all(top.map(async (x) => { const t = await get(x.u); return t ? `## ${x.t} (${x.u})\n${(isHtml(t) ? strip(t) : t).slice(0, 15000)}` : ''; }));
    pages.push(...got.filter(Boolean));
    used = used ? `${used}+llms` : (pages.length ? `llms.txt+${pages.length} pages` : 'llms.txt');
    let extra = '';
    if (!pages.length && llms.length < 3000) { const md = await get(`${src.docs_url.replace(/\/$/, '')}.md`); extra = md && !isHtml(md) ? md : strip(await get(src.docs_url)); if (extra) used = `${used}+docs`; }
    text = [text, ...pages, llms.slice(0, pages.length ? 8000 : 40000), extra].filter(Boolean).join('\n\n');
  } else {
    const md = await get(`${src.docs_url.replace(/\/$/, '')}.md`);
    const page = md && !isHtml(md) ? md : strip(await get(src.docs_url));
    used = used ? `${used}+docs` : (md && !isHtml(md) ? 'docs_md' : (page ? 'docs_page' : ''));
    text = `${text}\n${page}`.trim();
  }
}
console.log(`### ${e?.slug}: fetched ${used || 'nothing'}, ${ops.length} spec operations (${matched.length} match ours), ${text.length} chars${warnings.length ? `; ${warnings.join('; ')}` : ''}`);
return { used, spec_url: ops.length ? specUrl : null, spec_urls: specUrls, provider_ops: ops.length || null, matched_ops: ops.length ? matched.length : null, deprecated_ops: ops.filter((o) => o.dep).length, pages: pages.length, warning: warnings.join('; ') || undefined, text: text.slice(0, 60000) };
