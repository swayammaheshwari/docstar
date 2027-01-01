# Reports: canvas re-check (10 Dec)

Done by Claude for Rashi through the msg9-test connector (`call_any_read_api_of_msg91_dev`). Every call sent `Authorization: Bearer <token>` and `isMcpRequest=true`. Read-only: no export was created (it queues a real file and email). Redacted: phone numbers, company ids, pagination tokens.

## Crashed APIs

- `GET https://msg91-reports-dev.docstar.io/analytics/llms.txt` (docs, through the connector): Bad Gateway once on 10 Dec 12:46; worked on the next try.

## Status of the Batch 3 Reports lines on the canvas

| Line | Status |
|---|---|
| P0 REP-ANL-02: failures not grouped by reason | Fixed (works with `groupBy=errorCode,errorDescription`; quickstart rule 7) |
| P0 exports REP-EXP-01, 03, 04 | Fixed (Create ... Export endpoints documented, Get Exports works; quickstart rule 8) |
| P1 REP-LOG-01 / REP-LOG-02 | Fixed (sender id, delivery time and failure reason come back with `fields`; count from `metadata.total`; quickstart rule 9) |
| P1 REP-WHK-02: no webhook endpoint | Fixed (Webhooks module, 6 endpoints) |
| P2 timezone REP-LOG-15 | Dependent (MSG91): `requestDate` IST, `deliveryTime` UTC. Quickstart now tells the AI to add 5h30 |
| P2 WhatsApp numbers: total vs submitted | Dependent (MSG91): 9 Dec shows 2,542 total but 6,145 submitted |

## Quickstart page

The "reports" page of the quickstart collection was emptied by the 11:49 bulk update. Rashi pasted the Reports docs' own Quickstart (msg91-reports-dev, page "Quickstart") plus a docs link and the timezone rule, and published it at 13:09. Checked live: complete.

Note: this replaced the rules in [QUICKSTART.md](QUICKSTART.md) (Swayam's, from the 9 Dec tests: 3-day log ranges, date format, timezone and country differences, never show internal details, don't trust zeros). Those are not on the live page now.

## Calls

### 1. SMS failures grouped by reason
`GET https://test.msg91.com/api/v5/report/analytics/sms?startDate=2026-12-08&endDate=2026-12-10&status=failed&groupBy=errorCode,errorDescription`

Response: **200**
```json
{"data":[{"errorCode":"5304","errorDescription":"Template Id not found on DLT","failed":1},{"errorCode":"5312","errorDescription":"DLT Template variable exceeded max length ","failed":3}],"total":{"message":4,"failed":4}}
```
(other count fields left out). Verdict: pass.

### 2. SMS logs with fields
`GET https://test.msg91.com/api/v5/report/logs/sms?startDate=2026-12-08&endDate=2026-12-10&limit=5&fields=requestDate,status,senderId,deliveryDate,deliveryTime,failureReason,telNum,campaignName`

Response: **200**, 5 of 106 rows. Example: `{"requestDate":"2026-12-10 12:28:27","status":"Delivered","senderId":"msgind","deliveryDate":"2026-12-10","deliveryTime":"06:58:29","failureReason":null,"telNum":"<phone>"}`; a failed row has `failureReason` "Template Id not found on DLT". Verdict: pass for REP-LOG-01/02; timezone mismatch still present (12:28 IST vs 06:58 UTC).

### 3. Exports list
`GET https://test.msg91.com/api/v5/report/exports?resourceType=sms`

Response: **200**, list of exports (62 KB; trimmed). Verdict: pass.

### 4. WhatsApp analytics, 9 Dec
`GET https://test.msg91.com/api/v5/report/analytics/wa?startDate=2026-12-09&endDate=2026-12-09&timeZone=+05:30`

Response: **200** `{"total":2542,"sent":1260,"delivered":1147,"read":703,"submitted":6145,"failed":1094,...}`. Verdict: mismatch ("submitted" larger than total).

### 5. Docs read
Reports llms.txt, Analytics, Exports, Logs and Webhooks module listings, the Reports Quickstart page and the WhatsApp Analytics endpoint. Verdict: webhooks and exports documented.
