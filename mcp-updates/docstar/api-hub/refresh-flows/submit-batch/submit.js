// Sends queued rows to GTWY as one batch job, then marks them submitted. Collect batch saves the answers.
// Body: {limit} (default 50, max 100); {dry_run: true} builds the batch without sending.
// GTWY returns no batch id here, so each send carries its own run tag, kept in the row's batch_id.
const COLLECT_URL = '<collect-batch webhook>';
const AGENT_ID = '<writer agent id>'; // DocStar API Hub Writer
const SYSTEM = 'You write documentation text for API collections on the DocStar API Hub. Follow the instructions in the user message exactly, use only the provider documentation given there, and return only the JSON object it asks for, with no text or code fences around it.';
const body = context?.req?.body || {};
const limit = Math.min(Math.max(Number(body.limit) || 50, 1), 100);
const PROMPT = 'You write documentation text for one API collection on the DocStar API Hub (docstar.io/api-hub). Use ONLY the provider documentation text given below the line; do not add facts that are not in it. If the text is empty or does not cover an endpoint, describe that endpoint neutrally from its name.\n\nWrite:\n1. collection_description: 2-3 plain sentences on what the service is and what its API lets a developer do. Name the service as given in "Service" below. No marketing words.\n2. endpoint_descriptions: for EACH of our endpoints, one sentence starting with a verb (e.g. "Creates a contact..."). Keep each id exactly as given. Never put the HTTP method or the URL in the sentence, and do not mention connection tests, viaSocket or plugins.\n3. provider_endpoint_count: number of operations in the provider text if it is a spec listing, else null.\n4. notes: anything in the provider text that shows our endpoints are outdated, legacy (including spec lines marked [DEPRECATED]) or missing (one short paragraph), or "".\n5. docs_match: false if the provider text is about a different product than the Service named below, or does not describe the API of that service at all; otherwise true.\n\nReturn ONLY this JSON object, no text around it, no code fences:\n{"collection_description": string, "endpoint_descriptions": [{"id": string, "description": string}], "provider_endpoint_count": number|null, "notes": string, "docs_match": boolean}';
const found = await getRows({ inputData: { table: 'tbl1222pe', filter_mode: 'key_value', key_value_columns: ['batch_status'], key_value_input_groups: { batch_status: 'queued' }, queryopt: { limit: String(limit) } } });
const rows = (Array.isArray(found) ? found : (found?.rows || [])).filter((x) => x?.rowid && x?.batch_status === 'queued').slice(0, limit);
const run = `run-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
const batch = [];
const batch_variables = [];
const skipped = [];
for (const row of rows) {
  let input = null;
  try { input = typeof row.batch_input === 'string' ? JSON.parse(row.batch_input) : row.batch_input; } catch (err) { input = null; }
  if (!input?.endpoints?.length) { skipped.push({ slug: row.slug, reason: 'no batch_input' }); continue; }
  batch.push(`${PROMPT}\n\nService: ${input.service}\nCurrent collection description: ${input.current_description || '(none)'}\nOur endpoints (id | method | url | name):\n${input.endpoints.slice(0, 150).join('\n')}\n\n---- Provider documentation (${input.docs_from || 'none'}) ----\n${input.docs_text || '(none)'}`);
  batch_variables.push({ rowid: row.rowid, slug: row.slug, run });
}
const chars = batch.reduce((n, m) => n + m.length, 0);
const collections = batch_variables.map((v) => v.slug);
if (!batch.length || body.dry_run === true) return { sent: false, reason: batch.length ? 'dry run' : 'nothing queued', ready: batch.length, chars, collections, skipped };
// Rows are marked before the send, so a slow or lost reply can never send them twice.
const mark = (fields) => updateRows({ inputData: { table: 'tbl1222pe', bulkUpdate: true, includeLookupFields: false, addMissingOptions: false, records: JSON.stringify(batch_variables.map((v) => ({ rowid: v.rowid, ...fields }))) } });
// approved is unticked here so that Collect batch ticking it again starts Publish approved every time.
await mark({ batch_status: 'submitted', batch_id: run, approved: false });
let res;
let failure = '';
try {
  res = await runBatch({ inputData: { agent_id: AGENT_ID, batch: JSON.stringify(batch), batch_variables: JSON.stringify(batch_variables), webhook_url: COLLECT_URL, service: 'openai', configuration: JSON.stringify({ model: 'gpt-6-luna', type: 'chat', prompt: SYSTEM, response_type: { type: 'json_object' } }) } });
  if (res?.success !== true && !res?.batch_id) failure = `GTWY did not accept the batch: ${JSON.stringify(res || null).slice(0, 500)}`;
} catch (err) {
  failure = String(err?.message || JSON.stringify(err) || 'send failed').slice(0, 500);
}
// GTWY refused: put the rows back in the queue.
if (failure) { await mark({ batch_status: 'queued', batch_id: '' }); return { sent: false, reason: failure, ready: batch.length, chars, collections, skipped }; }
console.log(`### submit: ${batch.length} collections, ${chars} chars, ${run}`);
return { sent: true, run, batch_id: res?.batch_id || null, count: batch.length, chars, collections, skipped };
