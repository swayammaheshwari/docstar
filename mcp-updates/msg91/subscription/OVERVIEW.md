# Subscription: overview

The account's plans, credits and payments: plan purchase, auto-renewal, auto-recharge and payment logs, as exercised in the 7 Dec MCP test.

## At a glance

- **Owner:** Swayam Maheshwari.
- **MCP servers:**
  - `msg91_subscription_dev` (dev): https://mcp.docstar.io/connector/msg91_subscription_dev
- **Dev API docs (read these first):** https://app.docstar.io/p/llms.txt?collectionId=uAjlFa0UcIGl
- **Quickstart page:** https://msg91-quickstart.docstar.io/subscription
- **Quickstart collection:** `msg91 quickstart` (`NPEwf_8joJVu`, org MSG91 internal); the `msg91_dev` skill links every page.
- **Task log:** [TASKS.md](TASKS.md). **About:** [ABOUT.md](ABOUT.md).

## Testing so far

Read-only round done 2026-12-10: 7 of 10 GET endpoints passed, 3 differ from the docs. See `2026-12-10-subscription-read-test-report.md`. Write endpoints (money moving) not tested yet.

## Still to test

- Run and log a test: plans, company plans, service credits and payment logs (reads) first.
- Writes that move money (plan purchase, auto-recharge, payments) only with an explicit yes and never in a real account.
- Write the Subscription quickstart rules.

## How to test

1. Read the dev API docs link above, then the quickstart page.
2. Call read endpoints first; ask for a yes before anything that sends, creates, changes or deletes.
3. Save every call with payload and response (redacted) under this folder, log the task in `TASKS.md`, and push.
