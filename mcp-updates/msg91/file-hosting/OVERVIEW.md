# File Hosting: overview

Folders, file uploads and public file URLs, for hosting the files other services send (media for WhatsApp, voice files and so on).

## At a glance

- **Owner:** unassigned.
- **MCP servers:**
  - `msg91_file_hosting_dev` (dev): https://mcp.docstar.io/connector/msg91_file_hosting_dev
- **Dev API docs (read these first):** https://app.docstar.io/p/llms.txt?collectionId=b2K7-bn_CZK4
- **Quickstart page:** https://msg91-quickstart.docstar.io/file-hosting
- **Quickstart collection:** `msg91 quickstart` (`NPEwf_8joJVu`, org MSG91 internal); the `msg91_dev` skill links every page.
- **Task log:** [TASKS.md](TASKS.md). **About:** [ABOUT.md](ABOUT.md).

## Testing so far

Not tested by us. QA flagged File Hosting as a main issue on 9 Dec (batch 3).

## Still to test

- Assign an owner.
- Test folders, uploads and public file URLs.
- Write the File Hosting quickstart rules.

## How to test

1. Read the dev API docs link above, then the quickstart page.
2. Call read endpoints first; ask for a yes before anything that sends, creates, changes or deletes.
3. Save every call with payload and response (redacted) under this folder, log the task in `TASKS.md`, and push.
