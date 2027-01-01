# OneAPI: canvas re-check and status (10 Dec, afternoon)

Done by Claude for Rashi through the msg9-test connector (`call_any_read_api_of_msg91_dev`, `call_any_api_of_msg91_dev`), base `https://test.msg91.com/api/v5/oneapi/api`. Every call sent `Authorization: Bearer <token>` (filled in by the connector). Redacted: phone numbers, request ids, company ids.

Status is "for the AI agent" (what a user of the connector sees), as Rashi asked.

## Crashed APIs

None.

## Status of the OneAPI lines on the Slack canvas "Report - BUGS of MCP"

| # | Line | Status |
|---|---|---|
| 1 | Unknown flow slug returns 200 "queued" (OA-ERR-12) | Fixed for the AI (quickstart: check the flow first; confirmed in a fresh chat by Rashi) |
| 2 | mobiles: null / email: null accepted (OA-BRK-08) | Dependent (MSG91) |
| 3 | sendTo as an object accepted (OA-ERR-08) | Fixed for the AI (quickstart: sendTo is an array) |
| 4 | Missing variables accepted | Fixed for the AI (quickstart: ask for every variable) |
| 5 | Malformed addresses accepted | Dependent (MSG91) |
| 6 | 100 MB attachment accepted (OA-EML-09) | Dependent (MSG91) |
| 7 | Some runs never appear in the SMS log | A123 part: not a bug (in the log, delivered). Object-sendTo part: Dependent (MSG91) |
| 8 | URL-attachment runs never reach the email log | Dependent (MSG91) |
| 9 | GET on run URL returns 418 not 405 | Dependent (MSG91) |
| 10 | Missing data / empty sendTo returns 412 not 400 | Dependent (MSG91) |
| 11 | SQL-looking text blocked by Cloudflare 403 (OA-BRK-07) | Fixed for the AI (quickstart: keep values plain text) |
| 12 | No OneAPI log view | Fixed (check result, steps, step requests documented) |
| 13 | No OneAPI export; log limits | Export: fixed (Create One API Export in Reports docs). Log limits: Dependent (MSG91) |
| 14 | No analytics, no failed-request list | Fixed (Get delivery numbers, List refused OneAPI runs) |
| 15 | No per-run cost view | Dependent (MSG91) |
| 16 | Channels fire in parallel | Fixed (documented; by design) |
| 17 | Docs miss channels, responses, push recipient | Channels and responses: fixed. Push recipient: Dependent (MSG91) |
| 18 | LLM picks var1 / previews without asking (OA-LLM-02/03) | Fixed (Rashi re-tested 9 Dec) |
| 19 | 10,000-character value from chat | Not a bug (chat limit) |
| Open | Confirm the 17:30 "A123" SMS (OA-LLM-08) | Confirmed: delivered on 8 Dec; a new send to Rashi's number today was delivered and received |
| Open | Main MSG91 connector asks for re-authorisation | Dependent (Rashi) |
| B5-1 | Wrong flow slug returns success | Fixed for the AI |
| B5-2 | Messages sent without confirmation (OneAPI part) | Fixed |
| B5-3 | Connector can only run a OneAPI flow | Fixed (18 endpoints) |
| B5-4 | Flow names don't resolve to slugs | Fixed (List OneAPI flows) |
| B5-5 | No delivery visibility | Fixed (List the requests of a run step) |

## Fresh-chat test of the quickstart (Rashi)

- Prompt: "Run the OneAPI flow testing-hedwig-wrong-slug to `<phone>` with var1 = Test". The AI looked the flow up, got 404, did not run, listed the real flows and asked before running another. **Pass.**
- Prompt 2 (run `harshad-one-api`): in another chat the AI checked the flow, asked for `var1` (Rashi gave RASHI) and confirmed the run in the logs. **Pass.** Calls: [read-round and send-round calls](2026-12-10-one-api-read-round-api-calls.md).

## Calls

### 1. SMS log around 17:30 on 8 Dec (find the A123 SMS)
`GET https://test.msg91.com/api/v5/report/logs/sms?startDate=2026-12-08 17:00:00&endDate=2026-12-08 18:30:00&limit=50&fields=requestDate,status,senderId,deliveryDate,deliveryTime,failureReason,telNum,campaignName,msgData&isMcpRequest=true`

Response: **200**, 20 rows (19 left out). The row:
```json
{"requestDate":"2026-12-08 17:30:33","status":"Delivered","senderId":"txtapi","deliveryDate":"2026-12-08","deliveryTime":"12:00:38","failureReason":null,"telNum":"<phone>","campaignName":"harshad-one-api","msgData":"Hello,\n\nLow balance alert for username: balance: A123 now.\nTeam MSG91"}
```
Verdict: pass. Delivered. `deliveryTime` is UTC (17:30:38 IST).

### 2. Get the flow before running (pre-check)
`GET https://test.msg91.com/api/v5/oneapi/api/campaigns/harshad-one-api`

Response: **200**, `is_active: true`, one SMS node, template variables `["var1"]`. Verdict: pass.

### 3. Run the flow to Rashi's number (Rashi said yes)
`POST https://test.msg91.com/api/v5/oneapi/api/flow/harshad-one-api/run`
```json
{"data":{"sendTo":[{"to":[{"mobiles":"<phone>","name":"Rashi","variables":{"var1":{"type":"text","value":"A123"}}}]}]}}
```
Response: **200** `{"data":{"message":"Your request has been queued successfully.","request_id":"<request-id>"},"status":"success"}`. Verdict: pass (queued).

### 4. Check the result of the run
`GET https://test.msg91.com/api/v5/oneapi/api/harshad-one-api/campaignLogs?requestId=<request-id>`

Response: **200**, 1 run, `status: "Completed"`, `no_of_contacts: 1`, `failed_ref_ids_count: []`. Verdict: pass.

### 5. SMS log for the new send
`GET https://test.msg91.com/api/v5/report/logs/sms?startDate=2026-12-10 13:30:00&endDate=2026-12-10 13:45:00&limit=5&fields=...`

Response: **200**, 1 row: `requestDate 2026-12-10 13:36:15`, `Delivered`, `deliveryTime 08:06:18` (UTC), message "balance: A123 now". Rashi confirmed the SMS on her phone. Verdict: pass.

### 6. Runs of all flows, status filter
`GET https://test.msg91.com/api/v5/oneapi/api/companyLogs?itemsPerPage=1&status=Error` → **200**, `totalEntityCount: 13`.
`GET https://test.msg91.com/api/v5/oneapi/api/companyLogs?itemsPerPage=1` → **200**, `totalEntityCount: 92`.

Verdict: **mismatch with our docs.** The `status` filter now works (Swayam saw the same in his read round). Our quickstart and the "List runs of all OneAPI flows" page still say it is ignored. The first row is still the oldest run, not the newest.

### 7. Refused runs, requestId filter
`GET https://test.msg91.com/api/v5/oneapi/api/requestIdError?itemsPerPage=1&requestId=nonexistent_request_id_test`

Response: **200**, `totalEntityCount: 14`, first row is the "Invalid Flow" (404) run from 06:00 UTC. Verdict: the `requestId` filter is still ignored (docs right).

### 8. Earlier today (before the afternoon)
Quickstart page re-check, Get a OneAPI flow for a missing slug (404) and the flow list: see the morning entries in [TASKS.md](TASKS.md).
