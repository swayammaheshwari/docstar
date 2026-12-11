# OneAPI: API calls, 2026-12-11 (missing variables, malformed email)

Through the `msg9-test` connector (MSG91 dev). OneAPI base `https://test.msg91.com/api/v5/oneapi/api`. Every call sent `Authorization: Bearer <token>` (filled in by the connector); runs also sent `content-type: application/json`. Run by Claude for Rashi; both runs approved by Rashi (one to her own inbox, one to the invalid address `boss@`).

Report: [2026-12-11-oneapi-variables-email-retest.md](2026-12-11-oneapi-variables-email-retest.md).

Redacted: recipient email (`<email>`), request ids, ref ids and email unique ids (`<request-id>`), IP (`<ip>`). Flow, run, step and request log ids are kept. Every response came with `content-type: text/html; charset=UTF-8`.

## Crashed APIs

None.

## Setup reads

- `GET /campaigns?channels=1&itemsPerPage=25` → **200**, 42 active flows with an Email step; picked `yestemailotp` (Email only).
- `GET /campaigns/yestemailotp` → **200**: id 7714, active and complete, one Email step `Email_1` (20556), template `test_scroll_test`, variables `name`, `purpose`, `otp`, `expiry_minutes`, `cta_link`, `year`, `unsubscribe_link`.

## Calls

### 1. Run with 6 of 7 variables missing (OA-VAR, approved)
`POST /flow/yestemailotp/run`

Request:
```json
{"data":{"sendTo":[{"to":[{"email":"<email>","name":"Rashi","variables":{"name":{"type":"text","value":"Rashi"}}}]}]}}
```
Response: **200**
```json
{"data":{"message":"Your request has been queued successfully.","request_id":"<request-id>"},"status":"success","hasError":false,"errors":[],"duration":"118ms"}
```
Verdict: accepted with no check for the missing variables.

### 2. Run to a malformed address (OA-EML, approved)
`POST /flow/yestemailotp/run`

Request:
```json
{"data":{"sendTo":[{"to":[{"email":"boss@","name":"QA","variables":{"name":{"type":"text","value":"QA"},"purpose":{"type":"text","value":"test"},"otp":{"type":"text","value":"1234"},"expiry_minutes":{"type":"text","value":"10"},"cta_link":{"type":"text","value":"https://example.com"},"year":{"type":"text","value":"2026"},"unsubscribe_link":{"type":"text","value":"https://example.com/u"}}}]}]}}
```
Response: **200**
```json
{"data":{"message":"Your request has been queued successfully.","request_id":"<request-id>"},"status":"success","hasError":false,"errors":[],"duration":"131ms"}
```
Verdict: still open. `boss@` accepted at request time.

### 3. Result of run 1 (`GET /yestemailotp/campaignLogs?requestId=<request-id>`)
Response: **200**
```json
{"data":{"data":[{"id":1000240,"created_at":"2026-12-11T12:57:18.000000Z","no_of_contacts":1,"status":"Completed","ip":"<ip>","need_validation":false,"campaign_request_id":"<request-id>","queued_count":0,"message":null,"failed_ref_ids_count":[]}],"totalEntityCount":1},"status":"success"}
```

### 4. Result of run 2 (`GET /yestemailotp/campaignLogs?requestId=<request-id>`)
Response: **200**
```json
{"data":{"data":[{"id":1000241,"created_at":"2026-12-11T12:57:18.000000Z","no_of_contacts":1,"status":"Completed","ip":"<ip>","need_validation":false,"campaign_request_id":"<request-id>","queued_count":0,"message":null,"failed_ref_ids_count":[{"campaign_log_id":1000241,"failedRequests":2}]}],"totalEntityCount":1},"status":"success"}
```
Verdict: `Completed` although both requests failed.

### 5. Steps of run 1 (`GET /yestemailotp/campaignLogs/1000240`)
Response: **200**: step 1191797 `Email_1`, `status: Completed`, `no_of_records: 1`, `event_received: 1`.

### 6. Steps of run 2 (`GET /yestemailotp/campaignLogs/1000241`)
Response: **200**: step 1191798 `Email_1`, `status: Completed`, `no_of_records: 0`, `event_received: 0`.

### 7. Requests of run 1's email step (`GET /campaigns/yestemailotp/actionLogs/1191797`)
Response: **200**
```json
{"data":{"data":[{"id":1389506,"action_log_id":1191797,"ref_id":"<request-id>","status":"Submitted","response":{"data":{"unique_id":"<request-id>"},"scode":200,"errors":[],"status":"success","message":"Thank you. Your request has been queued.","hasError":false},"no_of_records":1,"created_at":"2026-12-11T12:57:21.000000Z"}],"totalEntityCount":1},"status":"success"}
```
Verdict: **still accepted by the API.** The email was handed to the Email service with 6 variables empty.

### 8. Requests of run 2's email step (`GET /campaigns/yestemailotp/actionLogs/1191798`)
Response: **200**
```json
{"data":{"data":[{"id":1389508,"action_log_id":1191798,"ref_id":"<request-id>","status":"Failed","response":{"scode":404,"message":"No Data Found","hasError":true},"no_of_records":0,"created_at":"2026-12-11T12:57:21.000000Z"},{"id":1389507,"action_log_id":1191798,"ref_id":"<request-id>","status":"Failed","response":{"message":"Not a valid Email Address ","hasError":true},"no_of_records":1,"created_at":"2026-12-11T12:57:21.000000Z"}],"totalEntityCount":2},"status":"success"}
```
Verdict: **still open.** The address is only rejected after "queued"; a second request failed with 404 "No Data Found".
