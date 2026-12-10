# Pending: Voice

Owner: Swayam Maheshwari. Folder: [voice](../../../mcp-updates/msg91/voice/OVERVIEW.md). Updated 2026-12-10.

Remaining work for this service. Tick an item and move it to the module's `TASKS.md` as a Done bullet when it is finished.

## Open

- [ ] Real send, click-to-call, IVR and template create were not run (they place calls or create data): needs a yes.
- [ ] Dev check of the sip-credentials IDOR (re-checked 10 Dec: unproven; a fake agent gets 404, a real cross-company test needs a second account), and move SIP password issuing from GET to POST.
- [x] Remove the stale quickstart rule "no create-flow, add-flow-step, create-voice-file or update-template endpoint" (the docs now have them), in the repo and on the published page: done 10 Dec, page live.
- [ ] Report to #voice-dev: no buy-number endpoint, no teams endpoint, and the blank IVR screen in the panel (check it first).
- [x] Re-check the P1 endpoint claims: done 10 Dec, [report](../../../mcp-updates/msg91/voice/2026-12-10-voice-recheck.md).
