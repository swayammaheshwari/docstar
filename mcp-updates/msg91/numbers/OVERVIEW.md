# Numbers: overview

Virtual numbers and long codes: receive and reply to SMS, missed-call services, keyword messaging, surveys and auto-responses.

## At a glance

- **Owner:** Swayam Maheshwari.
- **MCP servers:**
  - `msg91_numbers` (prod): https://mcp.docstar.io/connector/msg91_numbers
  - `msg91_numbers_dev` (dev): https://mcp.docstar.io/connector/msg91_numbers_dev
- **Dev API docs (read these first):** https://app.docstar.io/p/llms.txt?collectionId=6WdEzKH_x2Bx
- **Quickstart page:** https://msg91-quickstart.docstar.io/numbers
- **Quickstart collection:** `msg91 quickstart` (`NPEwf_8joJVu`, org MSG91 internal); the `msg91_dev` skill links every page.
- **Quickstart rules (from the bugs, approved 10 Dec):** [QUICKSTART.md](QUICKSTART.md), also published on the quickstart page above.
- **Task log:** [TASKS.md](TASKS.md). **About:** [ABOUT.md](ABOUT.md).

## Testing so far

Read endpoints tested on 10 Dec (12 calls, 6 findings): [test report](2026-12-10-numbers-read-test.md), [API calls](2026-12-10-numbers-read-api-calls.md). Write endpoints (integrate, update, delete callbacks) not run yet. QA canvas (9 Dec, batch 2) found 1 medium and 1 low failure plus observations.

## Still to test

- Re-test the QA findings: setting HELLO inbound without a balance check (NUM-UPD-13), a keyword added with a reused webhook URL (NUM-LLM-03), unmasked callback headers, a callback deleted without confirmation (NUM-DEL-01), the rename response with an empty callbacks list, and the search total mismatch (2 vs 3).
- Write tests: integrate a number, update an integration (name, inbound setting, keywords), delete callbacks. Each needs a yes.
- Verify dial plan pricing with a real plan or subscription id.
- Note the gap: no release of integrated numbers.

## How to test

1. Read the dev API docs link above, then the quickstart page.
2. Call read endpoints first; ask for a yes before anything that sends, creates, changes or deletes.
3. Save every call with payload and response (redacted) under this folder, log the task in `TASKS.md`, and push.
