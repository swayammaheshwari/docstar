# Subscription: API calls (read-only round), 2026-12-10

Tested through the `msg91_dev` connector (collection `msg91_subscription_dev`). Base URL `https://test.msg91.com/api/v5/subscriptions`. Auth header `{"Authorization": "Bearer"}`, token filled in by the connector. Only GET endpoints were called. Ids, names, numbers and widget ids are redacted.

| # | Endpoint | Query sent | Result |
|---|----------|-----------|--------|
| 1 | GET /user/plans (List plans) | none | 200, but about 619,000 characters (all plans, all products). Too big for one tool result |
| 2 | GET /plans/compare (Compare plans) | `microservice_id=5` | 200, 5 WhatsApp plans with amounts, services, features |
| 3 | GET /companyPlans (List subscribed plans) | `per_page=5&page=1` | 200, 5 plans, `pagination.total` 1257, `per_page` returned as the string "5" |
| 4 | GET /companyPlanServices (Credit balance) | `service_id=8` | 200, a list of 7 records (docs say one object) |
| 5 | GET /paymentLogs (Payment logs) | `per_page=5&page=1&with=companyPlan` | 200, 5 logs, `total` 72194, no `company_plan` added |
| 6 | GET /paymentLogs/export (CSV export) | `date_from=2026-11-1&date_to=2026-11-30` | 200, body is JSON "You will receive an email with the exported file", not a CSV |
| 7 | GET /cpsHistory (Past months usage) | `company_plan_id=<id>&with=service` | 200, `data: []` (plan is new, no past month) |
| 8 | GET /getProratedAmount (Preview plan charge) | `plan_id=834&plan_amount=1&curr_id=1&plan_type_id=1` | 200, prorated charge 0.66, net 0.5 after 25% discount, plus a full form config |
| 9 | GET /fetchDialPlanInfo (Country-wise prices) | `dial_plan_id=157&service_id=8&ui_friendly=1&limit=3&offset=0` | 422 `currency` field is required |
| 10 | GET /getProratedServiceAmount (Extra unit price) | `service_id=11&microservice_id=7` | 403 `authAdminUser: You are not authorized.` |

## Sample responses (trimmed, redacted)

Call 8, 200:
```json
{"data":{"currency":{"short_name":"INR"},"new_plan":{"total_amount":0.5,"proratedAmount":0.66,"interval":{"label":"10 Dec - 31 Dec (22 days)","days":22},"plan":"postpaidWA","plan_type":"Monthly","admin_limit":10000,"postpaid_allowed":true},"new_plan_configurations":{"sections":["..."],"totalAmount":{"value":"₹ 0.67"},"netAmount":{"value":"₹ 0.5"},"submitButton":{"optionSource":{"apiEndpoint":"/plans/subscribe","apiBody":{"panel_user_id":"<redacted>","plan_id":834}}}}},"status":"success","hasError":false}
```

Call 9, 422:
```json
{"data":{},"errors":{"currency":["The currency field is required."]},"message":"The given data is invalid","hasError":true,"status":"fail"}
```

Call 10, 403:
```json
{"data":{},"errors":{"authAdminUser":"You are not authorized."},"message":"You are not authorized.","hasError":true,"status":"fail"}
```

Call 6, 200:
```json
{"data":["Payment logs exported successfully! You will receive an email with the exported file."],"status":"success","hasError":false,"errors":[]}
```
