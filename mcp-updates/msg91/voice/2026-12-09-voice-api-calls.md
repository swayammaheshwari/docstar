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
The other two rows were failed Hello calls with `failureReason: "Outbound restricted due to blocked prefixes (91)"`. Verdict: works; extra fields not in the docs; `country` differs from the report-logs endpoint for the same call.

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

### 8. Report logs, 3-day range
`GET /api/v5/report/logs/voice?startDate=2026-12-07&endDate=2026-12-09` (header `accept: application/json`)
Response: **200** (1 of 3 shown)
```json
{ "data": [ { "createdAt": "2026-12-07 13:01:11", "status": "completed", "startTime": "2026-12-07 13:01:11", "endTime": "2026-12-07 13:01:23",
  "duration": "1", "charged": "2.00", "destination": "<phone>", "type": "api", "direction": "outbound", "agentId": null, "id": 1855322,
  "source": "API", "callerId": "<phone>", "uuid": "<uuid without dashes>", "disconnectedBy": "source", "recording": false, "ivrRecording": false,
  "rate": "2.00", "billing": "60/6", "country": "India", "network": "walkover", "failureReason": null, "agentName": null,
  "service": "voice", "server": 5, "originRealIP": "<ip>", "templateName": "<name>" } ], "metadata": { "total": 3 } }
```
Verdict: works; same call shows 13:01:11 here and 07:31:11 in call-logs (5h30 apart).

### 9. Report logs, 9-day range
`GET /api/v5/report/logs/voice?startDate=2026-12-01&endDate=2026-12-09`
Response: **200**, about 60 KB of log rows (not saved).
Verdict: mismatch, the docs say the range is at most 3 days.

### 10. Report logs, bad date
`GET /api/v5/report/logs/voice?startDate=not-a-date&endDate=2026-12-09`
Response: **200**
```json
{ "error": "Date must be in 'yyyy-MM-dd HH:mm:ss' or 'yyyy-MM-dd' format" }
```
Verdict: error as HTTP 200.

### 11. Analytics, 7-day range
`GET /api/v5/report/analytics/p/voice?startDate=2026-12-03&endDate=2026-12-09`
Response: **200** (2 of 5 day rows shown)
```json
{ "data": [ { "date": "2026-12-03", "total": 8, "completed": 6, "failed": 2, "duration": 106, "billingDuration": "360", "charge": 12.001, "avgDeliveryTime": 0.25 },
  { "date": "2026-12-04", "total": 10, "completed": 0, "failed": 10, "duration": 0, "billingDuration": "0", "charge": 0, "avgDeliveryTime": 0.2 } ],
  "total": { "total": 26, "completed": 12, "failed": 14, "duration": 135, "billingDuration": 720, "charge": 24.001, "avgDeliveryTime": 0.231 },
  "metadata": { "jobId": "<uuid>", "total": 5, "datasetId": "<internal id>", "tableId": "<internal id>", "tables": ["voice_report"],
    "stats": { "processedBytes": "2564462", "billedBytes": "10485760", "mbsBilled": 10.48576, "cacheHit": false }, "paginationToken": "<JWT, not copied>" } }
```
Verdict: works; totals add up; internal details in `metadata` (see report).

### 12. Analytics, no dates
`GET /api/v5/report/analytics/p/voice`
Response: **200**, the last days of data (2 Dec to 8 Dec, 64 calls, 52 failed), same `metadata` as call 11.
Verdict: mismatch, the docs say a date error.

### 13. Analytics, wrong date format
`GET /api/v5/report/analytics/p/voice?startDate=09-12-2026&endDate=2026-12-09`
Response: **200**
```json
{ "error": "Duration exceeds, allowed limit is 31 days" }
```
Verdict: fail, wrong message and HTTP 200.

### 14. Get Call Recording, dashed UUID, valid expiry
`GET /api/v5/voice/call-recording/00000000-0000-0000-0000-000000000000?expiry=20` (also tried with a real call UUID from call 2, dashed)
Response: **400**
```json
{ "data": null, "errors": "Invalid call_uuid format", "hasError": true, "status": "fail" }
```
Verdict: fail, UUIDs from call-logs are dashed and are rejected.

### 15. Get Call Recording, undashed UUID that does not exist
`GET /api/v5/voice/call-recording/00000000000000000000000000000000?expiry=20`
Response: **404**
```json
{ "data": null, "errors": "Call Recording Not found", "hasError": true, "status": "fail" }
```
Verdict: works (docs say "File not found").

### 16. Get Call Recording, no expiry
`GET /api/v5/voice/call-recording/00000000000000000000000000000000`
Response: **400**
```json
{ "data": null, "errors": "Expire Time Required", "hasError": true, "status": "fail" }
```
Verdict: mismatch, the docs say 401.

### 17. Get Call Recording, expiry too large
`GET /api/v5/voice/call-recording/<32-hex uuid>?expiry=999999999`
Response: **400**
```json
{ "data": null, "errors": "Expiry must be between 1 and 604800 seconds (within 7 days)", "hasError": true, "status": "fail" }
```
Verdict: pass.

## Write calls (invalid input only)

### 18. Send Voice SMS, empty body
`POST /api/v5/voice/call/` (headers `content-type: application/json`, `accept: application/json`)
Request: `{}`
Response: **400**
```json
{ "message": "The browser (or proxy) sent a request that this server could not understand." }
```
Verdict: mismatch, no field errors.

### 19. Send Voice SMS, fake template and invalid number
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

### 20. Execute IVR, fake flow and invalid number
`POST /api/v5/voice/call/` (same URL as Send Voice SMS)
Request:
```json
{ "flow": "zz_nonexistent_flow", "caller_id": "000", "client_number": "abc" }
```
Response: **400**, same body as call 19.

### 21. Click to Call, empty body
`POST /api/v5/voice/call/ctc`
Request: `{}`
Response: **400**, same generic message as call 18.

### 22. Click to Call, bad numbers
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

### 23. Create Template, empty body
`POST /api/v5/voice/templates/`
Request: `{}`
Response: **400**, same generic message as call 18.

## Not run

- A valid Send Voice SMS, Execute IVR and Click to Call: they place real calls and spend balance.
- A valid Create Template: creates data that can't be deleted through the API.
- Get sip-credentials and Get VPN credentials: they return credentials, and the canvas flags a possible IDOR on the first that needs a dev check.
- Get Call Recording for a call that has a recording: none was found in the logs.
