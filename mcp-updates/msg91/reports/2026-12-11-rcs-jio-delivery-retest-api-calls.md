# Reports: API calls, 2026-12-11 (RCS Jio delivery fresh-send re-test)

Through the `msg9-test` connector (MSG91 dev). Auth header `{"Authorization": "Bearer"}`. Part of the RCS re-test: [../rcs/2026-12-11-rcs-jio-delivery-retest.md](../rcs/2026-12-11-rcs-jio-delivery-retest.md). Redacted: company id, phone numbers, request ids (`<request-id-N>`, the same numbering as the RCS calls file); analytics `metadata` (job, dataset, table ids, pagination token) left out.

## Crashed APIs

None.

## Before the sends

### 1. Today's RCS logs
`GET https://test.msg91.com/api/v5/report/logs/rcs`
Query: `startDate=2026-12-11&endDate=2026-12-11&timeZone=+05:30&isMcpRequest=true&fields=submittedAt,status,clientName,projectId,customerNumber,templateName,requestId,failureReason,direction&orderBy=submittedAt&orderType=DESC`

Response: **200**
```json
{"data":[{"submittedAt":"2026-12-11 12:41:03","status":"failed","clientName":"Promo_promo","projectId":"90ef7ac8-19ef-4456-86a2-659c7a33f4e3","customerNumber":"<phone>","templateName":null,"requestId":"<request-id>","failureReason":"Unreachable number","direction":"outbound"}],"metadata":{"total":1}}
```
Verdict: pass. No sends on the two agents today yet.

### 2. RCS analytics by date, 5 to 11 Dec
`GET https://test.msg91.com/api/v5/report/analytics/rcs`
Query: `startDate=2026-12-05&endDate=2026-12-11&timeZone=+05:30&isMcpRequest=true&groupBy=date`

Response: **200** (`metadata` left out, per-day rows trimmed to the main counts)
```json
{"data":[{"date":"2026-12-05","total":16,"delivered":0,"failed":16},{"date":"2026-12-07","total":13,"delivered":2,"failed":11},{"date":"2026-12-08","total":6,"delivered":1,"failed":5},{"date":"2026-12-09","total":8,"delivered":0,"failed":8},{"date":"2026-12-10","total":13,"delivered":9,"failed":4},{"date":"2026-12-11","total":1,"delivered":0,"failed":1}],"total":{"total":57,"submitted":57,"sent":12,"delivered":12,"read":12,"failed":45,"clicked":3,"avgDeliveryTime":0.298}}
```
Verdict: pass.

### 3. RCS logs for `Trans_testrscfirstsanity`, 5 to 11 Dec
`GET https://test.msg91.com/api/v5/report/logs/rcs`
Query: `startDate=2026-12-05&endDate=2026-12-11&timeZone=+05:30&isMcpRequest=true&clientName=Trans_testrscfirstsanity&fields=submittedAt,status,clientName,customerNumber,templateName,requestId,failureReason&orderBy=submittedAt&orderType=DESC`

Response: **200**, 23 rows, all `failed`. Grouped (rows not copied because they hold phone numbers):

| failureReason | rows |
|---|---|
| Unauthorized: The request requires user authentication. | 21 |
| Message type not supported. | 2 |

First row:
```json
{"submittedAt":"2026-12-10 14:52:42","status":"failed","clientName":"Trans_testrscfirstsanity","customerNumber":"<phone>","templateName":"testing_hedwig_r_carousel","requestId":"<request-id>","failureReason":"Unauthorized: The request requires user authentication."}
```
Verdict: bug present on every day from 5 Dec (including 8 Dec, before the QA run).

### 4. RCS logs for `iPromo_NewChange`, 5 to 11 Dec
`GET https://test.msg91.com/api/v5/report/logs/rcs`
Query: same as call 3 with `clientName=iPromo_NewChange`

Response: **200**, 2 rows
```json
{"data":[{"submittedAt":"2026-12-09 12:17:03","status":"failed","clientName":"iPromo_NewChange","customerNumber":"<phone>","templateName":null,"requestId":"<request-id>","failureReason":"Failed to fetch token from jio parent."},{"submittedAt":"2026-12-08 13:34:25","status":"failed","clientName":"iPromo_NewChange","customerNumber":"<phone>","templateName":"promo_generic_text_cta","requestId":"<request-id>","failureReason":"Failed to fetch token from jio parent."}],"metadata":{"total":2}}
```
Verdict: bug present (also on 8 Dec).

### 5. RCS analytics with the msg91testwhatsapp company id (company check)
`GET https://test.msg91.com/api/v5/report/analytics/rcs`
Query: as call 2 plus `companyId=<company-id>`

Response: **200**, same numbers as call 2.
Verdict: pass. The API accepts only the caller's own company, so the token is in msg91testwhatsapp.

## After the sends (about 75 s later)

### 6. RCS logs for the three new request ids
`GET https://test.msg91.com/api/v5/report/logs/rcs`
Query: `startDate=2026-12-11&endDate=2026-12-11&timeZone=+05:30&isMcpRequest=true&rcsReqIds=<request-id-1>,<request-id-2>,<request-id-3>&fields=submittedAt,status,clientName,customerNumber,templateName,content,requestId,failureReason,deliveryTime&orderBy=submittedAt&orderType=ASC`

Response: **200**
```json
{"data":[{"submittedAt":"2026-12-11 16:50:46","status":"failed","clientName":"Trans_testrscfirstsanity","customerNumber":"<phone>","templateName":"order_update","content":{"name":"Rahul","order_id":"4521"},"requestId":"<request-id-1>","failureReason":"Unauthorized: The request requires user authentication.","deliveryTime":null},{"submittedAt":"2026-12-11 16:50:48","status":"failed","clientName":"Trans_testrscfirstsanity","customerNumber":"<phone>","templateName":"order_update","content":{"name":"Priya","order_id":"102"},"requestId":"<request-id-2>","failureReason":"Unauthorized: The request requires user authentication.","deliveryTime":null},{"submittedAt":"2026-12-11 16:50:48","status":"failed","clientName":"Trans_testrscfirstsanity","customerNumber":"<phone>","templateName":"order_update","content":{"name":"Aman","order_id":"103"},"requestId":"<request-id-2>","failureReason":"Unauthorized: The request requires user authentication.","deliveryTime":null},{"submittedAt":"2026-12-11 16:50:48","status":"failed","clientName":"Trans_testrscfirstsanity","customerNumber":"<phone>","templateName":"order_update","content":{"name":"Rahul","order_id":"101"},"requestId":"<request-id-2>","failureReason":"Unauthorized: The request requires user authentication.","deliveryTime":null},{"submittedAt":"2026-12-11 16:50:50","status":"failed","clientName":"iPromo_NewChange","customerNumber":"<phone>","templateName":null,"content":null,"requestId":"<request-id-3>","failureReason":"Failed to fetch token from jio parent.","deliveryTime":null}],"metadata":{"total":5}}
```
Verdict: all 5 messages failed. Bug reproduced for RCS-SNT-01, RCS-SNT-04 and RCS-SNR-01.

### 7. Today's RCS logs (step 8)
`GET https://test.msg91.com/api/v5/report/logs/rcs`
Query: `startDate=2026-12-11&endDate=2026-12-11&timeZone=+05:30&isMcpRequest=true&fields=submittedAt,status,clientName,customerNumber,requestId,failureReason&orderBy=submittedAt&orderType=DESC`

Response: **200**, 6 rows, all `failed`: the 5 from call 6 and the `Promo_promo` row from call 1.
Verdict: pass.

### 8. RCS analytics by date, 5 to 11 Dec (step 8)
`GET https://test.msg91.com/api/v5/report/analytics/rcs`
Query: as call 2

Response: **200** (`metadata` left out)
```json
{"data":[{"date":"2026-12-05","total":16,"delivered":0,"failed":16},{"date":"2026-12-07","total":13,"delivered":2,"failed":11},{"date":"2026-12-08","total":6,"delivered":1,"failed":5},{"date":"2026-12-09","total":8,"delivered":0,"failed":8},{"date":"2026-12-10","total":13,"delivered":9,"failed":4},{"date":"2026-12-11","total":6,"delivered":0,"failed":6}],"total":{"total":62,"submitted":62,"sent":12,"delivered":12,"read":12,"failed":50,"clicked":3,"avgDeliveryTime":0.274}}
```
Verdict: pass; matches the logs (6 sent today, 0 delivered).
