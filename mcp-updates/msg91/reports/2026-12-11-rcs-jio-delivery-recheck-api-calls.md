# Reports: API calls, 2026-12-11 (RCS Jio delivery re-check)

Through the `msg9-test` connector (MSG91 dev). Auth header `{"Authorization": "Bearer"}`. Part of the RCS re-check: [../rcs/2026-12-11-rcs-jio-delivery-recheck.md](../rcs/2026-12-11-rcs-jio-delivery-recheck.md). Redacted: company id, phone numbers; analytics `metadata` (job, dataset, table ids, pagination token) left out.

## Crashed APIs

None.

## Calls

### 1. RCS logs for `Trans_testrscfirstsanity`, 9 to 11 Dec
`GET https://test.msg91.com/api/v5/report/logs/rcs`
Query: `companyId=<company-id>&startDate=2026-12-09&endDate=2026-12-11&timeZone=+05:30&clientName=Trans_testrscfirstsanity&fields=submittedAt,status,clientName,projectId,failureReason,templateName,requestId,messageType,deliveryTime&isMcpRequest=true`

Response: **200** (trimmed: 9 rows, 7 left out; all 9 are `failed` with the same reason)
```json
{"data":[{"submittedAt":"2026-12-10 14:52:42","status":"failed","clientName":"Trans_testrscfirstsanity","projectId":"21211212","failureReason":"Unauthorized: The request requires user authentication.","templateName":"testing_hedwig_r_carousel","messageType":"template","deliveryTime":null},{"submittedAt":"2026-12-10 12:51:54","status":"failed","clientName":"Trans_testrscfirstsanity","projectId":"21211212","failureReason":"Unauthorized: The request requires user authentication.","templateName":null,"messageType":"rich_card","deliveryTime":null}],"metadata":{"total":9}}
```
Verdict: bug still present (last send 10 Dec 14:52 IST).

### 2. RCS logs for `iPromo_NewChange`, 9 to 11 Dec
`GET https://test.msg91.com/api/v5/report/logs/rcs`
Query: same as call 1 with `clientName=iPromo_NewChange`

Response: **200**
```json
{"data":[{"submittedAt":"2026-12-09 12:17:03","status":"failed","clientName":"iPromo_NewChange","projectId":"233213wdqweq4134","failureReason":"Failed to fetch token from jio parent.","templateName":null,"requestId":"57a884f2f39c11f1abff0affd0c3e4d9","messageType":"text_message","deliveryTime":null}],"metadata":{"total":1}}
```
Verdict: bug still present (only one send since 9 Dec).

### 3. RCS analytics by date, 5 to 11 Dec
`GET https://test.msg91.com/api/v5/report/analytics/rcs`
Query: `companyId=<company-id>&startDate=2026-12-05&endDate=2026-12-11&timeZone=+05:30&groupBy=date&isMcpRequest=true`

Response: **200** (`metadata` left out)
```json
{"data":[{"date":"2026-12-05","total":16,"sent":0,"delivered":0,"read":0,"failed":16},{"date":"2026-12-07","total":13,"sent":2,"delivered":2,"read":2,"failed":11},{"date":"2026-12-08","total":6,"sent":1,"delivered":1,"read":1,"failed":5},{"date":"2026-12-09","total":8,"sent":0,"delivered":0,"read":0,"failed":8},{"date":"2026-12-10","total":13,"sent":9,"delivered":9,"read":9,"failed":4}],"total":{"total":56,"submitted":56,"sent":12,"delivered":12,"read":12,"failed":44,"clicked":3,"avgDeliveryTime":0.304}}
```
Verdict: pass. 12 of 56 delivered in 7 days; no RCS sends at all on 11 Dec so far.

### 4. All RCS logs, 9 to 11 Dec (which agent delivers)
`GET https://test.msg91.com/api/v5/report/logs/rcs`
Query: `companyId=<company-id>&startDate=2026-12-09&endDate=2026-12-11&timeZone=+05:30&fields=submittedAt,status,clientName,failureReason,templateName,messageType,customerNumber&isMcpRequest=true`

Response: **200**, 21 rows. Grouped (rows not copied because they hold phone numbers):

| clientName | status | failureReason | rows |
|---|---|---|---|
| Promo_promo | read | Read by the user | 9 |
| Promo_promo | failed | Unreachable number | 2 |
| Trans_testrscfirstsanity | failed | Unauthorized: The request requires user authentication. | 9 |
| iPromo_NewChange | failed | Failed to fetch token from jio parent. | 1 |

Verdict: pass. Only the two agents in the bug fail on auth; `Promo_promo` delivers to the same test phone that read the messages.

## Re-check at 16:31 IST

### 5. All RCS logs, 9 to 11 Dec (again)
`GET https://test.msg91.com/api/v5/report/logs/rcs`
Query: `companyId=<company-id>&startDate=2026-12-09&endDate=2026-12-11&timeZone=+05:30&fields=submittedAt,status,clientName,projectId,failureReason,templateName,messageType,requestId,customerNumber&isMcpRequest=true`

Response: **200**, 22 rows (one more than at 12:40). Grouped:

| clientName | status | failureReason | rows |
|---|---|---|---|
| Promo_promo | read | Read by the user | 9 |
| Promo_promo | failed | Unreachable number | 3 |
| Trans_testrscfirstsanity | failed | Unauthorized: The request requires user authentication. | 9 |
| iPromo_NewChange | failed | Failed to fetch token from jio parent. | 1 |

The only new row is a `Promo_promo` rich card at 11 Dec 12:41 IST to another number, failed `Unreachable number`.
Verdict: no new sends on `Trans_testrscfirstsanity` or `iPromo_NewChange` since 10 Dec; their last results are still the auth failures.

### 6. RCS analytics by date, 5 to 11 Dec (again)
`GET https://test.msg91.com/api/v5/report/analytics/rcs`
Query: as call 3

Response: **200** (`metadata` left out)
```json
{"total":{"total":57,"delivered":12,"read":12,"failed":45},"data":[{"date":"2026-12-05","total":16,"delivered":0,"failed":16},{"date":"2026-12-07","total":13,"delivered":2,"failed":11},{"date":"2026-12-08","total":6,"delivered":1,"failed":5},{"date":"2026-12-09","total":8,"delivered":0,"failed":8},{"date":"2026-12-10","total":13,"delivered":9,"failed":4},{"date":"2026-12-11","total":1,"delivered":0,"failed":1}]}
```
Verdict: pass; matches the logs (one send today, failed).
