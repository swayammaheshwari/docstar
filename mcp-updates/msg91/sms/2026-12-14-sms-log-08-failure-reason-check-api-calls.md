# SMS: SMS-LOG-08 check (failure reasons in SMS logs), API calls, 14 Dec 2026

Environment: dev (`https://test.msg91.com`), msg9-test connector, signed-in user token (not copied). Read-only. Run by Claude for Rashi at about 10:58 IST. Task log: [TASKS.md](TASKS.md).

**Bug:** SMS-LOG-08 (QA canvas, 9 Dec): the chat couldn't answer "why did it fail" because the log rows had only status, time and number. Backend write-up: SMS-B11 in [2026-12-09-sms-fixes-backend.md](2026-12-09-sms-fixes-backend.md).

**Result: our side fixed, MSG91 side still open.** The logs API returns `failureReason` and `statusCode` when asked, and the Reports quickstart now tells agents to request them and to group failures with analytics. But 9 of the 10 failed SMS on 11 Dec have no reason stored (`failureReason: null`, `statusCode: 116`), and analytics groups those 9 as error code `-`, description "Failed". Only 1 has a real reason ("Call Barred", error 151).

## Crashed APIs

None.

## Calls

### 1. Failed SMS logs with failure reason, 11 Dec
`GET https://test.msg91.com/api/v5/report/logs/sms?startDate=2026-12-11&endDate=2026-12-11&status=failed&fields=requestDate,status,failureReason,statusCode&isMcpRequest=true`

Response: **200**, `metadata.total` 10
```json
[{"requestDate":"2026-12-11 10:24:30","status":"Failed","failureReason":"Call Barred","statusCode":2},
 {"requestDate":"2026-12-11 10:24:30","status":"Failed","failureReason":null,"statusCode":116}]
```
(the other 8 rows are the same as the second one)
Verdict: partly. The column works; 9 of 10 rows have no reason.

### 2. Failed SMS grouped by error, 11 Dec
`GET https://test.msg91.com/api/v5/report/analytics/sms?startDate=2026-12-11&endDate=2026-12-11&status=failed&groupBy=errorCode,errorDescription&isMcpRequest=true`

Response: **200** (trimmed; pagination token and job ids left out)
```json
[{"errorCode":"-","errorDescription":"Failed","failed":9},
 {"errorCode":"151","errorDescription":"Call Barred","failed":1},
 {"errorCode":"25","errorDescription":"Pending","failed":1}]
```
`total.failed` 11.
Verdict: partly. Grouping works, but 9 failures have no code. Also, analytics counts 11 failed while the logs list 10; the extra one has description "Pending".
