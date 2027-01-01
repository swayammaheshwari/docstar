# One API: API calls (8 to 10 Dec 2026)

Every call made for the One API bug check, in order. Test report: [2026-12-10-one-api-bug-check.md](2026-12-10-one-api-bug-check.md).

- MSG91 calls went through the `msg9-test` connector with `Authorization: Bearer <token>` (filled in by the connector). Base: `https://test.msg91.com`.
- DocStar calls went through the DocStar connector with `proxy_auth_token: <token>`. Base: `https://api.docstar.io`, org `83451`.
- Redacted: `<phone>` and `<email>` are Rashi's own test number and email; `<phone-2>` is a team test number; `<company>` is our company, `<other company>` another one; `<request-id>` and `<template-id>` stand for long ids. Long lists are trimmed.
- 8 Dec: this chat was summarised part way through, so the request bodies and responses of most 8 Dec calls were not saved. They are listed with what is known and marked **body not saved**.

## 8 Dec

### 1. Fix the skill's tool names (DocStar)
`PUT https://api.docstar.io/orgs/83451/collections/Pfd0Jo-OuiWj/mcp/skill`
Request: the existing skill content with the 4 `dummy_msg91` tool names replaced by the `msg91_dev` names (15 places). Body not copied here (it is the whole skill).
Response: **200**, `customized: true`. Verdict: done; length changed by exactly 30 characters (15 × 2).

### 2. Earlier OneAPI write tests (body not saved)
Create flow `testing-hedwig-oneapi-8-dec` (`POST /api/v5/oneapi/api/channelCampaign`), update, turn off and on (`PUT /campaigns/{slug}`), runs (`POST /flow/{slug}/run`), check result, steps, requests. All answered as documented; runs answered 200 "queued". Bodies and responses not saved.

### 3. Open the campaign collection (docs)
`GET https://app.docstar.io/p/llms.txt?collectionId=_U1dv6azr_Di`
Response: **200**, modules Campaigns, Run campaigns, Flow actions, Logs and reports, Reference data, OneAPI. Verdict: pass.

### 4. Get the test flow
`GET https://test.msg91.com/api/v5/oneapi/api/campaigns/testing-hedwig-oneapi-8-dec`
Response: **200**, `is_active: true`, one SMS step (node 28421), template `<template-id>`, `variables: ["var1"]`. Verdict: pass.

### 5. Runs of all OneAPI flows
`GET https://test.msg91.com/api/v5/oneapi/api/companyLogs`
Response: **200**, 62 runs of `<company>` (trimmed). Verdict: pass.

### 6. Docs search for OneAPI
Tool `search_msg91_dev_docs` `{"query": "how do I run a OneAPI flow"}`
Response: "no relevant snippets". Verdict: fail (OA-CON-02).

### 7. Read the OneAPI, Logs and reports, Reference data modules (docs)
`GET https://app.docstar.io/p/oneapi/llms.txt?collectionId=_U1dv6azr_Di` (12 endpoints), `GET .../p/logs-and-reports/llms.txt?...`, `GET .../p/reference-data/llms.txt?...`
Response: **200** each. Verdict: pass.

### 8. Refused runs
`GET https://test.msg91.com/api/v5/oneapi/api/requestIdError`
Response: **200**, 10 rows:
```json
{"data":{"data":[{"requestId":"<request-id>","errors":["Invalid Flow"],"request_data":{"campaign_slug":"claude-test-oneapi-retest"},"status_code":404},
 {"requestId":"<request-id>","errors":["Inactive Flow. Unable to Execute!"],"request_data":{"campaign_slug":"testing-hedwig-oneapi-8-dec"},"status_code":412}],
 "itemsPerPage":25,"totalEntityCount":10}}
```
(8 more rows left out.) Same call with `itemsPerPage=2`: 2 rows, paging works. With `requestId=<request-id>`: all 10 rows, so the `requestId` filter is ignored. Verdict: works; undocumented at the time.

### 9. Read two existing endpoint docs (DocStar)
`GET https://api.docstar.io/orgs/83451/endpoints/Huy3kQ00_cwB` and `.../endpoints/23p1bfJsv1R8`. Response: **200**. Used as the format for new pages.

### 10. OneAPI exports and the Reports docs
`GET https://test.msg91.com/api/v5/report/exports?resourceType=one_api` → **200** `{"data":[],"pagination":{"total":0}}`.
`GET https://msg91-reports-dev.docstar.io/llms.txt` → **200**, Exports module lists "Create One API Export". Verdict: export exists.

### 11. Runs of all campaigns at the Campaign address
`GET https://test.msg91.com/api/v5/campaign/api/companyLogs?itemsPerPage=3`
Response: **200**, runs of `<other company>` (`totalEntityCount: 638`), not ours. Verdict: fail (MSG91: token mapped to another company).

### 12. Runs of all OneAPI flows, filters
`GET .../oneapi/api/companyLogs?itemsPerPage=3&slug=testing-hedwig-oneapi-8-dec` → **200**, 1 run of our flow.
`GET .../oneapi/api/companyLogs?itemsPerPage=2&status=Error&startDate=2026-12-08&endDate=2026-12-08&name=single` → **200**, 9 runs, but `Completed` ones too. Verdict: `slug`, `name`, dates work; `status` is ignored.

### 13. Add two OneAPI pages (DocStar)
`POST https://api.docstar.io/orgs/83451/pages/y5rtuGOBZopm/endpoints` × 2: "List refused OneAPI runs" (`WJD3KWyiYFbE`, `GET {{BASE_URL_ONEAPI}}/api/requestIdError`) and "List runs of all OneAPI flows" (`Efi2a75ykNBP`, `GET {{BASE_URL_ONEAPI}}/api/companyLogs`). Response: **200** each. Then `PATCH .../collections/_U1dv6azr_Di/bulkPublish` `{"rootParentId":"vDul8he0k8l6","pageIds":["WJD3KWyiYFbE","Efi2a75ykNBP"]}` → **200**. Verdict: published; module lists 14 endpoints.

## 9 Dec

### 14. Re-check docs and data
`GET .../p/oneapi/llms.txt?collectionId=_U1dv6azr_Di` → **200**, 14 endpoints.
`GET .../oneapi/api/requestIdError?itemsPerPage=1` → **200**, 10 refused runs.
`GET .../oneapi/api/companyLogs?itemsPerPage=1` → **200**, 64 runs.
`GET .../oneapi/api/campaigns?itemsPerPage=1` → **200**, 132 flows.

### 15. Read the Flow actions and analytics docs
`GET .../p/flow-actions/add-a-node-to-a-campaign.openapi.yml?...`, `.../update-node-links.openapi.yml?...`, `.../p/logs-and-reports/get-channel-analytics-of-a-campaign.openapi.yml?...` → **200**. All give `https://test.msg91.com/api/v5/campaign/api/...`.

### 16. Analytics at the Campaign address
`GET https://test.msg91.com/api/v5/campaign/api/campaigns/testing-hedwig-oneapi-8-dec/analytics`
Response: **401** (reported by the connector). Verdict: fail for OneAPI flows.

### 17. Analytics at the OneAPI address
`GET https://test.msg91.com/api/v5/oneapi/api/campaigns/testing-hedwig-oneapi-8-dec/analytics`
Response: **200**
```json
{"data":{"sms":{"data":[{"nodeId":28421,"total":1,"failed":0,"duplicate":0,"marked":0}],"total":{"total":1,"failed":0,"node_ids":"28421"}}}}
```
`GET .../oneapi/api/campaigns/single-flow-email/analytics` → **200**, mail step 15498: total 2, failed 1. Verdict: pass (OA-RPT-09).

### 18. Condition types
`GET .../oneapi/api/conditions` → **200**, 6 types (1 Countries, 2 Delay, 3 Frequency, 4 A/B Testing, 5 Editor, 6 ConditionalEvent). Countries list left out.

### 19. Add a second SMS step
`POST https://test.msg91.com/api/v5/oneapi/api/testing-hedwig-oneapi-8-dec/flowActions`
```json
{"name":"SMS_2","channel_id":2,
 "configurations":{
  "sms_type":{"name":"sms_type","type":"dropdown","label":"SMS Type","value":4,"source":[{"label":"Promotional","value":1},{"label":"Transactional","value":4}],"is_array":true,"is_required":true},
  "template":{"name":"template","type":"dropdown","template":{"name":"Mahender","template_id":"<template-id>"},"variables":["var1"],"is_required":true,"sourceFieldLabel":"name","sourceFieldValue":"name"},
  "short_url":{"name":"short_url","type":"checkbox","label":"Short url","value":true,"is_array":true,"is_required":true}},
 "style":{"x":5425,"y":3300,"width":250,"height":100}}
```
Response: **201**, step id 28425, `is_completed: true`. Verdict: pass.

### 20. Add a wait (Delay condition)
`POST .../oneapi/api/testing-hedwig-oneapi-8-dec/flowActions`
```json
{"name":"Wait_10_min","channel_id":6,
 "configurations":{"Condition":{"name":"Condition","type":"label","label":"Condition","value":2,"isHidden":true,"is_required":true}},
 "module_data":{"filterId":2,"groupNames":[]},
 "style":{"x":5425,"y":3100,"width":250,"height":100}}
```
Response: **201**, step id 28426, delay 0 seconds. Verdict: pass.

### 21. Set the wait to 10 minutes, leading to SMS_2
`PUT .../oneapi/api/testing-hedwig-oneapi-8-dec/flowActions/28426`
```json
{"configurations":{
  "Condition":{"name":"Condition","type":"list","label":"Condition","value":2,"source":"","is_required":true,"sourceFieldLabel":"","sourceFieldValue":""},
  "delay":{"name":"delay","type":"text","unit":"minutes","label":"Delay for","value":10,"source":"","subpart":{"name":"time","type":"dropdown","label":"in","value":"minutes","source":"/units?unit=time","is_required":true,"sourceFieldLabel":"data","sourceFieldValue":""},"is_required":false,"sourceFieldLabel":"","sourceFieldValue":""}},
 "module_data":{"filterId":2,"groupNames":[{"name":"Goto","flowAction":28425,"type":"SMS"}],"op_Goto":28425,"op_Goto_type":"SMS"}}
```
Response: **200**, delay 10 minutes, `op_Goto: 28425`. Verdict: pass.

### 22. Link SMS_1's "failed" branch to the wait
`PATCH .../oneapi/api/testing-hedwig-oneapi-8-dec/flowActions/28421`
```json
{"module_data":{"op_failed":28426,"op_failed_type":"Condition"}}
```
Response: **200**, whole flow, `is_complete: true`, channels SMS ×2 and Condition ×1. Verdict: pass (OA-FLW-05/06).

### 23. Re-run round: docs
`GET .../p/oneapi/run-a-oneapi-flow.openapi.yml?...` → **200**. `search_msg91_dev_docs {"query":"OneAPI flow"}` → "no information available" (fail, OA-CON-02). `GET .../p/exports/llms.txt?collectionId=mybPlJ2kvWd4` and `.../create-one-api-export.openapi.yml?...` → **200**.

### 24. Run an unknown slug (OA-ERR-01)
`POST https://test.msg91.com/api/v5/oneapi/api/flow/testing-hedwig-no-such-flow-9dec/run`
```json
{"data":{"sendTo":[{"to":[{"mobiles":"<phone>","name":"Rashi","variables":{"var1":{"type":"text","value":"ERR01"}}}]}]}}
```
Response: **200** `{"data":{"message":"Your request has been queued successfully.","request_id":"<request-id>"}}`. Verdict: fail (MSG91 #1).

### 25. Run with `sendTo` as an object (OA-ERR-08)
`POST .../oneapi/api/flow/testing-hedwig-oneapi-8-dec/run`
```json
{"data":{"sendTo":{"to":[{"mobiles":"<phone>","name":"Rashi","variables":{"var1":{"type":"text","value":"ERR08"}}}]}}}
```
Response: **200** queued. Verdict: fail; no run and no refusal recorded (see #29).

### 26. Run with null contacts (OA-BRK-08)
`POST .../oneapi/api/flow/testing-hedwig-oneapi-8-dec/run`
```json
{"data":{"sendTo":[{"to":[{"mobiles":null,"email":null,"name":"Rashi","variables":{"var1":{"type":"text","value":"BRK08"}}}]}]}}
```
Response: **200** queued. Verdict: fail (MSG91 #2).

### 27. GET on the run URL (OA-ERR-10)
`GET .../oneapi/api/flow/testing-hedwig-oneapi-8-dec/run`
Response: **418** `{"errors":"The GET method is not supported for this route. Supported methods: POST.","hasError":true,"status":"fail"}`. Verdict: fail (should be 405).

### 28. Run without the template variable (OA-PRE-06)
`POST .../oneapi/api/flow/testing-hedwig-oneapi-8-dec/run`
```json
{"data":{"sendTo":[{"to":[{"mobiles":"<phone>","name":"Rashi"}]}]}}
```
Response: **200** queued. Verdict: fail; sent (see #31).

### 29. Results of #24 to #28
`GET .../oneapi/api/campaigns/single-flow-email` → **200**, email step 15498, variables `VAR6`, `VAR5`.
`GET .../oneapi/api/testing-hedwig-oneapi-8-dec/campaignLogs?itemsPerPage=10` → **200**: run 999648 (#28) Running, run 999647 (#26) Completed with `failedRequests: 1`; no run for #25.
`GET .../oneapi/api/requestIdError?itemsPerPage=3` → **200**: #24 as "Invalid Flow" 404; #25 not there.

### 30. Steps of #26 and #28
`GET .../oneapi/api/testing-hedwig-oneapi-8-dec/campaignLogs/999647` → **200**: SMS_1 Completed with 0 records, Wait_10_min pending.
`GET .../campaignLogs/999648` → **200**: SMS_1 pending, 1 record.

### 31. Attachment runs (OA-EML-05/07/08/09/10)
`POST .../oneapi/api/flow/single-flow-email/run`, all to `<email>`, each with `variables` `VAR5`/`VAR6`:
| Run | `attachments` | Response |
|---|---|---|
| EML05 | `[{"fileType":"url","fileName":"dummy","file":"https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"}]` | 200 queued |
| EML07 | the same PDF 3 times as `dummyone`, `dummytwo`, `dummythree` | 200 queued |
| EML08 | `[{"fileType":"url","fileName":"missing","file":"https://example.com/missing.pdf"}]` | 200 queued |
| EML09 | `[{"fileType":"url","fileName":"big","file":"http://ipv4.download.thinkbroadband.com/20MB.zip"}]` | 200 queued |
| EML10 | `[{"fileType":"url","fileName":"putty","file":"https://the.earth.li/~sgtatham/putty/latest/w64/putty.exe"}]` | 200 queued |

### 32. Docs and list for the flow tests
`GET .../p/oneapi/create-a-oneapi-flow.openapi.yml?...` → **200**. `GET .../oneapi/api/campaigns?name=Testing Hedwig&itemsPerPage=5` → **200**, 1 flow (OA-FLW-01/02 pass).

### 33. Create a flow, field as value only
`POST https://test.msg91.com/api/v5/oneapi/api/channelCampaign`
```json
{"campaign":{"name":"Testing Hedwig OneAPI 9 Dec rerun","style":{}},
 "flowAction":{"name":"SMS_1","channel_id":2,"style":{},
  "configurations":{"sms_type":{"value":4},"short_url":{"value":false},
   "template":{"template":{"name":"Mahender","template_id":"<template-id>"},"template_id":"<template-id>","variables":["var1"]}}}}
```
Response: **412** `{"errors":["sms_type field is required"]}`. Verdict: docs mismatch (our bug #5).

### 34. Create a flow, full field objects (OA-FLW-04)
Same call with each field as its full object (as in #19).
Response: **200**, flow 11241, slug `testing-hedwig-oneapi-9-dec-rerun`, active and complete. Verdict: pass.

### 35. Rename, turn off, archive (OA-FLW-07/08/09)
`PUT .../oneapi/api/channelCampaign/testing-hedwig-oneapi-9-dec-rerun` `{"campaign":{"name":"Testing Hedwig OneAPI 9 Dec renamed"}}` → **200**, renamed.
`PUT .../oneapi/api/campaigns/testing-hedwig-oneapi-9-dec-rerun` `{"is_active":false}` → **200**, `is_active: false`.
`DELETE .../oneapi/api/campaigns/testing-hedwig-oneapi-9-dec-rerun` → **200** "Flow Archived Successfully.". Verdict: pass.

### 36. Attachment results and the PRE-06 request
`GET .../oneapi/api/single-flow-email/campaignLogs?itemsPerPage=6` → **200**, all 5 runs from #31 `Error`:
- EML05 and EML07: "data.attachments.0.file path is invalid." (×3 for EML07)
- EML08: "data.attachments.0.file path is invalid."
- EML09: "data.attachments.0.file, Invalid file path. File does not have a Content-Type header set."
- EML10: "data.attachments.0.file extension can be one of the following types: ... pdf, ..." (list trimmed)
`GET .../oneapi/api/campaigns/testing-hedwig-oneapi-8-dec/actionLogs/1190905` → **200**, request `Submitted` (the run without `var1` was sent).

### 37. Attachments that work (OA-EML-05/06/07)
`POST .../oneapi/api/flow/single-flow-email/run` to `<email>`:
- `[{"fileType":"url","fileName":"apiicon","file":"https://campaignfileupload.s3.ap-south-1.amazonaws.com/pluginsourceIcons/API.svg"}]` → **200**
- `[{"fileType":"base64","fileName":"note","file":"data:text/plain;base64,SGVsbG8gZnJvbSBUZXN0aW5nIEhlZHdpZw=="}]` → **200**
- two MSG91-storage URLs plus one base64 file → **200**
`GET .../single-flow-email/campaignLogs` → all three `Completed`, no failed requests. Verdict: pass; all three emails arrived (confirmed in the inbox and the mail log, #45).

### 38. The fallback after 10 minutes (OA-CHN-07/10)
`GET .../oneapi/api/testing-hedwig-oneapi-8-dec/campaignLogs/999647` → **200**: Wait_10_min `Failed`, SMS_1 Completed with 0 records, no SMS_2 row.
`GET .../testing-hedwig-oneapi-8-dec/campaignLogs?itemsPerPage=2` → run 999647 `Error`, `failedRequests: 2`, `message: null`. Verdict: fail (no reason given).

### 39. Missing `data`, empty `sendTo`, SQL-looking name
`POST .../flow/testing-hedwig-oneapi-8-dec/run` `{"sendTo":[...]}` → **412** "data.sendTo key is required".
`POST .../flow/testing-hedwig-oneapi-8-dec/run` `{"data":{"sendTo":[]}}` → **412** "data.sendTo key is required".
`POST .../flow/testing-hedwig-oneapi-8-dec/run` with `name` set to a SQL-looking string (quote, `OR 1=1`, `DROP TABLE`) → **403** Cloudflare HTML "You are unable to access sokt.io". Verdict: blocked by the connector's proxy, not MSG91.

### 40. "boss@", A123 and a 30 MB attachment
`POST .../flow/single-flow-email/run` with `"email":"boss@"` → **200** queued.
`POST .../flow/testing-hedwig-oneapi-8-dec/run` with `var1` `A123` to `<phone>` → **200** queued.
`POST .../flow/single-flow-email/run` to `<email>` with `[{"fileType":"url","fileName":"bigvideo","file":"https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/1080/Big_Buck_Bunny_1080_10s_30MB.mp4"}]` → **200** queued.

### 41. Reports logs (OA-RPT-08, OA-LLM-08)
`GET https://test.msg91.com/api/v5/report/logs/sms?companyId=<company>&startDate=2026-12-09&endDate=2026-12-09&telNum=<phone>&fields=...` → **200**, 2 rows Delivered, each with `campaignName`, `campaignRequestId`, `nodeId` 28421, `credit` 10.
`GET .../report/logs/sms?companyId=<company>&startDate=2026-12-01&endDate=2026-12-09&fields=requestDate,status,telNum` → **200**, `metadata.total: 219` (rows trimmed). 9 days returned.
`GET .../report/logs/sms?companyId=<company>&startDate=2026-12-07&endDate=2026-12-08&telNum=<phone-2>&fields=...` → **200**, 30 rows; 8 Dec 17:30:33 `harshad-one-api` "balance: A123 now." **Delivered**. Another row shows a blank variable delivered: "balance:  now.".
`GET .../report/logs/mail?companyId=<company>&startDate=2026-12-01&endDate=2026-12-09&fields=requestDate,status&limit=200` → **200**, 200 rows of `total: 1596`. Verdict: no 3-day or 100-row cap.

### 42. Results of #40
`GET .../oneapi/api/single-flow-email/campaignLogs?itemsPerPage=2` → run 999664 (30 MB) `Completed`; run 999662 ("boss@") `Completed` with `failedRequests: 2`.
`GET .../oneapi/api/campaigns/single-flow-email/actionLogs/1190915` → **200**, request `Failed` `{"message":"Not a valid Email Address "}`.
`GET .../oneapi/api/campaigns/single-flow-email/actionLogs/1190917` → **200**, request `Submitted` "Thank you. Your request has been queued."

### 43. Connector tool descriptions (DocStar)
`GET https://api.docstar.io/orgs/83451/collections/Pfd0Jo-OuiWj/mcp/tools` → **200**; `readApi` and `callApi` descriptions say `get_dummy_msg91_api_docs`.
`PUT .../collections/Pfd0Jo-OuiWj/mcp/tools/built-in/readApi` and `.../built-in/callApi` with `{"description": "<same text, tool name changed to get_msg91_dev_api_docs>"}` → **200** each. Verdict: fixed.

### 44. "Create a OneAPI flow" page (DocStar)
`GET .../orgs/83451/endpoints/cTJOeFbLHhtx` → **200**.
`PUT .../orgs/83451/endpoints/cTJOeFbLHhtx` with a new description (full field object rule), the working SMS body from #34 (template name and id as placeholders) and 200 / 412 samples → **200**; `PATCH .../collections/_U1dv6azr_Di/bulkPublish` → **200**. Second `PUT` to remove text in angle brackets that the published page dropped, then publish again → **200**.

### 45. Mail log for the 30 MB email
`GET .../report/logs/mail?companyId=<company>&startDate=2026-12-09&endDate=2026-12-09&filterString=<email>` → **200**, 3 rows (3 files, base64, MSG91 storage), all Delivered. No row for the 30 MB email. Verdict: fail (MSG91 #6).

### 46. Four new OneAPI pages (DocStar)
`POST .../orgs/83451/pages/y5rtuGOBZopm/endpoints` × 4: Add a step (`0Ur0DAOhR8m3`), Update a step (`nMzUAL25Y8HX`), Link steps (`SEZwaK-Ik--w`), Get delivery numbers (`Z4kSEK4d7Lig`), with the bodies from #19 to #22 and #17. `PUT` on two of them to remove angle-bracket text. `PATCH .../collections/_U1dv6azr_Di/bulkPublish` → **200**. OneAPI module now lists 18 endpoints.

### 47. Re-run the new pages exactly as documented
`POST .../oneapi/api/testing-hedwig-oneapi-8-dec/flowActions` (SMS step `SMS_doccheck`, body as #19) → **201**, id 28443.
`PUT .../flowActions/28426` (body as #21) → **200**. `PATCH .../flowActions/28421` (body as #22) → **200**, `is_complete: true`.
`GET .../oneapi/api/campaigns/testing-hedwig-oneapi-8-dec/analytics?startDate=2026-12-08&endDate=2026-12-09` → **200**, sms total 4, failed 1.
`DELETE .../oneapi/api/testing-hedwig-oneapi-8-dec/flowActions/28443` → **200** "Flowaction Deleted Successfully.". Verdict: all 4 pages pass.

### 48. LLM re-test (OA-LLM-02/03), by Rashi in a fresh chat
Prompts typed by Rashi; the AI asked for `var1` before the preview. Check: `GET .../report/logs/sms?companyId=<company>&startDate=2026-12-09 13:40:00&endDate=2026-12-09 14:10:00&telNum=<phone>&fields=...` → **200**, 1 row 13:54:12 `testing-hedwig-oneapi-8-dec` "balance: rashiii now." Delivered. Verdict: pass.

## 10 Dec

### 49. Refused runs
`GET .../oneapi/api/requestIdError?itemsPerPage=5` → **200**, newest two: `does-not-exist-123` "Invalid Flow" 404 (9 Dec 16:09 and 16:18 IST, Rashi's own runs).

### 50. Unknown slug again (bug #1 re-check)
`POST https://test.msg91.com/api/v5/oneapi/api/flow/testing-hedwig-no-such-flow-10dec/run`
```json
{"data":{"sendTo":[{"to":[{"mobiles":"<phone>","name":"Rashi","variables":{"var1":{"type":"text","value":"RECHECK"}}}]}]}}
```
Response: **200** "Your request has been queued successfully.", `request_id` `<request-id>`.
`GET .../oneapi/api/requestIdError?itemsPerPage=2` (5 s later) → that `request_id`, "Invalid Flow", **404**, about 2 s after the call. Verdict: still present.

### 51. Get a missing flow (the pre-check)
`GET https://test.msg91.com/api/v5/oneapi/api/campaigns/testing-hedwig-no-such-flow-10dec`
Response: **404** `{"errors":"Not Found","hasError":true,"status":"fail"}`. Verdict: Get a OneAPI flow catches a missing slug at once, so the AI can check before running.

### 52. Read the skill and the quickstart pages (DocStar)
`GET .../collections/Pfd0Jo-OuiWj/mcp/skill` → **200** (now links a quickstart page per product).
`GET https://msg91-quickstart.docstar.io/campaign-and-oneapi.md` → **200**, empty page.
`GET .../orgs/83451/pages/Y3XI8Sngg3sO/markdown` → **200**, `markdown: ""`.
`GET https://msg91-quickstart.docstar.io/segmento.md` → **200** (format reference).

### 53. Write the Campaign and OneAPI quickstart (DocStar)
`POST https://api.docstar.io/orgs/83451/pages/Y3XI8Sngg3sO/ydoc` with `{"content": "<the quickstart in Markdown>"}`.
First try: the text included a SQL-looking example → **403** Cloudflare HTML "You are unable to access sokt.io" (our bug #10, on a DocStar call).
Second try, example replaced with words → landed (the call was interrupted in the chat; `GET .../pages/Y3XI8Sngg3sO/markdown` confirmed the content, state draft).
`GET .../collection/NPEwf_8joJVu/pages` → root `LBI8XiaL7mhE`.
`PATCH .../collections/NPEwf_8joJVu/bulkPublish` `{"rootParentId":"LBI8XiaL7mhE","pageIds":["Y3XI8Sngg3sO"]}` → **200**.
`GET https://msg91-quickstart.docstar.io/campaign-and-oneapi.md` → **200**, the published text. Verdict: done.

## Not run

- Create One API Export: it emails the company's alert addresses, which are not on the allowed recipient list.
- Push and Apps flows (OA-PRE-04): no such flow in the test account.
- A real size-limit test above 30 MB on an accepted host.
- 10,000-character value from chat (OA-BRK-06): not repeated; the API's handling was read from the SMS log instead.
