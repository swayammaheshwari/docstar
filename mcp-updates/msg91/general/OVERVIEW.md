# General: overview

Updates that cover several services at once, plus the core `msg91_dev` server and the MSG91 Dashboard APIs server (`msg91_internal`).

## At a glance

- **Owner:** none, by design. General is a common area, not a service.
- **MCP servers:**
  - `msg91_internal` (prod): https://mcp.docstar.io/connector/msg91_internal
  - `msg91_dev` (dev): https://mcp.docstar.io/connector/msg91_dev
- **Dev API docs (read these first):** https://app.docstar.io/p/llms.txt?collectionId=Pfd0Jo-OuiWj
- **Quickstart page:** none yet.
- **Quickstart collection:** `msg91 quickstart` (`NPEwf_8joJVu`, org MSG91 internal); the `msg91_dev` skill links every page.
- **Task log:** [TASKS.md](TASKS.md). **About:** [ABOUT.md](ABOUT.md).

## Testing so far

The core dev server's skill now links the per-product quickstarts (10 Dec).

## Still to test

- Assign an owner.
- Test `msg91_internal` (MSG91 Dashboard APIs) end to end.
- Add pages for Hello, OTP and Subaccount to the quickstart collection once their docs links exist.

## How to test

1. Read the dev API docs link above, then the quickstart page.
2. Call read endpoints first; ask for a yes before anything that sends, creates, changes or deletes.
3. Save every call with payload and response (redacted) under this folder, log the task in `TASKS.md`, and push.
