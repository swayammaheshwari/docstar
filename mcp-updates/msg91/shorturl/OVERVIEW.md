# Short URL: overview

URL shortener: turn long links into short, trackable, branded links and follow clicks.

## At a glance

- **Owner:** Yogesh.
- **MCP servers:**
  - `msg91_shorturl` (prod): https://mcp.docstar.io/connector/msg91_shorturl
  - `msg91_shorturl_dev` (dev): https://mcp.docstar.io/connector/msg91_shorturl_dev
- **Dev API docs (read these first):** https://app.docstar.io/p/llms.txt?collectionId=kbWdLroPMD5i
- **Quickstart page:** https://msg91-quickstart.docstar.io/short-url
- **Quickstart collection:** `msg91 quickstart` (`NPEwf_8joJVu`, org MSG91 internal); the `msg91_dev` skill links every page.
- **Quickstart rules (from the bugs, approved 10 Dec):** [QUICKSTART.md](QUICKSTART.md), also published on the quickstart page above.
- **Task log:** [TASKS.md](TASKS.md). **About:** [ABOUT.md](ABOUT.md).

## Testing so far

QA flagged Short URL and File Hosting as the main issues on 9 Dec (batch 4).

## Still to test

- Re-test against the 9 Dec QA findings.

## How to test

1. Read the dev API docs link above, then the quickstart page.
2. Call read endpoints first; ask for a yes before anything that sends, creates, changes or deletes.
3. Save every call with payload and response (redacted) under this folder, log the task in `TASKS.md`, and push.
