# RCS: overview

RCS Business Messaging: branded, rich-media and interactive messages delivered in the user's SMS inbox.

## At a glance

- **Owner:** Rashi.
- **MCP servers:**
  - `msg91_rcs` (prod): https://mcp.docstar.io/connector/msg91_rcs
  - `msg91_rcs_dev` (dev): https://mcp.docstar.io/connector/msg91_rcs_dev
- **Dev API docs (read these first):** https://app.docstar.io/p/llms.txt?collectionId=AmfKlOsEZ0A7
- **Quickstart page:** https://msg91-quickstart.docstar.io/rcs
- **Quickstart collection:** `msg91 quickstart` (`NPEwf_8joJVu`, org MSG91 internal); the `msg91_dev` skill links every page.
- **Quickstart rules (from the bugs, approved 10 Dec):** [QUICKSTART.md](QUICKSTART.md), also published on the quickstart page above.
- **Task log:** [TASKS.md](TASKS.md). **About:** [ABOUT.md](ABOUT.md).

## Testing so far

QA canvas findings for RCS synced on 9 Dec (batch 2).

- 11 Dec: Jio delivery cases RCS-SNT-01, RCS-SNT-04 and RCS-SNR-01 re-tested with fresh sends: still failing on `Trans_testrscfirstsanity` ("Unauthorized") and `iPromo_NewChange` ("Failed to fetch token from jio parent"). [Report](2026-12-11-rcs-jio-delivery-retest.md).

## Still to test

- Re-test the RCS dev endpoints against the 9 Dec QA findings.

## How to test

1. Read the dev API docs link above, then the quickstart page.
2. Call read endpoints first; ask for a yes before anything that sends, creates, changes or deletes.
3. Save every call with payload and response (redacted) under this folder, log the task in `TASKS.md`, and push.
