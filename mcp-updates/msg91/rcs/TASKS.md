# RCS: task log

Provider: MSG91. Module: RCS MCP. Owner: Rashi. Newest date first. Rules: [memory/log-every-task-under-its-module.md](../../../memory/log-every-task-under-its-module.md).

## 2026-12-10

- **Canvas re-check, Batch 2 RCS** (Done, Claude for Rashi): RCS-SNR-11 (rich-card 503) fixed: 2 rich-card sends to Rashi's number returned 200 with a request id and logged a result. Jio agents still fail ("Unauthorized"). Tester-invite/capability docs gap fixed. Canvas updated by Rashi. Files: [re-check](2026-12-10-rcs-recheck.md)
- **Republish the RCS quickstart** (Done, Rashi): the page was emptied by the 11:49 bulk update; Rashi pasted [QUICKSTART.md](QUICKSTART.md) and published it at 12:59 (checked live).
  - Open: Swayam to review the newer version (drop the 503 rule; add Jio failure, "Unreachable number", rich-card body rules).
- **Write the quickstart rules from the bugs** (Done, Claude for Swayam): rules drafted from the tests and the 9 Dec QA canvas, approved by Swayam, saved as [QUICKSTART.md](QUICKSTART.md) and published on the quickstart page. Open: owner to re-test whether each bug is still present and trim rules that are fixed.
- **Add the RCS overview page** (Done, Claude for Swayam): [OVERVIEW.md](OVERVIEW.md) with the servers, docs links, quickstart page, test status and what is left to test.
- **Add the RCS page to the msg91 quickstart collection** (Done, Claude for Swayam): one-line page linking the dev API docs, published in collection `NPEwf_8joJVu` (org 83451). Files: [quickstart collection log](../general/2026-12-10-quickstart-collection.md)

## 2026-12-09

- **Canvas bug check** (Done, Claude for Rashi): RCS canvas bugs checked with read-only log and analytics calls. No docs/MCP bugs; 3 MSG91 bugs confirmed (Jio agents fail every send, location/media "Message type not supported", wrong `failureReason` and replies logged as delivered). Files: [bug check](2026-12-09-rcs-bug-check.md)
  - Open: 5 checks need real sends (rich card 503, Bot Detected page, tester invite 500, block number, `m.9m.io` links); run on `Promo_promo` after Rashi says yes. Send the MSG91 bugs to the RCS team.
