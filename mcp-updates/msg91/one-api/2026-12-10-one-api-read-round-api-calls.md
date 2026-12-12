# OneAPI: API calls, 2026-12-10

Two rounds today: a read-only round (calls 1-3, Claude for Swayam) and a send round that ran the `harshad-one-api` flow (calls 4-10, Claude for Rashi, see [Send round](#send-round-run-harshad-one-api)).

Read-only round: tested through the msg9-test connector (MSG91 dev, `mcp.docstar.io/connector/msg91_dev`), tool `call_any_read_api_of_msg91_dev`, in the same round as the Campaign checks. Base URL `https://test.msg91.com/api/v5/oneapi/api`. Every call sent `Authorization: Bearer <token>` (token filled in by the connector) and `accept: application/json`. No request body (all GET). Run by Claude for Swayam.

Report: [../campaign/2026-12-10-campaign-read-test-report.md](../campaign/2026-12-10-campaign-read-test-report.md). Campaign calls: [../campaign/2026-12-10-campaign-api-calls.md](../campaign/2026-12-10-campaign-api-calls.md).

Redacted: emails, user ids, company ids, IP addresses and request ids.

## Crashed APIs

- Call 9: `GET /api/v5/oneapi/api/campaigns/harshad-one-api/actionLogs/{step-id}` (List the requests of a run step): no response, the msg9-test connector answered `Bad Gateway` (502). The same call passed on retry (call 10).

## Summary

| # | Call | Goal | Status | Verdict |
|---|------|------|--------|---------|
| 1 | GET /campaigns?name=hedwig&getAll=true | list flows | 200 | pass |
| 2 | GET /companyLogs?status=Error | runs, Error only | 200 | pass, docs out of date |
| 3 | GET /companyLogs | runs, no filter | 200 | pass, order not newest first |

## Calls

### 1. List OneAPI flows by name
`GET https://test.msg91.com/api/v5/oneapi/api/campaigns?name=hedwig&getAll=true&itemsPerPage=5`

Response: **200**
```json
{"data":{"data":[{"id":11237,"name":"Testing Hedwig OneAPI 8 Dec skill check","is_active":true,"slug":"testing-hedwig-oneapi-8-dec","is_complete":true,"created_at":"2026-12-08T13:03:57.000000Z","last_run_at":"2026-12-09T08:24:10.000000Z","total_contacts":5,"user":{"id":"<id>","name":"<email>"},"updated_by":{"id":"<id>","name":"<email>"},"last_campaign_log":{"id":999666,"status":"Completed"},"channels":[{"channel_id":2,"count":2},{"channel_id":6,"count":1}]}],"totalEntityCount":1},"status":"success"}
```
Verdict: pass.

### 2. List runs of all OneAPI flows, Error only
`GET https://test.msg91.com/api/v5/oneapi/api/companyLogs?itemsPerPage=3&status=Error`

Response: **200** (3 of 13, all `Error`)
```json
{"data":{"data":[{"campaign_name":"Single Flow email","campaign_log_id":"<request-id>","id":999637,"created_at":"2026-12-08T13:12:06.000000Z","no_of_contacts":0,"status":"Error","ip":"<ip>","company_id":"<company-id-B>","source":{"name":"API","source":1500},"failed_ref_ids_count":[]},{"id":999638,"created_at":"2026-12-08T13:13:12.000000Z","status":"Error"},{"id":999649,"created_at":"2026-12-09T05:27:19.000000Z","status":"Error"}],"itemsPerPage":"3","totalEntityCount":13,"totalPageCount":5},"status":"success"}
```
Verdict: pass. The `status` filter works (13 runs, against 88 with no filter in call 3); the docs (checked 8 Dec) say it is ignored, so they are out of date. The Error runs show no reason in this list (no `message`, `failed_ref_ids_count` empty). `company_id` differs from the one in the Campaign run list for the same sign-in.

### 3. List runs of all OneAPI flows, no filter
`GET https://test.msg91.com/api/v5/oneapi/api/companyLogs?itemsPerPage=1`

Response: **200** (1 of 88)
```json
{"data":{"data":[{"campaign_name":"Single Flow email","campaign_log_id":"<request-id>","id":999635,"created_at":"2026-12-08T13:12:00.000000Z","no_of_contacts":1,"status":"Completed","company_id":"<company-id-B>","source":{"name":"API","source":1500},"failed_ref_ids_count":[]}],"itemsPerPage":"1","totalEntityCount":88,"totalPageCount":88},"status":"success"}
```
Verdict: pass, but the order does not match the docs ("newest first"): the first run is from 8 Dec 13:12 while later runs exist (999649 on 9 Dec in call 2, 999666 in call 1). Call 2 also came back oldest first.

## Not run

Not run, because each one creates, changes or sends something and needs a yes first: run a flow, create, update, switch on/off and archive a flow, add, update and link steps. Read endpoints not reached in this round: get a flow, OneAPI logs and channel logs, check the result of a run, steps and step requests, refused runs, delivery numbers.

## Send round: run harshad-one-api

Run by Claude for Rashi, 13:41-13:47 IST, through the msg9-test connector (`call_any_read_api_of_msg91_dev` for GET, `call_any_api_of_msg91_dev` for the run). Base URL `https://test.msg91.com/api/v5/oneapi/api`. Every call sent `Authorization: Bearer <token>` (filled in by the connector). Goal: happy-path run of the flow `harshad-one-api` to one mobile number, then confirm the result in the run logs, because the run call only answers "queued". Rashi gave the value for `var1` and the yes before the run.

Redacted: the phone number, request ids, the SMS reference id, the template id and IP addresses.

### Summary

| # | Call | Goal | Status | Verdict |
|---|------|------|--------|---------|
| 4 | GET /campaigns/harshad-one-api | check the flow before the run | 200 | pass, active, 1 SMS step |
| 5 | POST /flow/harshad-one-api/run | run the flow to one mobile | 200 | pass, queued |
| 6 | GET /harshad-one-api/campaignLogs?requestId=... | check the run | 200 | pass, `Running` |
| 7 | GET /harshad-one-api/campaignLogs?requestId=... | check again ~25 s later | 200 | pass, `Completed`, no failures |
| 8 | GET /harshad-one-api/campaignLogs/999802 | steps of the run | 200 | pass, SMS_1 handled 1 record |
| 9 | GET /campaigns/harshad-one-api/actionLogs/1191158 | requests of the SMS step | no response | **CRASHED**, connector 502 |
| 10 | GET /campaigns/harshad-one-api/actionLogs/1191158 | retry of call 9 | 200 | pass, SMS `Submitted` |

### 4. Get the flow (check before the run)
`GET https://test.msg91.com/api/v5/oneapi/api/campaigns/harshad-one-api`

Response: **200** (trimmed: the unread/unclicked wait settings, all 0 hours, are left out)
```json
{"data":{"id":9431,"name":"harshad One API","is_active":true,"slug":"harshad-one-api","is_complete":true,"total_contacts":45,"last_run_at":"2026-12-10T08:06:11.000000Z","module_data":{"op_start":25420,"op_start_type":"SMS"},"channels":[{"campaign_id":9431,"channel_id":2,"count":1}],"modules":{"SMS":{"25420":{"id":25420,"name":"SMS_1","module_data":{"data":[]},"configurations":{"sms_type":{"value":4},"template":{"template":{"name":"Mahender","template_id":"<template-id>"},"variables":["var1"]},"short_url":{"value":true}},"template":{"template_id":"<template-id>","variables":["var1"]},"is_completed":1,"contact_passed":42,"processed_data":{"failed":0,"clicked":0,"delivered":0,"submitted":0,"unclicked":0},"is_deleted":false}}}},"status":"success","hasError":false,"errors":[]}
```
Verdict: pass. The flow is on (`is_active: true`) and has one step, SMS_1 (Transactional, template Mahender, one variable `var1`), with no fallback.

### 5. Run the flow
`POST https://test.msg91.com/api/v5/oneapi/api/flow/harshad-one-api/run`
Headers: `Authorization: Bearer <token>`, `content-type: application/json`

Request:
```json
{"data":{"sendTo":[{"to":[{"mobiles":"<phone>","variables":{"var1":{"type":"text","value":"RASHI"}}}]}]}}
```
Response: **200**
```json
{"data":{"message":"Your request has been queued successfully.","request_id":"<request-id>"},"status":"success","hasError":false,"errors":[],"duration":"125ms","memory":"2 mb"}
```
Verdict: pass (queued only; result checked in calls 6-10).

### 6. Check the result of the run
`GET https://test.msg91.com/api/v5/oneapi/api/harshad-one-api/campaignLogs?requestId=<request-id>`

Response: **200**
```json
{"data":{"data":[{"id":999802,"created_at":"2026-12-10T08:16:35.000000Z","no_of_contacts":1,"status":"Running","ip":"<ip>","need_validation":false,"is_paused":false,"can_retry":false,"loop_detected":false,"scheduled_for":null,"campaign_request_id":"<request-id>","queued_count":0,"message":null,"failed_ref_ids_count":[]}],"itemsPerPage":25,"pageNo":1,"totalEntityCount":1,"totalPageCount":1},"status":"success","hasError":false,"errors":[]}
```
Verdict: pass. The run exists (not dropped) and accepted 1 contact; still running.

### 7. Check the result again
Same request as call 6, about 25 seconds later.

Response: **200**
```json
{"data":{"data":[{"id":999802,"created_at":"2026-12-10T08:16:35.000000Z","no_of_contacts":1,"status":"Completed","ip":"<ip>","campaign_request_id":"<request-id>","queued_count":0,"message":null,"failed_ref_ids_count":[]}],"totalEntityCount":1},"status":"success","hasError":false,"errors":[]}
```
Verdict: pass. `Completed` with no failed requests.

### 8. List the steps of the run
`GET https://test.msg91.com/api/v5/oneapi/api/harshad-one-api/campaignLogs/999802`

Response: **200**
```json
{"data":{"data":[{"id":1191158,"name":"SMS_1","campaign_id":9431,"campaign_log_id":999802,"status":"Completed","report_status":"pending","response":null,"ref_id":"","no_of_records":1,"created_at":"2026-12-10T08:16:36.000000Z","event_received":1,"defaultRecords":0,"channel_id":2}],"totalEntityCount":1},"status":"success","hasError":false,"errors":[]}
```
Verdict: pass. SMS_1 handled 1 record and got 1 event back.

### 9. List the requests of the SMS step (CRASHED)
`GET https://test.msg91.com/api/v5/oneapi/api/campaigns/harshad-one-api/actionLogs/1191158`

Response: **no response**. The connector tool returned:
```
Error POSTing to endpoint: Bad Gateway
The outcome is unknown: the call may have finished, may still be running, or may never have started.
```
Verdict: **CRASHED** (502 Bad Gateway from the msg9-test connector). Also note the read tool's error says "POSTing" although the call was a GET. Retried once (call 10).

### 10. List the requests of the SMS step (retry of call 9)
Same request as call 9, about 30 seconds later.

Response: **200**
```json
{"data":{"data":[{"id":1388860,"action_log_id":1191158,"ref_id":"<ref-id>","status":"Submitted","response":{"data":"<ref-id>","scode":200,"errors":[],"marked":0,"status":"success","capacity":null,"hasError":false,"duplicate":0},"no_of_records":1,"created_at":"2026-12-10T08:16:39.000000Z","log_retried":false}],"totalEntityCount":1},"status":"success","hasError":false,"errors":[]}
```
Verdict: pass. The SMS was accepted by the SMS service (`Submitted`); delivery was not reported yet at check time.

### Not run (send round)

- Delivery status in the SMS logs (Reports collection): not checked in this round.
