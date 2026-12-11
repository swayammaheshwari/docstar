# Numbers: dial plan pricing happy path (11 Dec 2026)

Run by Claude for Swayam on test.msg91.com through the msg91_dev connector. Read-only GETs; nothing was created, changed or sent. Closes the open item from the [10 Dec read test](2026-12-10-numbers-read-test.md): "verify dial plan pricing with a real plan or subscription id".

**Result: pass.** The endpoint works when given a real subscription id.

How the ids were found: `GET /api/v5/subscriptions/companyPlans?per_page=50&is_active=1` (1,024 active company plans). Plans of the Numbers service (microservice id 4): company plans 24369, 24367, 24366 (plan "NUMBERS SMS") and 24335 ("testprgplan").

| # | Call (`GET /api/v5/numbers/client-panel-dialplan/`) | Status | Response |
| --- | --- | --- | --- |
| 1 | `subscription_id=24369` | 200 | `success: true`, "Dialplan details", `dial_plan_id` 257, `dial_plan_name` "Dial Plan", `dial_plan_type` "public", `pricing` [4.7654] |
| 2 | `subscription_id=24367` | 200 | same dial plan 257 |
| 3 | `dial_plan_id=257` | 200 | same body |
| 4 | `dial_plan_id=257` and `subscription_id=24369` | 200 | same body (no conflict error) |
| 5 | `subscription_id=24335` (testprgplan) | 404 | `{"data":null,"errors":"dial plan not found","hasError":true,"status":"fail"}` |
| 6 | `dial_plan_id=3597` (a plan_amount id, wrong kind of id) | 404 | "dial plan not found" |

Earlier (10 Dec): `dial_plan_id` 1, 2, 3 gave 404, so real dial plan ids are not small numbers (257 here), and no param gives 400 "give either subscription id or dialplan id".

## Findings

1. **Different response shape on success and failure (P3).** Success is `{success, message, data}`; errors are `{data, errors, hasError, status}`. A caller has to check both shapes.
2. **`pricing` is a bare number in an array, no currency or unit (P3).** `[4.7654]`. It is unclear whether it is per message, per minute or per month, and in which currency.
3. **A plan without a dial plan answers 404 (info).** `testprgplan` (24335) returns "dial plan not found". Fine, but the AI should say "this plan has no dial plan" and not retry.
4. **Both ids accepted together (info).** The docs say "either", but sending both works and returns the same plan.

## Rule for the Numbers quickstart

Dial plan pricing needs a `subscription_id` (the company plan id from `GET /api/v5/subscriptions/companyPlans`, Numbers service) or a real `dial_plan_id` (for example 257). Small ids like 1 to 3 return 404; a plan with no dial plan returns 404 "dial plan not found". `pricing` has no unit: say so instead of guessing one. Added to `QUICKSTART.md` here; the published page was not changed (needs a yes).
