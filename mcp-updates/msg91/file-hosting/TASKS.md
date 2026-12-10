# File Hosting: task log

Provider: MSG91. Owner: Yogesh. Newest date first. Rules: [memory/log-every-task-under-its-module.md](../../../memory/log-every-task-under-its-module.md).

## 2026-12-10

- **Host a dummy attachment on test File Hosting** (Done, Claude for Yogesh): a one-page PDF (`dummy-attachment-1210`) uploaded in two steps: get a signed upload URL, then upload to Google Cloud Storage. Through the MCP alone only JSON can be uploaded (`dummy-attachment-mcp`), because the call tool's `body` must be a JSON object.
  - Open: the call tool adds the user's sign-in token to the upload request even though it goes to `storage.googleapis.com`; DocStar MCP fix (send the token only to the collection's own hosts).
- **Set the owner to Yogesh** (Done, Claude for Swayam): assigned on 10 Dec by Swayam. Updated `data/owners.json`, this folder's `ABOUT.md` and `OVERVIEW.md`, the owners table in `mcp-updates/msg91/ABOUT.md` and `AGENTS.md`.
- **Add the File Hosting overview page** (Done, Claude for Swayam): [OVERVIEW.md](OVERVIEW.md) with the servers, docs links, quickstart page, test status and what is left to test.
