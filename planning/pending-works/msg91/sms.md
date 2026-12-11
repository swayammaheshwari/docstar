# Pending: SMS

Owner: Swayam Maheshwari (SMS dashboard). Folder: [sms](../../../mcp-updates/msg91/sms/OVERVIEW.md). Updated 2026-12-10.

Remaining work for this service. Tick an item and move it to the module's `TASKS.md` as a Done bullet when it is finished.

**Closed 2026-12-10.** Swayam took the remaining SMS items up directly with Lalit Patidar, so nothing is tracked here any more. The items below are kept for the record.

## Closed (discussed with Lalit Patidar)

- [x] Write-path tests: add template and template versions (each needs a yes). The real send and the template list were done on 10 Dec ([send test](../../../mcp-updates/msg91/sms/2026-12-10-sms-send-test.md), [template list test](../../../mcp-updates/msg91/sms/2026-12-10-sms-template-list-test.md)).
- [x] Retest the `requestId` log filter after a longer wait, and fix the docs paging parameter (`pageNo`, not `pageNumber`).
- [x] Re-test the 4 endpoints that still fail from 7 Dec.
- [x] Document the other ~59 endpoints from tests.
- [x] Save the SMS bug channel in `mcp-updates/data/service-channels.json` and post the bugs once Lalit Patidar answers (no dedicated channel exists; #msg91-sms-workupdate is the fallback).
- [x] Fix the code-level bugs from the [bug index](../../../mcp-updates/msg91/sms/2026-12-09-sms-bugs-index.md) (routes, 500s, auth gate): API and backend teams.
- [ ] Reopened 11 Dec: the canvas "Issues faced - SMS" list is still open and was not covered by the 25 dashboard endpoints added on 11 Dec (only `getSenderIds` of it was). Check each against the SMS collection: archived templates (and searching an archived name returns "does not exist"), CSV upload and bulk send, fallback template, duplicate template, export template, template count (MCP says 84, actual 182), manual send without a template, SMS stuck in pending, add a sender id.
