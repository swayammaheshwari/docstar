# One API: overview

Dynamic multi-channel messaging: switch channels, update templates and set fallback logic from the dashboard in real time, without code changes or redeploying. Also covers OTP routing and alerts.

## At a glance

- **Owner:** unassigned.
- **MCP servers:**
  - `no own server: the OneAPI module of msg91_campaign_testing` (dev)
- **Dev API docs (read these first):** https://app.docstar.io/p/llms.txt?collectionId=_U1dv6azr_Di
- **Quickstart page:** https://msg91-quickstart.docstar.io/campaign-and-oneapi
- **Quickstart collection:** `msg91 quickstart` (`NPEwf_8joJVu`, org MSG91 internal); the `msg91_dev` skill links every page.
- **Task log:** [TASKS.md](TASKS.md). **About:** [ABOUT.md](ABOUT.md).

## Testing so far

Rashi tested One API on 7 Dec (not in her list); no test logged in this repo.

## Still to test

- Assign an owner.
- Test the OneAPI module, including "Check the result of a OneAPI run".
- Decide whether OneAPI gets its own quickstart page (today it shares the Campaign one).

## How to test

1. Read the dev API docs link above, then the quickstart page.
2. Call read endpoints first; ask for a yes before anything that sends, creates, changes or deletes.
3. Save every call with payload and response (redacted) under this folder, log the task in `TASKS.md`, and push.
