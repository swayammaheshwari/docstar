# Campaign and OneAPI: task log

Provider: MSG91. Owner: Swayam Maheshwari. Newest date first. Rules: [memory/log-every-task-under-its-module.md](../../../memory/log-every-task-under-its-module.md).

## 2026-12-10

- **Read-only test of the Campaign API through the msg9-test connector** (Done, Claude for Swayam): 33 Campaign GET calls (plus 3 OneAPI), PASS with 2 API failures, both from the connector hiding upstream 401 bodies. Found a failed send reported as Completed, wrong status codes, a launch sample with a bare-path endpoint, JSON sent as text/html and country-list errors. Files: [test report](2026-12-10-campaign-read-test-report.md), [API calls](2026-12-10-campaign-api-calls.md)
  - Open: run the write and send tests (create, update, archive, restore, copy, flow actions, test run) after a yes from the owner.
  - Open: MSG91 to confirm why Campaign and OneAPI logs show different company ids for one sign-in.
  - Open: report the connector's hidden-401 problem in #docstar-internal.
- **Write the quickstart rules from the bugs** (Done, Claude for Swayam): rules drafted from the tests and the 9 Dec QA canvas, approved by Swayam, saved as [QUICKSTART.md](QUICKSTART.md) and published on the quickstart page. Open: owner to re-test whether each bug is still present and trim rules that are fixed.
- **Add the Campaign overview page** (Done, Claude for Swayam): [OVERVIEW.md](OVERVIEW.md) with the servers, docs links, quickstart page, test status and what is left to test.
- **Add the Campaign and OneAPI page to the msg91 quickstart collection** (Done, Claude for Swayam): one-line page linking the dev API docs, published in collection `NPEwf_8joJVu` (org 83451). Files: [quickstart collection log](../general/2026-12-10-quickstart-collection.md)
