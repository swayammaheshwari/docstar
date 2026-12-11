# RCS: task log

Provider: MSG91. Owner: Rashi. Newest date first. Rules: [memory/log-every-task-under-its-module.md](../../../memory/log-every-task-under-its-module.md).

## 2026-12-11

- **Fresh-send re-test of Jio delivery failures RCS-SNT-01, RCS-SNT-04, RCS-SNR-01** (Done, Claude for Rashi): ran the repro steps in msg91testwhatsapp at 16:50 IST with Rashi's approval. Agents and the approved `order_update` template were in place; all 3 sends were accepted with a request id, and all 5 messages failed: `Trans_testrscfirstsanity` 4 of 4 "Unauthorized: The request requires user authentication.", `iPromo_NewChange` 1 of 1 "Failed to fetch token from jio parent." Bug reproduced; 7-day analytics now 12 of 62 delivered, 0 of 6 today. Files: [report](2026-12-11-rcs-jio-delivery-retest.md), [RCS calls](2026-12-11-rcs-jio-delivery-retest-api-calls.md), [Reports calls](../reports/2026-12-11-rcs-jio-delivery-retest-api-calls.md)
  - Open: Jio credentials of project `21211212` and the Jio parent token of project `233213wdqweq4134` to be checked by the RCS team.
- **Re-check Jio delivery failures RCS-SNT-01, RCS-SNT-04, RCS-SNR-01** (Done, Claude for Rashi): logs for 9 to 11 Dec show the bug is still present: `Trans_testrscfirstsanity` 9 of 9 failed with "Unauthorized", `iPromo_NewChange` 1 of 1 failed with "Failed to fetch token from jio parent", while `Promo_promo` delivered 9; both broken agents still show `integrated`. 7-day analytics: 12 of 56 delivered. The fresh send it was waiting for is the bullet above. Files: [report](2026-12-11-rcs-jio-delivery-recheck.md), [RCS calls](2026-12-11-rcs-jio-delivery-recheck-api-calls.md), [Reports calls](../reports/2026-12-11-rcs-jio-delivery-recheck-api-calls.md)

## 2026-12-10

- **Check the four RCS routes that returned 404** (Done, Claude for Yogesh): none of them exist in the docs, the msg91 dev MCP or the msg91-RCS code. They came from an agent that read the small RCS module instead of the full `msg91_rcs_dev` collection. Template content can't be edited (delete and re-create); `POST /rcs-client-panel/template-default-variables/` exists on master only and isn't documented yet (msg91-ui doesn't call it).
- **Find the cause of RCS send returning "Bot Detected"** (Done, Claude for Yogesh): the call never reaches RCS. The connector's body-`url` bug sends any request with a `url` key in its JSON body to that URL, so an `open_url` button send goes to the short-URL host, which answers with its bot page. Security issue reported (details kept in Slack).
  - Open: fix the body-`url` bug in the DocStar call flow; until then RCS `open_url` messages can't be sent through the connector (text and templates work).
- **Write the quickstart rules from the bugs** (Done, Claude for Swayam): rules drafted from the tests and the 9 Dec QA canvas, approved by Swayam, saved as [QUICKSTART.md](QUICKSTART.md) and published on the quickstart page. Open: owner to re-test whether each bug is still present and trim rules that are fixed.
- **Add the RCS overview page** (Done, Claude for Swayam): [OVERVIEW.md](OVERVIEW.md) with the servers, docs links, quickstart page, test status and what is left to test.
- **Add the RCS page to the msg91 quickstart collection** (Done, Claude for Swayam): one-line page linking the dev API docs, published in collection `NPEwf_8joJVu` (org 83451). Files: [quickstart collection log](../general/2026-12-10-quickstart-collection.md)
