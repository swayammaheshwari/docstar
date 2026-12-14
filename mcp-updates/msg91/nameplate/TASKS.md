# Nameplate: task log

Provider: MSG91. Owner: Swayam Maheshwari. Newest date first. Rules: [memory/log-every-task-under-its-module.md](../../../memory/log-every-task-under-its-module.md).

## 2026-12-14

- **Test every Nameplate API** (In progress, Claude for Rashi): run 1 was blocked because the owner had every Nameplate permission at 0. Run 2, after access was granted, passed 38 of 38 read and search calls, with 1 mismatch (List messages shows the wrong `content_expires_at`) and 4 smaller findings. The 67 write endpoints are not run yet. Files: [test report](2026-12-14-nameplate-test-report.md), [API calls](2026-12-14-nameplate-api-calls.md)

## 2026-12-10

- **Republish the nameplate quickstart page** (Done, Claude for Swayam): the published page body was empty (the earlier `ydoc` write never persisted). Wrote rules from QUICKSTART.md with `PUT /orgs/83451/pages/FE5MbSxSgAtL` and published with `PATCH .../state` (live at https://msg91-quickstart.docstar.io/nameplate).
- **Write the quickstart rules from the bugs** (Done, Claude for Swayam): rules drafted from the tests and the 9 Dec QA canvas, approved by Swayam, saved as [QUICKSTART.md](QUICKSTART.md) and published on the quickstart page. Open: owner to re-test whether each bug is still present and trim rules that are fixed.
- **Set the owner to Swayam Maheshwari** (Done, Claude for Swayam): assigned on 10 Dec by Swayam. Updated `data/owners.json`, this folder's `ABOUT.md` and `OVERVIEW.md`, the owners table in `mcp-updates/msg91/ABOUT.md` and `AGENTS.md`.
- **Add the Nameplate overview page** (Done, Claude for Swayam): [OVERVIEW.md](OVERVIEW.md) with the servers, docs links, quickstart page, test status and what is left to test.
- **Add the Nameplate page to the msg91 quickstart collection** (Done, Claude for Swayam): one-line page linking the dev API docs, published in collection `NPEwf_8joJVu` (org 83451). Files: [quickstart collection log](../general/2026-12-10-quickstart-collection.md)
