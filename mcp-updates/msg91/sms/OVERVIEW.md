# SMS: overview

Bulk transactional and promotional SMS through APIs and the dashboard. Includes India DLT registration, sender IDs, delivery reports and webhooks.

## At a glance

- **Owner:** Swayam Maheshwari (SMS dashboard).
- **MCP servers:**
  - `msg91_sms_dashboard` (prod): https://mcp.docstar.io/connector/msg91_sms_dashboard
- **Dev API docs (read these first):** https://msg91-sms-dashboard.docstar.io/llms.txt
- **Quickstart page:** https://msg91-quickstart.docstar.io/sms
- **Quickstart collection:** `msg91 quickstart` (`NPEwf_8joJVu`, org MSG91 internal); the `msg91_dev` skill links every page.
- **Quickstart rules (from the bugs, approved 10 Dec):** [QUICKSTART.md](QUICKSTART.md), also published on the quickstart page above.
- **Task log:** [TASKS.md](TASKS.md). **About:** [ABOUT.md](ABOUT.md).

## Testing so far

Read and safe calls tested on 9 Dec (22 calls, 19 bugs indexed); 8 endpoints documented and republished.

## Still to test

- Write-path tests: add template, template versions and a real send (each needs a yes).
- Re-test the 4 endpoints that still fail from 7 Dec.
- Document the other ~59 endpoints from tests.

## How to test

1. Read the dev API docs link above, then the quickstart page.
2. Call read endpoints first; ask for a yes before anything that sends, creates, changes or deletes.
3. Save every call with payload and response (redacted) under this folder, log the task in `TASKS.md`, and push.
