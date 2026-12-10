# One API: bug check (8 to 10 Dec 2026)

Tester: Rashi with Claude, through the `msg9-test` connector (Msg91 dev, test.msg91.com). Source list: the "One API all bugs" message and the OneAPI tab of the "MSG91 MCP Test Suite" sheet (140 cases: 64 Pass, 35 Fail, 41 Blocked on 7 Dec).

Every call behind this page is in [2026-12-10-one-api-api-calls.md](2026-12-10-one-api-api-calls.md). Sends went only to Rashi's own test number and email (`<phone>`, `<email>`).

## What was tested

- The OneAPI docs path through the connector: skill → campaign collection (`_U1dv6azr_Di`) → OneAPI module → endpoint `.openapi.yml`.
- Every OneAPI endpoint for real: list, get, create, update (rename), turn off, archive, run, check the result, steps, requests, refused runs, runs of all flows.
- Multi-step flows at the OneAPI address: add a step, add a wait, set the wait, link the fallback, delete a step.
- Delivery numbers (analytics) at both addresses.
- All 35 suite cases that failed on 7 Dec, re-run on 9 Dec: 25 pass, 7 fail, 3 not run.
- Every item in the "One API all bugs" message, re-checked on 9 and 10 Dec.
- Reports logs and exports used to check the "silent failure" and "missing feature" items.
- Two LLM-behaviour cases (OA-LLM-02/03) re-tested by Rashi in a fresh chat.

## Our bugs (docs / MCP)

| # | Bug | Status | What was done |
|---|---|---|---|
| 1 | Skill used old tool names (`get_dummy_msg91_api_docs`, `call_any_read_api_of_dummy_msg91`, `call_any_api_of_dummy_msg91`, `search_dummy_msg91_docs`) | Fixed | Replaced with the `msg91_dev` names in the skill, 15 places, nothing else changed (8 Dec). |
| 2 | Built-in tool descriptions of `call_any_read_api_of_msg91_dev` and `call_any_api_of_msg91_dev` said `get_dummy_msg91_api_docs` | Fixed | Updated with Update Built-in Tool Description (9 Dec). |
| 3 | No documented way to see why a run was refused (OA-RPT-10) | Fixed | Added and published "List refused OneAPI runs" (`GET /oneapi/api/requestIdError`) (8 Dec). |
| 4 | No list of all OneAPI runs | Fixed | Added and published "List runs of all OneAPI flows" (`GET /oneapi/api/companyLogs`) (8 Dec). |
| 5 | "Create a OneAPI flow" said a field only needs `value`; `{"value": 4}` returns 412 | Fixed | Page rewritten with the full field object rule and a working SMS body; published (9 Dec). |
| 6 | Flow actions and analytics documented only at the Campaign address, which fails for OneAPI flows (OA-FLW-05/06, OA-RPT-09) | Fixed | Added and published Add a step, Update a step, Link steps, Get delivery numbers in the OneAPI module; all 4 re-run as documented (9 Dec). |
| 7 | LLM picks a placeholder `var1` / previews before asking (OA-LLM-02/03) | Fixed | No rule needed: the docs already lead there. Rashi re-tested in a fresh chat on 9 Dec: the AI asked for `var1` first. |
| 8 | Campaign and OneAPI quickstart page was empty | Fixed | Written and published in collection `NPEwf_8joJVu` (page "campaign and oneapi") with 10 sections, including "check the flow before running" (10 Dec). |
| 9 | `search_msg91_dev_docs` finds nothing for OneAPI (OA-CON-02) | Open | It only searches the Msg91 dev collection. Needs a DocStar change to include the product collections; workaround (a line in the tool description) not done. |
| 10 | The sokt.io firewall blocks SQL-looking text with a 403 HTML page (OA-BRK-07) | Open | Confirmed on 9 Dec on a run, and again on 10 Dec when it blocked our own docs update. Needs the DocStar / sokt.io team. |
| 11 | Main MSG91 connector refuses its saved sign-in | Open | Still asks to re-authorise on 9 Dec. Rashi to sign in again. |

## MSG91 bugs (backend)

The same 12 rows are in the "MSG91 OneAPI bugs" sheet.

| # | Bug | Test cases | Status | What we saw |
|---|---|---|---|---|
| 1 | Unknown flow slug returns 200 "queued" | OA-ERR-12, OA-ERR-01 | Confirmed | Re-checked 10 Dec: 200 "queued", then "Invalid Flow" (404) in `requestIdError` about 2 s later. Traceable now, but the call should return 404. |
| 2 | `mobiles: null` and `email: null` accepted | OA-BRK-08 | Confirmed | 200; counted as 1 contact; run ended Error with no message. |
| 3 | `sendTo` as an object accepted, then lost | OA-ERR-08 | Confirmed | 200; no run, no log row, not in `requestIdError`. |
| 4 | Missing template variable sent blank | OA-PRE-06 | Confirmed | SMS Delivered as "... balance:  now." |
| 5 | Malformed email ("boss@") accepted | OA-EML-13 | Confirmed | 200; run "Completed" though its request failed "Not a valid Email Address". |
| 6 | Large attachment, no size limit | OA-EML-09 | Confirmed | 30 MB .mp4 accepted, email step Submitted, no mail-log row, never arrived. |
| 7 | Object-`sendTo` run missing from the SMS log | OA-ERR-08 | Confirmed | Same as #3. |
| 8 | URL-attachment runs "never reach the email log" | OA-EML-05/07/08 | Confirmed (partly) | Not silent: MSG91-storage URL, base64 and 3 files Delivered; broken link and .exe rejected with clear reasons. A valid w3.org PDF is rejected with only "file path is invalid". |
| 9 | GET on the run URL returns 418, not 405 | OA-ERR-10 | Confirmed | 418 "The GET method is not supported for this route." |
| 10 | Missing `data` / empty `sendTo` returns 412, not 400 | OA-ERR-06/07 | Confirmed | 412 "data.sendTo key is required" (clear message; minor). |
| 11 | No per-run cost view | OA-CHN-12 | Confirmed (partly) | SMS and email logs give `credit` per message, filterable by `campaignRequestId`; no per-run total. |
| 12 | Push / Apps recipient field undocumented | OA-PRE-04 | Not checked | No push flow in the test account; MSG91 has to say which field identifies the recipient. |

Also seen, not in the original list:
- The Campaign address (`/api/v5/campaign/api/companyLogs`) returned another company's runs (`<other company>`, 638 runs) and analytics returned 401; the OneAPI address returns our company. Possible data exposure: Confirmed, reported in the bug check only.
- Fallback wait step: when the first step had 0 recipients, the 10-minute wait ended "Failed", the next step never ran, run Error with no message. Confirmed once.

## Items from the "One API all bugs" message that are not bugs

| Item | Result |
|---|---|
| Hinglish "A123" run never in the SMS log (OA-LLM-08) | Not a bug: the 8 Dec 17:30 SMS to `<phone-2>` is Delivered (flow `harshad-one-api`). |
| No OneAPI export (OA-RPT-03/06) | Exists in Reports ("Create One API Export"); listing exports works. Creating one was not run: it emails the company's alert addresses. |
| Message logs cover only 3 days (OA-RPT-08) | Not a bug: SMS logs for 1 to 9 Dec returned 219 rows. Only "Public Logs" is limited to 4 days. |
| Email logs cap at 100 rows | Not a bug: `limit=200` returned 200 of 1,596. 100 is the default page size. |
| SMS rows have no flow field | Not a bug: rows have `campaignName` (flow slug), `campaignRequestId`, `nodeId`. (`flowID` holds the template id.) |
| Channels fire in parallel (OA-CHN-06 to 10) | By design; order and fallbacks come from linked steps, now documented and tested. |
| 10,000-character value can't be sent (OA-BRK-06) | Not a bug: an over-long variable fails with "DLT Template variable exceeded max length"; the stall was the chat. |

## Test data

- Flow "Testing Hedwig OneAPI 8 Dec skill check" (`testing-hedwig-oneapi-8-dec`): active; now SMS_1 → (failed) → Wait 10 min → SMS_2.
- Flow "Testing Hedwig OneAPI 9 Dec renamed": created, renamed, turned off and archived on 9 Dec.
- Messages sent (9 and 10 Dec): about 6 SMS to `<phone>` and 10 emails to `<email>`, plus one to "boss@" (failed as expected).
