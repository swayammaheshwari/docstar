# Reports: overview

Unified analytics for SMS, WhatsApp, email, voice, OTP, RCS, push and short URL performance in one dashboard.

## At a glance

- **Owner:** Rashi.
- **MCP servers:**
  - `msg91_reports` (prod): https://mcp.docstar.io/connector/msg91_reports
  - `msg91_reports_dev` (dev): https://mcp.docstar.io/connector/msg91_reports_dev
- **Dev API docs (read these first):** https://msg91-reports-dev.docstar.io/llms.txt
- **Quickstart page:** https://msg91-quickstart.docstar.io/reports
- **Quickstart collection:** `msg91 quickstart` (`NPEwf_8joJVu`, org MSG91 internal); the `msg91_dev` skill links every page.
- **Quickstart rules (from the bugs, approved 10 Dec):** [QUICKSTART.md](QUICKSTART.md), also published on the quickstart page above.
- **Task log:** [TASKS.md](TASKS.md). **About:** [ABOUT.md](ABOUT.md).

## Testing so far

The `/api/v5/report/*` calls (report logs, analytics: 6 calls, 8 findings) were tested on 9 Dec and moved here from Voice.

## Still to test

- Test the other report routes (SMS, WhatsApp, email, OTP, RCS, push, short URL).
- Fix or confirm the country and timezone mismatches from the 9 Dec test.

## How to test

1. Read the dev API docs link above, then the quickstart page.
2. Call read endpoints first; ask for a yes before anything that sends, creates, changes or deletes.
3. Save every call with payload and response (redacted) under this folder, log the task in `TASKS.md`, and push.
