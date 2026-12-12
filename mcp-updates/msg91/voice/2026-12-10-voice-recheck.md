# Voice: re-check of the open canvas items, 10 Dec 2026

Tester: Claude for Swayam. Environment: dev. Scope: the Voice items still open in the 9 Dec QA canvas, checked against the current docs and safe read calls. Calls: [2026-12-10-voice-recheck-api-calls.md](2026-12-10-voice-recheck-api-calls.md). First test: [2026-12-09-voice-mcp-test.md](2026-12-09-voice-mcp-test.md).

## Result

5 calls, no crashes. The P1 "missing endpoints" claim is out of date, so one quickstart rule is now wrong. The IDOR is still unproven. Three "issues faced" items are still true.

## Canvas items

| Canvas item | Result |
| --- | --- |
| P1: no create-flow (VOI-FLW-05), add-flow-step (VOI-FLW-08), create-voice-file (VOI-FIL-04), update-template (VOI-TPL-11) | **Out of date.** The docs now list "Create a flow or add a node to a flow" (`module_type` picks flow or node), "Create a voice file" and "Update a template". The chat was right when it ran; the docs have caught up. |
| Issue 10: no endpoint to add a number | **Still true.** The Numbers module can list your numbers and the numbers available to buy (`public=1`, 135 on dev) but has no buy or add endpoint. |
| Issue 12: no teams endpoint | **Still true.** There is no list, create or edit team endpoint. Teams only appear as an `assign_to` target and in "Replace an agent or team everywhere". |
| Issue 11: IVR flows show a blank screen in the UI | **Not testable here.** The API returns flows with `is_completed: 1`; the blank screen is in the panel, which needs the flow ids and a signed-in panel check. |
| Numbers issue 6: cannot assign incoming calls to an agent | **Possible.** "Change where a number's calls go" (`PUT /numbers/{id}`) takes `type` `direct`, `team`, `divert`, `flow` or `hello`. This is in the Voice docs, not the Numbers docs, which is why the chat could not find it. Not run (it changes routing). |
| VOI-CRD-01: possible IDOR on `sip-credentials` | **Still unproven.** A fake agent id returns 404 "agent not found in company", so the company check exists. A real test needs a second company's agent id. |

## Findings

| # | Where | Finding | Severity |
| --- | --- | --- | --- |
| 1 | SIP credentials | A GET that issues a new password on every call (docs). A prefetch, retry or crawler would rotate an agent's login. Should be POST. | Medium |
| 2 | SIP credentials | A call with no params returns HTTP 200 with `hasError: true`; the docs say 400. | Low |
| 3 | Voice quickstart | The rule "no create-flow, add-flow-step, create-voice-file or update-template endpoint" is now wrong and would make the chat refuse valid work. | Medium |
| 4 | Docs | The SIP endpoint's `agent_id` and `agent_username` are marked `required: false` in the spec, but the text says required. | Low |

## Still to do

- Done after this test: the stale rule was removed from [QUICKSTART.md](QUICKSTART.md) and the published page (see the task log).
- Dev check of the IDOR with a second company, and move the SIP password issuing to POST.
- Report the number-buy and teams gaps to #voice-dev.
- Panel check of the blank IVR screen.
- Real send, click-to-call, IVR run and template create (each needs a yes).
