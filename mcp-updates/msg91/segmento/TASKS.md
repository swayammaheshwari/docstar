# Segmento: task log

Provider: MSG91. Owner: Rashi. Newest date first. Rules: [memory/log-every-task-under-its-module.md](../../../memory/log-every-task-under-its-module.md).

## 2026-12-10

- **Restore the legacy `/api` endpoints to the docs** (Done, Claude for Yogesh): segmento PR #1052 merged to `staging`; the sync put all 49 into `msg91_segmento_testing`, now 103 (54 `/v1` + 49 legacy): phonebooks and fields (21), automations (10), reference data (11), contacts import (3), segments restore/export (2), halt launches (2). Their slugs end in `-1` because DocStar remembers the pages deleted on 27 Nov.
  - Open: prod `msg91_segmento` gets them only after `staging` is merged into `production`.
- **Check create and update phonebook** (Done, Claude for Yogesh): there is no create-phonebook API (the route is commented out in `routes/api.php`); a phonebook is created only through Subscription > Plans > Subscribe to a plan (`phonebook_data`). Update exists (`PATCH /api/phonebooks/{phonebook}`) and is now documented.
- **Add the Segmento overview page** (Done, Claude for Swayam): [OVERVIEW.md](OVERVIEW.md) with the servers, docs links, quickstart page, test status and what is left to test.
- **Add the Segmento (existing page, published) page to the msg91 quickstart collection** (Done, Claude for Swayam): one-line page linking the dev API docs, published in collection `NPEwf_8joJVu` (org 83451). Files: [quickstart collection log](../general/2026-12-10-quickstart-collection.md)
