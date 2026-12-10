# Voice: overview

Voice API: calls, click-to-call and call masking, IVR flows, call monitoring, bulk voice messages and browser calling.

## At a glance

- **Owner:** Swayam Maheshwari.
- **MCP servers:**
  - `msg91_voice_dev` (dev): https://mcp.docstar.io/connector/msg91_voice_dev
- **Dev API docs (read these first):** https://msg91-voice-dev.docstar.io/llms.txt
- **Quickstart page:** https://msg91-quickstart.docstar.io/voice
- **Quickstart collection:** `msg91 quickstart` (`NPEwf_8joJVu`, org MSG91 internal); the `msg91_dev` skill links every page.
- **Quickstart rules (from the bugs, approved 10 Dec):** [QUICKSTART.md](QUICKSTART.md), also published on the quickstart page above.
- **Task log:** [TASKS.md](TASKS.md). **About:** [ABOUT.md](ABOUT.md).

## Testing so far

Read-only and safe write paths tested on 9 Dec (17 calls and 9 findings kept after the Reports move); bugs posted to #voice-dev. Open canvas items re-checked on 10 Dec: [report](2026-12-10-voice-recheck.md), [API calls](2026-12-10-voice-recheck-api-calls.md).

## Still to test

- Real send, click-to-call, IVR and template create were not run (they place calls or create data): needs a yes.
- Dev check of the sip-credentials IDOR flagged in the QA canvas (still unproven; needs a second company's agent id).
- Remove the stale quickstart rule about missing flow, file and template endpoints.
- Report the missing buy-number and teams endpoints to #voice-dev; check the blank IVR screen in the panel.

## How to test

1. Read the dev API docs link above, then the quickstart page.
2. Call read endpoints first; ask for a yes before anything that sends, creates, changes or deletes.
3. Save every call with payload and response (redacted) under this folder, log the task in `TASKS.md`, and push.
