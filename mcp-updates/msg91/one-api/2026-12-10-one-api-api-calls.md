# OneAPI: API calls (read-only round), 2026-12-10

Tested through the msg9-test connector (MSG91 dev, `mcp.docstar.io/connector/msg91_dev`), tool `call_any_read_api_of_msg91_dev`, in the same round as the Campaign checks. Base URL `https://test.msg91.com/api/v5/oneapi/api`. Every call sent `Authorization: Bearer <token>` (token filled in by the connector) and `accept: application/json`. No request body (all GET). Run by Claude for Swayam.

Report: [../campaign/2026-12-10-campaign-read-test-report.md](../campaign/2026-12-10-campaign-read-test-report.md). Campaign calls: [../campaign/2026-12-10-campaign-api-calls.md](../campaign/2026-12-10-campaign-api-calls.md).

Redacted: emails, user ids, company ids, IP addresses and request ids.

## Crashed APIs

None.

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
