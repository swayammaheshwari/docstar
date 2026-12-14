# Nameplate: task log

Provider: MSG91. Owner: Swayam Maheshwari. Newest date first. Rules: [memory/log-every-task-under-its-module.md](../../../memory/log-every-task-under-its-module.md).

## 2026-12-14

- **Test every Nameplate API** (In progress, Claude for Rashi): 104 calls in 3 runs. Run 1 was blocked by missing permissions. Run 2: 38/38 reads as expected. Run 3: 46 create, update, send and state calls, 41 pass and 5 mismatch. Found 3 issues on our side (a 4th, docs listing about 31 calls not yet live, is planned: they will go live and the server will be synced) (docs and connector) and 5 API mismatches plus smaller issues on MSG91's side. No security bugs, no crashes. Deletes, webhooks, domains and workspace settings are left. Files: [test report](2026-12-14-nameplate-test-report.md), [API calls](2026-12-14-nameplate-api-calls.md)

## 2026-12-10

- **Republish the nameplate quickstart page** (Done, Claude for Swayam): the published page body was empty (the earlier `ydoc` write never persisted). Wrote rules from QUICKSTART.md with `PUT /orgs/83451/pages/FE5MbSxSgAtL` and published with `PATCH .../state` (live at https://msg91-quickstart.docstar.io/nameplate).
- **Write the quickstart rules from the bugs** (Done, Claude for Swayam): rules drafted from the tests and the 9 Dec QA canvas, approved by Swayam, saved as [QUICKSTART.md](QUICKSTART.md) and published on the quickstart page. Open: owner to re-test whether each bug is still present and trim rules that are fixed.
- **Set the owner to Swayam Maheshwari** (Done, Claude for Swayam): assigned on 10 Dec by Swayam. Updated `data/owners.json`, this folder's `ABOUT.md` and `OVERVIEW.md`, the owners table in `mcp-updates/msg91/ABOUT.md` and `AGENTS.md`.
- **Add the Nameplate overview page** (Done, Claude for Swayam): [OVERVIEW.md](OVERVIEW.md) with the servers, docs links, quickstart page, test status and what is left to test.
- **Add the Nameplate page to the msg91 quickstart collection** (Done, Claude for Swayam): one-line page linking the dev API docs, published in collection `NPEwf_8joJVu` (org 83451). Files: [quickstart collection log](../general/2026-12-10-quickstart-collection.md)
