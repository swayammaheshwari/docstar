# Campaign: one sign-in, two companies (10 Dec)

Checked by Claude for Rashi at about 12:30 and again at 15:17 IST through the msg9-test connector. Read-only. Every call sent `Authorization: Bearer <token>`. Redacted: emails, request ids.

## Result

The same sign-in gets **company A** from the Campaign service (`/api/v5/campaign/api/...`) and **company B** from the OneAPI service (`/api/v5/oneapi/api/...`). A OneAPI flow returns 404 on the Campaign address.

Correction: at 12:30 this was reported in chat as "another company's data". At 15:17 it looked like an internal test account instead (the QA testing team's `qa-*` campaigns and internal MSG91 flows), so not a customer data leak as far as we can see. Only MSG91 can say whose account A is. The 10 Dec Campaign re-test (`2026-12-10-campaign-retest-report.md`) ran against company A; its two "QA Retest" campaigns are archived there.

See also the 11 Dec count check, which explains the 4,717 / 4,148 / 4,147 numbers: [2026-12-11-campaign-count-check.md](2026-12-11-campaign-count-check.md).

## Calls (15:17 round)

1. `GET /api/v5/campaign/api/campaigns?itemsPerPage=1&getAll=true` → **200**, `totalEntityCount` 4,720; first item `QA Email Chn`, made by the testing team on 8 Dec.
2. `GET /api/v5/oneapi/api/campaigns?itemsPerPage=1&getAll=true` → **200**, `totalEntityCount` 167; first item `hedwig push test`.
3. `GET /api/v5/campaign/api/campaigns/testing-hedwig-oneapi-8-dec` → **404** `{"errors":"Not Found"}`.
4. `GET /api/v5/campaign/api/companyLogs?itemsPerPage=1` → **200**, 646 runs, first run `company_id` <company-A> (`subscription_insufficient_balance`).
5. `GET /api/v5/campaign/api/campaigns?itemsPerPage=3&getArchived=true&name=qa retest` → **200**, 2 campaigns: `QA Retest Bogus 10 Dec`, `QA Retest Flow 10 Dec`.

The OneAPI run list (`GET /api/v5/oneapi/api/companyLogs`) returned `company_id` <company-B> the same day (see `../one-api/2026-12-10-one-api-canvas-recheck.md`, call 6).

## Calls (12:30 round)

1. `GET /api/v5/campaign/api/campaigns?itemsPerPage=2&name=testing hedwig` → **200**, 0 campaigns.
2. `GET /api/v5/campaign/api/testing-hedwig-oneapi-8-dec/campaignLogs?itemsPerPage=1` → **404** `{"errors":"Invalid Campaign"}`.
3. `GET /api/v5/oneapi/api/testing-hedwig-oneapi-8-dec/campaignLogs?itemsPerPage=1` → **200**, 5 runs.
4. `GET /api/v5/oneapi/api/campaigns?itemsPerPage=2` → **200**, 132 flows.
5. `GET /api/v5/campaign/api/campaigns?itemsPerPage=2&getAll=true` → **200**, 4,720 campaigns.
