# Campaign and OneAPI: task log

<<<<<<< HEAD
Provider: MSG91. Module: Campaign MCP. Owner: Rashi. Newest date first. Rules: [memory/log-every-task-under-its-module.md](../../../memory/log-every-task-under-its-module.md).
=======
Provider: MSG91. Owner: Rashi. Newest date first. Rules: [memory/log-every-task-under-its-module.md](../../../memory/log-every-task-under-its-module.md).

## 2026-12-11

- **Re-test CON-04 / CRT-02, CRT-03, CRT-09 and the script-environment note** (Done, Claude for Rashi): 11 calls. CON-04 and CRT-02 still open (`text/html` on every reply; `errors` a string on 404/403, a list on 412); new: a bad date answers 403. CRT-03 still open ("The name format is invalid."). CRT-09 still a gap (no campaign-template API). Script environment checked with a names-only script; result shared with the dev team, not in this repo. Test campaign 11370 restored and archived again. Files: [report](2026-12-11-campaign-low-items-retest.md), [API calls](2026-12-11-campaign-low-items-retest-api-calls.md)
  - Open: send all four to the Campaign team with SCC-11 and CHN-08; the script-environment result goes to them privately.
- **Add quickstart rules for SCC-11 and CHN-08** (Done, Rashi; checked by Claude): published at 17:59 IST on the Campaign "Overview and quickstart" page: 9 "Never change a step's channel", 10 "Test runs and reply-to addresses", and 3 new checklist items. Saved and published copies match. The API bugs themselves stay open for the Campaign team.
  - Open: sections 10 and 11 use a smaller heading level than 1 to 9 (cosmetic).
- **Re-test CHN-08: test run with 6 reply-to addresses** (Done, Claude for Rashi): `POST /campaigns/qa-email-chn/dryrun` answered 200 "queued"; the email request then failed with 422 "The reply to field cannot contain more than 5 emails.", while the run (1000212) and the step both show `Completed`. Still open (Medium), same as 10 Dec. No email delivered. Files: [report](2026-12-11-campaign-chn08-retest.md), [API calls](2026-12-11-campaign-chn08-retest-api-calls.md)
  - Open: send to the Campaign team: check the reply-to limit (5) before queueing, and don't mark a run Completed when all its requests failed.
  - 18:01 re-check after the quickstart rule: unchanged (run 1000217 Completed, request failed 422). API fix still needed.
  - Open: fresh-chat check of the agent side (6 reply-to addresses should be refused or cut to 5).
- **Re-test SCC-11: SMS step changed to WhatsApp** (Done, Claude for Rashi): on a clean SMS campaign (id 11566), `PUT /{slug}/flowActions/{id}` with `{"channel_id":3}` returned 200; the step became WhatsApp with SMS settings and no number, stayed completed, and the campaign stayed complete and active. The start type still says SMS and the launch form asks only for mobiles. Still open (High). Test campaign archived. Files: [report](2026-12-11-campaign-scc11-retest.md), [API calls](2026-12-11-campaign-scc11-retest-api-calls.md)
  - Open: send to the Campaign team: reject or ignore a channel change on a node, or validate the new channel and recalculate completeness.
- **Add the campaign count rule to the quickstart and re-test** (Partly done, Rashi with Claude): Rashi published the rule on the Campaign "Overview and quickstart" page; following it gives 4,721 (all, drafts included) plus 12 archived, the same as before. The publish overwrote the rest of that page. Files: [report](2026-12-11-campaign-count-check.md), [API calls](2026-12-11-campaign-count-check-api-calls.md)
  - Done (17:27 IST, Rashi): page restored and published with sections 1 to 9, the count rule as section 8 with the full URL, and a checklist item.
  - Done (17:59 IST): the page description was regenerated and is a general overview again.
  - Open: ask "how many campaigns do I have?" in two fresh chats and check both say 4,7xx with drafts included.
  - Open: `msg91-quickstart.docstar.io` pages return 404 (Campaign, RCS, Reports, llms.txt).
- **Check the "inconsistent campaign counts" bug (4,717 / 4,148 / 4,147)** (Done, Claude for Rashi): 13 read calls on `GET /campaigns`. Not an API bug: the default list counts only complete and active campaigns (4,149 today), `getAll=true` counts every campaign (4,721); the parts add up (4,149 + 18 inactive + 554 drafts). Totals are stable on repeat and paging the full list gave 4,149 unique ids with no repeats. The chats reported different filters without saying so. Files: [report](2026-12-11-campaign-count-check.md), [API calls](2026-12-11-campaign-count-check-api-calls.md)
  - Done: count rule published on the quickstart page (bullet above).
>>>>>>> origin/main

## 2026-12-10

- **One sign-in, two companies** (Done, Claude for Rashi): Campaign address = company A (4,720 campaigns, 646 runs), OneAPI address = B (167 flows). Corrected from "another company's data": A looks like the internal QA account. Short MSG91 Campaign bug list (25 items with endpoints) given to Rashi to send. Files: [check](2026-12-10-campaign-company-mismatch-check.md)
  - Open: MSG91 to say why the Campaign service maps the sign-in to company A.
- **Found: the Campaign address answers with another company's campaigns** (Open follow-up, Claude for Rashi): through the connector, `GET /api/v5/campaign/api/campaigns?getAll=true` returned `<other company>`'s 4,720 campaigns; our test flow is "Invalid Campaign" there, while the OneAPI address returns our 132 flows. A Campaign write through the connector could change another company's data. Files: [One API bug check](../one-api/2026-12-10-one-api-bug-check.md)
  - Open: MSG91 to fix the company mapping; until then the AI should not call `/api/v5/campaign/api/` (text given to Rashi for the quickstart).
- **Write the Campaign and OneAPI quickstart** (Done, Claude for Rashi): page "campaign and oneapi" in collection `NPEwf_8joJVu` written and published; the Campaign section covers run results ("queued" is not "sent"), test runs (up to 5 recipients, really sent), archive and restore, pause/play/stop/retry and the launch permission. Files: [One API API calls](../one-api/2026-12-10-one-api-api-calls.md)
- **Found: Campaign address returns another company's runs** (Open follow-up, Claude for Rashi): on 9 Dec `GET /api/v5/campaign/api/companyLogs` returned `<other company>`'s runs and analytics returned 401 for a OneAPI flow. Files: [One API bug check](../one-api/2026-12-10-one-api-bug-check.md)
  - Open: report to MSG91 as a possible data exposure.
- **Re-test of the 26 Campaign bugs and the security note** (Done, Claude for Rashi): 65 calls, 3 crashed. 4 fixed or not reproduced (LST-09, DOC-05, CHN-03, template 9046), 2 partly fixed (FLW-06, FLW-11), 18 still open, 3 gaps still open, security note still open with more detail. Also found a late write after a 502, `+` stripped from script code and `hasError: false` on failed scripts. Test campaigns archived. Files: [re-test report](2026-12-10-campaign-retest-report.md), [API calls](2026-12-10-campaign-retest-api-calls.md)
  - Open: check the WhatsApp (CHN-05) and email (CHN-09) deliveries on the phone and inbox.
  - Open: update the Slack canvas in #msg91-mcp-update and the Campaign tab of the test sheet with these results.
- **Read-only test of the Campaign API through the msg9-test connector** (Done, Claude for Swayam): 33 Campaign GET calls (plus 3 OneAPI), PASS with 2 API failures, both from the connector hiding upstream 401 bodies. Found a failed send reported as Completed, wrong status codes, a launch sample with a bare-path endpoint, JSON sent as text/html and country-list errors. Files: [test report](2026-12-10-campaign-read-test-report.md), [API calls](2026-12-10-campaign-api-calls.md)
  - Open: run the write and send tests (create, update, archive, restore, copy, flow actions, test run) after a yes from the owner.
  - Open: MSG91 to confirm why Campaign and OneAPI logs show different company ids for one sign-in.
  - Open: report the connector's hidden-401 problem in #docstar-internal.
- **Write the quickstart rules from the bugs** (Done, Claude for Swayam): rules drafted from the tests and the 9 Dec QA canvas, approved by Swayam, saved as [QUICKSTART.md](QUICKSTART.md) and published on the quickstart page. Open: owner to re-test whether each bug is still present and trim rules that are fixed.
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
