# Segmento: overview

Customer segmentation: filter the phonebook by demographics, behaviour and events to target campaigns. Works with integrations such as Shopify.

## At a glance

- **Owner:** Rashi.
- **MCP servers:**
  - `msg91_segmento` (prod): https://mcp.docstar.io/connector/msg91_segmento
  - `msg91_segmento_testing` (testing): https://mcp.docstar.io/connector/msg91_segmento_testing
- **Dev API docs (read these first):** https://app.docstar.io/p/llms.txt?collectionId=wFhTVN_AtgL4
- **Quickstart page:** https://msg91-quickstart.docstar.io/segmento
- **Quickstart collection:** `msg91 quickstart` (`NPEwf_8joJVu`, org MSG91 internal); the `msg91_dev` skill links every page.
- **Task log:** [TASKS.md](TASKS.md). **About:** [ABOUT.md](ABOUT.md).

## Testing so far

Quickstart written and published. 2026-12-11: endpoint-gap check of create/edit phonebook, CSV import, column masking and visibility, tokens and plan name ([report](2026-12-11-segmento-endpoint-gaps-test-report.md)).

## Still to test

- Test the rules in the quickstart against the API: phonebook default, paging, counts, `hasError` on HTTP 200, 402 handling.
- Test deletes, restores and launches only with a yes.

## How to test

1. Read the dev API docs link above, then the quickstart page.
2. Call read endpoints first; ask for a yes before anything that sends, creates, changes or deletes.
3. Save every call with payload and response (redacted) under this folder, log the task in `TASKS.md`, and push.
