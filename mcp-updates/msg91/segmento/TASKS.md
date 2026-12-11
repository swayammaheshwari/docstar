# Segmento: task log

Provider: MSG91. Owner: Rashi. Newest date first. Rules: [memory/log-every-task-under-its-module.md](../../../memory/log-every-task-under-its-module.md).

## 2026-12-11

- **Check the 8 reported missing Segmento endpoints** (Done, Claude for Rashi): 6 exist and were run (create phonebook via Subscription, edit phonebook, column masking and visibility, token create/list via OTP tokens, plan name via Subscription `companyPlans`); CSV import is documented but needs a file upload, which the MCP cannot send; tokens have no delete. Found a P1: the edit-phonebook response leaks the account authkey. Created phonebook 3983 "Testing Hedwig L2" (freesegmento, ₹1.26). Files: [test report](2026-12-11-segmento-endpoint-gaps-test-report.md), [API calls](2026-12-11-segmento-api-calls.md)
  - Open: report the authkey leak and the other bugs to the Segmento team (no bug channel saved yet in `service-channels.json`).
  - Open: masking (`is_secured`) not verified; needs a sign-in with the Secure Data Add/Update permission.
  - Open: decide whether to archive test phonebook 3983 or turn off its auto-renewal before 1 Jan 2027.

## 2026-12-10

- **Restore the legacy `/api` endpoints to the docs** (Done, Claude for Yogesh): segmento PR #1052 merged to `staging`; the sync put all 49 into `msg91_segmento_testing`, now 103 (54 `/v1` + 49 legacy): phonebooks and fields (21), automations (10), reference data (11), contacts import (3), segments restore/export (2), halt launches (2). Their slugs end in `-1` because DocStar remembers the pages deleted on 27 Nov.
  - Open: prod `msg91_segmento` gets them only after `staging` is merged into `production`.
- **Check create and update phonebook** (Done, Claude for Yogesh): there is no create-phonebook API (the route is commented out in `routes/api.php`); a phonebook is created only through Subscription > Plans > Subscribe to a plan (`phonebook_data`). Update exists (`PATCH /api/phonebooks/{phonebook}`) and is now documented.
- **Add the Segmento overview page** (Done, Claude for Swayam): [OVERVIEW.md](OVERVIEW.md) with the servers, docs links, quickstart page, test status and what is left to test.
- **Add the Segmento (existing page, published) page to the msg91 quickstart collection** (Done, Claude for Swayam): one-line page linking the dev API docs, published in collection `NPEwf_8joJVu` (org 83451). Files: [quickstart collection log](../general/2026-12-10-quickstart-collection.md)
