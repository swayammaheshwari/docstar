# User: overview

Account, company and user settings, including IP security and login tokens, as exercised in the 7 Dec MCP test.

## At a glance

- **Owner:** Swayam Maheshwari.
- **MCP servers:**
  - `msg91_user_dev` (dev): https://mcp.docstar.io/connector/msg91_user_dev
- **Dev API docs (read these first):** https://app.docstar.io/p/llms.txt?collectionId=nTKmnYIBX6F1
- **Quickstart page:** https://msg91-quickstart.docstar.io/user
- **Quickstart collection:** `msg91 quickstart` (`NPEwf_8joJVu`, org MSG91 internal); the `msg91_dev` skill links every page.
- **Task log:** [TASKS.md](TASKS.md). **About:** [ABOUT.md](ABOUT.md).

## Testing so far

Exercised in the 7 Dec MCP test; no test is logged in this repo yet.

## Still to test

- Run and log a test: read endpoints first (profile, company, IP security, login tokens), then writes with a yes.
- Save the calls with payload and response, redacted.
- Write the User quickstart rules.

## How to test

1. Read the dev API docs link above, then the quickstart page.
2. Call read endpoints first; ask for a yes before anything that sends, creates, changes or deletes.
3. Save every call with payload and response (redacted) under this folder, log the task in `TASKS.md`, and push.
