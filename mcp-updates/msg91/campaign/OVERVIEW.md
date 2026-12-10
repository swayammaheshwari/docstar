# Campaign: overview

Event-based marketing automation: build campaign flows, launch them and read campaign reports.

## At a glance

- **Owner:** Rashi.
- **MCP servers:**
  - `msg91_campaign` (prod): https://mcp.docstar.io/connector/msg91_campaign
  - `msg91_campaign_testing` (testing): https://mcp.docstar.io/connector/msg91_campaign_testing
- **Dev API docs (read these first):** https://app.docstar.io/p/llms.txt?collectionId=_U1dv6azr_Di
- **Quickstart page:** https://msg91-quickstart.docstar.io/campaign-and-oneapi
- **Quickstart collection:** `msg91 quickstart` (`NPEwf_8joJVu`, org MSG91 internal); the `msg91_dev` skill links every page.
- **Quickstart rules (from the bugs, approved 10 Dec):** [QUICKSTART.md](QUICKSTART.md), also published on the quickstart page above.
- **Task log:** [TASKS.md](TASKS.md). **About:** [ABOUT.md](ABOUT.md).

## Testing so far

QA reported on 9 Dec that the Campaign APIs could not be used; no own test logged.

## Still to test

- Find out why the Campaign APIs could not be used (QA, 9 Dec) and re-test.
- Check a campaign run's result with its `request_id`: runs answer 200 "queued" even when nothing is sent.

## How to test

1. Read the dev API docs link above, then the quickstart page.
2. Call read endpoints first; ask for a yes before anything that sends, creates, changes or deletes.
3. Save every call with payload and response (redacted) under this folder, log the task in `TASKS.md`, and push.
