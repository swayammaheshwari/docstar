# Numbers: write API calls, 10 Dec 2026

Environment: dev (`https://test.msg91.com`), signed-in user token (not copied). Approved by Swayam in chat before the first write (including that integrating a number is permanent). Redacted: JWT values, header values. Only the integration created in call 1 was touched; no existing QA integration was changed. Report: [2026-12-10-numbers-write-test.md](2026-12-10-numbers-write-test.md). Read calls: [2026-12-10-numbers-read-api-calls.md](2026-12-10-numbers-read-api-calls.md).

## Crashed APIs

- `PUT /api/v5/numbers/integration/1201/` (call 4): **CRASHED**. No response ("the connector's server isn't responding"), yet the change was applied (a read afterwards showed `HELLO,CALLBACK`).

## Calls

### 1. Integrate a number (happy path)
`POST /api/v5/numbers/integration/`
Headers: `Authorization: Bearer <token>`, `content-type: application/json`
```json
{ "longcode_number": "260000000000", "service": "BOTH", "client_name": "Claude Numbers test", "inbound_setting": "CALLBACK" }
```
Response 200:
```json
{"success":true,"message":"integration done successfully","data":{"integration_id":1201,"client_name":"Claude Numbers test","service_selected":"BOTH","longcode_number":"260000000000","inbound_setting":"CALLBACK"}}
```
Verdict: pass. The number is now permanently integrated (no release endpoint).

### 2. Update: rename and add a keyword callback
`PUT /api/v5/numbers/integration/1201/`
```json
{ "inbound_setting": "CALLBACK", "client_name": "Claude Numbers test (renamed)",
  "callbacks": [ { "webhook": "https://example.com/claude-test-hook", "keyword": "TESTKW", "header": { "x-api-key": "<dummy value>" } } ] }
```
Response 200:
```json
{"success":true,"message":"integration updated successfully","data":{"client_name":"Claude Numbers test (renamed)","longcode_number":"260000000000","service_selected":"BOTH","callbacks":[{"callback_id":250,"keyword":"TESTKW","header":{"x-api-key":"header value present (not copied)"},"webhook":"https://example.com/claude-test-hook"}],"inbound_setting":"CALLBACK"}}
```
Verdict: pass for the update; **fail** for masking: the header value is returned in clear text (docs type `header` as a string, the API returns an object).

### 3. Update: rename only, no callbacks in the body
`PUT /api/v5/numbers/integration/1201/`
```json
{ "inbound_setting": "CALLBACK", "client_name": "Claude Numbers test (renamed 2)" }
```
Response 200: `{"success":true,"message":"integration updated successfully","data":{"client_name":"Claude Numbers test (renamed 2)","longcode_number":"260000000000","service_selected":"BOTH","callbacks":[],"inbound_setting":"CALLBACK"}}`

A list call right after (`GET /api/v5/numbers/integration/?...&longcode_number=260000000000`) still showed callback 250 attached.
Verdict: **fail.** The response says `callbacks: []` although the callback is kept (confirms the 9 Dec QA finding).

### 4. Update: set HELLO inbound on a national number (first try) — CRASHED
`PUT /api/v5/numbers/integration/1201/`
```json
{ "inbound_setting": "HELLO,CALLBACK", "client_name": "Claude Numbers test (renamed 2)" }
```
Response: **no response** ("The connector's server isn't responding").
A read afterwards showed `"inbound_setting":"HELLO,CALLBACK"`: the change **was applied**.
Verdict: **CRASHED**, and the failed call still changed data.

### 5. Update: set HELLO inbound (retry, same body)
Same request as call 4.
Response 200: `{"success":true,"message":"integration updated successfully","data":{"client_name":"Claude Numbers test (renamed 2)","longcode_number":"260000000000","service_selected":"BOTH","callbacks":[],"inbound_setting":"HELLO,CALLBACK"}}`
Verdict: **fail.** The docs say HELLO is not available on national numbers and fails with 400 when there is no Hello balance. Here it succeeds with no balance check (confirms NUM-UPD-13). The response again shows `callbacks: []` while callback 250 was still attached.

### 6. Delete callbacks: missing `callback_ids`
`DELETE /api/v5/numbers/integration/`
```json
{}
```
Response (HTTP status shown as 200): `{"data":null,"errors":"Invalid json","hasError":true,"status":"fail"}`
Verdict: **mismatch.** The docs say 400 with `success:false, message:"Invalid Request"`; the API answers HTTP 200 with a different envelope and an unhelpful "Invalid json".

### 7. Delete the callback created in call 2
`DELETE /api/v5/numbers/integration/`
```json
{ "callback_ids": [250] }
```
Response 200: `{"success":true,"message":"callback deleted successfully"}`
A list call afterwards showed `callbacks: []` on integration 1201.
Verdict: pass. The API deletes at once with no confirmation step (NUM-DEL-01: asking first has to be done by the caller, as the quickstart rule says).

## Not run

- Integrate the same number a second time and an integrate with missing fields: outside the approved plan (a duplicate could create a second record).
- Keyword with a reused webhook URL (NUM-LLM-03): that is caller behaviour (the assistant reusing a URL from the chat), not an API behaviour; the quickstart rule covers it. The API itself accepts any webhook URL.
- Update or delete on the existing QA integrations (1199, 1187): shared QA data.

## Left behind

Integration 1201 (long code 260000000000, service BOTH, inbound `HELLO,CALLBACK`, no callbacks) stays on the dev account as evidence; there is no endpoint to release it.
