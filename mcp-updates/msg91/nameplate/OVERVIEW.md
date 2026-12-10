# Nameplate: overview

Details to be added: no public page was found for this service. Its MCP server is `msg91_nameplate_dev`, whose URL path is `nameplate_api_msg91_proxy_authkey`.

## At a glance

- **Owner:** Swayam Maheshwari.
- **MCP servers:**
  - `nameplate_api_msg91_proxy_authkey (msg91_nameplate_dev)` (dev)
- **Dev API docs (read these first):** https://app.docstar.io/p/llms.txt?collectionId=n0W-XtQgVwi8
- **Quickstart page:** https://msg91-quickstart.docstar.io/nameplate
- **Quickstart collection:** `msg91 quickstart` (`NPEwf_8joJVu`, org MSG91 internal); the `msg91_dev` skill links every page.
- **Quickstart rules (from the bugs, approved 10 Dec):** [QUICKSTART.md](QUICKSTART.md), also published on the quickstart page above.
- **Task log:** [TASKS.md](TASKS.md). **About:** [ABOUT.md](ABOUT.md).

## Testing so far

No test logged.

## Still to test

- Test the flow in the collection description: Meta capabilities, create inbox, query threads, send.
- Confirm what the service is and fill in `ABOUT.md`.

## How to test

1. Read the dev API docs link above, then the quickstart page.
2. Call read endpoints first; ask for a yes before anything that sends, creates, changes or deletes.
3. Save every call with payload and response (redacted) under this folder, log the task in `TASKS.md`, and push.
