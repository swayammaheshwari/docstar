# Email: task log

Provider: MSG91. Owner: Yogesh. Newest date first. Rules: [memory/log-every-task-under-its-module.md](../../../memory/log-every-task-under-its-module.md).

## 2026-12-10

- **Find why Email `reports-event-wise` returns zeros** (Done, Claude for Yogesh): `GET /api/v5/email/reports-event-wise` (also `reports-day-wise` and `reports/graph-report`) reads the MySQL `daily_logs` table, which nothing fills any more (checked on every emailer branch). The panel's numbers come from the Reports service (`GET /api/v5/report/analytics/mail`, BigQuery): 2,659 total and 1,928 delivered for 1-9 Dec, while the Email endpoints return 0 for every event. `GET /api/v5/email/email-logs` times out for a whole day or wider and works on 1-hour windows.
  - Open: Email team to remove these endpoints or point them at the Reports data; make `email-logs` answer on wide windows.
- **Re-test the SMTP credentials read** (Done, Claude for Yogesh): `GET /api/v5/email/smtp-credentials`: security issue reported (details kept in Slack). Fix belongs in the emailer repo (hide the field in list and show responses).
- **Check the "Send a test email" docs** (Done, Claude for Yogesh): the published body has `from` as a string, `status_id: 0` and `variables` as a string, so following it gets a 422. Cause: the spec builds `from`, `to` and `cc` with `allOf` + `$ref`, which DocStar doesn't expand. Also missing: test recipients must be users of your own company (at most 5 in `to`, 1 in `cc`, 6 in total).
  - Open: flatten the request body in emailer `api-docs`, with a description and example per field.
- **Write the quickstart rules from the bugs** (Done, Claude for Swayam): rules drafted from the tests and the 9 Dec QA canvas, approved by Swayam, saved as [QUICKSTART.md](QUICKSTART.md) and published on the quickstart page. Open: owner to re-test whether each bug is still present and trim rules that are fixed.
- **Add the Email overview page** (Done, Claude for Swayam): [OVERVIEW.md](OVERVIEW.md) with the servers, docs links, quickstart page, test status and what is left to test.
- **Add the Email page to the msg91 quickstart collection** (Done, Claude for Swayam): one-line page linking the dev API docs, published in collection `NPEwf_8joJVu` (org 83451). Files: [quickstart collection log](../general/2026-12-10-quickstart-collection.md)
