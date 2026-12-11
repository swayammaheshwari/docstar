# Campaign: API calls, 2026-12-11 (campaign count check)

Through the `msg9-test` connector (MSG91 dev, `https://test.msg91.com`). Auth header `{"Authorization": "Bearer"}`, token filled in by the connector. Report: [2026-12-11-campaign-count-check.md](2026-12-11-campaign-count-check.md).

All calls are `GET https://test.msg91.com/api/v5/campaign/api/campaigns` with a different query. Responses are trimmed to the paging fields and the first item's main fields; `configurations` and the creator and editor (`<id>`, `<email>`) are left out. Every response had `content-type: text/html; charset=UTF-8` although the body is JSON.

## Crashed APIs

None.

## Calls

### 1. Default list (complete and active only)
Query: `itemsPerPage=1&pageNo=1`

Response: **200**
```json
{"data":{"data":[{"id":11428,"name":"Divyanshu Test","is_active":true,"slug":"divyanshu-test","is_complete":true,"created_at":"2026-12-10T13:48:17.000000Z","last_run_at":null,"channels":[{"campaign_id":11428,"channel_id":6,"count":3}]}],"itemsPerPage":"1","pageNo":1,"pageNumber":1,"totalEntityCount":4149,"totalPageCount":4149},"status":"success","hasError":false,"errors":[],"duration":"58ms"}
```
Verdict: pass. 4,149: the "4,148 / 4,147" kind of count.

### 2. Every campaign
Query: `getAll=true&itemsPerPage=1&pageNo=1`

Response: **200**
```json
{"data":{"data":[{"id":5503,"name":"SMS test","is_active":true,"slug":"sms-test","is_complete":true,"last_run_at":"2026-12-11T09:26:29.000000Z","total_contacts":8,"user":{"id":"<id>","name":"<email>"},"updated_by":{"id":"<id>","name":"<email>"},"last_campaign_log":{"id":1000113,"status":"Completed","csv":[]}}],"itemsPerPage":"1","pageNo":1,"pageNumber":1,"totalEntityCount":4721,"totalPageCount":4721},"status":"success","hasError":false,"errors":[],"duration":"157ms"}
```
Verdict: pass. 4,721: the "4,717" kind of count (4,720 on 10 Dec).

### 3. Complete but inactive
Query: `is_active=false&itemsPerPage=1&pageNo=1`

Response: **200**
```json
{"data":{"data":[{"id":9207,"name":"udasy6","is_active":false,"slug":"udasy6","is_complete":true,"created_at":"2026-09-01T05:34:19.000000Z"}],"itemsPerPage":"1","totalEntityCount":18,"totalPageCount":18},"status":"success","hasError":false}
```
Verdict: pass. 18.

### 4. Incomplete (drafts)
Query: `getAll=true&is_complete=false&itemsPerPage=1&pageNo=1`

Response: **200**
```json
{"data":{"data":[{"id":9996,"name":"hjfjkfd","is_active":true,"slug":"hjfjkfd","is_complete":false,"created_at":"2026-10-22T18:35:18.000000Z","total_contacts":10}],"itemsPerPage":"1","totalEntityCount":554,"totalPageCount":554},"status":"success","hasError":false}
```
Verdict: pass. 554. (The draft shows `is_active: true`, LST-01.)

### 5. All complete
Query: `getAll=true&is_complete=true&itemsPerPage=1&pageNo=1`

Response: **200**
```json
{"data":{"data":[{"id":5503,"name":"SMS test","is_active":true,"is_complete":true}],"itemsPerPage":"1","totalEntityCount":4167,"totalPageCount":4167},"status":"success","hasError":false}
```
Verdict: pass. 4,167 = 4,149 active + 18 inactive; 4,167 + 554 drafts = 4,721.

### 6. Archived in the last 30 days
Query: `getArchived=true&itemsPerPage=1&pageNo=1`

Response: **200**
```json
{"data":{"data":[{"id":11369,"name":"QA Retest Bogus 10 Dec","is_active":true,"slug":"qa-retest-bogus-10-dec","is_complete":true,"created_at":"2026-12-10T07:17:34.000000Z","last_run_at":null}],"itemsPerPage":"1","totalEntityCount":12,"totalPageCount":12},"status":"success","hasError":false}
```
Verdict: pass, 12. Minor: an archived campaign shows `is_active: true` (LST-03, still open).

### 7. Default list, page 1 of 5 at 1,000 per page
Query: `itemsPerPage=1000&pageNo=1`

Response: **200**, 1,000 items (left out), `totalEntityCount` 4,149, `totalPageCount` 5, `duration` 136ms.
Verdict: pass.

### 8. Every campaign, repeated (stability)
Query: as call 2

Response: **200**, `totalEntityCount` 4,721.
Verdict: pass, same as call 2.

### 9. Default list, repeated (stability)
Query: as call 1

Response: **200**, `totalEntityCount` 4,149.
Verdict: pass, same as call 1.

### 10 to 13. Default list, pages 2 to 5 at 1,000 per page
Query: `itemsPerPage=1000&pageNo=2` (then 3, 4, 5)

Responses: **200** each, 1,000 / 1,000 / 1,000 / 149 items (left out), `totalEntityCount` 4,149 on every page.

Across calls 7 and 10 to 13: 4,149 rows, 4,149 unique ids, 0 duplicates, all `is_complete: true` and `is_active: true`.
Verdict: pass. Paging matches `totalEntityCount` exactly; no repeats or skips (LST-09 not reproduced).

## Re-test after the quickstart rule was published (17:24 IST)

### 14. Campaign overview page (does the rule reach an agent?)
`GET https://msg91-campaign-testing.docstar.io/overview-and-quickstart.md`

Response: **200**, page updated 2026-12-11 11:53 UTC. The body is only the new rule ("Say what a campaign count includes ..."). Everything else on the page (base URL and auth, flow checks, variables, run body, "queued is not sent", sends need a yes, checklist) is gone.
Verdict: the rule is published and reachable, but **the publish overwrote the rest of the page**. Restore needed.

### 15. Quickstart collection page for Campaign and OneAPI
`GET https://msg91-quickstart.docstar.io/campaign-and-oneapi.md`

Response: **404** `Collection not found`. `GET https://msg91-quickstart.docstar.io/llms.txt` also returned **404** `Failed to generate llms.txt`.
Verdict: fail. The quickstart links the `msg91_dev` skill gives do not open (same as the RCS and Reports pages earlier today).

### 16. Count campaigns as the rule says
Query: `getAll=true&itemsPerPage=1`

Response: **200**, `totalEntityCount` 4,721.
Verdict: pass. Same as calls 2 and 8: all campaigns, drafts and inactive included.

### 17. Archived campaigns, counted separately
Query: `getArchived=true&itemsPerPage=1`

Response: **200**, `totalEntityCount` 12.
Verdict: pass. Same as call 6.
