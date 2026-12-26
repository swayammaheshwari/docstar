# API Hub collection refresh: API calls tested (24 to 26 Dec 2026)

Written on 26 Dec from the session record. Row ids, run tags, hit ids, webhook addresses and database ids are replaced with placeholders. Repeats of the same call are grouped. No call crashed (no 5xx or timeout).

`<sync>`, `<check>`, `<submit>`, `<collect>` and `<publish>` are the webhooks of the API Hub flows. `<table>` is `https://table-backend.viasocket.com/<db>/tbl1222pe` (`collection_findings`).

## Sync collections

### 1. First load, 5 then 100 rows (24 Dec)
`POST <sync>`
```json
{ "limit": 5 }
```
Response: **200**
```json
{ "hub_total": 1889, "hub_unique": 1889, "rows_before": 0, "added": 5, "without_id": 0, "remaining": 1884, "not_in_hub": [], "not_in_hub_count": 0, "seconds": 2 }
```
`{ "limit": 100 }` then answered `added: 100, remaining: 1762` and listed 2 rows that are not in the hub.

Verdict: pass.

### 2. Load the rest, `limit` 200, repeated (24 Dec)
Last response:
```json
{ "hub_total": 1889, "hub_unique": 1889, "rows_before": 1730, "added": 162, "without_id": 0, "remaining": 0, "not_in_hub": ["calendly_duplicate", "junk_test_row"], "not_in_hub_count": 2, "seconds": 9 }
```
Verdict: pass.

## Check collection

### 3. Five collections, first run (24 Dec)
`POST <check>` once per collection
```json
{ "slug": "3scribe", "rowid": "<rowid>" }
```
| Slug | HTTP | Time | result | docs_from | Endpoints (ours) | Model cost |
| --- | --- | --- | --- | --- | --- | --- |
| 3scribe | 200 | 55 s | changed | docs_page | 2 | $0.0043 |
| 7shifts | 200 | 21 s | changed | llms.txt+3 pages | 6 | $0.0012 |
| 8x8 | 200 | 30 s | changed | llms.txt+1 pages | 15 | $0.0029 |
| abstract_api | 200 | 17 s | changed | llms.txt+3 pages | 5 | $0.0077 |
| accuweather | 200 | 52 s | changed | llms.txt | 11 | $0.0019 |

Verdict: pass. A second run minutes later found all five unchanged with no AI call. The other five of the first ten (0codekit, 100hires, 1lookup, 36blocks, 3dsellers) were checked the same way.

### 4. Ten queued collections re-checked under the official-source rules (24 Dec)
```json
{ "slug": "<slug>", "rowid": "<rowid>", "force": true }
```
All **200**, `result: changed`, `agent_runs: 0`. One link was ignored as not official (7shifts `spec_url`).

Verdict: pass.

## Submit batch

### 5. Send 10 (24 Dec)
`POST <submit>`
```json
{ "limit": 10 }
```
Response: **200**
```json
{ "sent": false, "reason": "GTWY returned no batch_id: {\"success\":true,\"message\":\"Your response will be sent through configured means.\"}", "ready": 10, "chars": 274200, "skipped": [] }
```
Verdict: fail in the flow. GTWY had accepted the batch but returns no batch id. The flow was changed to tag each send itself. The 10 answers arrived about 15½ hours later.

### 6. Dry run, then send 2 (25 Dec)
```json
{ "dry_run": true, "limit": 5 }
```
Response: **200**
```json
{ "sent": false, "reason": "dry run", "ready": 2, "chars": 20746, "collections": ["36blocks_1sjz5gqa7irp", "3scribe"], "skipped": [] }
```
Then `{ "limit": 2 }`:
```json
{ "sent": true, "run": "<run tag>", "batch_id": null, "count": 2, "chars": 20746, "collections": ["36blocks_1sjz5gqa7irp", "3scribe"], "skipped": [] }
```
Verdict: pass. Both answers came back about 3 hours later: 3scribe saved, 36blocks rejected.

### 7. Dry run with an empty queue (26 Dec)
```json
{ "dry_run": true }
```
Response: **200**
```json
{ "sent": false, "reason": "nothing queued", "ready": 0, "chars": 0, "collections": [], "skipped": [] }
```
Verdict: pass.

## Collect batch

Sample answers posted by hand against the 36blocks row (24 and 25 Dec). Shape:
```json
{ "success": true, "response": [ { "variables": { "rowid": "<rowid>", "slug": "36blocks_1sjz5gqa7irp", "run": "<run tag>" }, "batch_id": "<id>", "data": { "content": "<JSON string from the writer>" } } ] }
```

| # | Case | HTTP | result | Verdict |
| --- | --- | --- | --- | --- |
| 8 | Wrong batch id | 200 | `ignored`: row is not waiting for this batch | pass |
| 9 | Right batch id, sample answer | 200 | `saved`, described 1 of 4 | pass |
| 10 | Same answer sent again | 200 | `ignored` | pass |
| 11 | `success: false`, `error: "sample failure"` | 200 | `failed`: no usable answer | pass |
| 12 | `docs_match: false` | 200 | `failed`: docs do not describe this service, nothing kept | pass |

## Publish approved

### 13. Dry runs (26 Dec)
`POST <publish>` for 100hires, 0codekit and 3scribe
```json
{ "row": { "rowid": "<rowid>", "slug": "100hires", "dry_run": true } }
```
Response: **200**
```json
{ "data": { "success": true }, "message": "Flow Queued", "flowHitId": "<hit id>" }
```
Flow logs: 100hires 22 endpoints, 13 with parameter or body changes, 1 flag; 0codekit 14, 12, 1 flag (`body maxResults not in the spec`); 3scribe 2, 0. Nothing written.

Verdict: pass.

### 14. Real publish of 3scribe by ticking its row (26 Dec)
`PATCH <table>`
```json
{ "records": [ { "where": "rowid = '<rowid>'", "fields": { "approved": true } } ] }
```
Publish approved started about 50 seconds later: collection description and 2 endpoint descriptions updated, 2 pages published, old text saved on the row.

Verdict: pass.

### 15. Public reads after the publish (26 Dec)
`GET https://api.docstar.io/p/getSideBarData?slug=3scribe`
`GET https://api.docstar.io/p/getPublishedMarkdownByPath?collectionId=<id>&path=transcription/create-transcription-job`

Both **200**. The markdown pages showed the new text at once. `getSideBarData` without a cache-buster showed the old description from the CDN cache for a few minutes.

Verdict: pass, with the cache delay.

## Table and support calls

| # | Call | Result |
| --- | --- | --- |
| 16 | `POST <table>/field` four times: `batch_status` (single select), `batch_id` (single line), `batch_input` (long text), `old_request_fields` (JSON) | columns added |
| 17 | `PATCH <table>` setting `batch_status` and `batch_id` on test rows | rows updated |
| 18 | `GET <table>` with `filter` on `slug`, `rowid`, `batch_status`, `batch_id` | 200 |
| 19 | viaSocket action "list endpoints" `{ "collection_id": "<id>" }` for 3scribe and 100hires | endpoints returned |
| 20 | `GET https://flow-api.viasocket.com/logs/orgId/4255?scriptId=<flow>&limit=<n>` | 200 |
| 21 | GTWY: create agent "DocStar API Hub Writer", then update its version | the agent was created; this sign-in was refused when editing it, so Submit batch sends model and instructions with each batch |
| 22 | viaSocket developer hub: add a `Run Batch` action to the GTWY plug and dry-run it | `Dry run passed` |
| 23 | Slack: cost estimate posted to the R&D channel | sent once |

## Not run

- A real webhook delivery: hitman-api#1154 is not merged.
- The daily schedule: not built.
