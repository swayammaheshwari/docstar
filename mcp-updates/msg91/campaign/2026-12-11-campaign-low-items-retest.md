# Campaign: re-test of CON-04 / CRT-02, CRT-03, CRT-09 and the script-environment note, 2026-12-11

Re-tested by Claude for Rashi at 18:08 IST in the msg91testwhatsapp company, through the `msg9-test` connector (MSG91 dev, `https://test.msg91.com/api/v5/campaign/api`). 11 calls; the 5 writes were approved by Rashi. Nothing was sent. Calls: [API calls](2026-12-11-campaign-low-items-retest-api-calls.md). Earlier result: [10 Dec re-test](2026-12-10-campaign-retest-report.md) (items 20 to 22 and the security note).

| Item | Result | Whose fix |
|---|---|---|
| CON-04: JSON replies labelled `text/html` | **Still open.** Every Campaign response today, success or error, had `content-type: text/html; charset=UTF-8`. | Campaign team (server header) |
| CRT-02: `errors` is a string or a list | **Still open.** String on 404 (`"Not Found"`, `"Invalid parameter getAll!"`) and 403; list on 412 (`["The name format is invalid."]`). | Campaign team |
| New: bad date returns 403 | `campaignLogs?startDate=not-a-date` → **403** "Date must be provided in 'dd-mm-yyyy' or 'yyyy-mm-dd' format". 403 means "no permission"; this should be 400 or 412. | Campaign team |
| CRT-03: unclear name error | **Still open.** `POST /campaigns {"name":"QA@#"}` → 412 "The name format is invalid." with no hint of the rule. The docs do state the rule (3-50 characters, starts with a letter or digit, then letters, digits, underscores and spaces). Nothing was created. | Campaign team (message text) |
| CRT-09: no API for ready-made campaign templates | **Still a gap.** None of the 6 modules (Campaigns, Run campaigns, Flow actions, Logs and reports, Reference data, OneAPI) has one; docs search finds nothing. Closest: Copy a campaign. | Campaign team (feature request) |
| Script-step environment (review item) | **Checked with a names-only script** (nothing used or called). Result shared with the dev team; kept out of this public repo. Follow-up needed by the dev team. | Campaign team (script engine settings) |

## Also seen

- The script test still answers with a Java stack trace (16 lines) and `hasError: false` although the script failed (FLW-16, still open).
- Saving the script step with `module_data: {"filterId": 5}` replaced the step's links (documented behaviour of Update a node). Test campaign only.

## What we can do on our side

- CON-04 / CRT-02: a quickstart line so agents parse Campaign replies as JSON whatever the content type, and read `errors` as either a string or a list.
- CRT-03: a quickstart line with the name rule, so agents pick a valid name first time.
- CRT-09 and the script environment: nothing on our side; report to the Campaign team.

## Test data

`QA Retest Flow 10 Dec` (id 11370) was restored for the script check and archived again at 18:09 IST. Its script step now holds the names-only check script.
