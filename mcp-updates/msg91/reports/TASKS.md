# Reports: task log

Provider: MSG91. Module: Reports MCP. Owner: Rashi. Newest date first. Rules: [memory/log-every-task-under-its-module.md](../../../memory/log-every-task-under-its-module.md).

## 2026-12-14

- **Check WhatsApp analytics "submitted" vs total** (Done, still present; Claude for Rashi): `GET /report/analytics/wa` for 8 Dec still gives total 743 and submitted 2,225; the final statuses add up to the total (742), so `submitted` likely counts submit events, not messages. 13 Dec (1 message) is consistent. [API calls](2026-12-14-wa-analytics-submitted-check-api-calls.md)
  - Open: MSG91 to say what `submitted` counts and fix it or rename it; also `total` 743 vs `totalCount` 742.

## 2026-12-12

- **Re-test REP-LOG-15, log time zones** (Done, still failing; Claude for Rashi): 4 read-only calls to `GET /report/logs/sms` and `GET /report/logs/otp` (10 to 12 Dec, default zone and `timeZone=+00:00`). SMS: `deliveryTime` is 5h30 behind on all Delivered rows, while most Failed rows show it equal to `sentDateTime`, so the column mixes two zones. OTP is worse: `sentDateTime` is 11h after `requestDate` and `deliveryTime` 5h30 after it, so the log shows times later than the moment of the call. `timeZone` moves every column by the same amount, so the wrong values are stored, not converted. [API calls](2026-12-12-rep-log-15-timezone-retest-api-calls.md)
  - Open: tell the MSG91 dev who has REP-LOG-15 about the OTP `sentDateTime` (+11h) and `deliveryTime` (+5h30) errors, which the canvas doesn't mention yet.

## 2026-12-11

- **RCS logs and analytics for the Jio delivery fresh-send re-test** (Done, Claude for Rashi): `GET /report/logs/rcs` (by agent, by request id, today) and `GET /report/analytics/rcs` (by date) all returned 200 and matched each other; the logs show all 5 new messages failed and the variables filled in correctly. Files: [Reports calls](2026-12-11-rcs-jio-delivery-retest-api-calls.md), [RCS report](../rcs/2026-12-11-rcs-jio-delivery-retest.md)
- **RCS logs and analytics for the Jio delivery re-check** (Done, Claude for Rashi): `GET /report/logs/rcs` (by agent and all) and `GET /report/analytics/rcs` (by date) all returned 200 and matched each other. Files: [Reports calls](2026-12-11-rcs-jio-delivery-recheck-api-calls.md), [RCS report](../rcs/2026-12-11-rcs-jio-delivery-recheck.md)

## 2026-12-10

- **Canvas re-check, Batch 3 Reports** (Done, Claude for Rashi): REP-ANL-02, exports, REP-LOG-01/02 and REP-WHK-02 fixed; timezone and WhatsApp "submitted" counts still MSG91's. Files: [re-check](2026-12-10-reports-recheck.md)
- **Republish the Reports quickstart** (Done, Rashi): the page was emptied by the 11:49 bulk update; Rashi pasted the Reports docs' Quickstart with a docs link and a timezone rule, published 13:09 (checked live).
  - Open: the rules in [QUICKSTART.md](QUICKSTART.md) are no longer on the live page; decide whether to add them back.
- **Write the quickstart rules from the bugs** (Done, Claude for Swayam): rules drafted from the tests and the 9 Dec QA canvas, approved by Swayam, saved as [QUICKSTART.md](QUICKSTART.md) and published on the quickstart page. Open: owner to re-test whether each bug is still present and trim rules that are fixed.
- **Add the Reports overview page** (Done, Claude for Swayam): [OVERVIEW.md](OVERVIEW.md) with the servers, docs links, quickstart page, test status and what is left to test.
- **Add the Reports page to the msg91 quickstart collection** (Done, Claude for Swayam): one-line page linking the dev API docs, published in collection `NPEwf_8joJVu` (org 83451). Files: [quickstart collection log](../general/2026-12-10-quickstart-collection.md)
- **Connector security bug write-up** (Done, Claude for Rashi): the connector let the body `url` of Create Webhook replace the request URL and sent the MSG91 token to an outside host. Written up with the call, impact and fix. Files: [security bug](2026-12-09-connector-url-override-security-bug.md)
  - Open: revoke the test.msg91.com token, report in #docstar-internal and to the connector team, warn #msg91-mcp-update, fix in the connector.
- **Voice report routes: move findings from Voice** (Done, Claude for Swayam): the `/api/v5/report/*` calls (report logs, analytics: 6 calls, 8 findings) moved out of the Voice report into the Reports folder. Files: [test report](2026-12-09-voice-report-endpoints-test.md), [API calls](2026-12-09-voice-report-endpoints-test-api-calls.md)

## 2026-12-09

- **Reports Quickstart fixes** (Done, Rashi with Claude): Reports dev Quickstart updated and published: start/end date required and companyId from the token; webhooks and SFTP; failures via analytics grouped by error; exports by email with status checks; logs need a fields list and counts come from `metadata.total`. Our bugs #1 to #4 re-tested and fixed. Files: [bug check](2026-12-09-reports-bug-check.md)
  - Open: #5 and #6 fresh-chat re-test.
- **Verify MSG91 Reports bugs** (Done, Claude for Rashi): confirmed timezone (deliveryTime in UTC), WhatsApp submitted larger than total, `hideMobiles` masking wrong, metadata exposes internal table names, List Webhooks returns header values unmasked. The 7 Dec all-500s are fixed; email zeros not reproduced. Files: [bug check](2026-12-09-reports-bug-check.md)
- **Connector security bug found** (Blocked, Claude for Rashi): see the 10 Dec entry. Files: [security bug](2026-12-09-connector-url-override-security-bug.md)
