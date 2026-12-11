# Campaign: API calls, 2026-12-11 (CHN-08 re-test)

Through the `msg9-test` connector (MSG91 dev). Base URL `https://test.msg91.com/api/v5/campaign/api`. Every call sent `Authorization: Bearer <token>` (filled in by the connector); the write also sent `content-type: application/json`. Run by Claude for Rashi; the test run was approved by Rashi and addressed to her own inbox.

Report: [2026-12-11-campaign-chn08-retest.md](2026-12-11-campaign-chn08-retest.md).

Redacted: recipient email (`<email>`), request and ref ids (`<request-id>`), IP address (`<ip>`). Campaign, run, step and request log ids are kept. The reply-to addresses are `example.com` placeholders. Every response came with `content-type: text/html; charset=UTF-8` even though the body is JSON.

## Crashed APIs

None.

## Setup reads

- `GET /campaigns/qa-email-chn` → **200**: campaign 11235 "QA Email Chn", active and complete, one Email step `email_chn` (28419) with template `testing_hedwig_welcome`.

## Calls

### 1. Test run with 6 reply-to addresses (CHN-08, approved)
`POST /campaigns/qa-email-chn/dryrun`

Request:
```json
{"data":{"to":"<email>","variables":{"name":"Rashi"},"reply_to":[{"name":"R1","email":"r1@example.com"},{"name":"R2","email":"r2@example.com"},{"name":"R3","email":"r3@example.com"},{"name":"R4","email":"r4@example.com"},{"name":"R5","email":"r5@example.com"},{"name":"R6","email":"r6@example.com"}]}}
```
Response: **200**
```json
{"data":{"message":"Your request has been queued successfully.","request_id":"<request-id>"},"status":"success","hasError":false,"errors":[],"duration":"161ms"}
```
Verdict: **still open.** Accepted with no check on the number of reply-to addresses (the docs promise a 412 for bad reply-to values).

### 2. The run in the campaign log
`GET /qa-email-chn/campaignLogs?itemsPerPage=3&with=source&startDate=2026-12-11&endDate=2026-12-11`

Response: **200** (trimmed)
```json
{"data":{"data":[{"id":1000212,"created_at":"2026-12-11T12:23:23.000000Z","no_of_contacts":1,"status":"Completed","ip":"<ip>","need_validation":false,"campaign_request_id":"<request-id>","queued_count":0,"source":{"name":"dryRun","source":1600},"message":null,"failed_ref_ids_count":[{"campaign_log_id":1000212,"failedRequests":1}]}],"totalEntityCount":1},"status":"success"}
```
Verdict: still open. The run is `Completed` although its only request failed.

### 3. The run's step log
`GET /qa-email-chn/campaignLogs/1000212`

Response: **200**
```json
{"data":{"data":[{"id":1191763,"name":"email_chn","campaign_id":11235,"campaign_log_id":1000212,"status":"Completed","report_status":"pending","response":null,"ref_id":"","no_of_records":1,"created_at":"2026-12-11T12:23:24.000000Z","event_received":1,"channel_id":1}],"totalEntityCount":1},"status":"success"}
```
Verdict: the email step also shows `Completed`.

### 4. The step's request log
`GET /campaigns/qa-email-chn/actionLogs/1191763`

Response: **200**
```json
{"data":{"data":[{"id":1389472,"action_log_id":1191763,"ref_id":"<request-id>","status":"Failed","response":{"data":[],"scode":422,"errors":{"reply_to":["The reply to field cannot contain more than 5 emails."]},"status":"fail","message":"The given data is invalid","hasError":true},"no_of_records":1,"created_at":"2026-12-11T12:23:26.000000Z","log_retried":false}],"totalEntityCount":1},"status":"success"}
```
Verdict: **still open.** The email request failed with 422 two seconds after the "queued" answer. No email was sent.

## Not run

- A control test run with 5 reply-to addresses: it would deliver a real email; not needed to show the bug.

## Re-check at 18:01 IST (after the quickstart rule was published)

Same request as call 1, approved again by Rashi.

### 5. Test run with 6 reply-to addresses (approved)
`POST /campaigns/qa-email-chn/dryrun`, body as call 1.

Response: **200** `{"data":{"message":"Your request has been queued successfully.","request_id":"<request-id>"},"status":"success","hasError":false,"errors":[]}`
Verdict: still open.

### 6. The run (`GET /qa-email-chn/campaignLogs?itemsPerPage=1&with=source&startDate=2026-12-11&endDate=2026-12-11`)
Response: **200**: run 1000217, `status: Completed`, `failed_ref_ids_count: [{"campaign_log_id":1000217,"failedRequests":1}]`.

### 7. The step (`GET /qa-email-chn/campaignLogs/1000217`)
Response: **200**: step log 1191768 `email_chn`, `status: Completed`, `no_of_records: 1`.

### 8. The request (`GET /campaigns/qa-email-chn/actionLogs/1191768`)
Response: **200**: request 1389477 `Failed`, `scode: 422`, `errors.reply_to: ["The reply to field cannot contain more than 5 emails."]`.
Verdict: **still open**, unchanged. The quickstart rule changes how agents behave, not the API.
