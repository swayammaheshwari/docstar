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
- [ ] Canvas "Issues faced - SMS" checked 11 Dec ([report](../../../mcp-updates/msg91/sms/2026-12-11-canvas-gaps-check.md)): archived-template list, CSV bulk send, fallback, duplicate, export, manual send and add sender id are confirmed gaps for MSG91 (no endpoint); report them to Lalit Patidar. Still open: the 84 vs 182 count (needs QA's account) and SMS stuck pending (needs a real send, with a yes).
  - 12 Dec: the archived-template list now works: `GET /api/v5/sms/getAllSmsTemplate` with `getArchive=1` returns 182 archived templates, so "84 vs 182" may be live vs archived ([API calls](../../../mcp-updates/msg91/sms/2026-12-12-sms-archived-templates-api-calls.md)).
