# Hello: overview

Customer support and contact-center software: a multichannel inbox for tickets and chat, chatbots (including a voice bot), a knowledge base, and inbox, agent and team settings.

## At a glance

- **Owner:** unassigned.
- **MCP servers:**
  - `the Hello MCP at https://mcp.msg91.com/ (not in data/mcps.json)` (prod)
- **Dev API docs (read these first):** https://hello.docstar.io/
- **Quickstart page:** none yet.
- **Quickstart collection:** `msg91 quickstart` (`NPEwf_8joJVu`, org MSG91 internal); the `msg91_dev` skill links every page.
- **Task log:** [TASKS.md](TASKS.md). **About:** [ABOUT.md](ABOUT.md).

## Testing so far

An update page from 9 Dec exists (2026-12-09-hello-mcp.html); no owner and no test logged.

## Still to test

- Assign an owner.
- Test the inbox, tickets, chatbot and knowledge-base endpoints.
- Add a Hello quickstart page to the msg91 quickstart collection (none exists).

## How to test

1. Read the dev API docs link above, then the quickstart page.
2. Call read endpoints first; ask for a yes before anything that sends, creates, changes or deletes.
3. Save every call with payload and response (redacted) under this folder, log the task in `TASKS.md`, and push.
