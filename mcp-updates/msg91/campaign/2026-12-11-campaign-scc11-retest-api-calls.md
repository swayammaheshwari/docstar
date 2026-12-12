# Campaign: API calls, 2026-12-11 (SCC-11 re-test)

Through the `msg9-test` connector (MSG91 dev). Base URL `https://test.msg91.com/api/v5/campaign/api`. Every call sent `Authorization: Bearer <token>` (filled in by the connector); writes also sent `content-type: application/json`. Run by Claude for Rashi; the three writes (create, update, archive) were approved by Rashi. Nothing was sent to any phone.

Report: [2026-12-11-campaign-scc11-retest.md](2026-12-11-campaign-scc11-retest.md).

Redacted: user ids and emails (`<id>`, `<email>`), template id (`<template-id>`). Campaign and node ids and the slug are kept so the test can be repeated. Every response came with `content-type: text/html; charset=UTF-8` even though the body is JSON.

## Crashed APIs

None.

## Calls

### 1. Create a clean SMS campaign (setup, approved)
`POST /channelCampaign`

Request:
```json
{"campaign":{"name":"QA SCC11 Retest 11 Dec","style":{}},"flowAction":{"name":"sms_scc11","channel_id":2,"style":{},"configurations":{"sms_type":{"name":"sms_type","type":"dropdown","value":4,"is_required":true},"short_url":{"name":"short_url","type":"checkbox","value":false,"is_required":true},"template":{"name":"template","type":"dropdown","is_required":true,"template":{"name":"ValidShortUrl","template_id":"<template-id>"},"variables":["var1"]}}}}
```
Response: **200**
```json
{"data":{"id":11566,"name":"QA SCC11 Retest 11 Dec","is_active":true,"slug":"qa-scc11-retest-11-dec","is_complete":true,"created_at":"2026-12-11T12:05:22.000000Z","total_contacts":null,"user":{"id":"<id>","name":"<email>"},"updated_by":{"id":"<id>","name":"<email>"},"last_campaign_log":null,"channels":[{"campaign_id":11566,"channel_id":2,"count":1}]},"status":"success","hasError":false,"errors":[],"duration":"56ms"}
```
Verdict: pass. Valid SMS campaign, complete and active. (No 502 this time.)

### 2. Read the campaign before the change
`GET /campaigns/qa-scc11-retest-11-dec`

Response: **200** (trimmed)
```json
{"data":{"id":11566,"is_active":true,"is_complete":true,"module_data":{"op_start":29028,"op_start_type":"SMS"},"modules":{"SMS":{"29028":{"id":29028,"name":"sms_scc11","configurations":{"sms_type":{"value":4},"template":{"template":{"name":"ValidShortUrl","template_id":"<template-id>"},"variables":["var1"]},"short_url":{"value":false}},"template":{"template_id":"<template-id>","variables":["var1"]},"is_completed":1}}}},"status":"success"}
```
Verdict: baseline. SMS step 29028, completed; campaign complete and active.

### 3. Change the SMS step to WhatsApp (SCC-11, approved)
`PUT /qa-scc11-retest-11-dec/flowActions/29028`

Request:
```json
{"channel_id":3}
```
Response: **200**
```json
{"data":{"id":29028,"campaign_id":11566,"channel_id":3,"configurations":{"sms_type":{"name":"sms_type","type":"dropdown","value":4,"is_required":true},"template":{"name":"template","type":"dropdown","template":{"name":"ValidShortUrl","template_id":"<template-id>"},"variables":["var1"],"is_required":true},"short_url":{"name":"short_url","type":"checkbox","value":false,"is_required":true}},"name":"sms_scc11","module_data":{"data":[]},"is_completed":1,"deleted_at":null,"contact_passed":0},"status":"success","hasError":false,"errors":[],"duration":"37ms"}
```
Verdict: **still open.** The step is now WhatsApp (3) with SMS settings, no `integrated_number`, and `is_completed: 1`. No error or warning.

### 4. Read the campaign after the change
`GET /campaigns/qa-scc11-retest-11-dec`

Response: **200** (trimmed)
```json
{"data":{"id":11566,"is_active":true,"is_complete":true,"module_data":{"op_start":29028,"op_start_type":"SMS"},"modules":{"Whatsapp":{"29028":{"name":"sms_scc11","configurations":{"short_url":{},"sms_type":{},"template":{}},"template":{"template_id":"<template-id>","variables":["var1"]},"is_completed":1}}}},"status":"success"}
```
Verdict: still open. Campaign complete and active; the step is filed under `Whatsapp` with only SMS settings; the campaign's start type still says `SMS`.

### 5. List entry after the change
`GET /campaigns?getAll=true&slug=qa-scc11-retest-11-dec`

Response: **200**
```json
{"data":{"data":[{"id":11566,"is_active":true,"is_complete":true,"channels":[{"campaign_id":11566,"channel_id":3,"count":1}]}],"totalEntityCount":1},"status":"success"}
```
Verdict: still open. Listed as a complete, active WhatsApp campaign.

### 6. Launch fields after the change
`GET /campaigns/qa-scc11-retest-11-dec/fields?source=launchCampaign` (no `sync`, so nothing is saved)

Response: **200**
```json
{"data":{"variableTypes":[],"templateWiseVariablesType":[],"mapping":[{"name":"mobiles","type":"text","label":"To Mobiles","regex":"^\\d{7,20}(,\\d{7,20})*$","is_array":true,"sequence":0,"is_required":true}],"variables":["var1"],"templateWiseVariables":["<template-id>:var1"],"showSnippetFields":[{"label":"WhatsApp prices","value":"whatsapp_prices"}]},"status":"success","hasError":false,"errors":[]}
```
Verdict: still open. The launch form treats it as a WhatsApp campaign and asks only for mobiles and `var1`; nothing says the step has no number.

### 7. Archive the test campaign (cleanup, approved)
`DELETE /campaigns/qa-scc11-retest-11-dec`

Response: **200**
```json
{"data":{"message":"Campaign Archived Successfully."},"status":"success","hasError":false,"errors":[]}
```
Verdict: pass.

### 8. Check it is archived
`GET /campaigns?getArchived=true&name=scc11`

Response: **200**, one item: id 11566, `is_active: true`, `is_complete: true`, `channels: [{"channel_id":3,"count":1}]`.
Verdict: pass; archived. Minor: an archived campaign still shows `is_active: true` (LST-03).

## Not run

- Launching or dry-running the changed campaign: it would try a real send. Not needed to show the bug.
- `GET /campaigns/{slug}/fields?sync=true`: it saves template changes to the node.
