# Segmento: task log

Provider: MSG91. Module: Segmento MCP. Owner: Rashi. Newest date first. Rules: [memory/log-every-task-under-its-module.md](../../../memory/log-every-task-under-its-module.md).

## 2026-12-10

- **Canvas re-check, Segmento** (Done, Claude for Rashi): 12 read calls. Fixed: docs path, list phonebooks, auth guidance, events/launches/automations docs, deleted-contacts log speed, event-type lookup. MSG91: errors as 200, PBF-09 counts, no create phonebook/field/export, `isObjectId=true` rejected (`1` works), event-type paging breaks, `Contact_id` shows emails unmasked. Quickstart section 8 out of date (segments can be pinned now). Files: [re-check](2026-12-10-segmento-canvas-recheck.md)
  - Open: fix quickstart section 8; run the 4 fresh-chat prompts; DELETE segment not re-tested.
- **Add the Segmento overview page** (Done, Claude for Swayam): [OVERVIEW.md](OVERVIEW.md) with the servers, docs links, quickstart page, test status and what is left to test.
- **Add the Segmento (existing page, published) page to the msg91 quickstart collection** (Done, Claude for Swayam): one-line page linking the dev API docs, published in collection `NPEwf_8joJVu` (org 83451). Files: [quickstart collection log](../general/2026-12-10-quickstart-collection.md)
- **Segmento Quickstart** (Partly done, Rashi with Claude): Quickstart text (phonebook choice, `hasError`, paging, counts, delete/restore confirmation, masked fields, panel-only features, sends need a yes) written into collection `NPEwf_8joJVu`, page "segmento". Files: [bug check](2026-12-09-segmento-bug-check.md)
  - Open: publish the page, point the msg9-test connector at it, run the 4 test prompts in a fresh chat.
- **Remove fixed bugs from the tracker** (Done, Claude for Rashi): 5 fixed docs bugs removed; 3 left (#4 paging, #5 restore warning, #8 quickstart).

## 2026-12-09

- **Canvas bug check** (Done, Claude for Rashi): checked the Segmento canvas bugs against the rebuilt docs and test.msg91.com; split into our bugs (5 of 8 fixed) and MSG91 bugs (5 confirmed, 4 not checked). Files: [bug check](2026-12-09-segmento-bug-check.md), [API calls](2026-12-09-segmento-api-calls.md)
  - Open: CRD-02 `isObjectId`, phone "+", JST label, DIR-04 deleted-contacts log.

## 2026-12-08

- **Fix the Segmento address in the Msg91 dev collection** (Done, Claude for Rashi): "Phonebook Not Found" came from the wrong base (`/segmento/`); the test server uses `/api/v5/segmentoStage/api/`. Changed the 9 Segmento endpoints and "Launch Campaign (For specific Segment)" (now `.../v1/phonebooks/:phonebook_id/communications/via-api`), added "List Phonebooks" (`GET .../segmentoStage/api/phonebooks`), and published all 11. Request bodies not saved (chat summarised).
- **Add "List phonebooks" to the Segmento testing collection** (Done, Claude for Rashi): `GET {{BASE_URL}}/api/phonebooks` added to `msg91_segmento_testing`; Rashi published it.
- **Segmento read APIs re-run** (Done, Claude for Rashi): work on the segmentoStage base. Still MSG91 bugs: communications "Undefined array key mappings", eventTypes/products paging as strings gives a `$limit` error, deletedContacts slow or Bad Gateway.

