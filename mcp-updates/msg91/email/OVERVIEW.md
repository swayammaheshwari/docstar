# Email: overview

Transactional and campaign email over API or SMTP, with templates, domain verification, statistics, validation and webhooks.

## At a glance

- **Owner:** Yogesh.
- **MCP servers:**
  - `msg91_email` (prod): https://mcp.docstar.io/connector/msg91_email
  - `msg91_email_dev` (dev): https://mcp.docstar.io/connector/msg91_email_dev
- **Dev API docs (read these first):** https://app.docstar.io/p/llms.txt?collectionId=xRtfXs6uRjU7
- **Quickstart page:** https://msg91-quickstart.docstar.io/email
- **Quickstart collection:** `msg91 quickstart` (`NPEwf_8joJVu`, org MSG91 internal); the `msg91_dev` skill links every page.
- **Quickstart rules (from the bugs, approved 10 Dec):** [QUICKSTART.md](QUICKSTART.md), also published on the quickstart page above.
- **Task log:** [TASKS.md](TASKS.md). **About:** [ABOUT.md](ABOUT.md).

## Testing so far

QA canvas findings for Email synced on 9 Dec (batch 1).

## Still to test

- Re-test against the 9 Dec QA findings.

## How to test

1. Read the dev API docs link above, then the quickstart page.
2. Call read endpoints first; ask for a yes before anything that sends, creates, changes or deletes.
3. Save every call with payload and response (redacted) under this folder, log the task in `TASKS.md`, and push.
