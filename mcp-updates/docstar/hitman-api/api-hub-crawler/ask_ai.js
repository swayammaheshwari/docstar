const e = context?.res?.get_endpoints || {};
const d = context?.res?.fetch_docs || {};
const src = context?.res?.retry_sources || context?.res?.find_sources || {};
if (!e?.collection_id) return { skipped: true, abort: true, reason: 'get_endpoints failed (bad key or input)' };
if (!e?.count) return { skipped: true, reason: `No endpoints found in collection ${e?.collection_id}` };
if (!d?.used || !String(d?.text || '').trim()) return { skipped: true, reason: ['No provider documentation could be read, so no descriptions were written', src?.error, d?.warning].filter(Boolean).join('; ') };
const PROMPT = "You write documentation text for one API collection on the DocStar API Hub (docstar.io/api-hub). Use ONLY the provider documentation text given below the line; do not add facts that are not in it. If the text is empty or does not cover an endpoint, describe that endpoint neutrally from its method, URL and name.\n\nWrite:\n1. collection_description: 2-3 plain sentences on what the service is and what its API lets a developer do. No marketing words.\n2. endpoint_descriptions: for EACH of our endpoints, one sentence starting with a verb (e.g. \"Creates a contact...\"). Keep each id exactly as given.\n3. provider_endpoint_count: number of operations in the provider text if it is a spec listing, else null.\n4. notes: anything in the provider text that shows our endpoints are outdated, legacy (including spec lines marked [DEPRECATED]) or missing (one short paragraph), or \"\".\n\nReturn ONLY this JSON object, no text around it, no code fences:\n{\"collection_description\": string, \"endpoint_descriptions\": [{\"id\": string, \"description\": string}], \"provider_endpoint_count\": number|null, \"notes\": string}";
const query = `${PROMPT}\n\nService: ${e?.name}\nCurrent collection description: ${e?.description || '(none)'}\nOur endpoints (id | method | url | name):\n${e?.lines}\n\n---- Provider documentation (${d?.used || 'none'}) ----\n${d?.text || '(none)'}`;
try {
  const reply = await runAiBackground({ inputData: { query } });
  console.log(`### ${e?.slug}: batch queued ${reply?.batch_id || 'n/a'}`);
  return reply;
} catch (err) {
  const reason = `AI writer failed: ${String(err?.message || JSON.stringify(err) || 'error').slice(0, 200)}`;
  console.log(`### ${e?.slug}: ${reason}`);
  return { skipped: true, reason };
}
