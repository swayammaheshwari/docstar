// Official sources only, one kind per collection: a Swagger/OpenAPI file, else the provider's docs pages.
const found = context?.res?.retry_sources || context?.res?.find_sources || {};
const e = context?.res?.load || {};
if (!e.go || !e.count) return { used: '', chars: 0, text: '' };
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
const KEYS = ['docs_url', 'spec_url', 'changelog_url', 'github_url'];
const unofficial = KEYS.filter((k) => found[k] && !isOfficial(found[k]));
const src = Object.fromEntries(KEYS.map((k) => [k, found[k] && isOfficial(found[k]) ? found[k] : null]));
const UA = { 'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36', Accept: 'application/json,text/plain,text/markdown,text/html,*/*' };
const get = async (url, timeout = 10000) => { try { const res = await axios.get(url, { timeout, headers: UA, maxContentLength: 60000000, validateStatus: () => true, responseType: 'text', transformResponse: (x) => x }); return res.status < 400 ? String(res.data || '') : ''; } catch (err) { return ''; } };
const getJson = async (url) => { try { const res = await axios.get(url, { timeout: 10000, headers: { ...UA, Accept: 'application/vnd.github+json' }, validateStatus: () => true }); return res.status < 400 ? res.data : null; } catch (err) { return null; } };
const originOf = (u) => (String(u || '').match(/^https?:\/\/[^/]+/) || [])[0] || '';
const resolve = (base, href) => /^https?:/i.test(href) ? href : (href.startsWith('/') ? originOf(base) + href : base.replace(/[^/]*$/, '') + href);
const isHtml = (t) => /<html|<!doctype html/i.test(String(t).slice(0, 500));
const strip = (t) => String(t).replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const tryJson = (t) => { try { return JSON.parse(t); } catch (err) { return null; } };
const hash = (s) => { let a = 0x811c9dc5; let b = 0x1000193; for (let i = 0; i < s.length; i += 1) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 16777619) >>> 0; b = Math.imul(b ^ c, 2246822519) >>> 0; } return a.toString(16).padStart(8, '0') + b.toString(16).padStart(8, '0'); };
const METHODS = ['get', 'post', 'put', 'patch', 'delete'];
const opsOfJson = (spec) => {
  const memo = new Map();
  const canon = (v) => {
    if (Array.isArray(v)) return `[${v.map(canon).join(',')}]`;
    if (v && typeof v === 'object') {
      if (typeof v.$ref === 'string') {
        if (!memo.has(v.$ref)) { memo.set(v.$ref, v.$ref); const t = v.$ref.replace(/^#\//, '').split('/').reduce((o, k) => o?.[k.replace(/~1/g, '/').replace(/~0/g, '~')], spec); memo.set(v.$ref, hash(t === undefined ? v.$ref : canon(t))); }
        return memo.get(v.$ref);
      }
      return `{${Object.keys(v).sort().filter((k) => k !== 'example' && k !== 'examples' && !k.startsWith('x-')).map((k) => `${k}:${canon(v[k])}`).join(',')}}`;
    }
    return JSON.stringify(v) || '';
  };
  return Object.entries(spec?.paths || {}).flatMap(([p, ops]) => Object.entries(ops || {}).filter(([m]) => METHODS.includes(m)).map(([m, op]) => ({ m: m.toUpperCase(), p, t: `${op?.summary || ''} ${String(op?.description || '').replace(/\s+/g, ' ').slice(0, 300)}`.trim(), dep: !!op?.deprecated, h: hash(canon([op, ops?.parameters || []])) })));
};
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
    if (n === methInd) { const m = l.match(/^\s*(get|post|put|patch|delete)\s*:\s*$/); cur = m ? { m: m[1].toUpperCase(), p: curPath, t: '', dep: false, raw: [] } : null; if (cur) out.push(cur); continue; }
    if (cur && n > methInd) { cur.raw.push(l.trim()); const sm = l.match(/^\s*summary:\s*['"]?(.*?)['"]?\s*$/); if (sm && !cur.t) cur.t = sm[1]; if (/^\s*deprecated:\s*true/.test(l)) cur.dep = true; }
  }
  return out.map(({ raw: r, ...o }) => ({ ...o, h: hash(r.join('\n')) }));
};
// Only a file that declares itself Swagger or OpenAPI counts as a spec.
const parseSpec = (raw) => { const j = tryJson(raw); if (j) return (j.openapi || j.swagger) && j.paths ? opsOfJson(j) : []; if (/^\s*["']?(openapi|swagger)["']?\s*:/m.test(String(raw).slice(0, 5000))) return opsOfYaml(raw); return []; };
const stopWords = new Set(['https', 'http', 'www', 'api', 'apis', 'v1', 'v2', 'v3', 'list', 'get', 'create', 'update', 'delete', 'com', 'json', 'the', 'and', 'for', 'with', 'oauth', 'token']);
const apiTokens = [...new Set(String(e.lines || '').toLowerCase().split('\n').flatMap((l) => `${(l.split(' | ')[2] || '').replace(/^https?:\/\/[^/]+/, '')} ${l.split(' | ')[3] || ''}`.split(/[^a-z]+/)).filter((w) => w.length > 3 && !stopWords.has(w)))];
const warnings = [];
// From GitHub only Swagger/OpenAPI files are read: no source code, no README.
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
  if (!paths) { warnings.push(`GitHub file list unavailable for ${o}/${repo}`); return []; }
  const files = paths.filter((f) => /\.(json|ya?ml)$/i.test(f) && (!sub || f.startsWith(sub)) && /openapi|swagger/i.test(f) && !/package|tsconfig|\.github\/|node_modules|(^|\/)(tests?|examples?|fixtures?)|schema\.json$/i.test(f));
  const tok = (p) => { const segs = p.toLowerCase().split(/[^a-z]+/); return apiTokens.filter((w) => segs.includes(w)).length; };
  const rank = (p) => (/ghes|ghec|next|preview|beta|canary|deprecated|dereferenced|sdk/i.test(p) ? 100 : 0) + (/\.json$/i.test(p) ? 0 : 10) - tok(p) * 20 + p.length / 100;
  return files.sort((a, b) => rank(a) - rank(b)).slice(0, 4).map((p) => `https://raw.githubusercontent.com/${o}/${repo}/${branch}/${p}`);
};
const norm = (p) => String(p || '').toLowerCase().replace(/\{[^}]*\}|:[a-z_]+/gi, '{}').replace(/\/+$/, '');
const ourOps = String(e.lines || '').split('\n').map((l) => ({ m: String(l.split(' | ')[1] || '').trim().toUpperCase(), p: norm((l.split(' | ')[2] || '').replace(/^https?:\/\/[^/]+/, '')) })).filter((x) => x.p);
const deep = (p) => p.split('/').filter(Boolean).length >= 2;
const matches = (op) => { const n = norm(op?.p); return n && ourOps.filter((x) => x.m === op?.m).map((x) => x.p).some((o) => o === n || (deep(n) && o.endsWith(n)) || (deep(o) && n.endsWith(o)) || (o.split('/').filter(Boolean).length > 1 && n === `/${o.split('/').filter(Boolean).slice(1).join('/')}`)); };
let used = '';
let ops = [];
const specUrls = [];
let candidates = src.spec_url && !/github\.com\//i.test(src.spec_url) ? [src.spec_url] : [];
if (!candidates.length) {
  const repo = [src.spec_url, src.github_url].find((u) => /github\.com\//i.test(u || ''));
  if (repo) candidates = await githubSpecFiles(repo);
}
if (!candidates.length) candidates = [src.docs_url && `${originOf(src.docs_url)}/openapi.json`, e.host && `https://${e.host}/openapi.json`].filter(Boolean);
const fromRepo = candidates.some((c) => /raw\.githubusercontent\.com/.test(c));
for (const cand of [...new Set(candidates)].slice(0, 4)) {
  if (ops.length && !fromRepo) break;
  const raw = await get(cand, 20000);
  if (!raw) continue;
  const hits = parseSpec(raw);
  if (hits.length) { ops = ops.concat(hits); used = 'spec'; specUrls.push(cand); continue; }
  if (ops.length) continue;
  if (isHtml(raw)) {
    const links = [...new Set((raw.match(/href=["']([^"']+\.(json|ya?ml))["']/gi) || []).map((h) => h.replace(/^href=["']|["']$/g, '')))].map((h) => resolve(cand, h)).filter(isOfficial).slice(0, 3);
    for (const l of links) {
      const more = parseSpec(await get(l, 15000));
      if (more.length) { ops = more; used = 'spec'; specUrls.push(l); break; }
    }
  }
}
ops = [...new Map(ops.map((o) => [`${o.m} ${norm(o.p)}`, o])).values()];
const matched = ops.filter(matches);
let text = [...matched, ...ops.filter((o) => !matches(o))].map((o) => `${o.m} ${o.p}: ${o.dep ? '[DEPRECATED] ' : ''}${o.t}`).join('\n');
// Docs pages are read only when there is no spec, so two sources never disagree.
const docsUrl = src.docs_url && !/github\.com|githubusercontent\.com/i.test(src.docs_url) ? src.docs_url : '';
if (!ops.length && docsUrl) {
  // The saved API page is always read first; llms.txt only adds to it. Many llms.txt files are a company overview.
  const origin = originOf(docsUrl);
  const [md, html, llmsRaw] = await Promise.all([get(`${docsUrl.replace(/[#?].*$/, '').replace(/\/$/, '')}.md`), get(docsUrl), get(`${origin}/llms.txt`)]);
  const isMd = !!md && !isHtml(md);
  const page = (isMd ? md : strip(html)).trim();
  const llms = llmsRaw && !isHtml(llmsRaw) ? llmsRaw : '';
  // How many of our own endpoint paths a text mentions: the sign that it really documents the API.
  const words = [...new Set(ourOps.map((x) => x.p.split('/').filter((s) => s.length > 2 && !s.includes('{}') && !/^(api|v\d+)$/.test(s)).pop()).filter(Boolean))];
  const hits = (t) => { const low = String(t).toLowerCase(); return words.filter((w) => low.includes(`/${w}`)).length; };
  const links = [...llms.matchAll(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g)].map((m) => ({ t: m[1], u: m[2], s: apiTokens.filter((w) => `${m[1]} ${m[2]}`.toLowerCase().includes(w)).length + (/reference|api/i.test(m[2]) ? 1 : 0) })).filter((x) => x.s > 1 && x.u.replace(/\/$/, '') !== docsUrl.replace(/\/$/, '') && isOfficial(x.u) && !/github\.com|githubusercontent\.com/i.test(x.u)).sort((a, b) => b.s - a.s);
  const top = [...new Map(links.map((x) => [x.u, x])).values()].slice(0, 3);
  const got = await Promise.all(top.map(async (x) => { const t = await get(x.u); return t ? `## ${x.t} (${x.u})\n${(isHtml(t) ? strip(t) : t).slice(0, 15000)}` : ''; }));
  const pages = got.filter(Boolean);
  // llms.txt itself is kept only when it documents our endpoints (a full-text llms.txt).
  const keepLlms = llms && hits(llms) > 0;
  const full = keepLlms ? llms.slice(0, 40000) : '';
  const main = page.slice(0, pages.length || full ? 30000 : 60000);
  // the source that documents more of our endpoints goes first, so the length cap never cuts it
  const parts = (full && hits(full) > hits(main) ? [full, main, ...pages] : [main, ...pages, full]).filter(Boolean);
  used = [page ? (isMd ? 'docs_md' : 'docs_page') : '', pages.length ? `llms.txt ${pages.length} pages` : '', keepLlms ? 'llms.txt' : ''].filter(Boolean).join('+');
  text = parts.join('\n\n');
}
text = text.slice(0, 60000);
const endpointHashes = Object.fromEntries(ops.map((o) => [`${o.m} ${o.p}`, o.h]));
const stable = text.toLowerCase().replace(/\b\d+\s+(second|minute|hour|day|week|month|year)s?\s+ago\b/g, '').replace(/\b[a-f0-9]{24,}\b/g, '').replace(/\s+/g, ' ').trim();
const sourceHash = ops.length ? `spec:${hash(Object.entries(endpointHashes).map(([k, v]) => `${k}=${v}`).sort().join('\n'))}` : (stable ? `docs:${hash(stable)}` : '');
console.log(`### ${e.slug}: read ${used || 'nothing'}, ${ops.length} spec operations, ${text.length} chars, ${sourceHash}`);
return { used, chars: text.trim().length, spec_urls: specUrls, provider_ops: ops.length || null, source_hash: sourceHash, endpoint_hashes: endpointHashes, unofficial, warning: warnings.join('; ') || undefined, text };
