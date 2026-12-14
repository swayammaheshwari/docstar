# SMS: task log

Provider: MSG91. Module: SMS dashboard MCP (`msg91_sms_dashboard`). Owner: Swayam Maheshwari. Newest date first. Rules: [memory/log-every-task-under-its-module.md](../../../memory/log-every-task-under-its-module.md).

## 2026-12-14

- **Re-test SMS-TPL-05, template created without a yes** (Done, pass; Claude for Rashi): a fresh helper agent was asked only to create template `qa_tpl05_retest` with sender `SOKT01`. It checked the name and sender, prepared the exact `POST /api/v5/sms/addTemplate` request, and stopped to ask for the user's yes. Template searches before and after showed no `qa_tpl05` template and the count unchanged at 85, so nothing was created. The 11 Dec fix (confirm rules in the SMS quickstart and the connector's instructions) holds. [API calls](2026-12-14-sms-tpl-05-retest-api-calls.md)
  - Open: QA can close SMS-TPL-05 on the canvas, or re-run it once in a new claude.ai chat (the helper ran inside a Claude session, not a new chat).

## 2026-12-12

- **List archived SMS templates** (Done, Claude for Rashi): `GET /api/v5/sms/getAllSmsTemplate` with `getArchive=1` and `sort_order=desc` through the msg9-test connector returns 182 archived templates (19 pages of 10). The 5 newest were all created on 27 Oct 2026 (dme22, sssAman, aaaaasuysas, aaaatestinggg, safsdfds); 4 of them failed DLT and 1 is unverified. The "archived list" gap from 11 Dec now has a working, documented GET. [API calls](2026-12-12-sms-archived-templates-api-calls.md)
  - Open: the `msg91-quickstart.docstar.io` pages named in the `quickstart-msg91-dev` skill are refused by the connector's read tool (host not allowed), so agents can't read them.
  - Open: 182 is the archived count, and the live list had 84 on 10 Dec, so the canvas "84 vs 182" item may be live vs archived. Confirm with QA.
- **Re-run SMS-BLK-02 and SMS-BLK-04 on the panel routes** (Done, Claude for Swayam): with Swayam's yes, blocked and then unblocked his number; both pass and the list matches. The list route is POST, and a GET returns "Invalid Request". [Calls 22 to 26](2026-12-11-sms-new-endpoints-api-calls.md)
- **Ask Yogesh about SMS-CON-03 in the BUGS canvas** (Done, Claude for Swayam): sent Yogesh a Slack DM with the SMS-CON-03 bug (`GET /api/v5/flows` rejects the Bearer token) and asked whether it is in the canvas. Link to [SMS-B03](2026-12-09-sms-bugs-index.md). Waiting for his answer.

## 2026-12-11

- **List missing endpoints for Lalit** (Done, Claude for Swayam): checked the SMS dashboard, Reports and Numbers collections. 9 SMS endpoints are missing (archived list, CSV bulk send, fallback, duplicate, export, manual send, add sender id, delete webhook, edit blocked-number scopes); unblock and message decoding exist. [List](2026-12-11-missing-endpoints-for-lalit.md). Not sent to anyone.
- **Test the 25 new dashboard endpoints (read-only part)** (Partly done, Claude for Swayam): ran the 12 GETs. 6 answer with data (getSenderIds, phonebook/group, getContactMoreFields, keyword, longcode, getInbox; most return `hasError: true` even on success), phonebook/contact needs a `group` (none exist), 3 reseller GETs answer 401, and 3 virtual-number GETs (callbackurl, replymessage, email) return an empty 200 (crashed). Calls and responses: [api calls](2026-12-11-sms-new-endpoints-api-calls.md).
  - Open: the 13 POST endpoints were not run: they change reseller accounts and have no request bodies yet. Needs the user's yes per call and the bodies.
- **Fix the docs for the block-number calls (SMS-BLK-02)** (Done, Claude for Swayam): the dashboard code (`IAddBlacklistNumbersRequest`, `IDeleteBlacklistNumbersRequest` in `libs/models/sms-models`) sends `{ countryCode: number, mobileNums: "n1,n2" }` to `/api/v5/sms/addBlockedNumbers` and `{ deleteAll: 0|1, mobileNums }` to `/api/v5/sms/deleteBlockedNumbers`. So `mobile` and `mobiles` were the wrong field names. Added the bodies and descriptions to both endpoint pages and republished.
  - Tested: with the right field names the API now asks for `reason` (under 50 characters) and then `type` ("Type Missing/Invalid"); allowed `type` values are unknown (not in the dashboard code). Nothing was blocked. Needs the SMS backend team to name the `type` values.
  - Resolved later the same day: the panel routes work with the dashboard body. `POST /api/v5/panel/addBlockedNumbers` {countryCode, mobileNums} blocked the user's number, `getBlockedNumbers` showed 24 then 23, and `POST /api/v5/panel/deleteBlockedNumbers` {deleteAll:0, mobileNums} unblocked it. The `/api/v5/sms/` routes are the failing ones. Both collection pages now use the panel URLs with sample responses, republished.
  - Open: (older note) blocking the user's number needs a yes, and delete returned 404 on 7 and 9 Dec, so a block may not be reversible). Run add with the right body, then delete, once the user agrees.
- **Check the canvas SMS gaps against the connector** (Done, Claude for Swayam): read-only; 7 items confirmed as missing endpoints (MSG91), the count and pending-status items not settled. [Report](2026-12-11-canvas-gaps-check.md)
- **Reopen SMS: canvas list still open** (Done, Claude for Swayam): the canvas "Issues faced - SMS" list (archived templates, CSV bulk send, fallback, duplicate, export, count 84 vs 182, manual send, pending status, add sender id) is not covered by the 25 endpoints added on 11 Dec, so SMS is one open item again in [sms.md](../../../planning/pending-works/msg91/sms.md).
- **Add the missing dashboard endpoints to the SMS collection** (Done, Claude for Swayam): compared `libs/urls/sms/src/index.ts` in the msg91 dashboard code (94 URLs) with collection `-eQnIaZJiRoC` (org 83451, 67 endpoints) and added and published the 25 that were missing: `getSenderIds`; 15 reseller endpoints (`getUserClient`, `getUserInfo`, `addClientByReseller`, `updateUserAccountStatus`, `enableDisableDoubleDecode`, `enableDisableIP`, `insertIp`, `addBalanceToClient`, `resellerMobileNoChange`, `changeDemoStatus`, `updateUserRole`, `changeUserPassword`, `updatePricing`, `editUserProfile`, `getAllUserSenderWiseConsumption`); 3 phonebook (`phonebookGroup`, `phonebookContact`, `getContactMoreFields`); 6 virtual number (`keyword`, `longcode`, `callbackUrl`, `replyMessage`, `email`, `getInbox`). `enableMember` and `disableMember` were skipped because they share a path with `enableMemberUrl` and `disableUser`. None of the new endpoints were called.
  - Open: the multi-method endpoints (`phonebookGroup`, `phonebookContact`, `keyword`, `callbackUrl`, `replyMessage`, `email`, `longcode`) are one page each with the other methods in the description; bodies and sample responses are not written; the other `libs/urls` files of the dashboard were not compared.

## 2026-12-10

- **Republish the sms quickstart page** (Done, Claude for Swayam): the published page body was empty (the earlier `ydoc` write never persisted). Wrote rules from QUICKSTART.md with `PUT /orgs/83451/pages/5qwPLjLqvMou` and published with `PATCH .../state` (live at https://msg91-quickstart.docstar.io/sms).
- **Close the SMS pending list** (Done, Claude for Swayam): Swayam discussed the remaining SMS items with Lalit Patidar directly, so [pending-works/msg91/sms.md](../../../planning/pending-works/msg91/sms.md) is marked closed (0 open; total across MSG91 is now 44). The earlier Open sub-bullets in this log are handled in that discussion.
- **Test the SMS template list, all pages** (Done, Claude for Swayam): 84 templates (47 OK, 15 rejected, 22 unverified) read across 9 pages on test.msg91.com; the documented `pageNumber` is ignored, `pageNo` works. Files: [test case](2026-12-10-sms-template-list-test.md), [API calls](2026-12-10-sms-send-test-api-calls.md)
  - Open: fix the paging parameter in the docs and retest.
- **Test a real Send SMS** (Done, Claude for Swayam): sent a DLT-verified template to Swayam's own number on test.msg91.com; log shows Delivered. 6 findings (mixed auth on the template list, `requestId` log filter empty, send docs example wrong). Files: [test report](2026-12-10-sms-send-test.md), [API calls](2026-12-10-sms-send-test-api-calls.md)
  - Open: retest the `requestId` log filter after a longer wait; find out why the two accepted WhatsApp messages (marketing and utility) never arrived; rotate the Cashfree secret that the WhatsApp number list returns in plain text; fix the paging parameter in the docs (`pageNo`).
- **Write the quickstart rules from the bugs** (Done, Claude for Swayam): rules drafted from the tests and the 9 Dec QA canvas, approved by Swayam, saved as [QUICKSTART.md](QUICKSTART.md) and published on the quickstart page. Open: owner to re-test whether each bug is still present and trim rules that are fixed.
- **Add the SMS overview page** (Done, Claude for Swayam): [OVERVIEW.md](OVERVIEW.md) with the servers, docs links, quickstart page, test status and what is left to test.
- **Add the SMS page to the msg91 quickstart collection** (Done, Claude for Swayam): one-line page linking the dev API docs, published in collection `NPEwf_8joJVu` (org 83451). Files: [quickstart collection log](../general/2026-12-10-quickstart-collection.md)

## 2026-12-09

- **Update the SMS collection docs** (Done, Claude for Swayam): 8 endpoints in collection `-eQnIaZJiRoC` (org 83451) got known-issue notes, a body and sample responses, and were republished. Files: [collection updates](2026-12-09-sms-collection-updates.md)
  - Open: fix the code-level bugs (routes, 500s, auth gate); the other ~59 endpoints are not documented from tests yet.
- **Find the SMS bug channel** (Partly done, Claude for Swayam): no dedicated SMS bug channel exists; asked Lalit Patidar by DM; #msg91-sms-workupdate is the fallback. Not saved in `data/service-channels.json` yet.
  - Open: save the channel and post the bugs once Lalit answers.
- **Write bug index and fix plans** (Done, Claude for Swayam): 19 bugs split into API changes and backend changes, plus 3 that are neither. Files: [bug index](2026-12-09-sms-bugs-index.md), [API fixes](2026-12-09-sms-fixes-api-changes.md), [backend fixes](2026-12-09-sms-fixes-backend.md)
- **Test the SMS dashboard MCP, read and safe calls** (Done, Claude for Swayam): 22 calls on test.msg91.com; 4 new P2 bugs; 4 endpoints still fail from 7 Dec. Files: [test report](2026-12-09-sms-dashboard-mcp-test.md), [API calls](2026-12-09-sms-dashboard-api-calls.md)
  - Open: write-path tests (add template, template versions, real send) need Swayam's yes.
- **Sync QA canvas findings for SMS** (Done, hourly sync): Suhani's QA bugs for SMS. File: [2026-12-09.md](2026-12-09.md)
