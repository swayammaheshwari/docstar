# Segmento: task log

Provider: MSG91. Owner: Rashi. Newest date first. Rules: [memory/log-every-task-under-its-module.md](../../../memory/log-every-task-under-its-module.md).

## 2026-12-12

- **Archived segments** (Done, Claude for Rashi): list archived with `onlyTrashed=true` (87 in the default phonebook); restore documented (legacy PATCH), not run; possible MSG91 bug: a segment past its `permanently_deleted_on` date is still listed. Archiving a real segment (with Rashi's yes) returned "This action is unauthorized.": Batch 5 #8 still open. Files: [check](2026-12-12-segmento-archived-segments.md)

## 2026-12-11

- **Check the 8 reported missing Segmento endpoints** (Done, Claude for Rashi): 6 exist and were run (create phonebook via Subscription, edit phonebook, column masking and visibility, token create/list via OTP tokens, plan name via Subscription `companyPlans`); CSV import is documented but needs a file upload, which the MCP cannot send; tokens have no delete. Found a P1: the edit-phonebook response leaks the account authkey. Created phonebook 3983 "Testing Hedwig L2" (freesegmento, ₹1.26). Files: [test report](2026-12-11-segmento-endpoint-gaps-test-report.md), [API calls](2026-12-11-segmento-api-calls.md)
  - Open: report the authkey leak and the other bugs to the Segmento team (no bug channel saved yet in `service-channels.json`).
  - Open: masking (`is_secured`) not verified; needs a sign-in with the Secure Data Add/Update permission.
  - Open: decide whether to archive test phonebook 3983 or turn off its auto-renewal before 1 Jan 2027.

## 2026-12-10

- **Segmento Quickstart** (Partly done, Rashi with Claude): Quickstart text (phonebook choice, `hasError`, paging, counts, delete/restore confirmation, masked fields, panel-only features, sends need a yes) written into collection `NPEwf_8joJVu`, page "segmento". Files: [bug check](2026-12-09-segmento-bug-check.md)
  - Open: publish the page, point the msg9-test connector at it, run the 4 test prompts in a fresh chat.
- **Remove fixed bugs from the tracker** (Done, Claude for Rashi): 5 fixed docs bugs removed; 3 left (#4 paging, #5 restore warning, #8 quickstart).
- **Create phonebook via Subscription, new endpoints, tokens, plan name** (Done, Claude for Rashi): create phonebook = Subscription "Subscribe to a plan" (paid); quickstart updated and republished by Rashi; masking and visibility covered by Update a phonebook field; plan name via Subscription "List your subscribed plans"; tokens not in Segmento docs; ~50 legacy endpoints added (fields, exports, phonebooks). Files: [notes](2026-12-10-segmento-phonebook-fields-tokens.md), [QUICKSTART.md](QUICKSTART.md)
  - Open: update quickstart section 8 (fields and exports now exist); re-check tokens under OTP Widget > OTP tokens.
- **Canvas re-check, Segmento** (Done, Claude for Rashi): 12 read calls. Fixed: docs path, list phonebooks, auth guidance, events/launches/automations docs, deleted-contacts log speed, event-type lookup. MSG91: errors as 200, PBF-09 counts, no create phonebook/field/export, `isObjectId=true` rejected (`1` works), event-type paging breaks, `Contact_id` shows emails unmasked. Quickstart section 8 out of date (segments can be pinned now). Files: [re-check](2026-12-10-segmento-canvas-recheck.md)
  - Open: fix quickstart section 8; run the 4 fresh-chat prompts; DELETE segment not re-tested.
- **Restore the legacy `/api` endpoints to the docs** (Done, Claude for Yogesh): segmento PR #1052 merged to `staging`; the sync put all 49 into `msg91_segmento_testing`, now 103 (54 `/v1` + 49 legacy): phonebooks and fields (21), automations (10), reference data (11), contacts import (3), segments restore/export (2), halt launches (2). Their slugs end in `-1` because DocStar remembers the pages deleted on 27 Nov.
  - Open: prod `msg91_segmento` gets them only after `staging` is merged into `production`.
- **Check create and update phonebook** (Done, Claude for Yogesh): there is no create-phonebook API (the route is commented out in `routes/api.php`); a phonebook is created only through Subscription > Plans > Subscribe to a plan (`phonebook_data`). Update exists (`PATCH /api/phonebooks/{phonebook}`) and is now documented.
- **Add the Segmento overview page** (Done, Claude for Swayam): [OVERVIEW.md](OVERVIEW.md) with the servers, docs links, quickstart page, test status and what is left to test.
- **Add the Segmento (existing page, published) page to the msg91 quickstart collection** (Done, Claude for Swayam): one-line page linking the dev API docs, published in collection `NPEwf_8joJVu` (org 83451). Files: [quickstart collection log](../general/2026-12-10-quickstart-collection.md)

## 2026-12-09

- **Canvas bug check** (Done, Claude for Rashi): checked the Segmento canvas bugs against the rebuilt docs and test.msg91.com; split into our bugs (5 of 8 fixed) and MSG91 bugs (5 confirmed, 4 not checked). Files: [bug check](2026-12-09-segmento-bug-check.md), [API calls](2026-12-09-segmento-api-calls.md)
  - Open: CRD-02 `isObjectId`, phone "+", JST label, DIR-04 deleted-contacts log.

## 2026-12-08

- **Fix the Segmento address in the Msg91 dev collection** (Done, Claude for Rashi): "Phonebook Not Found" came from the wrong base (`/segmento/`); the test server uses `/api/v5/segmentoStage/api/`. Changed the 9 Segmento endpoints and "Launch Campaign (For specific Segment)" (now `.../v1/phonebooks/:phonebook_id/communications/via-api`), added "List Phonebooks" (`GET .../segmentoStage/api/phonebooks`), and published all 11. Request bodies not saved (chat summarised).
- **Add "List phonebooks" to the Segmento testing collection** (Done, Claude for Rashi): `GET {{BASE_URL}}/api/phonebooks` added to `msg91_segmento_testing`; Rashi published it.
- **Segmento read APIs re-run** (Done, Claude for Rashi): work on the segmentoStage base. Still MSG91 bugs: communications "Undefined array key mappings", eventTypes/products paging as strings gives a `$limit` error, deletedContacts slow or Bad Gateway.
