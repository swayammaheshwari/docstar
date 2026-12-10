# Campaign: API calls (bug re-test round), 2026-12-10

Re-test of the 26 Campaign bugs and the script-environment security note from the 7-9 Dec run (MSG91 MCP Test Suite sheet, Campaign tab). Tested through the msg9-test connector (MSG91 dev, `mcp.docstar.io/connector/msg91_dev`). Base URL `https://test.msg91.com/api/v5/campaign/api` unless the entry says otherwise. Every call sent `Authorization: Bearer <token>` (filled in by the connector); writes also sent `content-type: application/json`. Run by Claude for Rashi; real sends approved by Rashi to her own number and email.

Report: [2026-12-10-campaign-retest-report.md](2026-12-10-campaign-retest-report.md). Earlier read-only round: [2026-12-10-campaign-api-calls.md](2026-12-10-campaign-api-calls.md).

Redacted: phone numbers, emails, user ids, company ids, IP addresses, request and ref ids, contact ids, template ids, WhatsApp namespace, RCS project id, the connector's function URL and the script wrapper source. Campaign slugs, campaign ids and node ids are kept so the calls can be repeated. Every response came with `content-type: text/html; charset=UTF-8` (Campaign service) even though the body is JSON.

Test data made in this round (both archived at the end): `qa-retest-bogus-10-dec` (id 11369) and `qa-retest-flow-10-dec` (id 11370). `QA Retest SCC01 10 Dec` was never created (412).

## Crashed APIs

- **R8** `POST /campaigns` (name `QA@#`): connector error "Bad Gateway", outcome unknown. Nothing was created (invalid name). Retried as R13.
- **R10** `POST /channelCampaign` (bogus template): connector error "Bad Gateway", but the campaign **was created about 40 seconds later** (created_at 07:17:34, after R11 found nothing at 07:17:30). Retry R12 then failed with "name has already been taken".
- **R37** `POST /campaigns/qa-retest-flow-10-dec/scriptDryRun/28648` (`fields: ["name"]`): HTTP 200 with an inner `"status": 500, "error": "Internal Server Error", "path": "/api/dryRun"`.

## Summary

| # | Call | Bug checked | Status | Verdict |
|---|------|-------------|--------|---------|
| R1 | `search_msg91_dev_docs` "What is a campaign in MSG91 and how does it work?" | DOC-01 | tool answer | still open |
| R2 | GET /campaigns?name=hedwig (no getAll) | LST-05 | 200, 0 results | still open |
| R3 | GET /campaigns?name=qa&getAll=true&itemsPerPage=1 | LST-09 setup | 200, total 26 | - |
| R4-R6 | GET /campaigns?name=qa&getAll=true&itemsPerPage=10, pages 1-3 | LST-09, LST-01 | 200, 10+10+6 | LST-09 not reproduced; LST-01 still open |
| R7 | GET /campaigns/qa-sms-trans | setup | 200 | - |
| R8 | POST /campaigns `QA@#` | CRT-03 | Bad Gateway | **CRASHED** |
| R9 | POST /channelCampaign, short `sms_type` | SCC-01 | 412 | still open |
| R10 | POST /channelCampaign, template `bogus123` | SCC-08 | Bad Gateway | **CRASHED** (created late) |
| R11 | GET /campaigns?name=retest&getAll=true | check R10 | 200 | not there yet |
| R12 | POST /channelCampaign retry | SCC-08 | 412 | name already taken |
| R13 | POST /campaigns `QA@#` retry | CRT-03, CRT-02 | 412 | still open |
| R14 | GET /campaigns/qa-retest-bogus-10-dec | SCC-08 | 200 | still open |
| R15 | GET /campaigns?name=bogus&getAll=true | SCC-08 | 200 | listed complete and active |
| R16 | PUT /channelCampaign/qa-retest-bogus-10-dec `channel_id: 3` | SCC-11 | 200 | channel ignored here |
| R17 | PUT /qa-retest-bogus-10-dec/flowActions/28641 `channel_id: 3` | SCC-11 | 200 | still open |
| R18 | GET /campaigns?slug=qa-retest-bogus-10-dec&getAll=true | SCC-11 | 200 | still open |
| R19 | POST /campaigns `QA Retest Flow 10 Dec` | setup | 201 | - |
| R20-R21 | GET /campaigns/qa-wa-hindi, /campaigns/qa-rcs-fallback | setup | 200 | - |
| R22 | POST /qa-retest-flow-10-dec/flowActions SMS + `sender` | CHN-03 | 201 | fixed (not stored) |
| R23-R24 | POST flowActions WhatsApp, RCS | FLW-01 | 201 | see R33 |
| R25 | POST flowActions Delay 0 s | FLW-04 | 201 | still open |
| R26 | POST flowActions A/B 60/60 | FLW-06 | 201 | still open on add |
| R27 | POST flowActions Conditional Event, no filters | FLW-08 | 201 | still open |
| R28 | POST flowActions Script | FLW-16 setup | 201 | - |
| R29-R31 | PUT links (SMS→WA→SMS loop), set start | FLW-09, FLW-10, FLW-05 | 200 | still open |
| R32 | PUT A/B 60/60 | FLW-06 | 412 | fixed on update |
| R33 | GET /campaigns/qa-retest-flow-10-dec/templates | FLW-01 | 200 | still open |
| R34-R35 | PUT script error, POST scriptDryRun | FLW-16 | 200 | still open |
| R36-R37 | PUT `fields: ["name"]`, POST scriptDryRun | FLW-16 | 200 / inner 500 | **CRASHED**, still open |
| R38-R43 | PUT + POST scriptDryRun, names-only probe | security note | 200 | see entries |
| R44-R45 | PUT Delay goto→RCS, DELETE RCS node | FLW-11 | 200 | - |
| R46 | GET /campaigns/qa-retest-flow-10-dec | FLW-11, CHN-03, FLW-01 | 200 | FLW-11 still open |
| R47-R48 | DELETE (archive) both test campaigns | cleanup | 200 | - |
| R49 | GET /campaigns?getArchived=true&name=qa retest | LST-03 | 200 | still open |
| R50 | GET /api/v5/email/templates/9046 | CHN-08 (template) | 404 | not reproduced |
| R51-R52 | GET /campaigns/qa-email-chn/templates, /fields | setup | 200 | - |
| R53 | GET /api/v5/email/templates?keyword=testing_hedwig_welcome | CHN-08 (template) | 200 | Approved, active |
| R54 | POST /campaigns/qa-wa-hindi/dryrun | CHN-05 | 200 queued | - |
| R55 | POST /campaigns/qa-email-chn/dryrun, 6 reply-to | CHN-08 | 200 queued | still open |
| R56 | POST /campaigns/qa-email-chn/dryrun, validate + handlebars | CHN-10 | 200 queued | - |
| R57 | POST /campaigns/qa-email-chn/run, unverified from | CHN-09 | 200 queued | - |
| R58-R62 | GET campaignLogs and node logs of the 4 runs | CHN-05/08/09/10 | 200 | see entries |
| R63 | GET /campaigns/qa-wa-hindi/actionLogs/1191131 | CHN-05 | 200 | still open |
| R64 | GET /campaigns/qa-email-chn/actionLogs/1191132 | CHN-08 | 200 | still open |
| R65 | GET /campaigns/qa-email-chn/actionLogs/1191134 | CHN-09 | 200 | still open |

Not called as HTTP: CRT-09 (template gallery) and FLW-19 (visual diagram) were checked against the Campaign docs listing: no such endpoints exist.

## Calls

### R1. Docs search for campaigns (DOC-01)
Tool `search_msg91_dev_docs`, query "What is a campaign in MSG91 and how does it work?"

Answer:
```
"I currently don't have specific information about campaigns in MSG91. Please visit the MSG91 website for detailed insights and explanations."
```
Verdict: still open. DOC-05 checked in the same session: the quickstart now lists the real tool names (`get_msg91_dev_api_docs`, `search_msg91_dev_docs`, `call_any_read_api_of_msg91_dev`, `call_any_api_of_msg91_dev`): fixed.

### R2. Name search without getAll (LST-05)
`GET /campaigns?name=hedwig`

Response: **200**
```json
{"data":{"data":[],"itemsPerPage":25,"pageNo":1,"totalEntityCount":0,"totalPageCount":0},"status":"success"}
```
Verdict: still open. The draft `test hedwig` (is_complete false) exists but only shows with `getAll=true` (as documented).

### R3-R6. Paging 26 campaigns at 10 per page (LST-09, LST-01)
`GET /campaigns?name=qa&getAll=true&itemsPerPage=1`, then `itemsPerPage=10&pageNo=1`, `2`, `3`

Responses: **200** each, `totalEntityCount` 26, `totalPageCount` 3.
- Page 1 ids: 11234, 11235, 11228, 11284, 11230, 11232, 11231, 7653, 5383, 5338
- Page 2 ids: 4926, 9950, 9952, 9955, 9957, 10167, 9949, 11229, 9948, 9947
- Page 3 ids: 9381, 11233, 6143, 5307, 11283, 4898

Verdict: LST-09 not reproduced: 26 different campaigns, no repeats, none missing (15 of them have `last_run_at: null`, the tie case of the original bug). LST-01 still open: e.g. `QA_AUTO_CAMPAIGN_REVIEW` (id 9950) has `is_complete: false`, `is_active: true`, `channels: []`.

### R7. Read a working SMS step to copy its settings (setup)
`GET /campaigns/qa-sms-trans`

Response: **200**. SMS node `sms_trans` with `sms_type` 4, `short_url` false, template `ValidShortUrl` (`<template-id>`), variables `["var1"]`.

### R8. Create a campaign with an invalid name (CRT-03) - CRASHED
`POST /campaigns`

Request:
```json
{"name":"QA@#"}
```
Response: no response. Connector error:
```
Error POSTing to endpoint: Bad Gateway
The outcome is unknown: the call may have finished, may still be running, or may never have started.
```
Verdict: **CRASHED**. Retried as R13.

### R9. Single-channel SMS with the short `sms_type` form (SCC-01)
`POST /channelCampaign`

Request:
```json
{"campaign":{"name":"QA Retest SCC01 10 Dec","style":{}},"flowAction":{"name":"sms_short","channel_id":2,"style":{},"configurations":{"sms_type":{"value":4},"short_url":{"value":false},"template":{"template":{"name":"ValidShortUrl","template_id":"<template-id>"},"variables":["var1"]}}}}
```
Response: **412**
```json
{"status":"fail","hasError":true,"errors":["sms_type field is required"],"duration":"43ms"}
```
Verdict: still open. `sms_type` was sent; it is only accepted with `name`/`type`/`is_required` keys (R10).

### R10. Single-channel SMS with template `bogus123` (SCC-08) - CRASHED
`POST /channelCampaign`

Request:
```json
{"campaign":{"name":"QA Retest Bogus 10 Dec","style":{}},"flowAction":{"name":"sms_bogus","channel_id":2,"style":{},"configurations":{"sms_type":{"name":"sms_type","type":"dropdown","value":4,"is_required":true},"short_url":{"name":"short_url","type":"checkbox","value":false,"is_required":true},"template":{"name":"template","type":"dropdown","is_required":true,"template":{"name":"bogus","template_id":"bogus123"},"variables":[]}}}}
```
Response: no response. Connector error "Bad Gateway", outcome unknown.

Verdict: **CRASHED**, but the write landed late: R14 shows the campaign with `created_at` 07:17:34, about 40 s after this call (07:16:53) and after R11 found nothing.

### R11. Look for the R10 campaign
`GET /campaigns?name=retest&getAll=true` (07:17:30)

Response: **200**, 3 older campaigns (ReTest, R_Mongo_email_retest, retesting), not ours.

### R12. Retry R10 (SCC-08)
`POST /channelCampaign`, same body as R10.

Response: **412**
```json
{"status":"fail","hasError":true,"errors":["The campaign.name has already been taken."],"duration":"40ms"}
```
Verdict: shows R10 did create the campaign.

### R13. Retry R8 (CRT-03, CRT-02)
`POST /campaigns`, body `{"name":"QA@#"}`

Response: **412**
```json
{"status":"fail","hasError":true,"errors":["The name format is invalid."],"duration":"23ms"}
```
Verdict: CRT-03 still open (does not say what is allowed). CRT-02 still open: `errors` is a list here but a string on 404s (e.g. `{"errors":"Not Found"}`).

### R14. Read the bogus-template campaign (SCC-08)
`GET /campaigns/qa-retest-bogus-10-dec`

Response: **200** (trimmed)
```json
{"data":{"id":11369,"name":"QA Retest Bogus 10 Dec","is_active":true,"slug":"qa-retest-bogus-10-dec","created_at":"2026-12-10T07:17:34.000000Z","module_data":{"op_start":28641,"op_start_type":"SMS"},"is_complete":true,"modules":{"SMS":{"28641":{"name":"sms_bogus","template":{"template_id":"bogus123","variables":[]},"is_completed":1}}}},"status":"success"}
```
Verdict: still open. Template `bogus123` accepted; campaign complete and active.

### R15. List it (SCC-08)
`GET /campaigns?name=bogus&getAll=true`

Response: **200**, one item: `QA Retest Bogus 10 Dec`, `is_active: true`, `is_complete: true`, created by `<email>`.

### R16. Change channel through the single-channel endpoint (SCC-11)
`PUT /channelCampaign/qa-retest-bogus-10-dec`

Request:
```json
{"flowAction":{"channel_id":3,"configurations":{"sms_type":{"name":"sms_type","type":"dropdown","value":4,"is_required":true},"short_url":{"name":"short_url","type":"checkbox","value":false,"is_required":true},"template":{"name":"template","type":"dropdown","is_required":true,"template":{"name":"bogus","template_id":"bogus123"},"variables":[]}}}}
```
Response: **200**, `channels: [{"channel_id":2,"count":1}]`.

Verdict: this endpoint ignores `channel_id` (as documented). No error either.

### R17. Change channel through the node endpoint (SCC-11)
`PUT /qa-retest-bogus-10-dec/flowActions/28641`

Request:
```json
{"channel_id":3}
```
Response: **200**
```json
{"data":{"id":28641,"campaign_id":11369,"channel_id":3,"configurations":{"sms_type":{"value":4},"template":{"template":{"name":"bogus","template_id":"bogus123"}},"short_url":{"value":false}},"name":"sms_bogus","is_completed":1},"status":"success"}
```
Verdict: still open. The SMS step is now WhatsApp (3), keeps SMS settings, has no integrated number, and stays completed.

### R18. Campaign after the channel change (SCC-11)
`GET /campaigns?slug=qa-retest-bogus-10-dec&getAll=true`

Response: **200**: `is_active: true`, `is_complete: true`, `channels: [{"channel_id":3,"count":1}]`.

### R19. Create the flow test campaign (setup)
`POST /campaigns`, body `{"name":"QA Retest Flow 10 Dec"}`

Response: **201**, id 11370, slug `qa-retest-flow-10-dec`, `module_data.op_start: null`.

### R20-R21. Read working WhatsApp and RCS steps (setup)
`GET /campaigns/qa-wa-hindi`, `GET /campaigns/qa-rcs-fallback`

Responses: **200**. WhatsApp step: template `cod_confirmation_template_1796715219`, language `hi`, integrated number `<phone>`, 4 body variables, `template.configurations: null`. RCS step: template `testing_hedwig_r_open_url`, project `<project-id>`, `template.configurations: null`.

### R22. Add an SMS step with an undocumented `sender` field (CHN-03)
`POST /qa-retest-flow-10-dec/flowActions`

Request:
```json
{"name":"sms_one","channel_id":2,"configurations":{"sms_type":{"name":"sms_type","type":"dropdown","value":4,"is_required":true},"short_url":{"name":"short_url","type":"checkbox","value":false,"is_required":true},"template":{"name":"template","type":"dropdown","is_required":true,"template":{"name":"ValidShortUrl","template_id":"<template-id>"},"variables":["var1"]},"sender":{"name":"sender","value":"QATEST"}}}
```
Response: **201**, id 28642. Saved `configurations` have `sms_type`, `template`, `short_url`, `proceed_if_not_clicked_till`; no `sender`.

Verdict: fixed: `sender` is no longer stored (R46 confirms). It is still accepted without a warning.

### R23. Add a WhatsApp step (FLW-01)
`POST /qa-retest-flow-10-dec/flowActions`

Request:
```json
{"name":"wa_one","channel_id":3,"configurations":{"integrated_number":{"name":"integrated_number","type":"dropdown","value":"<phone>","is_required":true},"template":{"name":"template","type":"dropdown","is_required":true,"template":{"name":"cod_confirmation_template_1796715219","category":"UTILITY","language":{"code":"en","policy":"deterministic"},"namespace":"<namespace>","template_id":"cod_confirmation_template_1796715219"},"variables":["body_1","body_2","body_3","body_4"]}}}
```
Response: **201**, id 28643, `is_completed: true`.

### R24. Add an RCS step (FLW-01, later the orphan for FLW-10)
`POST /qa-retest-flow-10-dec/flowActions`

Request:
```json
{"name":"rcs_one","channel_id":5,"configurations":{"template":{"name":"template","type":"dropdown","is_required":true,"template":{"name":"testing_hedwig_r_open_url","project_id":"<project-id>","template_id":"testing_hedwig_r_open_url"},"variables":[]}}}
```
Response: **201**, id 28644, `is_completed: true`.

### R25. Add a wait with 0 delay (FLW-04)
`POST /qa-retest-flow-10-dec/flowActions`

Request:
```json
{"name":"wait_zero","channel_id":6,"configurations":{"Condition":{"value":2},"delay":{"value":0,"unit":"seconds"}},"module_data":{"filterId":2}}
```
Response: **201**, id 28645, `delay.value` 0, `"is_completed": true`.

Verdict: still open.

### R26. Add an A/B split with 60/60 (FLW-06, FLW-05)
`POST /qa-retest-flow-10-dec/flowActions`

Request:
```json
{"name":"ab_split","channel_id":6,"configurations":{"Condition":{"value":4},"A_funnel":{"value":60},"B_funnel":{"value":60}},"module_data":{"filterId":4}}
```
Response: **201**, id 28646, saved `A_funnel` 50, `B_funnel` 50, all branch nodes empty, `"is_completed": true`.

Verdict: still open on add: 60/60 silently becomes 50/50 (the docs now say condition nodes are created with defaults). Empty branches still count as completed (FLW-05).

### R27. Add a Conditional Event step with no filters (FLW-08)
`POST /qa-retest-flow-10-dec/flowActions`

Request:
```json
{"name":"event_filter_empty","channel_id":6,"configurations":{"Condition":{"value":6},"event_filters":{"value":[]},"logic":{"value":"AND"}},"module_data":{"filterId":6}}
```
Response: **201**, id 28647, `event_filters.value` saved as `{"value":[]}`, `"is_completed": true`.

Verdict: still open.

### R28. Add a Script step (FLW-16 setup)
`POST /qa-retest-flow-10-dec/flowActions`

Request:
```json
{"name":"script_step","channel_id":6,"configurations":{"Condition":{"value":5},"code":{"value":"return 'yes';"},"fields":{"value":[]}},"module_data":{"filterId":5}}
```
Response: **201**, id 28648, `code.value` saved as `""` (condition defaults on add), `is_completed: true`.

### R29. Link SMS: submitted → WhatsApp, failed → wait (FLW-09 setup)
`PUT /qa-retest-flow-10-dec/flowActions/28642`

Request:
```json
{"module_data":{"op_submitted":28643,"op_submitted_type":"Whatsapp","op_failed":28645,"op_failed_type":"Condition"}}
```
Response: **200**, links saved.

### R30. Link WhatsApp: submitted → back to SMS (loop), failed → A/B, delivered → filter (FLW-09)
`PUT /qa-retest-flow-10-dec/flowActions/28643`

Request:
```json
{"module_data":{"op_submitted":28642,"op_submitted_type":"SMS","op_failed":28646,"op_failed_type":"Condition","op_delivered":28647,"op_delivered_type":"Condition"}}
```
Response: **200**, loop saved, no warning.

Verdict: FLW-09 still open.

### R31. Set the start step (FLW-09, FLW-10, FLW-05)
`PUT /campaigns/qa-retest-flow-10-dec`

Request:
```json
{"module_data":{"op_start":28642,"op_start_type":"SMS"}}
```
Response: **200**, `"is_complete": true`.

Verdict: still open. Complete with a SMS↔WhatsApp loop (FLW-09), an unconnected RCS step and an unconnected Script step (FLW-10), an empty A/B split (FLW-05), an empty event filter (FLW-08) and a 0-second wait (FLW-04).

### R32. Save the A/B split as 60/60 (FLW-06)
`PUT /qa-retest-flow-10-dec/flowActions/28646`

Request:
```json
{"configurations":{"Condition":{"value":4},"A_funnel":{"value":60},"B_funnel":{"value":60},"C_funnel":{"value":0},"D_funnel":{"value":0},"E_funnel":{"value":0},"F_funnel":{"value":0}},"module_data":{"filterId":4}}
```
Response: **412**
```json
{"status":"fail","hasError":true,"errors":["The sum of all funnels must have a total 100"],"duration":"35ms"}
```
Verdict: fixed on update.

### R33. Templates of the flow (FLW-01)
`GET /campaigns/qa-retest-flow-10-dec/templates`

Response: **200**
```json
{"data":{"SMS":[{"template_id":"<template-id>"}],"Whatsapp":[{"template_id":"cod_confirmation_template_1796715219","language":null,"integrated_number":null,"template_type":null}],"RCS":[{"template_id":"testing_hedwig_r_open_url","project_id":null}]},"status":"success"}
```
Verdict: still open. WhatsApp language, number and type and the RCS project are not saved with the template (`template.configurations: null`, R46), although they were sent (R23, R24).

### R34-R35. Script that throws (FLW-16)
`PUT /qa-retest-flow-10-dec/flowActions/28648` with
```json
{"configurations":{"Condition":{"value":5},"code":{"value":"return undefinedThing.prop;"},"fields":{"value":[]}},"module_data":{"filterId":5}}
```
→ **200**. Then `POST /campaigns/qa-retest-flow-10-dec/scriptDryRun/28648`:
```json
{"requestBody":{"to":"qa@example.com","variables":{"name":"Asha"}}}
```
Response: **200** (trimmed)
```json
{"data":{"requestId":"<request-id>","event":"error","message":"javax.script.ScriptException: org.graalvm.polyglot.PolyglotException: ReferenceError: undefinedThing is not defined\n\tat com.oracle.truffle.js.scriptengine.GraalJSScriptEngine.toScriptException(...)\n\tat com.rabbitmqtest.rabbitmqtest.services.AsyncService.evalJS(AsyncService.java:81)\n\t... (Java stack trace, 15 lines left out)","toaster_message":"Script failed."},"status":"success","hasError":false,"errors":[]}
```
Verdict: still open: a Java stack trace with internal class names is returned. Also `hasError: false` although the script failed (docs say `true`).

### R36-R37. Script with `fields: ["name"]` (FLW-16) - CRASHED
`PUT .../flowActions/28648` with
```json
{"configurations":{"Condition":{"value":5},"code":{"value":"return 'yes';"},"fields":{"value":["name"]}},"module_data":{"filterId":5}}
```
→ **200**. Then `POST .../scriptDryRun/28648`, same body as R35.

Response: **200**
```json
{"data":{"timestamp":1796887195439,"status":500,"error":"Internal Server Error","path":"/api/dryRun","toaster_message":"Something went wrong."},"status":"error","hasError":true,"errors":{"timestamp":1796887195439,"status":500,"error":"Internal Server Error","path":"/api/dryRun","toaster_message":"Something went wrong."}}
```
Verdict: **CRASHED** (inner 500 under HTTP 200). Still open.

### R38-R43. Names-only check of the script environment (security note)
Three script versions, each saved with `PUT .../flowActions/28648` (200) and run with `POST .../scriptDryRun/28648` (body as R35). Nothing was called or used, only `typeof` checks:
1. `return [typeof Java, typeof Graal, typeof Polyglot, typeof load, typeof Packages].join(',');` → `"Run Successfully!, But return value is neither true nor false. So moving forward with the true event"`. The step does not return the script's value.
2. Same, inside `throw new Error('probe:' + [...].join(','))` → `TypeError: Cannot read property 'join' of undefined`. The array literal did not survive, probably the platform's `$[...]` variable syntax.
3. `throw new Error('probe:' + typeof Java + ',' + ...)` → `SyntaxError: Expected , but found typeof`. Every `+` in the stored code was turned into a space before it ran (looks like URL decoding), so scripts that use `+` break.

Verdict: Java/Graal availability not confirmed. New for dev review: the error message of run 3 includes the full server-side wrapper source that runs user scripts, which names a host service object with an API-call method and fields the script can overwrite (details not copied; security issue for the dev team). The same text is stored as the step's `lastResponse` and returned to anyone who reads the campaign (R46).

### R44-R45. Delete a step that a wait points to (FLW-11)
`PUT .../flowActions/28645`:
```json
{"module_data":{"filterId":2,"op_goto":28644,"op_goto_type":"RCS","op_goto_grp_id":"goto","groupNames":[{"id":"goto","name":"Goto","flowAction":28644}]}}
```
→ **200**. Then `DELETE .../flowActions/28644`:
```json
{"parent_data":[{"module_id":28645}]}
```
Response: **200**
```json
{"data":{"message":"Flowaction Deleted Successfully."},"status":"success","hasError":false,"errors":[]}
```

### R46. Read the flow after the delete (FLW-11, CHN-03, FLW-01)
`GET /campaigns/qa-retest-flow-10-dec`

Response: **200** (trimmed)
```json
{"data":{"id":11370,"is_complete":true,"module_data":{"op_start":28642,"op_start_type":"SMS"},"modules":{"SMS":{"28642":{"name":"sms_one","configurations":{"sms_type":{},"template":{},"short_url":{},"proceed_if_not_clicked_till":{}},"template":{"template_id":"<template-id>","configurations":null}}},"Whatsapp":{"28643":{"name":"wa_one","module_data":{"op_submitted":28642,"op_submitted_type":"SMS"},"template":{"template_id":"cod_confirmation_template_1796715219","configurations":null}}},"Condition":{"28645":{"name":"wait_zero","module_data":{"op_goto":null,"filterId":2,"groupNames":[{"id":"goto","name":"Goto","type":null,"flowAction":null}],"op_goto_type":"RCS","op_goto_grp_id":"goto"}},"28646":{"name":"ab_split"},"28647":{"name":"event_filter_empty"},"28648":{"name":"script_step","lastResponse":{"event":"error","message":"<wrapper source and stack trace, not copied>"}}}}},"status":"success"}
```
Verdict: FLW-11 still open: `op_goto_type: "RCS"` is left behind after the RCS step was deleted. The "System Error" on the next read did not happen. CHN-03 confirmed fixed (no `sender`). FLW-01 confirmed (`template.configurations: null`).

### R47-R48. Archive the test campaigns (cleanup)
`DELETE /campaigns/qa-retest-flow-10-dec`, `DELETE /campaigns/qa-retest-bogus-10-dec`

Responses: **200** each, `{"data":{"message":"Campaign Archived Successfully."}}`.

### R49. Archived list (LST-03)
`GET /campaigns?getArchived=true&name=qa retest&itemsPerPage=2`

Response: **200**, both campaigns. Item fields: `id`, `name`, `is_active` (still `true`), `slug`, `is_complete`, `created_at`, `last_run_at`, `configurations`, `channels`. No archive date or archived-by.

Verdict: still open (gap).

### R50. Email template 9046 (CHN-08, template status)
`GET https://test.msg91.com/api/v5/email/templates/9046?with=activeVersion,versions,versions.reason`

Response: **404**
```json
{"data":{},"errors":{"message":"Data Not found"},"message":"Data Not found","hasError":true,"status":"fail"}
```

### R51-R52. Template and launch fields of `qa-email-chn` (setup)
`GET /campaigns/qa-email-chn/templates` → **200** `{"Email":[{"template_id":"testing_hedwig_welcome"}]}`.
`GET /campaigns/qa-email-chn/fields?source=launchCampaign` → **200**; `reply_to` has `"max":5`, `"validation":"nullable|max:5|array"`.

### R53. The email template in use (CHN-08, template status)
`GET https://test.msg91.com/api/v5/email/templates?keyword=testing_hedwig_welcome&with=activeVersion&per_page=3`

Response: **200** (trimmed)
```json
{"status":"success","data":{"data":[{"id":6248,"name":"Testing Hedwig Welcome","user_id":"<id>","slug":"testing_hedwig_welcome","active_version":{"id":9241,"status_id":2,"reason_id":1,"is_active":true,"is_draft":0,"template_syntax":"handlebars"}}],"total":1,"first_page_url":"<internal host>/api/templates?page=1"},"hasError":false}
```
Verdict: not reproduced: the template the campaign uses is Approved (`status_id` 2) and active; 9046 does not exist for this account. Minor: the pagination links show an internal staging host name.

### R54. WhatsApp test run in Hindi (CHN-05)
`POST /campaigns/qa-wa-hindi/dryrun` (step template language `hi`; the template is approved in English only, per the sheet)

Request:
```json
{"data":{"mobiles":"<phone>","variables":{"body_1":"QA","body_2":"Retest","body_3":"10 Dec","body_4":"CHN05"}}}
```
Response: **200**
```json
{"data":{"message":"Your request has been queued successfully.","request_id":"<request-id>"},"status":"success","hasError":false,"errors":[]}
```

### R55. Email test run with 6 reply-to addresses (CHN-08)
`POST /campaigns/qa-email-chn/dryrun`

Request:
```json
{"data":{"to":"<email>","variables":{"name":"Rashi"},"reply_to":[{"name":"R1","email":"r1@example.com"},{"name":"R2","email":"r2@example.com"},{"name":"R3","email":"r3@example.com"},{"name":"R4","email":"r4@example.com"},{"name":"R5","email":"r5@example.com"},{"name":"R6","email":"r6@example.com"}]}}
```
Response: **200**, `"Your request has been queued successfully."`

Verdict: still open. The docs say reply-to is checked before anything is sent (412); it is not (see R64).

### R56. Email test run with validate and handlebars on (CHN-10)
`POST /campaigns/qa-email-chn/dryrun`

Request:
```json
{"data":{"to":"<email>","variables":{"name":"Rashi"}},"validateBeforeSend":true,"handleBarSupport":true}
```
Response: **200**, queued.

### R57. Email run from an unverified domain (CHN-09)
`POST /campaigns/qa-email-chn/run` (test runs do not take `from_email`)

Request:
```json
{"data":{"sendTo":[{"to":[{"name":"Rashi","email":"<email>"}],"variables":{"name":"Rashi"},"from_name":"QA Billing","from_email":"billing@unverified-domain.com"}]}}
```
Response: **200**, queued.

### R58-R62. Runs and node logs of the four sends
`GET /qa-email-chn/campaignLogs?itemsPerPage=3&with=source&startDate=2026-12-10&endDate=2026-12-10`
```json
{"data":{"data":[{"id":999793,"status":"Completed","need_validation":false,"source":{"name":"API","source":1500},"failed_ref_ids_count":[]},{"id":999792,"status":"Completed","need_validation":false,"source":{"name":"dryRun","source":1600},"failed_ref_ids_count":[]},{"id":999791,"status":"Completed","need_validation":false,"source":{"name":"dryRun","source":1600},"failed_ref_ids_count":[{"campaign_log_id":999791,"failedRequests":1}]}],"totalEntityCount":3}}
```
`GET /qa-wa-hindi/campaignLogs?itemsPerPage=1&startDate=2026-12-10&endDate=2026-12-10` → run 999790 `Completed`, no failed requests.
Node logs (`GET /{slug}/campaignLogs/{id}`): 999790 → node 1191131, 999791 → node 1191132, 999793 → node 1191134; each `Completed`, `no_of_records` 1.

Verdict: CHN-10 still open: run 999792 has `need_validation: false` although `validateBeforeSend: true` was sent. Run 999791 is `Completed` although its only request failed.

### R63. WhatsApp request (CHN-05)
`GET /campaigns/qa-wa-hindi/actionLogs/1191131`
```json
{"data":{"data":[{"ref_id":"<request-id>","status":"Submitted","response":{"data":"Your request is in process, check delivery reports for status","scode":200,"errors":null,"status":"success","hasError":false},"no_of_records":1}]}}
```
Verdict: still open: the Hindi send is accepted with no error. Final delivery to be checked on the phone.

### R64. 6 reply-to request (CHN-08)
`GET /campaigns/qa-email-chn/actionLogs/1191132`
```json
{"data":{"data":[{"ref_id":"<request-id>","status":"Failed","response":{"data":[],"scode":422,"errors":{"reply_to":["The reply to field cannot contain more than 5 emails."]},"status":"fail","message":"The given data is invalid","hasError":true},"no_of_records":1}]}}
```
Verdict: still open: queued (R55), then failed with 422.

### R65. Unverified-domain request (CHN-09)
`GET /campaigns/qa-email-chn/actionLogs/1191134`
```json
{"data":{"data":[{"ref_id":"<uuid>","status":"Submitted","response":{"data":{"unique_id":"<uuid>"},"scode":200,"errors":[],"status":"success","message":"Thank you. Your request has been queued.","hasError":false},"no_of_records":1}]}}
```
Verdict: still open: submitted with no error. Inbox to be checked for what arrived and which sender it shows.

## Not run

- LST-09 was checked with the 26 campaigns that match "qa"; the original 25 "QA Page" campaigns are not in this account.
- CRT-09 and FLW-19 are gaps in the API (no template gallery, no diagram endpoint); there is nothing to call.
- Delivery of the WhatsApp (R54) and email (R57) messages: needs a check on the phone and in the inbox.
