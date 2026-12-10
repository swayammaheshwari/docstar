# Pending: SMS

Owner: Swayam Maheshwari (SMS dashboard). Folder: [sms](../../../mcp-updates/msg91/sms/OVERVIEW.md). Updated 2026-12-10.

Remaining work for this service. Tick an item and move it to the module's `TASKS.md` as a Done bullet when it is finished.

## Open

- [ ] Write-path tests: add template and template versions (each needs a yes). The real send and the template list were done on 10 Dec ([send test](../../../mcp-updates/msg91/sms/2026-12-10-sms-send-test.md), [template list test](../../../mcp-updates/msg91/sms/2026-12-10-sms-template-list-test.md)).
- [ ] Retest the `requestId` log filter after a longer wait, and fix the docs paging parameter (`pageNo`, not `pageNumber`).
- [ ] Re-test the 4 endpoints that still fail from 7 Dec.
- [ ] Document the other ~59 endpoints from tests.
- [ ] Save the SMS bug channel in `data/service-channels.json` and post the bugs once Lalit Patidar answers (no dedicated channel exists; #msg91-sms-workupdate is the fallback).
- [ ] Fix the code-level bugs from the [bug index](../../../mcp-updates/msg91/sms/2026-12-09-sms-bugs-index.md) (routes, 500s, auth gate): API and backend teams.
