# Campaign and OneAPI: task log

Provider: MSG91. Module: Campaign MCP. Owner: Rashi. Newest date first. Rules: [memory/log-every-task-under-its-module.md](../../../memory/log-every-task-under-its-module.md).

## 2026-12-10

- **Add the Campaign overview page** (Done, Claude for Swayam): [OVERVIEW.md](OVERVIEW.md) with the servers, docs links, quickstart page, test status and what is left to test.
- **Add the Campaign and OneAPI page to the msg91 quickstart collection** (Done, Claude for Swayam): one-line page linking the dev API docs, published in collection `NPEwf_8joJVu` (org 83451). Files: [quickstart collection log](../general/2026-12-10-quickstart-collection.md)

## 2026-12-09

- **List campaigns host fix** (Done, Rashi): the list call was going to control.msg91.com; it now hits test.msg91.com and returns 200.
- **Bug tracker** (Done, Claude for Rashi): Campaign canvas bugs put in the Campaign MCP Bug Tracker sheet, split into our bugs and MSG91 bugs. Files: [bug check](2026-12-09-campaign-bug-check.md)
- **Re-test our docs fixes** (Done, Claude for Rashi): #15, #16, #17, #21 fixed and removed from the tracker. Files: [bug check](2026-12-09-campaign-bug-check.md)
  - Open: #18 docs search (in progress), #23 flow diagram, #25 `sender` field (needs a backend answer).
- **Verify MSG91 bugs live** (Done, Claude for Rashi): 14 confirmed, #14 partly, #12 fixed, #3 not reproduced, #5 not conclusive; test campaign archived. Test sends: 2 emails and 1 WhatsApp to Rashi. Files: [bug check](2026-12-09-campaign-bug-check.md)
  - Open: #8 not checked (would send on every channel), #27 needs a dev review, send the MSG91 bugs tab to the campaign team, ask Suhani for steps for #3 and the domain for #5.
