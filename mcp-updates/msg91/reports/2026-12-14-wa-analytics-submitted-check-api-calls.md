# Reports: WhatsApp analytics "submitted" vs total, API calls, 14 Dec 2026

Environment: dev (`https://test.msg91.com`), msg9-test connector, signed-in user token (not copied). Read-only. Run by Claude for Rashi at about 11:17 IST. Task log: [TASKS.md](TASKS.md).

**Bug:** QA canvas, 9 Dec (P2): WhatsApp analytics for 8 Dec show 743 total but 2,225 "submitted". Listed as open with MSG91 on 10 Dec.

**Result: still present (MSG91 side).** 8 Dec still returns `total` 743 and `submitted` 2,225. The final statuses add up to the total (sent 175 + failed 39 + hold 528 = 742 = `totalCount`; `total` is 743, off by one), but `submitted` is about 3 times the total, so it can't be a count of messages. It looks like it counts submit events (retries or status updates) rather than messages; MSG91 to confirm. 13 Dec has only 1 message and all counts are 1, so a quiet day doesn't show the bug.

## Crashed APIs

None.

## Calls

### 1. WhatsApp analytics, 8 Dec
`GET https://test.msg91.com/api/v5/report/analytics/wa?startDate=2026-12-08&endDate=2026-12-08&groupBy=date&isMcpRequest=true`

Response: **200** (trimmed; pagination token and job ids left out)
```json
{"date":"2026-12-08","total":743,"totalCount":742,"submitted":2225,"sent":175,"delivered":157,"read":145,"failed":39,"hold":528,"heldForQualityAssessment":1,"userInitiated":76,"authentication":3,"authenticationInternational":7,"utility":26,"marketing":0}
```
Verdict: **fail.** `submitted` (2,225) is larger than `total` (743); `total` and `totalCount` also differ by 1.

### 2. WhatsApp analytics, 13 Dec
`GET https://test.msg91.com/api/v5/report/analytics/wa?startDate=2026-12-13&endDate=2026-12-13&groupBy=date&isMcpRequest=true`

Response: **200** (trimmed)
```json
{"date":"2026-12-13","total":1,"totalCount":1,"submitted":1,"sent":1,"delivered":1,"read":1,"failed":0,"hold":0}
```
Verdict: info. Consistent, but only 1 message.
