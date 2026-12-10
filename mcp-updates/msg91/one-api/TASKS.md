# OneAPI: task log

Provider: MSG91. Owner: Swayam Maheshwari. Newest date first. Rules: [memory/log-every-task-under-its-module.md](../../../memory/log-every-task-under-its-module.md).

## 2026-12-10

- **Run the harshad-one-api flow to one mobile** (Done, Claude for Rashi): checked the flow first (on, one SMS step SMS_1, template Mahender, variable `var1`), ran it with `var1` = RASHI, then confirmed in the run logs: the run Completed with no failed requests and the SMS was Submitted (delivery not reported yet at check time). 7 calls; one read call (List the requests of a run step) crashed with a 502 from the connector and passed on retry. Files: [API calls, send round](2026-12-10-one-api-api-calls.md)
  - Open: report the connector 502 in #docstar-internal (waiting for Rashi's yes).
- **Read-only check of the OneAPI run and flow lists** (Done, Claude for Swayam): 3 GET calls, all pass. The `status` filter on the run list now works (docs say it is ignored), the list is not newest first, and Error runs show no reason. Files: [API calls](2026-12-10-one-api-api-calls.md), [test report](../campaign/2026-12-10-campaign-read-test-report.md)
  - Open: update the OneAPI docs for the `status` filter and the list order.
- **Set the owner to Rashi** (Done, Claude for Swayam): assigned on 10 Dec by Swayam. Updated `data/owners.json`, this folder's `ABOUT.md` and `OVERVIEW.md`, the owners table in `mcp-updates/msg91/ABOUT.md` and `AGENTS.md`.
- **Add the One API overview page** (Done, Claude for Swayam): [OVERVIEW.md](OVERVIEW.md) with the servers, docs links, quickstart page, test status and what is left to test.
- **Add the OneAPI (in the Campaign and OneAPI) page to the msg91 quickstart collection** (Done, Claude for Swayam): one-line page linking the dev API docs, published in collection `NPEwf_8joJVu` (org 83451). Files: [quickstart collection log](../general/2026-12-10-quickstart-collection.md)
