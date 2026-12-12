# Pending: Voice

Owner: Swayam Maheshwari. Folder: [voice](../../../mcp-updates/msg91/voice/OVERVIEW.md). Updated 2026-12-10.

Remaining work for this service. Tick an item and move it to the module's `TASKS.md` as a Done bullet when it is finished.

## Open

- [ ] Real send, click-to-call, IVR and template create were not run (they place calls or create data): needs a yes.
- [x] sip-credentials IDOR and SIP password on GET: closed by Tanishka on 11 Dec. Not an issue (company comes from the authkey, agent id checked against that company, username matched); the SIP password point is "not an issue for now", to revisit later if needed. Quickstart rule updated.
- [x] Quickstart rule added 11 Dec (live, version 4): numbers go to the Numbers module (buying is the Subscription service, subscribed numbers are added to Voice), teams go to Hello.
- [x] Remove the stale quickstart rule "no create-flow, add-flow-step, create-voice-file or update-template endpoint" (the docs now have them), in the repo and on the published page: done 10 Dec, page live.
- [x] Reported to Tanishka by DM on 11 Dec (IDOR check, SIP password on GET, blank IVR screen, no buy-number or teams endpoint). Blank IVR screen checked in the panel 11 Dec ([report](../../../mcp-updates/msg91/voice/2026-12-11-voice-ivr-blank-screen-check.md)): reproduced, a panel bug for every flow opened (`topLevelNodes` null error), not API-specific; tell Tanishka. Still open: her reply. Original item: no buy-number endpoint, no teams endpoint, and the blank IVR screen in the panel (check it first).
- [x] Re-check the P1 endpoint claims: done 10 Dec, [report](../../../mcp-updates/msg91/voice/2026-12-10-voice-recheck.md).
