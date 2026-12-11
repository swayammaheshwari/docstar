# RCS: API calls, 2026-12-11 (Jio delivery re-check)

Through the `msg9-test` connector (MSG91 dev, `https://test.msg91.com`). Auth header `{"Authorization": "Bearer"}`, token filled in by the connector. Report: [2026-12-11-rcs-jio-delivery-recheck.md](2026-12-11-rcs-jio-delivery-recheck.md). Log and analytics calls are in [../reports/2026-12-11-rcs-jio-delivery-recheck-api-calls.md](../reports/2026-12-11-rcs-jio-delivery-recheck-api-calls.md).

## Crashed APIs

None.

## Calls

### 1. List the company's non-disabled agents
`GET https://test.msg91.com/api/v5/rcs/check-rcs-integration/`
Headers: `Authorization: Bearer <token>`

Response: **200** (trimmed: 17 agents, the 3 that matter shown)
```json
{"status":"success","hasError":false,"data":[{"integrated_name":"Promo_promo","project_id":"90ef7ac8-19ef-4456-86a2-659c7a33f4e3","status":"integrated"},{"integrated_name":"iPromo_NewChange","project_id":"233213wdqweq4134","status":"integrated"},{"integrated_name":"Trans_testrscfirstsanity","project_id":"21211212","status":"integrated"}],"errors":null}
```
Verdict: pass, but both failing agents are listed as `integrated`, with no sign that their credentials are broken.

## Not run yet

- **Fresh send on `Trans_testrscfirstsanity` and `iPromo_NewChange`** (`POST /api/v5/rcs/send-rcs-message/bulk/`, `function_name: text_message`): sends a real RCS message, waiting for approval.

### 2. List the company's non-disabled agents (re-check at 16:31 IST)
`GET https://test.msg91.com/api/v5/rcs/check-rcs-integration/`

Response: **200**, unchanged: `Trans_testrscfirstsanity`, `iPromo_NewChange` and `Promo_promo` all `integrated`.
Verdict: no change.
