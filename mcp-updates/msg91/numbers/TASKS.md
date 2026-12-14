# Numbers: task log

Provider: MSG91. Owner: Swayam Maheshwari. Newest date first. Rules: [memory/log-every-task-under-its-module.md](../../../memory/log-every-task-under-its-module.md).

## 2026-12-14

- **Update the BUGS canvas for the Numbers quickstart fix** (Done, Claude for Swayam): in canvas F0CQQEND2AH added the 14 Dec update to the Numbers item (Issues faced) and to Re-testing item 8, asking Suhani to re-test in a new chat.
- **Add "Numbers questions" to the msg91_dev quickstart skill** (Done, Claude for Swayam): `PUT /orgs/83451/collections/Pfd0Jo-OuiWj/mcp/skill` (200). New section after the product table: Numbers is not in the top-level `get_msg91_dev_api_docs` list, so a numbers question starts in the Numbers collection and its quickstart, not WhatsApp or SMS; WhatsApp numbers go to WhatsApp, sender IDs to SMS, Voice DIDs and call routing to Voice, buying a number to Subscription, and releasing an integrated number has no API. The Numbers product row was reworded and a one-line rule was added to Rules. Nothing else in the skill changed.
  - Open: ask Suhani to re-test the "Numbers module hard to find" item in a new chat.
- **Review the BUGS canvas and list what is remaining** (Done, Claude for Swayam): read canvas F0CQQEND2AH; open items for this module are listed in the report. Files: [canvas review](../2026-12-14-canvas-review-whats-remaining.md)
  - Open: Numbers module hard to find (quickstart skill update); unmasked callback headers, empty callbacks after rename, search total mismatch, NUM-UPD-13; release of integrated numbers.

## 2026-12-11

- **Check two Numbers observations in the BUGS canvas and italicize them** (Done, Claude for Swayam): "JWT-style tokens in the listing body" (tokens only wrap a date, low) and "CORS header names exposed" (names only, not reproduced on the routes the connector can call, low). Neither is a major bug, so no tag or note was added; at the user's request both lines were made italic in canvas F0CQQEND2AH (Batch 2 row). Note: the canvas owner uses italic for "fixed" points.
- **Tag Yogesh on the Numbers items sent to Lalit in the BUGS canvas** (Done, Claude for Swayam): in canvas F0CQQEND2AH (Report - BUGS of MCP), Batch 2 row, added a mention of Yogesh after the 5 items marked reported to Lalit: NUM-UPD-13, callback header values not masked, empty callbacks after rename, search total mismatch, and no release of integrated numbers. No other text changed except trailing spaces before a few line breaks.
- **Pass the empty-callbacks-after-rename bug to Yogesh** (Done, Claude for Swayam): sent a second Slack DM with a link to [the write test](2026-12-10-numbers-write-test.md) (call 3: rename returns `callbacks: []` while the callback stays attached). Not re-run on 11 Dec.
- **Pass the unmasked callback header bug to Yogesh** (Done, Claude for Swayam): re-ran the integration list on 11 Dec, the header value for integration 1187 still comes back in clear text (test data, not a real secret). Sent Yogesh a short Slack DM with a link to [the read test](2026-12-10-numbers-read-test.md) so he can add it to the msg91 artifact.

- **Publish the dial plan rule** (Done, Claude for Swayam): added to the live Numbers "Overview and quickstart" page (jhUIHBo2m66G, published version 4): https://msg91-numbers-dev.docstar.io/overview-and-quickstart
- **Verify dial plan pricing and close the Numbers list** (Done, Claude for Swayam): `client-panel-dialplan` passes with `subscription_id` 24369 (dial plan 257, pricing 4.7654) and with `dial_plan_id=257`; 404 for a plan without a dial plan; two small findings (different success and error shapes, no unit on `pricing`). [Report](2026-12-11-numbers-dialplan-test.md). Added a dial plan rule to [QUICKSTART.md](QUICKSTART.md); the published page is not updated yet. Lalit's reply (10 Dec): no AI-sent messages, so the report stays in the repo.
- **Check the canvas Numbers gaps** (Done, Claude for Swayam): Numbers is missing from the connector's docs list; call routing is a Voice endpoint; callbacks readable, no events list. Reported in [the SMS check](../sms/2026-12-11-canvas-gaps-check.md).
- **Add the 11 Dec canvas gaps to the pending list** (Done, Claude for Swayam): reviewed #msg91-mcp-update and the QA canvas; three Numbers items from "Issues faced" (hard to find, assigning incoming calls, webhooks and events) are now in [numbers.md](../../../planning/pending-works/msg91/numbers.md). Nothing else new for Numbers.

## 2026-12-10

- **Republish the numbers quickstart page** (Done, Claude for Swayam): the published page body was empty (the earlier `ydoc` write never persisted). Wrote rules from QUICKSTART.md with `PUT /orgs/83451/pages/c-Li12P_qPUl` and published with `PATCH .../state` (live at https://msg91-quickstart.docstar.io/numbers).
- **Send the Numbers findings to Lalit Patidar** (Done, Claude for Swayam): short Slack DM with the 11 findings (1 crash) from the read and write tests. Files: [message](2026-12-10-numbers-report-to-lalit.md)
  - Open: waiting for Lalit's reply; the backend fixes are his team's.
- **Test the Numbers write endpoints** (Done, Claude for Swayam): integrated one unused long code (permanent), updated, renamed and deleted a callback on that integration only; 7 calls, 5 findings including 1 crash (HELLO update returned no response but applied). Files: [test report](2026-12-10-numbers-write-test.md), [API calls](2026-12-10-numbers-write-api-calls.md)
  - Open: integration 1201 stays on dev (no release endpoint).
- **Test the Numbers read endpoints** (Done, Claude for Swayam): list integrated, list available and dial plan pricing, 12 calls on dev, 6 findings (filtered totals wrong, `page_count` is the page size, header values unmasked, available list empty or capped at 12 of 68, duplicate integration). Files: [test report](2026-12-10-numbers-read-test.md), [API calls](2026-12-10-numbers-read-api-calls.md)
  - Open: write tests (integrate, update, delete callbacks) after a yes; verify dial plan pricing with a real plan id; report the findings to the Numbers backend team.
- **Write the quickstart rules from the bugs** (Done, Claude for Swayam): rules drafted from the tests and the 9 Dec QA canvas, approved by Swayam, saved as [QUICKSTART.md](QUICKSTART.md) and published on the quickstart page. Open: owner to re-test whether each bug is still present and trim rules that are fixed.
- **Add the Numbers overview page** (Done, Claude for Swayam): [OVERVIEW.md](OVERVIEW.md) with the servers, docs links, quickstart page, test status and what is left to test.
- **Add the Numbers page to the msg91 quickstart collection** (Done, Claude for Swayam): one-line page linking the dev API docs, published in collection `NPEwf_8joJVu` (org 83451). Files: [quickstart collection log](../general/2026-12-10-quickstart-collection.md)
