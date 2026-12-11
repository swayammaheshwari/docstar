# SMS: check of the canvas "Issues faced - SMS" list (11 Dec 2026)

Run by Claude for Swayam on test.msg91.com through the msg91_dev connector. Read-only: nothing was created, changed or sent. Compared against the SMS dashboard collection (`msg91-sms-dashboard.docstar.io`, 94 dashboard URLs plus the 25 added on 11 Dec).

| # | Canvas item | Result | Owner of the fix |
| --- | --- | --- | --- |
| 1 | No endpoint to list archived templates; searching an archived name says "does not exist" | **Confirmed.** `getAllSmsTemplate` rows carry `archive` ("0"), but `archive=1`, `archived=1`, `is_archive=1` and `status=archived` were all ignored: same 85 templates, `totalEntityCount` 85. Only archiving exists (`addTemplateToArchive`, `archiveDltAiTemplate`). | MSG91 (add a filter or an endpoint) |
| 2 | No endpoint to upload a CSV and bulk-send | **Confirmed.** None in the dashboard collection (the CSV import is phonebook only). | MSG91 / feature gap |
| 3 | No endpoint to add a fallback template | **Confirmed.** None. | MSG91 / feature gap |
| 4 | No endpoint to duplicate a template | **Confirmed.** None (`addTemplate` creates from scratch). | MSG91 / feature gap |
| 5 | No endpoint to export a template | **Confirmed.** Only `exportBlockedNumbers` exists. | MSG91 / feature gap |
| 6 | Template count 84, actual 182 | **Not reproduced here.** This account now returns 85 (84 on 10 Dec, +1 template created today). Archived ones are not counted, so 182 may include archived or be another account. Needs the QA account and panel count. | Check with Suhani |
| 7 | Archived template searched by name "does not exist" | Same cause as #1: the list never returns archived rows. | MSG91 |
| 8 | No manual send without a template | **Confirmed.** `Send SMS` takes a template; the dashboard collection has no free-text send. | MSG91 / DLT rule, feature gap |
| 9 | SMS stays pending, never delivered | **Not checked.** Needs a real send and delivery-log check (needs a yes). | Swayam |
| 10 | No endpoint to add a sender id | **Confirmed.** Only `getSenderIds` (list) exists. | MSG91 / feature gap |

Calls made (all GET, Bearer, no body): `GET /api/v5/sms/getAllSmsTemplate` with query `archive=1`, `archived=1`, `is_archive=1`, `status=archived` (each 200, same 85 rows, `hasError` false); docs reads of the dashboard `llms.txt` pages. The response bodies list template text and ids and are not copied here.

## Numbers canvas items (same check)

1. **Hard to find.** The connector's top-level docs list (`get_msg91_dev_api_docs`) has no Numbers module at all (WhatsApp, Campaign, SMS, OTP, OTP Widget, Email, Segmento, Voice, RCS, Hello, Subaccount, OneAPI), and `search_msg91_dev_docs` finds nothing for "numbers". So a numbers question lands on WhatsApp or SMS numbers. Numbers endpoints work only when called by path (`/api/v5/numbers/...`). The Numbers quickstart rule already tells the AI to use that path.
2. **Assign incoming calls to an agent.** Real endpoint is in Voice ("Change where a number's calls go", `type` direct/team/divert/flow/hello); already a Voice quickstart rule. Numbers itself has none.
3. **Webhooks and events.** Callbacks (keyword, webhook URL, header) are readable from the integrated numbers list; there is no separate events list. Header values are unmasked (already a Numbers rule).
