// Enrich flow step: plan_new_endpoints (runs after fetch_docs, no AI).
// Finds provider operations in the OpenAPI spec that our DocStar collection does not have,
// builds a DocStar Create Endpoint payload for each, and queues them in the new_endpoints
// table (tbl52ug13) as pending. At most 150 rows per collection (pending + created + failed).
// Publish creates them in DocStar once the collection is approved.
const CAP = 150;
const TABLE = 'tbl52ug13';
const e = context?.res?.get_endpoints || {};
const d = context?.res?.fetch_docs || {};
if (!e?.collection_id) return { skipped: true, reason: 'get_endpoints failed' };
const UA = { 'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36', Accept: 'application/json,*/*' };
const get = async (url) => { try { const res = await axios.get(url, { timeout: 30000, headers: UA, maxContentLength: 80000000, validateStatus: () => true, responseType: 'text', transformResponse: (x) => x }); return res.status < 400 ? String(res.data || '') : ''; } catch (err) { return ''; } };
const tryJson = (t) => { try { return JSON.parse(t); } catch (err) { return null; } };
const urls = [...new Set([...(d?.spec_urls || []), d?.spec_url].filter(Boolean))];
const candidates = [...new Set(urls.flatMap((u) => (/\.ya?ml(\?|$)/i.test(u) ? [u.replace(/\.ya?ml(\?|$)/i, '.json$1')] : [u])))].sort((a, b) => (/sdk|ghes|ghec/i.test(a) ? 1 : 0) - (/sdk|ghes|ghec/i.test(b) ? 1 : 0));
let spec = null;
let specUrl = '';
for (const u of candidates.slice(0, 4)) { const j = tryJson(await get(u)); if (j?.paths) { spec = j; specUrl = u; break; } }
if (!spec) { console.log(`### ${e?.slug}: no JSON spec to plan new endpoints from (${urls.length ? 'only YAML or unreadable' : 'no spec found'})`); return { skipped: true, reason: urls.length ? 'Spec is YAML or unreadable; new endpoints need a JSON spec' : 'No OpenAPI spec found', planned: 0 }; }

// ---- helpers ----
const refOf = (r) => String(r || '').replace(/^#\//, '').split('/').reduce((o, k) => o?.[k.replace(/~1/g, '/').replace(/~0/g, '~')], spec);
const deref = (x, seen = []) => { if (x?.$ref) { if (seen.includes(x.$ref) || seen.length > 12) return {}; return deref(refOf(x.$ref) || {}, [...seen, x.$ref]); } return x || {}; };
const merge = (s, seen) => { s = deref(s, seen); if (s?.allOf) return s.allOf.map((x) => merge(x, seen)).reduce((a, b) => ({ ...a, ...b, properties: { ...(a.properties || {}), ...(b.properties || {}) }, required: [...(a.required || []), ...(b.required || [])] }), { ...s, allOf: undefined }); if (s?.oneOf || s?.anyOf) return merge((s.oneOf || s.anyOf)[0], seen); return s; };
const clean = (t, n = 600) => String(t || '').replace(/^\s*\[[^\]]+\]:\s*\S+.*$/gm, '').replace(/<[^>]+>/g, ' ').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/\[([^\]]+)\]\[[^\]]*\]/g, '$1').replace(/[*`#>]/g, '').replace(/\s+/g, ' ').trim().slice(0, n);
const typeOf = (s) => (Array.isArray(s?.type) ? s.type.find((t) => t !== 'null') : s?.type) || (s?.properties ? 'object' : (s?.items ? 'array' : 'string'));
const sample = (s, name = 'value', depth = 0) => {
  s = merge(s);
  if (s?.example !== undefined) return s.example;
  if (s?.examples && Array.isArray(s.examples) && s.examples.length) return s.examples[0];
  if (s?.default !== undefined) return s.default;
  if (Array.isArray(s?.enum) && s.enum.length) return s.enum[0];
  const t = typeOf(s);
  if (t === 'object') { if (depth > 3) return {}; const props = Object.keys(s?.properties || {}); const req = s?.required || []; const keys = [...req.filter((k) => props.includes(k)), ...props.filter((k) => !req.includes(k))].slice(0, 15); return Object.fromEntries(keys.map((k) => [k, sample(s.properties[k], k, depth + 1)])); }
  if (t === 'array') return depth > 3 ? [] : [sample(s?.items || {}, name, depth + 1)];
  if (t === 'integer' || t === 'number') return 0;
  if (t === 'boolean') return false;
  return `<${name}>`;
};
const describeBody = (s, depth = 0) => {
  s = merge(s);
  const props = s?.properties || {};
  const req = s?.required || [];
  return Object.fromEntries(Object.keys(props).slice(0, 25).map((k) => {
    const p = merge(props[k]);
    const t = typeOf(p);
    const desc = `${req.includes(k) ? '(Required) ' : ''}${clean(p?.description, 300)}`.trim();
    return [k, { value: t === 'object' && depth < 2 ? describeBody(p, depth + 1) : sample(p, k, 3), type: t, description: desc }];
  }));
};
const shrink = (v) => { const s = JSON.stringify(v ?? {}); return s.length > 4000 ? { note: 'Sample truncated; see the provider docs for the full object.' } : v; };
const humanize = (id) => String(id || '').replace(/[_.-]+/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2').replace(/^\w/, (c) => c.toUpperCase());

// ---- base URL and auth ----
const baseOf = (server) => {
  let b = server?.url ? server.url.replace(/\{([^}]+)\}/g, (m, k) => server?.variables?.[k]?.default ?? m) : (spec?.host ? `${(spec.schemes || ['https'])[0]}://${spec.host}${spec.basePath || ''}` : '');
  if (!/^https?:/i.test(b)) b = e?.host ? `https://${e.host}${b.startsWith('/') ? b : ''}` : b;
  return b.replace(/\/+$/, '');
};
const base = baseOf(spec?.servers?.[0]);
const bare = (p) => String(p || '').split('#')[0];
const schemes = spec?.components?.securitySchemes || spec?.securityDefinitions || {};
const authHeaders = (op) => {
  const req = op?.security ?? spec?.security ?? [];
  const names = req.flatMap((r) => Object.keys(r || {}));
  const out = {};
  for (const n of names) {
    const s = schemes[n] || {};
    if (s.type === 'oauth2' || s.type === 'openIdConnect' || (s.type === 'http' && /bearer/i.test(s.scheme))) out.Authorization = { checked: 'true', value: 'Bearer {access_token}', description: '(Required) OAuth or API access token.' };
    else if (s.type === 'http' && /basic/i.test(s.scheme)) out.Authorization = { checked: 'true', value: 'Basic {credentials}', description: '(Required) Base64 of username:password or API key.' };
    else if (s.type === 'basic') out.Authorization = { checked: 'true', value: 'Basic {credentials}', description: '(Required) Base64 of username:password or API key.' };
    else if (s.type === 'apiKey' && s.in === 'header' && s.name) out[s.name] = { checked: 'true', value: `{${s.name.toLowerCase().replace(/[^a-z0-9]+/g, '_')}}`, description: clean(s.description, 200) || '(Required) API key.' };
    if (Object.keys(out).length) break;
  }
  return out;
};

// ---- our endpoints, same matching as fetch_docs ----
const norm = (p) => String(p || '').toLowerCase().replace(/\{[^}]*\}|:[a-z_]+/gi, '{}').replace(/\/+$/, '');
const ourOps = String(e?.lines || '').split('\n').map((l) => ({ m: String(l.split(' | ')[1] || '').trim().toUpperCase(), p: norm((l.split(' | ')[2] || '').replace(/^https?:\/\/[^/]+/, '')) })).filter((x) => x.p);
const deep = (p) => p.split('/').filter(Boolean).length >= 2;
const matches = (m, p) => { const n = norm(p); return n && ourOps.filter((x) => x.m === m).map((x) => x.p).some((o) => o === n || (deep(n) && o.endsWith(n)) || (deep(o) && n.endsWith(o)) || (o.split('/').filter(Boolean).length > 1 && n === `/${o.split('/').filter(Boolean).slice(1).join('/')}`)); };

// ---- build payloads ----
const METHODS = ['get', 'post', 'put', 'patch', 'delete'];
const all = Object.entries(spec.paths).flatMap(([p, item]) => METHODS.filter((m) => item?.[m]).map((m) => ({ m: m.toUpperCase(), p, op: item[m], shared: item?.parameters || [], servers: item?.servers })));
const missing = all.filter((x) => !x.op?.deprecated && !matches(x.m, bare(x.p)));
const build = ({ m, p, op, shared, servers }) => {
  const opBase = (op?.servers?.[0] || servers?.[0]) ? baseOf(op?.servers?.[0] || servers?.[0]) : base;
  const params = [...shared, ...(op?.parameters || [])].map((x) => deref(x)).filter((x) => x?.name);
  const byKey = new Map(params.map((x) => [`${x.in}:${x.name}`, x]));
  const ps = [...byKey.values()];
  const desc = (x) => `${x.required ? '(Required) ' : ''}${clean(x.description, 300)}`.trim();
  const ex = (x) => { const s = merge(x.schema || x); const v = x.example ?? s?.example ?? s?.default ?? (Array.isArray(s?.enum) ? s.enum[0] : undefined); return v === undefined ? `{${x.name}}` : String(v); };
  const query = Object.fromEntries(ps.filter((x) => x.in === 'query').slice(0, 30).map((x) => [x.name, { checked: x.required ? 'true' : 'false', value: x.required ? ex(x) : '', description: desc(x) }]));
  const pathVars = ps.filter((x) => x.in === 'path');
  const pathVariables = Object.fromEntries((bare(p).match(/\{([^}]+)\}/g) || []).map((v, i) => { const k = v.slice(1, -1); const x = pathVars.find((y) => y.name === k) || {}; return [String(i), { checked: 'notApplicable', key: k, value: `{${k}}`, description: desc({ required: true, ...x }) || '(Required)' }]; }));
  const headers = { ...authHeaders(op) };
  ps.filter((x) => x.in === 'header' && !/^(authorization|content-type|accept)$/i.test(x.name)).forEach((x) => { headers[x.name] = { checked: 'true', value: ex(x), description: desc(x) }; });
  // body (OpenAPI 3 requestBody, or Swagger 2 body/formData params)
  let body = { type: 'none', value: null };
  let bodyDescription = {};
  const rb = deref(op?.requestBody);
  const content = rb?.content || {};
  const ct = Object.keys(content).find((k) => /json/i.test(k)) || Object.keys(content).find((k) => /x-www-form-urlencoded/i.test(k)) || Object.keys(content).find((k) => /multipart/i.test(k)) || Object.keys(content)[0];
  const bodyParam = ps.find((x) => x.in === 'body');
  const formParams = ps.filter((x) => x.in === 'formData');
  const empty = { checked: 'notApplicable', key: '', value: '', description: '', type: 'text' };
  const formRows = (schema, list) => [...(list || Object.entries(merge(schema)?.properties || {}).map(([k, v]) => ({ name: k, required: (merge(schema)?.required || []).includes(k), ...merge(v) }))).slice(0, 30).map((x) => ({ checked: x.required ? 'true' : 'false', key: x.name, value: typeOf(merge(x.schema || x)) === 'object' ? '' : String(sample(x.schema || x, x.name, 3)), description: desc(x), type: /binary/.test(merge(x.schema || x)?.format || '') || x.type === 'file' ? 'file' : 'text' })), empty];
  if (ct && /x-www-form-urlencoded|multipart/i.test(ct)) {
    const key = /multipart/i.test(ct) ? 'multipart/form-data' : 'application/x-www-form-urlencoded';
    body = { type: key, 'application/x-www-form-urlencoded': [empty], 'multipart/form-data': [empty], raw: { rawType: 'JSON', value: '' }, [key]: formRows(content[ct]?.schema) };
    headers['Content-Type'] = { checked: 'true', value: key, description: '(Required)' };
  } else if (ct || bodyParam) {
    const media = content[ct] || {};
    const schema = media?.schema || bodyParam?.schema || {};
    const exObj = media?.example ?? Object.values(media?.examples || {}).map((x) => deref(x)?.value).find((v) => v !== undefined) ?? sample(schema, 'body');
    body = { type: 'JSON', raw: { rawType: 'JSON', value: JSON.stringify(exObj, null, 2).slice(0, 6000) }, 'application/x-www-form-urlencoded': [empty], 'multipart/form-data': [empty] };
    bodyDescription = describeBody(schema);
    headers['Content-Type'] = { checked: 'true', value: 'application/json', description: '(Required) application/json' };
  } else if (formParams.length) {
    body = { type: 'application/x-www-form-urlencoded', 'application/x-www-form-urlencoded': formRows(null, formParams), 'multipart/form-data': [empty], raw: { rawType: 'JSON', value: '' } };
  }
  headers.Accept = { checked: 'true', value: 'application/json', description: '' };
  // first 2xx response
  const [status, resp0] = Object.entries(op?.responses || {}).find(([s]) => /^2/.test(s)) || ['200', {}];
  const resp = deref(resp0);
  const rmedia = resp?.content?.[Object.keys(resp?.content || {}).find((k) => /json/i.test(k)) || ''] || {};
  const rschema = rmedia?.schema || resp?.schema;
  const rdata = rmedia?.example ?? Object.values(rmedia?.examples || {}).map((x) => deref(x)?.value).find((v) => v !== undefined) ?? resp?.examples?.['application/json'] ?? (rschema ? sample(rschema, 'value') : {});
  const name = clean(op?.summary, 120) || humanize(op?.operationId) || `${m} ${p}`;
  const description = clean(op?.description, 600) || `${name}.`;
  const seg = bare(p).split('/').filter((s) => s && !s.startsWith('{') && !/^(v\d+(\.\d+)?|\d+(\.\d+)?|api|rest)$/i.test(s))[0];
  const tag = humanize(op?.tags?.[0] || seg || 'Other').slice(0, 80);
  return {
    name, method: m, path: p, tag,
    payload: {
      name, requestType: m, URL: `${opBase}${bare(p).replace(/\{([^}]+)\}/g, ':$1')}`, description,
      body, headers, params: query, pathVariables, bodyDescription,
      sampleResponse: [{ title: clean(resp?.description, 120) || 'Success', status: Number(status) || 200, description: '', data: shrink(rdata) }],
      docViewData: [{ type: 'host' }, { type: 'body' }, { type: 'params' }, { type: 'pathVariables' }, { type: 'headers' }, { type: 'sampleResponse' }]
    }
  };
};

// ---- queue in the new_endpoints table, keeping rows already there ----
// getRows returns at most 100 rows a call, so read in pages
const readAll = async () => { const out = []; for (let off = 0; off < 2000; off += 100) { const f = await getRows({ inputData: { table: TABLE, filter_mode: 'key_value', key_value_columns: ['slug'], key_value_input_groups: { slug: e.slug }, queryopt: { limit: '100', offset: String(off) } } }); const page = Array.isArray(f) ? f : (f?.rows || []); out.push(...page); if (page.length < 100) break; } return out; };
const existing = (await readAll()).filter((x) => x?.slug === e.slug);
const have = new Set(existing.map((x) => `${String(x?.method).toUpperCase()} ${norm(x?.path)}`));
const room = Math.max(0, CAP - existing.length);
const fresh = missing.filter((x) => !have.has(`${x.m} ${norm(x.p)}`));
const picked = fresh.slice(0, room);
const rows = [];
for (const x of picked) { try { const b = build(x); rows.push({ name: b.name, slug: e.slug, collection_id: e.collection_id, method: b.method, path: b.path, tag: b.tag, payload: b.payload, status: 'pending', skip: false }); } catch (err) { console.log(`### ${e.slug}: could not build ${x.m} ${x.p}: ${String(err?.message || err).slice(0, 120)}`); } }
let added = 0;
for (let i = 0; i < rows.length; i += 25) {
  const chunk = rows.slice(i, i + 25);
  try { await addRecords({ inputData: { table: TABLE, bulkAdd: true, includeLookupFields: false, addMissingOptions: false, records: JSON.stringify(chunk) } }); added += chunk.length; } catch (err) { console.log(`### ${e.slug}: addRecords failed at ${i}: ${String(err?.message || JSON.stringify(err)).slice(0, 200)}`); }
}
console.log(`### ${e.slug}: spec ${all.length} ops, ${missing.length} missing from DocStar (not deprecated), ${existing.length} already queued, ${added} newly queued (cap ${CAP})`);
return { spec_url: specUrl, spec_ops: all.length, missing: missing.length, already_queued: existing.length, queued: added, left_out: Math.max(0, fresh.length - picked.length) };
