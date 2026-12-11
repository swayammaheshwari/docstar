# Reports: task log

Provider: MSG91. Module: Reports MCP. Owner: Rashi. Newest date first. Rules: [memory/log-every-task-under-its-module.md](../../../memory/log-every-task-under-its-module.md).

## 2026-12-11

- **RCS logs and analytics for the Jio delivery fresh-send re-test** (Done, Claude for Rashi): `GET /report/logs/rcs` (by agent, by request id, today) and `GET /report/analytics/rcs` (by date) all returned 200 and matched each other; the logs show all 5 new messages failed and the variables filled in correctly. Files: [Reports calls](2026-12-11-rcs-jio-delivery-retest-api-calls.md), [RCS report](../rcs/2026-12-11-rcs-jio-delivery-retest.md)
- **RCS logs and analytics for the Jio delivery re-check** (Done, Claude for Rashi): `GET /report/logs/rcs` (by agent and all) and `GET /report/analytics/rcs` (by date) all returned 200 and matched each other. Files: [Reports calls](2026-12-11-rcs-jio-delivery-recheck-api-calls.md), [RCS report](../rcs/2026-12-11-rcs-jio-delivery-recheck.md)

## 2026-12-10

- **Write the quickstart rules from the bugs** (Done, Claude for Swayam): rules drafted from the tests and the 9 Dec QA canvas, approved by Swayam, saved as [QUICKSTART.md](QUICKSTART.md) and published on the quickstart page. Open: owner to re-test whether each bug is still present and trim rules that are fixed.
- **Add the Reports overview page** (Done, Claude for Swayam): [OVERVIEW.md](OVERVIEW.md) with the servers, docs links, quickstart page, test status and what is left to test.
- **Add the Reports page to the msg91 quickstart collection** (Done, Claude for Swayam): one-line page linking the dev API docs, published in collection `NPEwf_8joJVu` (org 83451). Files: [quickstart collection log](../general/2026-12-10-quickstart-collection.md)

## 2026-12-10

- **Voice report routes: move findings from Voice** (Done, Claude for Swayam): the `/api/v5/report/*` calls (report logs, analytics: 6 calls, 8 findings) moved out of the Voice report into the Reports folder. Files: [test report](2026-12-09-voice-report-endpoints-test.md), [API calls](2026-12-09-voice-report-endpoints-test-api-calls.md)
