# Reports: REP-LOG-15 re-test (log time zones), API calls, 12 Dec 2026

Environment: dev (`https://test.msg91.com`), through the msg9-test connector (MSG91 dev MCP), signed-in user token (not copied). Run by Claude for Rashi at about 19:14 IST (13:44 UTC). Read-only: nothing was sent, changed or charged. Only the time columns and `status` were requested, so no phone numbers or ids came back. Task log: [TASKS.md](TASKS.md).

**Bug under test:** REP-LOG-15 (P2, QA canvas "Report - BUGS of MCP", 9 Dec): OTP and SMS logs show a delivery time about 5h30 away from the request time. Earlier analysis: [SMS-B10](../sms/2026-12-09-sms-fixes-backend.md).

**Result: still open (fail).** It is a different bug in each log:

| Log | `requestDate` | `sentDateTime` | `deliveryTime` |
| --- | --- | --- | --- |
| SMS | correct | correct | **5h30 behind** (UTC labelled as the asked zone) on Delivered rows and one Failed row; 9 Failed rows show `deliveryTime` equal to `sentDateTime` |
| OTP | correct | **11h ahead** | **5h30 ahead** (the date rolls over to the next day late in the evening) |

The OTP log shows times that had not happened yet when the call was made: a row sent at 15:27 IST on 12 Dec shows `sentDateTime` 2026-12-13 02:27:30 and `deliveryTime` 20:58:34, while the call ran at 19:14 IST. With `timeZone=+00:00` every column moves by the same 5h30, so the wrong offsets are in the stored values, not in the `timeZone` conversion.

## Crashed APIs

None. No 5xx, empty body or timeout.

## Calls

### 1. SMS logs, 10 to 12 Dec, default time zone (+05:30)
`GET https://test.msg91.com/api/v5/report/logs/sms`
Query: `startDate=2026-12-10&endDate=2026-12-12&fields=requestDate,sentDateTime,deliveryDate,deliveryTime,status&orderBy=requestDate&orderType=DESC&isMcpRequest=true`
Headers: `Authorization: Bearer <token>`

Response: **200**, `metadata.total` 28 (8 of 28 rows shown)
```json
{"data":[
 {"requestDate":"2026-12-12 13:24:14","sentDateTime":"2026-12-12 13:24:29","deliveryDate":"2026-12-12","deliveryTime":"07:54:22","status":"Delivered"},
 {"requestDate":"2026-12-12 13:24:14","sentDateTime":"2026-12-12 13:24:22","deliveryDate":"2026-12-12","deliveryTime":"07:54:20","status":"Delivered"},
 {"requestDate":"2026-12-11 10:24:30","sentDateTime":"2026-12-11 10:25:38","deliveryDate":"2026-12-11","deliveryTime":"04:55:34","status":"Failed"},
 {"requestDate":"2026-12-11 10:24:30","sentDateTime":"2026-12-11 10:25:31","deliveryDate":"2026-12-11","deliveryTime":"04:55:28","status":"Delivered"},
 {"requestDate":"2026-12-11 10:24:30","sentDateTime":"2026-12-11 10:25:32","deliveryDate":"2026-12-11","deliveryTime":"10:25:32","status":"Failed"},
 {"requestDate":"2026-12-11 10:24:30","sentDateTime":"2026-12-11 10:24:44","deliveryDate":"2026-12-11","deliveryTime":"10:24:44","status":"Failed"},
 {"requestDate":"2026-12-10 16:22:34","sentDateTime":"2026-12-10 16:22:34","deliveryDate":"2026-12-10","deliveryTime":"10:52:37","status":"Delivered"},
 {"requestDate":"2026-12-10 10:00:00","sentDateTime":"2026-12-10 10:00:09","deliveryDate":"2026-12-10","deliveryTime":"04:30:06","status":"Delivered"}],
 "metadata":{"total":28}}
```
The other 20 rows follow the same pattern: 7 Delivered rows with `deliveryTime` 5h30 behind, 7 Failed rows whose `deliveryTime` equals `sentDateTime`, and 6 Pending or Auto Failed rows with no times.

Verdict: **fail, REP-LOG-15 still present for SMS.** All 11 Delivered rows, and one Failed row, have `deliveryTime` 5h30 behind `sentDateTime` (07:54:22 for a message sent at 13:24:29). The other 9 Failed rows have `deliveryTime` exactly equal to `sentDateTime` (probably messages that failed before an operator report came back), so the same column holds two time zones. Even after adding 5h30, the two 12 Dec rows show delivery 2 to 7 seconds before `sentDateTime` (13:24:22 against 13:24:29).

### 2. OTP logs, 10 to 12 Dec, default time zone (+05:30)
`GET https://test.msg91.com/api/v5/report/logs/otp`
Query: `startDate=2026-12-10&endDate=2026-12-12&fields=requestDate,sentDateTime,deliveryDate,deliveryTime,status&orderBy=requestDate&orderType=DESC&isMcpRequest=true`
Headers: `Authorization: Bearer <token>`

Response: **200**, `metadata.total` 15 (6 of 15 rows shown)
```json
{"data":[
 {"requestDate":"2026-12-12 15:27:30","sentDateTime":"2026-12-13 02:27:30","deliveryDate":"2026-12-12","deliveryTime":"20:58:34","status":"Delivered"},
 {"requestDate":"2026-12-11 14:38:25","sentDateTime":"2026-12-12 01:38:24","deliveryDate":"2026-12-11","deliveryTime":"20:08:27","status":"Delivered"},
 {"requestDate":"2026-12-11 14:29:06","sentDateTime":"2026-12-12 01:29:05","deliveryDate":null,"deliveryTime":null,"status":"Pending"},
 {"requestDate":"2026-12-11 11:48:36","sentDateTime":"2026-12-11 22:48:36","deliveryDate":"2026-12-11","deliveryTime":"17:18:43","status":"Failed"},
 {"requestDate":"2026-12-10 20:30:18","sentDateTime":"2026-12-11 07:30:18","deliveryDate":"2026-12-11","deliveryTime":"02:00:22","status":"Delivered"},
 {"requestDate":"2026-12-10 11:07:18","sentDateTime":"2026-12-10 22:07:18","deliveryDate":"2026-12-10","deliveryTime":"16:37:23","status":"Delivered"}],
 "metadata":{"total":15}}
```
The other 9 rows follow the same pattern.

Verdict: **fail, REP-LOG-15 still present for OTP, and worse than the canvas says.** On all 15 rows `sentDateTime` is 11h after `requestDate`, and on every row with a delivery time `deliveryTime` is 5h30 plus a few seconds after it (one row 5h36). The first row's sent and delivery times (13 Dec 02:27, 12 Dec 20:58) were later than the time of the call (12 Dec 19:14 IST), so they can't be right. For the 20:30 request on 10 Dec, the delivery date rolls over to 11 Dec.

### 3. SMS logs, 12 Dec, `timeZone=+00:00`
`GET https://test.msg91.com/api/v5/report/logs/sms`
Query: `startDate=2026-12-12&endDate=2026-12-12&timeZone=+00:00&fields=requestDate,sentDateTime,deliveryDate,deliveryTime,status&orderBy=requestDate&orderType=DESC&isMcpRequest=true`
Headers: `Authorization: Bearer <token>`

Response: **200**, `metadata.total` 7 (the 2 rows with a delivery time shown)
```json
{"data":[
 {"requestDate":"2026-12-12 07:54:14","sentDateTime":"2026-12-12 07:54:29","deliveryDate":"2026-12-12","deliveryTime":"02:24:22","status":"Delivered"},
 {"requestDate":"2026-12-12 07:54:14","sentDateTime":"2026-12-12 07:54:22","deliveryDate":"2026-12-12","deliveryTime":"02:24:20","status":"Delivered"}],
 "metadata":{"total":7}}
```
The other 5 rows are Pending or Auto Failed with no sent or delivery time.

Verdict: **fail.** `timeZone` moves all three columns back by 5h30, so `deliveryTime` stays 5h30 behind (02:24:22 UTC for a message sent at 07:54:29 UTC). The delivery time is stored in UTC but read as if it were IST.

### 4. OTP logs, 11 to 12 Dec, `timeZone=+00:00`
`GET https://test.msg91.com/api/v5/report/logs/otp`
Query: `startDate=2026-12-11&endDate=2026-12-12&timeZone=+00:00&fields=requestDate,sentDateTime,deliveryDate,deliveryTime,status&orderBy=requestDate&orderType=DESC&isMcpRequest=true`
Headers: `Authorization: Bearer <token>`

Response: **200**, `metadata.total` 8 (3 of 8 rows shown)
```json
{"data":[
 {"requestDate":"2026-12-12 09:57:30","sentDateTime":"2026-12-12 20:57:30","deliveryDate":"2026-12-12","deliveryTime":"15:28:34","status":"Delivered"},
 {"requestDate":"2026-12-11 09:08:25","sentDateTime":"2026-12-11 20:08:24","deliveryDate":"2026-12-11","deliveryTime":"14:38:27","status":"Delivered"},
 {"requestDate":"2026-12-11 06:18:36","sentDateTime":"2026-12-11 17:18:36","deliveryDate":"2026-12-11","deliveryTime":"11:48:43","status":"Failed"}],
 "metadata":{"total":8}}
```
Verdict: **fail.** All three columns move back by the same 5h30, so the 11h and 5h30 gaps stay. The first row's sent time (20:57:30 UTC) and delivery time (15:28:34 UTC) are still after the time of the call (13:44 UTC).

## Not run

- Sending a fresh SMS or OTP to time one end to end: it sends a real message and needs a recipient and a yes. The logs above already show the bug.
- Voice logs (the 9 Dec Voice finding with the same 5h30 gap): REP-LOG-15 names only OTP and SMS.
