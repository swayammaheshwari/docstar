// What to send for each endpoint: the new description, plus parameters and body fields the provider's spec adds.
// Additive only: existing values are never changed or removed; anything missing from the spec is only reported.
const c = context?.res?.check_row || {};
if (!c?.go || (!c.dry && context?.res?.backup?.ok !== true)) return { skipped: true, items: [] };
const strip = (s) => String(s || '').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
const METHODS = ['get', 'post', 'put', 'patch', 'delete'];
const norm = (p) => String(p || '').toLowerCase().replace(/\{\{[^}]*\}\}|\{[^}]*\}|:[a-z_]+/gi, '{}').replace(/\/+$/, '');
const deep = (p) => p.split('/').filter(Boolean).length >= 2;
try {
  const res = await listEndpoints({ inputData: { collection_id: c.collection_id } });
  const live = res?.data || {};
  // Only a spec that passed the official-source check (spec fingerprint) is used.
  const specs = [];
  if (c.source_hash.startsWith('spec:')) for (const u of (c.spec_urls || []).slice(0, 4)) { try { const r = await axios.get(u, { timeout: 20000, maxContentLength: 80000000, responseType: 'text', transformResponse: (x) => x, headers: { 'User-Agent': 'Mozilla/5.0', Accept: 'application/json,*/*' } }); const j = JSON.parse(String(r?.data || '')); if (j?.paths && (j.openapi || j.swagger)) specs.push(j); } catch (err) { console.log(`### ${c.slug}: spec not readable as JSON`); } }
  // Spec paths often leave out the base path the server URL carries (/v2), so both forms are matched.
  const baseOf = (spec) => String(spec?.servers?.[0]?.url || spec?.basePath || '').replace(/^https?:\/\/[^/]+/, '').replace(/\/+$/, '');
  const ops = specs.flatMap((spec) => Object.entries(spec.paths).flatMap(([p, item]) => METHODS.filter((m) => item?.[m]).map((m) => ({ m: m.toUpperCase(), p: norm(p.split('#')[0]), full: norm(baseOf(spec) + p.split('#')[0]), spec, item, op: item[m] }))));
  const fieldsOf = ({ spec, item, op }) => {
    const refOf = (r) => String(r || '').replace(/^#\//, '').split('/').reduce((o, k) => o?.[k.replace(/~1/g, '/').replace(/~0/g, '~')], spec);
    const deref = (x, seen = []) => { if (x?.$ref) { if (seen.includes(x.$ref) || seen.length > 12) return {}; return deref(refOf(x.$ref) || {}, [...seen, x.$ref]); } return x || {}; };
    const merge = (s, depth = 0) => { s = deref(s); if (depth > 6) return s; if (s?.allOf) return s.allOf.map((x) => merge(x, depth + 1)).reduce((a, b) => ({ ...a, ...b, properties: { ...(a.properties || {}), ...(b.properties || {}) }, required: [...(a.required || []), ...(b.required || [])] }), { ...s, allOf: undefined }); if (s?.oneOf || s?.anyOf) return merge((s.oneOf || s.anyOf)[0], depth + 1); return s; };
    const clean = (t) => String(t || '').replace(/<[^>]+>/g, ' ').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[*`#>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 300);
    const typeOf = (s) => (Array.isArray(s?.type) ? s.type.find((t) => t !== 'null') : s?.type) || (s?.properties ? 'object' : (s?.items ? 'array' : 'string'));
    const sample = (s, name, depth = 0) => { s = merge(s); if (s?.example !== undefined) return s.example; if (s?.default !== undefined) return s.default; if (Array.isArray(s?.enum) && s.enum.length) return s.enum[0]; const t = typeOf(s); if (t === 'object') return depth > 2 ? {} : Object.fromEntries((s?.required || []).slice(0, 15).map((k) => [k, sample(s?.properties?.[k], k, depth + 1)])); if (t === 'array') return depth > 2 ? [] : [sample(s?.items || {}, name, depth + 1)]; if (t === 'integer' || t === 'number') return 0; if (t === 'boolean') return false; return `<${name}>`; };
    const ps = [...new Map([...(item?.parameters || []), ...(op?.parameters || [])].map((x) => deref(x)).filter((x) => x?.name).map((x) => [`${x.in}:${x.name}`, x])).values()];
    const desc = (x) => `${x.required ? '(Required) ' : ''}${clean(x.description)}`.trim();
    const ex = (x) => { const s = merge(x.schema || x); const v = x.example ?? s?.example ?? s?.default ?? (Array.isArray(s?.enum) ? s.enum[0] : undefined); return v === undefined ? `{${x.name}}` : String(v); };
    const named = (list) => Object.fromEntries(list.slice(0, 30).map((x) => [x.name, { checked: x.required ? 'true' : 'false', value: x.required ? ex(x) : '', description: desc(x) }]));
    const content = deref(op?.requestBody)?.content || {};
    const ct = Object.keys(content).find((k) => /json/i.test(k));
    const schema = ct ? content[ct]?.schema : ps.find((x) => x.in === 'body')?.schema;
    const s = schema ? merge(schema) : null;
    const names = Object.keys(s?.properties || {});
    const required = s?.required || [];
    const body = names.map((k) => { const p = merge(s.properties[k]); return { name: k, required: required.includes(k), sample: () => sample(p, k), type: typeOf(p), description: `${required.includes(k) ? '(Required) ' : ''}${clean(p?.description)}`.trim() }; });
    return { query: ps.filter((x) => x.in === 'query'), named, header: ps.filter((x) => x.in === 'header' && x.required && !/^(authorization|content-type|accept)$/i.test(x.name)), path: Object.fromEntries(ps.filter((x) => x.in === 'path').map((x) => [x.name, desc(x)])), body, deprecated: !!op?.deprecated };
  };
  const findOp = (e) => { const n = norm(strip(e?.URL).split('?')[0].replace(/^https?:\/\/[^/]+/, '').replace(/^\{\{[^}]*\}\}/, '')); if (!n) return null; const same = ops.filter((o) => o.m === String(e?.requestType).toUpperCase()); let hit = same.filter((o) => o.full === n); if (!hit.length) hit = same.filter((o) => o.p === n); if (!hit.length) hit = same.filter((o) => (deep(o.p) && n.endsWith(o.p)) || (deep(n) && o.p.endsWith(n))); return hit.length === 1 ? hit[0] : (hit.length ? 'ambiguous' : null); };
  const keyOf = (s) => strip(s).toLowerCase();
  const text = Object.fromEntries((c.endpoints || []).map((x) => [x.id, x.description]));
  const items = []; const added = []; const flagged = []; const blocked = [];
  for (const e of Object.values(live).slice(0, 300)) {
    const fields = {}; const mine = [];
    const hit = specs.length ? findOp(e) : undefined;
    if (hit === null) flagged.push(`${e.name}: endpoint not found in the spec`);
    if (hit && hit !== 'ambiguous') {
      const f = fieldsOf(hit);
      if (f.deprecated) flagged.push(`${e.name}: marked deprecated`);
      const addNamed = (cur, extra, label) => { const out = { ...(cur || {}) }; const have = Object.fromEntries(Object.keys(out).map((k) => [keyOf(k), k])); let n = 0; for (const [name, v] of Object.entries(extra)) { const k = have[keyOf(name)]; if (!k) { out[name] = v; mine.push(`${label} ${name}`); n += 1; } else if (!strip(out[k]?.description) && v.description) { out[k] = { ...out[k], description: v.description }; mine.push(`${label} ${name} described`); n += 1; } } return n ? out : null; };
      const inUrl = strip(e.URL).split('?')[1] || '';
      const params = addNamed(e.params, Object.fromEntries(Object.entries(f.named(f.query)).filter(([name]) => !inUrl.includes(`${name}=`))), 'query');
      if (params) fields.params = params;
      const headers = addNamed(e.headers, f.named(f.header), 'header');
      if (headers) fields.headers = headers;
      const gone = Object.keys(e.params || {}).filter((k) => !f.query.some((x) => keyOf(x.name) === keyOf(k))).map(strip).filter(Boolean);
      if (gone.length) flagged.push(`${e.name}: query ${gone.join(', ')} not in the spec`);
      const pv = e.pathVariables && typeof e.pathVariables === 'object' ? JSON.parse(JSON.stringify(e.pathVariables)) : {};
      let pvn = 0;
      for (const v of Object.values(pv)) { const d = f.path[strip(v?.key)]; if (d && !strip(v?.description)) { v.description = d; pvn += 1; mine.push(`path ${strip(v.key)} described`); } }
      if (pvn) fields.pathVariables = pv;
      let raw = null;
      if (e.body?.type === 'JSON') { try { raw = JSON.parse(e.body?.raw?.value || ''); } catch (err) { raw = null; } }
      if (raw && typeof raw === 'object' && !Array.isArray(raw) && f.body.length) {
        const cur = e.bodyDescription && !Array.isArray(e.bodyDescription) ? { ...e.bodyDescription } : {};
        const have = Object.fromEntries(Object.keys(cur).map((k) => [keyOf(k), k]));
        let bn = 0; let rn = 0;
        for (const p of f.body.slice(0, 40)) {
          const k = have[keyOf(p.name)];
          if (!k) { cur[p.name] = { value: p.name in raw ? raw[p.name] : p.sample(), type: p.type, description: p.description }; bn += 1; if (!(p.name in raw)) mine.push(`body field ${p.name}`); }
          else if (!strip(cur[k]?.description) && p.description) { cur[k] = { ...cur[k], description: p.description }; bn += 1; mine.push(`body field ${p.name} described`); }
          // A field the provider now requires is added to the sample body; optional ones are only documented.
          if (p.required && !(p.name in raw)) { raw[p.name] = p.sample(); rn += 1; }
        }
        if (bn) fields.bodyDescription = cur;
        if (rn) fields.body = { ...e.body, raw: { ...e.body.raw, value: JSON.stringify(raw, null, 2) } };
        const old = Object.keys(raw).filter((k) => !f.body.some((p) => keyOf(p.name) === keyOf(k)));
        if (old.length) flagged.push(`${e.name}: body ${old.join(', ')} not in the spec`);
      }
    }
    const d = text[e.id];
    const keys = Object.keys(fields);
    if (!d && !keys.length) continue;
    // An endpoint that is not cleanly published may hold someone's unfinished edits; publishing would push them live.
    if (e.state !== 2 && !(d && strip(e.description) === strip(d))) { blocked.push(`${e.name} (${e.id})`); continue; }
    const inputData = { endpointId: e.id };
    if (d) inputData.description = d;
    if (keys.length) { inputData.additional_fields = keys; for (const k of keys) inputData[k] = JSON.stringify(fields[k]); }
    items.push({ id: e.id, name: e.name, inputData, old: keys.length ? Object.fromEntries(keys.map((k) => [k, e[k] ?? null])) : null });
    if (mine.length) added.push(`${e.name}: ${mine.join(', ')}`);
  }
  const withFields = items.filter((x) => x.old);
  if (!c.dry && withFields.length) {
    const saved = { ...(c.old_request_fields || {}) };
    for (const x of withFields) saved[x.id] = { ...x.old, ...(saved[x.id] || {}) };
    await updateRows({ inputData: { table: 'tbl1222pe', bulkUpdate: true, includeLookupFields: false, addMissingOptions: false, records: JSON.stringify([{ rowid: c.rowid, old_request_fields: saved }]) } });
  }
  console.log(`### ${c.slug}: ${items.length} endpoints to update, ${withFields.length} with parameter or body changes, ${blocked.length} left alone, ${flagged.length} flags`);
  return { ok: true, spec: specs.length ? `${ops.length} spec operations` : 'no JSON spec, descriptions only', items, added, flagged, blocked };
} catch (err) {
  const error = String(err?.message || JSON.stringify(err) || 'failed').slice(0, 300);
  console.log(`### ${c.slug}: planning changes FAILED ${error}; endpoints will not be updated`);
  return { ok: false, error, items: [] };
}
