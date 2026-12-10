# Campaign: API calls (read-only round), 2026-12-10

Tested through the msg9-test connector (MSG91 dev, `mcp.docstar.io/connector/msg91_dev`), tool `call_any_read_api_of_msg91_dev`. Base URL `https://test.msg91.com/api/v5/campaign/api`. Every call sent `Authorization: Bearer <token>` (token filled in by the connector) and `accept: application/json`. No request body on any call (all GET). Run by Claude for Swayam.

Report: [2026-12-10-campaign-read-test-report.md](2026-12-10-campaign-read-test-report.md). OneAPI calls from the same round: [../one-api/2026-12-10-one-api-read-round-api-calls.md](../one-api/2026-12-10-one-api-read-round-api-calls.md).

Redacted: emails, user ids, company ids, IP addresses, request ids, contact ids, template ids, phone-shaped values and the connector's function URL. Campaign, run, node and request-log ids are kept so the calls can be repeated. Long lists are trimmed and say how many items were left out.

## Crashed APIs

None. No 5xx, timeout, empty body or HTML error page in this round. Calls 19 and 21 got no response body because the connector turned the upstream 401 into a tool error (see their entries): that is a connector problem, not an API crash.

## Summary

| # | Call | Goal | Status | Verdict |
|---|------|------|--------|---------|
| 1 | GET /campaigns?getAll=true | list all | 200 | pass |
| 2 | GET /channeltypes | reference | 200 | pass |
| 3 | GET /status?field=campaignLog | reference | 200 | pass |
| 4 | GET /status?field=bogus | bad input | 404 | pass |
| 5 | GET /units?unit=time&node=ab | reference | 200 | pass |
| 6 | GET /units (no unit) | missing input | 404 | pass |
| 7 | GET /conditional-event-filters | reference | 200 | pass |
| 8 | GET /pluginsources?getAll=true | reference | 200 | pass, data issue |
| 9 | GET /conditions | reference | 200 | pass, data issue |
| 10 | GET /campaigns?name=hedwig | filter | 200 | pass |
| 11 | GET /campaigns/sms-test | get one | 200 | pass |
| 12 | GET /campaigns/sms-test/nodeDetails | node names | 200 | pass |
| 13 | GET /campaigns/sms-test/actionIds | node ids | 200 | pass |
| 14 | GET /campaigns/sms-test/templates | templates | 200 | pass |
| 15 | GET /campaigns/sms-test/variables | variables | 200 | pass |
| 16 | GET /campaigns/sms-test/getCampaignRemainingLimit | contact limit | 200 | pass |
| 17 | GET /campaigns/sms-test/fields?source=launchCampaign | launch fields | 200 | pass |
| 18 | GET /campaigns/sms-test/snippets?version=v2 | launch sample | 200 | pass, `endpoint` not a URL |
| 19 | GET /campaigns/sms-test/snippets?version=v9 | bad input | connector error (upstream 401) | fail (connector) |
| 20 | GET /campaigns/sms-test/conversionJourney | flow links | 200 | pass |
| 21 | GET /campaigns/no-such-campaign-zz9/nodeDetails | unknown slug | connector error (upstream 401) | fail (connector) |
| 22 | GET /campaigns/no-such-campaign-zz9 | unknown slug | 404 | pass |
| 23 | GET /sms-test/campaignLogs | runs of a campaign | 200 | pass |
| 24 | GET /groupCompanyLogs | run totals | 200 | pass |
| 25 | GET /campaigns/sms-test/analytics | channel analytics | 200 | pass |
| 26 | GET /campaigns/sms-test/analytics (dates reversed) | bad input | 403 | pass (as documented), status code questionable |
| 27 | GET /sms-test/campaignLogs/999733 | node logs of a run | 200 | pass, status mismatch |
| 28 | GET /campaigns/sms-test/actionLogs/1190998 | requests of a node | 200 | pass, shows the failure |
| 29 | GET /campaignLogs/999733/requestBody | request body | 200 | pass |
| 30 | GET /campaignLogs/996235/requestBody | deleted body | 404 | pass |
| 31 | GET /companyLogs?status=Error | runs of all campaigns | 200 | pass |
| 32 | GET /campaigns/sms-test/logs | contacts per source | 200 | pass |
| 33 | GET /campaigns?getAll=maybe | bad input | 404 | pass |

Every response, success or error, came with `content-type: text/html; charset=UTF-8` although the body is JSON.

## Calls

### 1. List campaigns, all (happy path)
`GET https://test.msg91.com/api/v5/campaign/api/campaigns?getAll=true&itemsPerPage=5&pageNo=1`

Response: **200** (first of 5 items shown, 4 left out)
```json
{"data":{"data":[{"id":6329,"name":"subscription_paymentLogExport","is_active":true,"slug":"subscription-paymentlogexport","is_complete":true,"created_at":"2025-09-23T06:09:32.000000Z","last_run_at":"2026-12-10T06:40:45.000000Z","configurations":{"automated":false,"contact_limit":{"days":[],"per_day":null,"per_hour":null,"timezone":null,"per_minute":null,"day_start_time":"00:00"},"...":"unread/unclicked wait settings"},"total_contacts":10474,"user":{"id":"<id>","name":"<email>"},"updated_by":{"id":"<id>","name":"<email>"},"last_campaign_log":{"id":999781,"last_run_at":"2026-12-10T06:40:45.000000Z","status":"Completed","csv":[]},"channels":[{"campaign_id":6329,"channel_id":1,"count":1}]}],"itemsPerPage":"5","pageNo":1,"pageNumber":1,"totalEntityCount":4720,"totalPageCount":944},"status":"success","hasError":false,"errors":[],"duration":"110ms"}
```
Verdict: pass. Note: this sign-in sees 4,720 campaigns made by many staff users, including system campaigns such as `subscription_insufficient_balance`. `itemsPerPage` comes back as a string.

### 2. List channel types (reference)
`GET https://test.msg91.com/api/v5/campaign/api/channeltypes`

Response: **200**. 9 types: 1 Email, 2 SMS, 3 Whatsapp, 4 Voice, 5 RCS, 6 Condition (`is_hidden: true`), 7 Voice Flow, 8 Push Notification, 10 Apps. Each has `configurations.fields`, `configurations.mapping` and `events`. First item trimmed:
```json
{"id":2,"name":"SMS","configurations":{"fields":{"sms_type":{"type":"dropdown","source":[{"label":"Promotional","value":1},{"label":"Transactional","value":4}],"is_required":true},"template":{"type":"dropdown","is_required":true},"short_url":{"type":"checkbox","value":true}},"mapping":{"mobiles":{"label":"To Mobiles","regex":"^\\d{7,20}(,\\d{7,20})*$","is_required":true}}},"is_hidden":false,"is_primary":true,"events":[{"name":"Submitted"},{"name":"Failed"},{"name":"Delivered"},{"name":"Clicked"},{"name":"Unclicked"}]}
```
Verdict: pass, matches the docs table.

### 3. List log status names (reference)
`GET https://test.msg91.com/api/v5/campaign/api/status?field=campaignLog`

Response: **200**
```json
{"data":["Running","Paused","Stopped","Completed","Error","Scheduled","Waiting"],"status":"success","hasError":false,"errors":[]}
```
Verdict: pass, matches the docs.

### 4. List log status names with an unknown field (bad input)
`GET https://test.msg91.com/api/v5/campaign/api/status?field=bogus`

Response: **404**
```json
{"errors":"Invalid Field!","hasError":true,"status":"fail"}
```
Verdict: pass, as documented.

### 5. List time units for A/B duration (reference)
`GET https://test.msg91.com/api/v5/campaign/api/units?unit=time&node=ab`

Response: **200**
```json
{"data":{"data":["minutes","hours","days"],"delay":{"seconds":"Delay must be less than 92 days(79,48,800 seconds)","minutes":"Delay must be less than 92 days(1,32,480 minutes)","hours":"Delay must be less than 92 days(2,208 hours)","days":"Delay must be less than 92 days"},"unreadDelay":{"minutes":"Delay must be less than 30 days(43,200 minutes)","hours":"Delay must be less than 30 days(720 hours)","days":"Delay must be less than 30 days"},"unclickedDelay":{"...":"same as unreadDelay"}},"status":"success","hasError":false}
```
Verdict: pass.

### 6. List time units without `unit` (missing input)
`GET https://test.msg91.com/api/v5/campaign/api/units`

Response: **404**
```json
{"errors":"Invalid Unit!","hasError":true,"status":"fail"}
```
Verdict: pass, as documented.

### 7. Get Conditional Event filter options (reference)
`GET https://test.msg91.com/api/v5/campaign/api/conditional-event-filters`

Response: **200** (trimmed)
```json
{"data":{"operators":[{"value":">=","label":"Is at least"},{"value":"<=","label":"Is at most"},{"value":">","label":"Is greater than"},{"value":"<","label":"Is less than"},{"value":"=","label":"Equals"},{"value":"!=","label":"Doesn't equal"}],"time_units":[{"value":"hours"},{"value":"days"}],"time_window_types":["in_the_last","between","before","after","between_dates"],"logic_options":["AND","OR"],"constraints":{"relative_time_window_max_days":30,"count_min":0,"event_filters_min":1}},"status":"success"}
```
Verdict: pass. Docs list the `<=` operator as an empty string; the API returns it correctly.

### 8. List run sources, all (reference)
`GET https://test.msg91.com/api/v5/campaign/api/pluginsources?getAll=true&itemsPerPage=5`

Response: **200** (5 of 22)
```json
{"data":{"data":[{"id":22,"name":"Resend","source":641},{"id":21,"name":"1100","source":1100},{"id":20,"name":"Retry","source":1111},{"id":19,"name":"WooCommerce","source":200},{"id":18,"name":"300","source":300}],"itemsPerPage":"5","totalEntityCount":22},"status":"success"}
```
Verdict: pass. Data issue: two sources are named only by their number ("1100", "300"). The docs describe source codes as words (`general`, `CSV`, `Segmento`); the API returns numbers.

### 9. List conditions (reference)
`GET https://test.msg91.com/api/v5/campaign/api/conditions`

Response: **200**. 6 conditions: 1 Countries, 2 Delay, 3 Frequency, 4 A/B Testing, 5 Editor, 6 ConditionalEvent, each with `configurations`, `filters` and `events`. Countries `filters` holds about 230 countries (left out).

Verdict: pass, with data issues in the Countries list:
- "Dominican Republic" (DO) and "Puerto Rico" (PR) appear twice.
- Qatar is spelt "Qata".
- "Virgin Islands, British" has `short_name` VI (VI is the US code; British is VG) and "Virgin Islands, United States" has VQ.
- Many names end with a trailing space ("Afghanistan ", "India ").

### 10. List campaigns by name (filter)
`GET https://test.msg91.com/api/v5/campaign/api/campaigns?name=hedwig&getAll=true&itemsPerPage=10`

Response: **200**
```json
{"data":{"data":[{"id":10297,"name":"test hedwig","is_active":true,"slug":"test-hedwig","is_complete":false,"last_run_at":null,"total_contacts":0,"user":{"id":"<id>","name":"<email>"},"last_campaign_log":null,"channels":[{"campaign_id":10297,"channel_id":1,"count":1}]}],"totalEntityCount":1},"status":"success"}
```
Verdict: pass.

### 11. Get a campaign with its flow (happy path)
`GET https://test.msg91.com/api/v5/campaign/api/campaigns/sms-test`

Response: **200** (trimmed)
```json
{"data":{"id":5503,"name":"SMS test","is_active":true,"mark_configurations":{"mark_via":3},"slug":"sms-test","module_data":{"op_start":15060,"op_start_type":"SMS"},"is_complete":true,"total_contacts":7,"last_run_at":"2026-12-09T12:51:41.000000Z","globalVariables":null,"channels":[{"channel_id":2,"count":1},{"channel_id":6,"count":1}],"modules":{"SMS":{"15060":{"id":15060,"name":"SMS_1","module_data":{"data":[]},"configurations":{"sms_type":{"value":4},"template":{"template":{"name":"ValidShortUrl","template_id":"<template-id>"},"variables":["var1"]},"short_url":{"value":true}},"is_completed":1,"contact_passed":7,"processed_data":{"failed":0,"clicked":0,"delivered":0,"submitted":0},"is_deleted":false}},"Condition":{"26417":{"id":26417,"name":"Editor_1","module_data":{"op_true":null,"op_false":null,"filterId":5},"configurations":{"code":{"value":"<url-encoded script, left out>"}},"is_completed":1,"contact_passed":0,"lastResponse":null}}}},"status":"success"}
```
Verdict: pass. Mismatch: SMS_1 `processed_data` says 0 failed and 0 submitted after 7 contacts passed, while call 25 shows 1 failed in December.

### 12. List node names by channel
`GET https://test.msg91.com/api/v5/campaign/api/campaigns/sms-test/nodeDetails`

Response: **200**
```json
{"data":{"SMS":{"15060":"SMS_1"},"Condition":{"26417":"Editor_1"}},"status":"success","hasError":false,"errors":[]}
```
Verdict: pass.

### 13. List node ids by channel
`GET https://test.msg91.com/api/v5/campaign/api/campaigns/sms-test/actionIds`

Response: **200**
```json
{"data":{"SMS":[15060],"Condition":[26417]},"status":"success","hasError":false,"errors":[]}
```
Verdict: pass.

### 14. List templates used by the campaign
`GET https://test.msg91.com/api/v5/campaign/api/campaigns/sms-test/templates`

Response: **200**
```json
{"data":{"SMS":[{"template_id":"<template-id>"}]},"status":"success","hasError":false,"errors":[]}
```
Verdict: pass.

### 15. List template variables
`GET https://test.msg91.com/api/v5/campaign/api/campaigns/sms-test/variables`

Response: **200**
```json
{"data":{"var1":"{your_value}"},"status":"success","hasError":false,"errors":[]}
```
Verdict: pass.

### 16. Get remaining contact limit
`GET https://test.msg91.com/api/v5/campaign/api/campaigns/sms-test/getCampaignRemainingLimit`

Response: **200**
```json
{"data":{"minute":null,"hour":null,"day":null},"status":"success","hasError":false,"errors":[]}
```
Verdict: pass (no limit set, so every period is `null`).

### 17. Get launch fields and variables (launch form)
`GET https://test.msg91.com/api/v5/campaign/api/campaigns/sms-test/fields?source=launchCampaign`

Response: **200**
```json
{"data":{"variableTypes":[],"templateWiseVariablesType":[],"mapping":[{"name":"mobiles","type":"text","label":"To Mobiles","regex":"^\\d{7,20}(,\\d{7,20})*$","is_array":true,"sequence":0,"is_required":true}],"variables":["var1"],"templateWiseVariables":["<template-id>:var1"],"showSnippetFields":[]},"status":"success"}
```
Verdict: pass. `sync=true` was not sent: the docs say it saves template changes to the nodes, so it is a write.

### 18. Get a launch API sample, v2 (happy path)
`GET https://test.msg91.com/api/v5/campaign/api/campaigns/sms-test/snippets?version=v2`

Response: **200**
```json
{"data":{"endpoint":"sms-test/run","header":{"authkey":"{your_MSG91_authkey}"},"documentation":["Note: In case of SMS, RCS, Whatsapp priority will be given to variables associated with contacts and in case of Email priority will be given to variables associated with sendto object.","Note: In case of Whatsapp make sure to pass the variables as required by Whatsapp service."],"requestBody":{"data":{"sendTo":[{"to":[{"mobiles":"<phone>","variables":{"var1":{"value":"{your_value}"}}}],"variables":{"var1":{"value":"{your_value}"}}}]}}},"status":"success"}
```
Verdict: pass, but `endpoint` is the bare path `sms-test/run`. The docs call it "the launch URL for this campaign"; it can't be called as it is.

### 19. Get a launch API sample with an unknown version (bad input)
`GET https://test.msg91.com/api/v5/campaign/api/campaigns/sms-test/snippets?version=v9`

Response: no body. The connector returned a tool error instead of the API response:
```
Error: this tool's API refused the request as unauthorized (<connector-function-url> reported 401). The user is signed in and their sign-in is still valid, so signing in again won't help: they may lack permission for this action, or an account this tool connects to needs attention.
```
Verdict: fail (connector). The docs say the API answers 401 `Invalid version!`; the connector hides the body, so the message can't be checked. The API also uses 401 for a validation error, where 400 or 422 would be expected.

### 20. Get the flow as a list of links
`GET https://test.msg91.com/api/v5/campaign/api/campaigns/sms-test/conversionJourney`

Response: **200**
```json
{"data":[{"from":"SMS test","to":"SMS_1","event":"start","fromNodeId":5503,"shortName":"campaign","weight":1},{"from":"SMS_1","to":null,"fromNodeId":15060,"shortName":"sms","weight":0}],"status":"success"}
```
Verdict: pass, matches the docs.

### 21. List node names with an unknown slug (bad input)
`GET https://test.msg91.com/api/v5/campaign/api/campaigns/no-such-campaign-zz9/nodeDetails`

Response: no body. Same connector tool error as call 19 (upstream 401).

Verdict: fail (connector). The docs say 401 `This action is unauthorized.`; the connector hides it. Also, call 22 returns 404 for the same unknown slug on another endpoint.

### 22. Get a campaign with an unknown slug (bad input)
`GET https://test.msg91.com/api/v5/campaign/api/campaigns/no-such-campaign-zz9`

Response: **404**
```json
{"errors":"Not Found","hasError":true,"status":"fail","duration":"184ms"}
```
Verdict: pass, as documented.

### 23. List runs of a campaign
`GET https://test.msg91.com/api/v5/campaign/api/sms-test/campaignLogs?itemsPerPage=3&with=source`

Response: **200** (first 2 of 3 shown; 6 runs in all)
```json
{"data":{"data":[{"id":999733,"created_at":"2026-12-09T12:51:41.000000Z","no_of_contacts":1,"status":"Completed","ip":"<ip>","need_validation":false,"is_paused":false,"can_retry":false,"campaign_request_id":"<request-id>","queued_count":0,"mongo_deleted":false,"source":{"id":17,"name":"Segmento","source":1800},"message":null,"failed_ref_ids_count":[{"campaign_log_id":999733,"failedRequests":1}]},{"id":999676,"created_at":"2026-12-09T09:43:58.000000Z","no_of_contacts":1,"status":"Completed","source":{"name":"Segmento","source":1800},"failed_ref_ids_count":[]}],"itemsPerPage":"3","totalEntityCount":6,"totalPageCount":2},"status":"success"}
```
Verdict: pass. Run 999733 is `Completed` with 1 failed request (see calls 27 and 28).

### 24. Get run totals per campaign
`GET https://test.msg91.com/api/v5/campaign/api/groupCompanyLogs?itemsPerPage=3&startDate=2026-12-01&endDate=2026-12-10`

Response: **200** (3 of 45)
```json
{"data":{"data":[{"id":6329,"campaign_name":"subscription_paymentLogExport","slug":"subscription-paymentlogexport","source_name":"Retry","total_contacts":16,"last_run_at":"2026-12-10T06:40:45.000000Z"},{"id":6329,"source_name":"Segmento","total_contacts":4},{"id":6329,"source_name":"API","total_contacts":239}],"totalEntityCount":45,"totalPageCount":15},"status":"success"}
```
Verdict: pass, one row per campaign and source as documented.

### 25. Get channel analytics of a campaign
`GET https://test.msg91.com/api/v5/campaign/api/campaigns/sms-test/analytics?startDate=2026-12-01&endDate=2026-12-10`

Response: **200**
```json
{"data":{"sms":{"data":[{"nodeId":15060,"total":2,"failed":1,"duplicate":0,"marked":0}],"total":{"total":2,"failed":1,"duplicate":0,"marked":0,"node_ids":"15060"}}},"status":"success"}
```
Verdict: pass. Disagrees with the node's `processed_data` in call 11 (0 failed).

### 26. Get channel analytics with dates reversed (bad input)
`GET https://test.msg91.com/api/v5/campaign/api/campaigns/sms-test/analytics?startDate=2026-12-10&endDate=2026-12-01`

Response: **403**
```json
{"errors":"Start date range is Invalid","hasError":true,"status":"fail","duration":"24ms"}
```
Verdict: pass (documented), but 403 for a validation error is the wrong status; 400 or 422 would be expected.

### 27. List node logs of a run
`GET https://test.msg91.com/api/v5/campaign/api/sms-test/campaignLogs/999733`

Response: **200**
```json
{"data":{"data":[{"id":1190998,"name":"SMS_1","campaign_id":5503,"campaign_log_id":999733,"status":"Completed","report_status":"pending","response":null,"ref_id":"","no_of_records":0,"created_at":"2026-12-09T12:51:41.000000Z","event_received":0,"defaultRecords":0,"channel_id":2}],"itemsPerPage":25,"totalEntityCount":1},"status":"success"}
```
Verdict: pass, but the data is wrong: the node is `Completed` with `no_of_records` 0 and an empty `ref_id`, while its only request failed (call 28).

### 28. List requests of a node
`GET https://test.msg91.com/api/v5/campaign/api/campaigns/sms-test/actionLogs/1190998`

Response: **200**
```json
{"data":{"data":[{"id":1388681,"action_log_id":1190998,"ref_id":"<request-id>","status":"Failed","response":{"message":"No Mobile Found!","hasError":true},"no_of_records":1,"created_at":"2026-12-09T12:51:43.000000Z","log_retried":false}],"totalEntityCount":1},"status":"success"}
```
Verdict: pass. This is the only place the failure shows.

### 29. Get the request body of a run
`GET https://test.msg91.com/api/v5/campaign/api/campaignLogs/999733/requestBody`

Response: **200**
```json
{"data":{"data":{"sendTo":[{"to":[{"mobiles":null,"object_id":"<id>","contact_id":"<uuid>","CRQID":"<request-id>"}],"variables":{"var1":"fadsfdsa","<template-id>:var1":"afsfdsafsd"},"globalVariables":[]}]}},"status":"success"}
```
Verdict: pass. Shows the cause: the Segmento contact had `mobiles: null`, and the run was accepted anyway (`need_validation: false`).

### 30. Get the request body of an old run (deleted body)
`GET https://test.msg91.com/api/v5/campaign/api/campaignLogs/996235/requestBody`

Response: **404**
```json
{"errors":"Payload deleted, unable to show.","hasError":true,"status":"fail","duration":"23ms"}
```
Verdict: pass, as documented (`mongo_deleted: true` on that run).

### 31. List runs of all campaigns, Error only
`GET https://test.msg91.com/api/v5/campaign/api/companyLogs?itemsPerPage=2&sortBy=created_at&order=desc&status=Error`

Response: **200** (2 of 9)
```json
{"data":{"data":[{"campaign_name":"Testing Hedwig Campaign 8 Dec edited","campaign_log_id":"<request-id>","id":999473,"created_at":"2026-12-08T10:53:59.000000Z","no_of_contacts":1,"status":"Error","ip":"<ip>","company_id":"<company-id-A>","source":{"name":"dryRun","source":1600},"failed_ref_ids_count":[{"campaign_log_id":999473,"failedRequests":1}],"campaign":{"id":11199,"slug":"testing-hedwig-campaign-8-dec","is_campaign_deleted":1,"channels":[]}},{"campaign_name":"manaveee","id":998306,"created_at":"2026-11-17T11:10:12.000000Z","no_of_contacts":0,"status":"Error","company_id":"<company-id-A>","source":{"name":"CSV","source":1700},"failed_ref_ids_count":[]}],"totalEntityCount":9},"status":"success"}
```
Verdict: pass, filter and sort work. Notes: `company_id` here differs from the one in the OneAPI run list for the same sign-in (see the OneAPI calls file). The archived campaign has `channels: []`.

### 32. Get contacts per source for a campaign
`GET https://test.msg91.com/api/v5/campaign/api/campaigns/sms-test/logs?startDate=2026-11-15&endDate=2026-12-10`

Response: **200**
```json
{"data":{"data":[{"total_contacts":2,"source_name":"Segmento","source":1800,"last_run_at":"2026-12-09T12:51:41.000000Z"}],"totalEntityCount":1},"status":"success"}
```
Verdict: pass.

### 33. List campaigns with a bad `getAll` (bad input)
`GET https://test.msg91.com/api/v5/campaign/api/campaigns?getAll=maybe`

Response: **404**
```json
{"errors":"Invalid parameter getAll!","hasError":true,"status":"fail","duration":"23ms"}
```
Verdict: pass, as documented.

## Not run

Not run in this round, because each one creates, changes or sends something and needs a yes first:
- Campaigns: create, update, archive, restore, copy, create and update a single-channel campaign.
- Flow actions: add, update, link, delete and restore a node.
- Run campaigns: run, send a test run (sends real messages), run an earlier request again, test a Script or viaSocket step, get a CSV upload form (creates a request id).
- Logs and reports: pause, play, stop or retry runs.
- `GET /campaigns/{slug}/fields?sync=true`: a GET that saves template changes to the nodes.
- List nodes behind each A/B branch: no A/B node in the test campaigns.
