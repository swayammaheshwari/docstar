# OneAPI: task log

Provider: MSG91. Owner: Rashi. Newest date first. Rules: [memory/log-every-task-under-its-module.md](../../../memory/log-every-task-under-its-module.md).

## 2026-12-11

- **Re-test object `sendTo` (OA-ERR-08) and the SQL-looking value block (OA-BRK-07)** (Done, Claude for Rashi): object `sendTo` still answers "queued" and is then dropped with no run and no refused-run entry (no SMS sent): still open (MSG91). A normal apostrophe (`D'Souza`) goes through. A SQL-looking name gets a 403 Cloudflare HTML page from **sokt.io**, the connector's host, not from MSG91: a connector-side problem. A123 part not re-run (already delivered, not a bug). Files: [report](2026-12-11-oneapi-sendto-firewall-retest.md), [API calls](2026-12-11-oneapi-sendto-firewall-retest-api-calls.md)
  - Open: report the sokt.io firewall block in #docstar-internal (waiting for Rashi's yes).
  - Open: send object `sendTo` to MSG91 (reject with 412 or log it as refused).
- **Re-test missing variables (OA-VAR) and malformed email (OA-EML)** (Done, Claude for Rashi): two approved runs of `yestemailotp`. With 6 of 7 variables missing, the API answered "queued", the run was Completed and the email was Submitted with blanks: the API still accepts it ("fixed" only on our side, quickstart section 3). With `boss@`, the API answered "queued", then the request failed "Not a valid Email Address" (plus a 404 "No Data Found" request) while the run shows Completed: still open. Files: [report](2026-12-11-oneapi-variables-email-retest.md), [API calls](2026-12-11-oneapi-variables-email-retest-api-calls.md)
  - Open: add a quickstart line for valid email addresses; send both to MSG91 (check variables and emails at request time).

## 2026-12-10

- **Push step "No data Found!"** (Done, Claude for Rashi): reproduced on `hedwig-push-test` to Rashi's number: run Completed, step request Failed "No data Found!" (no registered device). MSG91: wrong Completed status, unclear message; docs: push recipient field missing. Files: [test](2026-12-10-push-no-data-found-test.md)
- **Canvas status for every OneAPI line** (Done, Claude for Rashi): all OneAPI and Batch 5 OneAPI lines marked fixed (for the AI), dependent on MSG91 or not a bug. Files: [canvas re-check](2026-12-10-one-api-canvas-recheck.md)
- **A123 SMS (OA-LLM-08)** (Done, Claude for Rashi): the 8 Dec 17:30 SMS is in the log and delivered; a new run of `harshad-one-api` to Rashi's number (with her yes) was delivered and she received it. The "never appears in the SMS log" part of line 7 is not a bug. Files: [canvas re-check](2026-12-10-one-api-canvas-recheck.md)
- **Fresh-chat test of the quickstart** (Done, Rashi): a run of a slug that doesn't exist was stopped by the AI after a 404, with the real flows listed; in another chat the AI asked for `var1` before running `harshad-one-api`. Both pass.
- **Found: run-list `status` filter now works** (Open follow-up, Claude for Rashi): 13 Error runs against 92 in total. Our quickstart and the "List runs of all OneAPI flows" page still say it is ignored. The refused-runs `requestId` filter is still ignored.
  - Open: fix the quickstart line and the endpoint page.
- **Re-check: unknown flow slug** (Done, Claude for Rashi): still 200 "queued", then "Invalid Flow" (404) in the refused-runs list about 2 s later. Get a OneAPI flow returns 404 for the same slug at once. Files: [bug check](2026-12-10-one-api-bug-check.md), [API calls](2026-12-10-one-api-api-calls.md)
  - Open: MSG91 to return 404 from the run call (MSG91 bug #1).
- **Write the Campaign and OneAPI quickstart** (Done, Claude for Rashi): 10 sections, including "check the flow with Get a OneAPI flow before running" (404 or turned off: do not run) and "queued is not sent"; written into page "campaign and oneapi" (`Y3XI8Sngg3sO`) of collection `NPEwf_8joJVu` and published. The first save was blocked by the sokt.io firewall because the text held a SQL example. Files: [API calls](2026-12-10-one-api-api-calls.md)
- **Bug sheet for MSG91** (Done, Claude for Rashi): "MSG91 OneAPI bugs" sheet with the 12 MSG91 items from the "One API all bugs" message, each with status, what we saw and the fix. Files: [bug check](2026-12-10-one-api-bug-check.md)
  - Open: send the sheet to the MSG91 OneAPI team.
- **Run the harshad-one-api flow to one mobile** (Done, Claude for Rashi): checked the flow first (on, one SMS step SMS_1, template Mahender, variable `var1`), ran it with `var1` = RASHI, then confirmed in the run logs: the run Completed with no failed requests and the SMS was Submitted (delivery not reported yet at check time). 7 calls; one read call (List the requests of a run step) crashed with a 502 from the connector and passed on retry. Files: [API calls, send round](2026-12-10-one-api-read-round-api-calls.md)
  - Open: report the connector 502 in #docstar-internal (waiting for Rashi's yes).
- **Read-only check of the OneAPI run and flow lists** (Done, Claude for Swayam): 3 GET calls, all pass. The `status` filter on the run list now works (docs say it is ignored), the list is not newest first, and Error runs show no reason. Files: [API calls](2026-12-10-one-api-read-round-api-calls.md), [test report](../campaign/2026-12-10-campaign-read-test-report.md)
  - Open: update the OneAPI docs for the `status` filter and the list order.
- **Run the harshad-one-api flow to one mobile** (Done, Claude for Rashi): checked the flow first (on, one SMS step SMS_1, template Mahender, variable `var1`), ran it with `var1` = RASHI, then confirmed in the run logs: the run Completed with no failed requests and the SMS was Submitted (delivery not reported yet at check time). 7 calls; one read call (List the requests of a run step) crashed with a 502 from the connector and passed on retry. Files: [API calls, send round](2026-12-10-one-api-api-calls.md)
  - Open: report the connector 502 in #docstar-internal (waiting for Rashi's yes).
- **Read-only check of the OneAPI run and flow lists** (Done, Claude for Swayam): 3 GET calls, all pass. The `status` filter on the run list now works (docs say it is ignored), the list is not newest first, and Error runs show no reason. Files: [API calls](2026-12-10-one-api-api-calls.md), [test report](../campaign/2026-12-10-campaign-read-test-report.md)
  - Open: update the OneAPI docs for the `status` filter and the list order.
- **Set the owner to Rashi** (Done, Claude for Swayam): assigned on 10 Dec by Swayam. Updated `data/owners.json`, this folder's `ABOUT.md` and `OVERVIEW.md`, the owners table in `mcp-updates/msg91/ABOUT.md` and `AGENTS.md`.
- **Add the One API overview page** (Done, Claude for Swayam): [OVERVIEW.md](OVERVIEW.md) with the servers, docs links, quickstart page, test status and what is left to test.
- **Add the OneAPI (in the Campaign and OneAPI) page to the msg91 quickstart collection** (Done, Claude for Swayam): one-line page linking the dev API docs, published in collection `NPEwf_8joJVu` (org 83451). Files: [quickstart collection log](../general/2026-12-10-quickstart-collection.md)

## 2026-12-09

- **Re-run the 35 failed suite cases** (Done, Claude for Rashi): 25 pass, 7 fail (6 MSG91, 1 DocStar search), 3 not run (export emails the alert list, cost, size limit). Files: [bug check](2026-12-10-one-api-bug-check.md), [API calls](2026-12-10-one-api-api-calls.md)
- **Re-check the "One API all bugs" list** (Done, Claude for Rashi): 11 still present, 3 partly fixed, 6 fixed, 7 not a bug, 1 answered (the 17:30 A123 SMS was delivered). 3-day logs, 100-row email cap and missing flow field are not bugs. Files: [bug check](2026-12-10-one-api-bug-check.md), [API calls](2026-12-10-one-api-api-calls.md)
- **Multi-step flows and analytics at the OneAPI address** (Done, Claude for Rashi): built SMS_1 → (failed) → Wait 10 min → SMS_2 on the test flow; analytics works at the OneAPI address and returns 401 at the Campaign address. Files: [API calls](2026-12-10-one-api-api-calls.md)
- **Fix the connector tool descriptions** (Done, Claude for Rashi): `call_any_read_api_of_msg91_dev` and `call_any_api_of_msg91_dev` now say `get_msg91_dev_api_docs`.
- **Fix "Create a OneAPI flow"** (Done, Claude for Rashi): full field object rule and a working SMS body; published.
- **Add 4 OneAPI pages** (Done, Claude for Rashi): Add a step, Update a step, Link steps, Get delivery numbers, at the OneAPI address; published and re-run exactly as documented (extra test step deleted).
- **LLM re-test OA-LLM-02/03** (Done, Rashi): fresh chat; the AI asked for `var1` before the preview; SMS delivered with Rashi's value. No skill rule needed.
- **Found: Campaign address returns another company's runs** (Open follow-up, Claude for Rashi): `/api/v5/campaign/api/companyLogs` returned `<other company>`'s 638 runs. Files: [bug check](2026-12-10-one-api-bug-check.md)
  - Open: report to MSG91 as a possible data exposure.
- **Found: fallback wait fails with no reason** (Open follow-up, Claude for Rashi): first step with 0 recipients → wait "Failed", next step never ran, run Error with `message: null`.
  - Open: report to MSG91.
- **DocStar items** (Open follow-up): docs search doesn't cover the campaign collection (OA-CON-02); sokt.io firewall blocks SQL-looking text (OA-BRK-07).
  - Open: raise both with the DocStar team; report in #docstar-internal.

## 2026-12-08

- **Fix the skill's tool names** (Done, Claude for Rashi): `dummy_msg91` tool names replaced with the `msg91_dev` ones in the msg91_dev skill (15 places, nothing else changed).
- **Test every OneAPI endpoint** (Done, Claude for Rashi): create, update, turn on/off, run, check result, steps, requests, archive on flow `testing-hedwig-oneapi-8-dec`; all answer as documented; runs answer 200 "queued" for bad calls. Request bodies not saved (chat summarised). Files: [API calls](2026-12-10-one-api-api-calls.md)
- **Add "List refused OneAPI runs" and "List runs of all OneAPI flows"** (Done, Claude for Rashi): new pages in the OneAPI module of collection `_U1dv6azr_Di`, published. Files: [API calls](2026-12-10-one-api-api-calls.md)
