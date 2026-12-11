# OneAPI: task log

Provider: MSG91. Owner: Rashi. Newest date first. Rules: [memory/log-every-task-under-its-module.md](../../../memory/log-every-task-under-its-module.md).

## 2026-12-11

- **Re-test object `sendTo` (OA-ERR-08) and the SQL-looking value block (OA-BRK-07)** (Done, Claude for Rashi): object `sendTo` still answers "queued" and is then dropped with no run and no refused-run entry (no SMS sent): still open (MSG91). A normal apostrophe (`D'Souza`) goes through. A SQL-looking name gets a 403 Cloudflare HTML page from **sokt.io**, the connector's host, not from MSG91: a connector-side problem. A123 part not re-run (already delivered, not a bug). Files: [report](2026-12-11-oneapi-sendto-firewall-retest.md), [API calls](2026-12-11-oneapi-sendto-firewall-retest-api-calls.md)
  - Open: report the sokt.io firewall block in #docstar-internal (waiting for Rashi's yes).
  - Open: send object `sendTo` to MSG91 (reject with 412 or log it as refused).
- **Re-test missing variables (OA-VAR) and malformed email (OA-EML)** (Done, Claude for Rashi): two approved runs of `yestemailotp`. With 6 of 7 variables missing, the API answered "queued", the run was Completed and the email was Submitted with blanks: the API still accepts it ("fixed" only on our side, quickstart section 3). With `boss@`, the API answered "queued", then the request failed "Not a valid Email Address" (plus a 404 "No Data Found" request) while the run shows Completed: still open. Files: [report](2026-12-11-oneapi-variables-email-retest.md), [API calls](2026-12-11-oneapi-variables-email-retest-api-calls.md)
  - Open: add a quickstart line for valid email addresses; send both to MSG91 (check variables and emails at request time).

## 2026-12-10

- **Run the harshad-one-api flow to one mobile** (Done, Claude for Rashi): checked the flow first (on, one SMS step SMS_1, template Mahender, variable `var1`), ran it with `var1` = RASHI, then confirmed in the run logs: the run Completed with no failed requests and the SMS was Submitted (delivery not reported yet at check time). 7 calls; one read call (List the requests of a run step) crashed with a 502 from the connector and passed on retry. Files: [API calls, send round](2026-12-10-one-api-api-calls.md)
  - Open: report the connector 502 in #docstar-internal (waiting for Rashi's yes).
- **Read-only check of the OneAPI run and flow lists** (Done, Claude for Swayam): 3 GET calls, all pass. The `status` filter on the run list now works (docs say it is ignored), the list is not newest first, and Error runs show no reason. Files: [API calls](2026-12-10-one-api-api-calls.md), [test report](../campaign/2026-12-10-campaign-read-test-report.md)
  - Open: update the OneAPI docs for the `status` filter and the list order.
- **Set the owner to Rashi** (Done, Claude for Swayam): assigned on 10 Dec by Swayam. Updated `data/owners.json`, this folder's `ABOUT.md` and `OVERVIEW.md`, the owners table in `mcp-updates/msg91/ABOUT.md` and `AGENTS.md`.
- **Add the One API overview page** (Done, Claude for Swayam): [OVERVIEW.md](OVERVIEW.md) with the servers, docs links, quickstart page, test status and what is left to test.
- **Add the OneAPI (in the Campaign and OneAPI) page to the msg91 quickstart collection** (Done, Claude for Swayam): one-line page linking the dev API docs, published in collection `NPEwf_8joJVu` (org 83451). Files: [quickstart collection log](../general/2026-12-10-quickstart-collection.md)
