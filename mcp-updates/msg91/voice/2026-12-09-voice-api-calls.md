# Voice MCP: API calls made on 9 Dec 2026

Report: [2026-12-09-voice-mcp-test.md](2026-12-09-voice-mcp-test.md). Environment: `https://test.msg91.com` through the MSG91 dev connector. All calls use `Authorization: Bearer <token>` (the connector fills it in). Format and redaction rules: [`memory/save-api-calls-when-testing.md`](../../../memory/save-api-calls-when-testing.md). Phone numbers, emails, IPs, call UUIDs and tokens are replaced with placeholders; long lists are trimmed.

Every response also carried the usual headers (`cache-control: no-store`, Cloudflare, `content-type: application/json`). No `Set-Cookie` header was seen.

## Read calls

### 1. List company agents
`GET /api/v5/voice/company-agent-list/` (no query, no body)
Response: **200**
```json
[ { "id": "88831", "username": "<email>" }, { "id": "89475", "username": "<email>" } ]
```
About 150 items in total (2 shown). Verdict: works; returns every agent of the company with its username (privacy note in the report).

### 2. Call logs, paging
`GET /api/v5/voice/call-logs/?page_size=3`
Response: **200** (1 of 3 rows shown)
```json
{ "status": "success", "data": { "data": [ {
  "id": 1855322, "uuid": "<uuid with dashes>", "start_time": "2026-12-07 07:31:11", "end_time": "2026-12-07 07:31:23",
  "source": "API", "caller_id": "<phone>", "destination": "<phone>", "destinationB": "None", "did_number_id": 116,
  "agent_id": null, "connect_type": "tts", "duration": 1, "bridge_duration": 0, "billing_duration": 60,
  "status": "completed", "failureReason": null, "disconnected_by": "source", "charged": "2.000100",
  "type": "api", "direction": "outbound", "recording": false, "ivr_inputs": null, "call_flow_trace": "[]",
  "template_name": "<name>", "flow_name": null,
  "billing_breakdown": { "duration_used": 1, "rate": "2.0001", "billing_bracket": "60/6", "charged": "2.000100", "is_charged": true, "reason": null },
  "rate": "2.0001", "billing": "60/6", "country": "Afghanistan", "network": "walkover" } ],
  "page_size": 3, "page_num": 1, "count": 8659 }, "hasError": false, "errors": null }
```
The other two rows were failed Hello calls with `failureReason: "Outbound restricted due to blocked prefixes (91)"`. Verdict: works; extra fields not in the docs; `country` differs from the report-logs endpoint for the same call (moved to the [Reports test](../reports/2026-12-09-voice-report-endpoints-test.md)).

### 3. Call logs, bad paging
`GET /api/v5/voice/call-logs/?page_size=abc&page_num=-1`
Response: **500**
```json
{ "message": "Something went wrong...", "success": false }
```
Verdict: fail, should be a 400 with a reason.

### 4. Templates, paging and sorting
`GET /api/v5/voice/templates/?page_size=3&page_num=1&sort_by=name&sort_order=asc`
Response: **200** (1 of 3 shown)
```json
{ "status": "success", "data": { "data": [ { "id": 11344, "name": "12222", "voice_name": "es-ES-Standard-A",
  "structure": [ { "name": "afsdf", "type": "file", "value": 11115, "is_active": true, "file_version_id": 44540, "content": "<text>" } ],
  "is_completed": 1 } ], "page_size": 3, "page_num": 1, "count": 103 }, "hasError": false, "errors": null }
```
Verdict: works; docs have no response schema.

### 5. Templates, unknown id
`GET /api/v5/voice/templates/?id=99999999`
Response: **200**
```json
{ "status": "success", "data": { "data": [], "page_size": 25, "page_num": 1, "count": 0 }, "hasError": false, "errors": null }
```
Verdict: works; an unknown id is an empty list, not a 404.

### 6. Voice files, paging
`GET /api/v5/voice/files/?page_size=3`
Response: **200** (1 of 3 shown)
```json
{ "status": "success", "data": { "data": [ { "id": 12612, "name": "your_deh", "is_active": false, "version_id": null,
  "version": null, "status": null, "duration": null, "content": null, "created_at": "2026-12-09 07:37:39",
  "versions": [ { "id": 45985, "file_id": 12612, "version": 1, "status": "pending", "duration": 4, "content": "<text>", "created_at": "2026-12-09 07:37:39", "reason": null } ],
  "version_mapping": { "1": 45985 } } ], "page_size": 3, "page_num": 1, "count": 136 }, "hasError": false, "errors": null }
```
Verdict: works; the `content` field is not in the docs.

### 7. Voice files, page size too large
`GET /api/v5/voice/files/?page_size=5000`
Response: **200**
```json
{ "data": null, "errors": "'page_size' greater than 500 not allowed", "hasError": true, "status": "fail" }
```
Verdict: mismatch, an error returned as HTTP 200.

### 8. Get Call Recording, dashed UUID, valid expiry
`GET /api/v5/voice/call-recording/00000000-0000-0000-0000-000000000000?expiry=20` (also tried with a real call UUID from call 2, dashed)
Response: **400**
```json
{ "data": null, "errors": "Invalid call_uuid format", "hasError": true, "status": "fail" }
```
Verdict: fail, UUIDs from call-logs are dashed and are rejected.

### 9. Get Call Recording, undashed UUID that does not exist
`GET /api/v5/voice/call-recording/00000000000000000000000000000000?expiry=20`
Response: **404**
```json
{ "data": null, "errors": "Call Recording Not found", "hasError": true, "status": "fail" }
```
Verdict: works (docs say "File not found").

### 10. Get Call Recording, no expiry
`GET /api/v5/voice/call-recording/00000000000000000000000000000000`
Response: **400**
```json
{ "data": null, "errors": "Expire Time Required", "hasError": true, "status": "fail" }
```
Verdict: mismatch, the docs say 401.

### 11. Get Call Recording, expiry too large
`GET /api/v5/voice/call-recording/<32-hex uuid>?expiry=999999999`
Response: **400**
```json
{ "data": null, "errors": "Expiry must be between 1 and 604800 seconds (within 7 days)", "hasError": true, "status": "fail" }
```
Verdict: pass.

## Write calls (invalid input only)

### 12. Send Voice SMS, empty body
`POST /api/v5/voice/call/` (headers `content-type: application/json`, `accept: application/json`)
Request: `{}`
Response: **400**
```json
{ "message": "The browser (or proxy) sent a request that this server could not understand." }
```
Verdict: mismatch, no field errors.

### 13. Send Voice SMS, fake template and invalid number
`POST /api/v5/voice/call/`
Request:
```json
{ "template": "zz_nonexistent_template", "caller_id": "000", "client_number": "abc" }
```
Response: **400**
```json
{ "errors": { "_schema": ["Invalid number +abc"] }, "message": "Invalid Request", "success": false }
```
Verdict: pass for the number; the template and caller ID were not reported.

### 14. Execute IVR, fake flow and invalid number
`POST /api/v5/voice/call/` (same URL as Send Voice SMS)
Request:
```json
{ "flow": "zz_nonexistent_flow", "caller_id": "000", "client_number": "abc" }
```
Response: **400**, same body as call 19.

### 15. Click to Call, empty body
`POST /api/v5/voice/call/ctc`
Request: `{}`
Response: **400**, same generic message as call 18.

### 16. Click to Call, bad numbers
`POST /api/v5/voice/call/ctc`
Request:
```json
{ "caller_id": "000", "destination": "abc", "destinationB": ["xyz"] }
```
Response: **400**
```json
{ "errors": { "caller_id": ["Length must be between 8 and 15."],
  "destination": ["Length must be between 8 and 15.", "Invalid field value: it must be pure numeric.", "Invalid number +abc"],
  "destinationB": { "0": ["Length must be between 8 and 15.", "Invalid field value: it must be pure numeric.", "Invalid number +xyz"] } },
  "message": "Invalid Request", "success": false }
```
Verdict: pass, clear per-field errors.

### 17. Create Template, empty body
`POST /api/v5/voice/templates/`
Request: `{}`
Response: **400**, same generic message as call 18.

## Not run

- A valid Send Voice SMS, Execute IVR and Click to Call: they place real calls and spend balance.
- A valid Create Template: creates data that can't be deleted through the API.
- Get sip-credentials and Get VPN credentials: they return credentials, and the canvas flags a possible IDOR on the first that needs a dev check.
- Get Call Recording for a call that has a recording: none was found in the logs.
