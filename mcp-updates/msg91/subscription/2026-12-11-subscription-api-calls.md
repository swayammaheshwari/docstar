# Subscription: API calls, 2026-12-11 (Segmento phonebook plan and create)

Tested by Claude for Rashi through the `msg9-test` connector (MSG91 dev). Base URL `https://test.msg91.com/api/v5/subscriptions`. Auth header `{"Authorization": "Bearer"}`, token filled in by the connector. Part of the Segmento endpoint-gap check: [../segmento/2026-12-11-segmento-endpoint-gaps-test-report.md](../segmento/2026-12-11-segmento-endpoint-gaps-test-report.md).

Redacted: company id, company plan ids, company name, company email.

## Crashed APIs

None.

## Calls

### 1. Plan name of phonebook 864 (Segmento item 8)
`GET https://test.msg91.com/api/v5/subscriptions/companyPlans?ms_id=2&search=864`
Headers: `Authorization: Bearer <token>`

Response: **200** (trimmed to the fields that matter, 3 plans)
```json
{"data":[
 {"id":"<company-plan-id>","is_active":1,"renewal_date":"2026-11-01 00:00:00","meta":{"phonebook_id":864,"phonebook_name":"msg91testwhatsapp"},"plan_amount":{"plan_type":{"name":"Monthly"},"plan":{"name":"Cruiser","slug":"cruiser","microservice":{"name":"Segmento"}}}},
 {"id":"<company-plan-id>","is_active":0,"renewal_date":"2026-12-01 00:00:00","meta":{"phonebook_id":864},"plan_amount":{"plan":{"name":"segmantation"}}},
 {"id":"<company-plan-id>","is_active":0,"renewal_date":"2026-11-01 00:00:00","meta":{"phonebook_id":864},"plan_amount":{"plan":{"name":"Supersonic"}}}
],"hasError":false}
```
Verdict: pass. The phonebook's plan name is `plan_amount.plan.name` of the active row: **Cruiser**.

### 2. Compare Segmento plans
`GET https://test.msg91.com/api/v5/subscriptions/plans/compare?microservice_id=2`
Headers: `Authorization: Bearer <token>`

Response: **200** (summary of 8 plans, INR monthly price)

| plan_id | name | INR / month |
|---|---|---|
| 625 | Turbo | 100 |
| 626 | Nitro | 500 |
| 627 | Supersonic | 200 |
| 842 | freesegmento | 2 |
| 843 | postpaidsegmento | 100 |
| 930 | FreeAll | 2 |
| 931 | UnlimtedAll | 200 |
| 1067 | segmantation | 10 |

Verdict: pass.

### 3. Preview plan charge for a new phonebook (Segmento item 1)
`GET https://test.msg91.com/api/v5/subscriptions/getProratedAmount?plan_id=842&plan_amount=2&curr_id=1&plan_type_id=1&createPhonebook=true&newPhonebookName=Testing Hedwig`
Headers: `Authorization: Bearer <token>`

Response: **200** (trimmed; the form config `new_plan_configurations` is left out except the subscribe body)
```json
{"data":{"currency":{"short_name":"INR"},"old_plan":[],"new_plan":{"total_amount":1.26,"renewal_date":"2027-01-01","proratedAmount":1.26,"interval":{"label":"11 Dec - 31 Dec (21 days)","days":21},"plan":"freesegmento","plan_type":"Monthly","microservice_id":2,"plan_services":[{"service":{"name":"Contacts"},"free_credits":10}]},"new_plan_configurations":{"submitButton":{"optionSource":{"apiEndpoint":"/plans/subscribe","apiMethod":"POST","apiBody":{"panel_user_id":"<company-id>","c_name":"<company-name>","plan_id":842,"plan_amount":2,"plan_type_id":1,"curr_id":1,"microservice":"Segmento","phonebook_data":{"meta":{"anonymous_expiry":7,"known_expiry":null},"name":"Testing Hedwig"}}}}}},"status":"success","hasError":false,"errors":[]}
```
Verdict: pass. ₹1.26 for 11 to 31 Dec, then ₹2 a month, 10 contacts.

### 4. Subscribe to a plan with a new phonebook: create phonebook (Segmento item 1)
`POST https://test.msg91.com/api/v5/subscriptions/plans/subscribe`
Headers: `Authorization: Bearer <token>`, `content-type: application/json`

Request (approved by Rashi; debits ₹1.26 from the wallet):
```json
{ "panel_user_id": "<company-id>", "c_name": "<company-name>", "plan_id": 842, "plan_amount": 2, "plan_type_id": 1, "curr_id": 1, "microservice": "Segmento", "phonebook_data": { "name": "Testing Hedwig", "meta": { "anonymous_expiry": 7, "known_expiry": null } } }
```
Response: **201** (trimmed: the company object is left out)
```json
{"data":{"old_company_plan_id":null,"company_id":"<company-id>","subscription_date":"2026-12-11T00:00:00.000000Z","renewal_date":"2027-01-01T00:00:00.000000Z","plan_amount_id":2925,"is_active":true,"meta":{"phonebook_name":"Testing Hedwig","phonebook_id":3983},"id":"<company-plan-id>","company_plan_services":[{"plan_service_id":1094,"free_credits":10,"remaining_free_credits":10,"is_active":1,"plan_service":{"plan_id":842,"service_credit":{"name":"freesegmento","service":{"name":"Contacts","microservice_id":2}}}}],"plan_amount":{"plan_id":842,"plan_amount":2,"plan_type_id":1,"currency":{"short_name":"INR"}},"applied_discounts":[]},"status":"success","hasError":false,"errors":[]}
```
Verdict: pass. Phonebook **3983 "Testing Hedwig"** was created (`data.meta.phonebook_id`). Docs mismatch: the docs only list a 200 response; the API answers 201.

### 5. Plan of the new phonebook 3983, after the rename
`GET https://test.msg91.com/api/v5/subscriptions/companyPlans?ms_id=2&search=3983&per_page=5`
Headers: `Authorization: Bearer <token>`

Response: **200** (trimmed)
```json
{"data":[{"id":"<company-plan-id>","is_active":1,"renewal_date":"2027-01-01 00:00:00","meta":{"phonebook_id":3983,"phonebook_name":"Testing Hedwig"},"plan_amount":{"plan":{"name":"freesegmento","microservice":{"name":"Segmento"}}}}],"hasError":false}
```
Verdict: mismatch. The plan is right (freesegmento, active), but `meta.phonebook_name` still says "Testing Hedwig" after the phonebook was renamed to "Testing Hedwig L2". The plan keeps the old name.

## Re-check at 11:15 IST: active plan name per phonebook

### 6. Active plan of phonebook 864
`GET https://test.msg91.com/api/v5/subscriptions/companyPlans?ms_id=2&search=864&is_active=1&per_page=5`
Headers: `Authorization: Bearer <token>`

Response: **200** (trimmed)
```json
{"data":[{"id":"<company-plan-id>","is_active":1,"meta":{"phonebook_id":864,"phonebook_name":"msg91testwhatsapp"},"plan_amount":{"plan_amount":50,"plan_type":{"name":"Monthly"},"plan":{"name":"Cruiser","slug":"cruiser","microservice":{"name":"Segmento"}}}}],"hasError":false}
```
Verdict: pass. With `is_active=1` there is exactly one row; the plan name is `data[0].plan_amount.plan.name` = **Cruiser** (₹50 monthly).

### 7. Active plan of phonebook 3983
`GET https://test.msg91.com/api/v5/subscriptions/companyPlans?ms_id=2&search=3983&is_active=1&per_page=5`
Headers: `Authorization: Bearer <token>`

Response: **200** (trimmed)
```json
{"data":[{"id":"<company-plan-id>","is_active":1,"meta":{"phonebook_id":3983,"phonebook_name":"Testing Hedwig"},"plan_amount":{"plan_amount":2,"plan_type":{"name":"Monthly"},"plan":{"name":"freesegmento","slug":"freesegmento","microservice":{"name":"Segmento"}}}}],"hasError":false}
```
Verdict: pass for the plan name (**freesegmento**). `meta.phonebook_name` is still the old name after the rename to "Testing Hedwig L2".
