# Campaign and OneAPI: task log

Provider: MSG91. Module: Campaign MCP. Owner: Rashi. Newest date first. Rules: [memory/log-every-task-under-its-module.md](../../../memory/log-every-task-under-its-module.md).

## 2026-12-10

- **Write the Campaign and OneAPI quickstart** (Done, Claude for Rashi): page "campaign and oneapi" in collection `NPEwf_8joJVu` written and published; the Campaign section covers run results ("queued" is not "sent"), test runs (up to 5 recipients, really sent), archive and restore, pause/play/stop/retry and the launch permission. Files: [One API API calls](../one-api/2026-12-10-one-api-api-calls.md)
- **Found: Campaign address returns another company's runs** (Open follow-up, Claude for Rashi): on 9 Dec `GET /api/v5/campaign/api/companyLogs` returned `<other company>`'s runs and analytics returned 401 for a OneAPI flow. Files: [One API bug check](../one-api/2026-12-10-one-api-bug-check.md)
  - Open: report to MSG91 as a possible data exposure.
- **Add the Campaign overview page** (Done, Claude for Swayam): [OVERVIEW.md](OVERVIEW.md) with the servers, docs links, quickstart page, test status and what is left to test.
- **Add the Campaign and OneAPI page to the msg91 quickstart collection** (Done, Claude for Swayam): one-line page linking the dev API docs, published in collection `NPEwf_8joJVu` (org 83451). Files: [quickstart collection log](../general/2026-12-10-quickstart-collection.md)

## 2026-12-09

- **List campaigns host fix** (Done, Rashi): the list call was going to control.msg91.com; it now hits test.msg91.com and returns 200.
- **Bug tracker** (Done, Claude for Rashi): Campaign canvas bugs put in the Campaign MCP Bug Tracker sheet, split into our bugs and MSG91 bugs. Files: [bug check](2026-12-09-campaign-bug-check.md)
- **Re-test our docs fixes** (Done, Claude for Rashi): #15, #16, #17, #21 fixed and removed from the tracker. Files: [bug check](2026-12-09-campaign-bug-check.md)
  - Open: #18 docs search (in progress), #23 flow diagram, #25 `sender` field (needs a backend answer).
- **Verify MSG91 bugs live** (Done, Claude for Rashi): 14 confirmed, #14 partly, #12 fixed, #3 not reproduced, #5 not conclusive; test campaign archived. Test sends: 2 emails and 1 WhatsApp to Rashi. Files: [bug check](2026-12-09-campaign-bug-check.md)
  - Open: #8 not checked (would send on every channel), #27 needs a dev review, send the MSG91 bugs tab to the campaign team, ask Suhani for steps for #3 and the domain for #5.

## 2026-12-08

- **Campaign full lifecycle test** (Done, Claude for Rashi): create, run, test run, pause, archive of test campaign "Testing Hedwig Campaign 8 Dec edited" through the connector; 14 more checks (CMP-18 to CMP-31), all passed; the campaign was archived. The first test run ended Error and the later runs completed (noted in CMP-20). Request bodies not saved (chat summarised); results are in the "Campaign module (7 Dec)" tab of the MCP results sheet.
