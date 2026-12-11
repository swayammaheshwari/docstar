# Campaign: API calls, 2026-12-11 (CON-04 / CRT-02, CRT-03, CRT-09, script environment)

Through the `msg9-test` connector (MSG91 dev). Base URL `https://test.msg91.com/api/v5/campaign/api`. Every call sent `Authorization: Bearer <token>` (filled in by the connector); writes also sent `content-type: application/json`. Run by Claude for Rashi; the writes (create, restore, update, script test, archive) were approved by Rashi. Nothing was sent.

Report: [2026-12-11-campaign-low-items-retest.md](2026-12-11-campaign-low-items-retest.md).

Every Campaign response below came with `content-type: text/html; charset=UTF-8`, including the errors.

## Crashed APIs

None.

## Calls

### 1. Unknown campaign (CRT-02, string error)
`GET /campaigns/qa-does-not-exist-11-dec`

Response: **404**
```json
{"errors":"Not Found","hasError":true,"status":"fail","duration":"18ms"}
```
Verdict: `errors` is a string.

### 2. Bad `getAll` value (CRT-02, string error)
`GET /campaigns?getAll=abc&itemsPerPage=1`

Response: **404**
```json
{"errors":"Invalid parameter getAll!","hasError":true,"status":"fail","duration":"22ms"}
```
Verdict: `errors` is a string. (404 for a bad parameter value, as documented.)

### 3. Bad date in run logs (CRT-02, new: wrong status)
`GET /qa-email-chn/campaignLogs?startDate=not-a-date&endDate=2026-12-11&itemsPerPage=1`

Response: **403**
```json
{"errors":"Date must be provided in 'dd-mm-yyyy' or 'yyyy-mm-dd' format","hasError":true,"status":"fail","duration":"25ms"}
```
Verdict: new finding. A validation error answered with 403 (permission). `errors` is a string.

### 4. Docs check (CRT-09)
`GET https://msg91-campaign-testing.docstar.io/reference-data/llms.txt` and `search_msg91_dev_docs` "ready-made campaign templates gallery prebuilt campaign flows"

Result: Reference data lists channel types, conditions, time units, log statuses, event filter options and run sources only. The docs search found nothing. With the module lists read earlier today (Campaigns, Run campaigns, Flow actions, Logs and reports, OneAPI), no module has a campaign-template endpoint.
Verdict: gap still open.

### 5. Create a campaign with an invalid name (CRT-03, CRT-02 list error, approved)
`POST /campaigns`

Request:
```json
{"name":"QA@#"}
```
Response: **412**
```json
{"status":"fail","hasError":true,"errors":["The name format is invalid."],"duration":"29ms"}
```
Verdict: CRT-03 still open (does not say what is allowed); `errors` is a list here (CRT-02 still open). Nothing was created.

### 6. Read the archived flow test campaign (setup)
`GET /campaigns?getArchived=true&name=qa-retest-flow`

Response: **200**, one item: id 11370 "QA Retest Flow 10 Dec", channels SMS, WhatsApp and 4 Condition steps.

### 7. Restore it (setup, approved)
`PATCH /campaigns/qa-retest-flow-10-dec/restore`

Response: **200**
```json
{"data":{"message":"Campaign Unarchived Successfully."},"status":"success","hasError":false,"errors":[]}
```

### 8. Read it after restore (setup)
`GET /campaigns/qa-retest-flow-10-dec`

Response: **200**: active and complete; Condition steps 28645 (Delay), 28646 (A/B), 28647 (Conditional event), 28648 `script_step` (Script, `filterId` 5).

### 9. Save a names-only check script on the script step (approved)
`PUT /qa-retest-flow-10-dec/flowActions/28648`

Request:
```json
{"configurations":{"Condition":{"value":5},"code":{"value":"throw new Error('probe:'.concat(typeof Java, ',', typeof Graal, ',', typeof Polyglot, ',', typeof Packages, ',', typeof load));"},"fields":{"value":[]}},"module_data":{"filterId":5}}
```
Response: **200**, the step with the new code, `is_completed: true`.
Verdict: pass. The script only reads `typeof` of five names; nothing is called or used. It avoids `+` and `[...]`, which the step garbled on 10 Dec.

### 10. Run the script test (approved)
`POST /campaigns/qa-retest-flow-10-dec/scriptDryRun/28648`

Request:
```json
{"requestBody":{"to":"qa@example.com","variables":{"name":"Asha"}}}
```
Response: **200**, `event: "error"`, `toaster_message: "Script failed."`, `hasError: false`, with a 16-line Java stack trace. The probe result is in the first line of the message; **it is shared with the dev team and not copied into this public repo.**
Verdict: script check done (see the report). FLW-16 still open: stack trace returned and `hasError: false` for a failed script.

### 11. Archive the test campaign again (cleanup, approved)
`DELETE /campaigns/qa-retest-flow-10-dec`

Response: **200**
```json
{"data":{"message":"Campaign Archived Successfully."},"status":"success","hasError":false,"errors":[]}
```
Verdict: pass.
