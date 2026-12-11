# OneAPI: API calls, 2026-12-11 (object `sendTo`, SQL-looking value)

Through the `msg9-test` connector (MSG91 dev). OneAPI base `https://test.msg91.com/api/v5/oneapi/api`. Every call sent `Authorization: Bearer <token>` (filled in by the connector); runs also sent `content-type: application/json`. Run by Claude for Rashi; all 3 runs approved by Rashi to her own email and number.

Report: [2026-12-11-oneapi-sendto-firewall-retest.md](2026-12-11-oneapi-sendto-firewall-retest.md).

Redacted: phone number (`<phone>`), email (`<email>`), request ids and email unique ids (`<request-id>`), IP addresses (`<ip>`). Flow, run, step and request log ids are kept. MSG91 responses came with `content-type: text/html; charset=UTF-8` even though the body is JSON.

## Crashed APIs

- **Call 3** `POST /flow/yestemailotp/run` (SQL-looking name): **403 with a Cloudflare HTML page** instead of JSON, from the connector's host (sokt.io). The request did not reach MSG91.

## Calls

### 1. Run with `sendTo` as an object (OA-ERR-08, approved)
`POST /flow/harshad-one-api/run`

Request:
```json
{"data":{"sendTo":{"to":[{"mobiles":"<phone>","variables":{"var1":{"type":"text","value":"QA"}}}]}}}
```
Response: **200**
```json
{"data":{"message":"Your request has been queued successfully.","request_id":"<request-id>"},"status":"success","hasError":false,"errors":[],"duration":"135ms"}
```
Verdict: accepted; see calls 4, 5 and 9 for what happened.

### 2. Run with a normal apostrophe in the name (OA-BRK-07 control, approved)
`POST /flow/yestemailotp/run`

Request:
```json
{"data":{"sendTo":[{"to":[{"email":"<email>","name":"D'Souza","variables":{"name":{"type":"text","value":"D'Souza"},"purpose":{"type":"text","value":"apostrophe test"},"otp":{"type":"text","value":"1234"},"expiry_minutes":{"type":"text","value":"10"},"cta_link":{"type":"text","value":"https://example.com"},"year":{"type":"text","value":"2026"},"unsubscribe_link":{"type":"text","value":"https://example.com/u"}}}]}]}}
```
Response: **200**
```json
{"data":{"message":"Your request has been queued successfully.","request_id":"<request-id>"},"status":"success","hasError":false,"errors":[],"duration":"110ms"}
```
Verdict: pass, not blocked.

### 3. Run with a SQL-looking name (OA-BRK-07, approved) - CRASHED
`POST /flow/yestemailotp/run`

Request: as call 2, with `name` and `variables.name.value` set to `x'; DROP TABLE users;--`, `purpose` "sql-looking test", `otp` "5678".

Response: **403**, HTML (trimmed):
```html
<title>Attention Required! | Cloudflare</title>
<h1 data-translate="block_headline">Sorry, you have been blocked</h1>
<h2 class="cf-subheadline"><span data-translate="unable_to_access">You are unable to access</span> sokt.io</h2>
... "There are several actions that could trigger this block including submitting a certain word or phrase, a SQL command or malformed data." ...
Cloudflare Ray ID: a684b5e8c8ae0e6e ... Your IP: <ip>
```
Verdict: **CRASHED** (HTML page, not JSON). Still open. The block came from the connector's host (sokt.io), not from test.msg91.com.

### 4. Result of run 1 (`GET /harshad-one-api/campaignLogs?requestId=<request-id>`)
Response: **200**
```json
{"data":{"data":[],"itemsPerPage":25,"pageNo":1,"pageNumber":1,"totalEntityCount":0,"totalPageCount":0},"status":"success","hasError":false,"errors":[]}
```
Verdict: no run for this request id.

### 5. Refused runs (`GET /requestIdError?itemsPerPage=10&pageNo=1`)
Response: **200**, 14 refused runs in total; newest is from 2026-12-10 06:00 (`Invalid Flow`). The request id from call 1 is not in the list.
Verdict: **still open.** The object-`sendTo` run was dropped without a trace.

### 6. Result of run 2 (`GET /yestemailotp/campaignLogs?requestId=<request-id>`)
Response: **200**: run 1000246, `status: Completed`, `failed_ref_ids_count: []`.

### 7. Steps of run 2 (`GET /yestemailotp/campaignLogs/1000246`)
Response: **200**: step 1191806 `Email_1`, `Completed`, 1 record.

### 8. Requests of run 2's email step (`GET /campaigns/yestemailotp/actionLogs/1191806`)
Response: **200**
```json
{"data":{"data":[{"id":1389516,"action_log_id":1191806,"ref_id":"<request-id>","status":"Submitted","response":{"data":{"unique_id":"<request-id>"},"scode":200,"errors":[],"status":"success","message":"Thank you. Your request has been queued.","hasError":false},"no_of_records":1}],"totalEntityCount":1},"status":"success"}
```
Verdict: pass. `D'Souza` email handed to the Email service.

### 9. All runs of `harshad-one-api` today (`GET /harshad-one-api/campaignLogs?startDate=2026-12-11&endDate=2026-12-11&itemsPerPage=5`)
Response: **200**, `totalEntityCount: 0`.
Verdict: confirms call 1 created no run at all.
