# Subscription: read-only test report, 2026-12-10

Scope: all 10 GET endpoints, via the msg91_dev connector. No write endpoint was run (they move money). Calls are in `2026-12-10-subscription-api-calls.md`.

**Result: 7 of 10 passed, 3 differ from the docs.**

## Where the docs and the API disagree

1. **Country-wise prices needs `currency`.** The docs mark `currency` optional. The API returns 422 "currency field is required". Fix the docs (mark it required) or the API.
2. **Extra unit price returns 403 for a normal key.** `authAdminUser: You are not authorized.` The docs describe it as a user endpoint. Confirm whether it is admin only. If so, say it in the docs; if not, fix the API.
3. **Export payment logs does not return a CSV.** The docs say it downloads a CSV. The API returns JSON saying the file will be sent by email. Update the docs response.
4. **Credit balance returns a list.** The docs show one object in `data`. The API returns an array of records (7 for `service_id=8`), including inactive ones (`is_active: 0`). The docs say "your active plan".
5. **List plans is huge and unfiltered.** The docs tell the caller to filter on their side, but the response is about 619,000 characters. An agent cannot read it. Add `microservice_id` and `currency` filters, or paging.
6. **Payment logs shape.** The response is a Laravel pager with `_id`, `links` and `first_page_url` pointing at `http://stagesubscription.msg91.com/...`, an internal staging host. The docs show a different shape (`id`, no `links`). The `with` value is not named in the docs; `companyPlan` changed nothing.
7. **Every query param is `required: false`**, even ones the call cannot work without (`plan_id` and `plan_amount` for the charge preview, `company_plan_id` for past usage). Mark the needed ones required.
8. **Past months usage** returned `data: []` for a plan from this month. The docs only show a month-keyed object; add the empty case.
9. **Numbers as strings.** `pagination.per_page` is the string "5" when sent as a query, an integer otherwise.

## Worked as documented
Compare plans, List subscribed plans, Payment logs (data), Preview plan charge (also returns a full form config that the docs do not mention).

## Quickstart rules suggested (for review, not yet in QUICKSTART.md)
- Never call List plans without a plan to filter afterwards; use Compare plans with `microservice_id`.
- Always send `currency` to Country-wise prices.
- Treat the CSV export as an email trigger.
- Use `per_page` on every list call.
