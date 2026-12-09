# Voice: task log

Provider: MSG91. Module: Voice MCP (`msg91_voice_dev`). Owner: Swayam Maheshwari. Newest date first. Rules: [memory/log-every-task-under-its-module.md](../../../memory/log-every-task-under-its-module.md).

## 2026-12-09

- **Save #voice-dev as the Voice bug channel** (Done, Claude for Swayam): channel `C0BGKLKKA8H` saved in `data/service-channels.json` and in the Voice `ABOUT.md`, so future Voice bugs go there. Commit `3b7d607`.
- **Send the Voice bugs to Slack** (Done, Claude for Swayam): the 14 numbered bugs and mismatches from the test were posted to #voice-dev (message ts 1796811231.268109). File: [test report](2026-12-09-voice-mcp-test.md)
- **Save the called APIs with payload and response** (Done, Claude for Swayam): the 23 calls, redacted, in the format of the compulsory memory rule. Commit `e8746bc`. File: [API calls](2026-12-09-voice-api-calls.md)
- **Test the Voice MCP, safe write paths** (Done, Claude for Swayam): 12 calls (Send Voice SMS, Execute IVR, Click to Call, Create Template with empty or invalid input, Get Call Recording with fake UUIDs); no call placed and nothing created. Commit `ee086d2`. File: [test report](2026-12-09-voice-mcp-test.md)
  - Open: real send, click-to-call, IVR and template create were not run (they place calls or create data); needs Swayam's yes. The sip-credentials IDOR flagged in the canvas needs a dev check.
- **Test the Voice MCP, read-only endpoints** (Done, Claude for Swayam): 13 calls (agents, call logs, templates, files, report logs, analytics, bad-input cases). Commit `d921958`. File: [test report](2026-12-09-voice-mcp-test.md)
- **Sync QA canvas and Slack findings for Voice** (Done, hourly sync): Suhani's QA bugs for Voice. File: [2026-12-09.md](2026-12-09.md)
- **Record the Voice owner** (Done, Claude for Swayam): Swayam set as owner in `data/owners.json` and `ABOUT.md`. Commit `e5244bd`.
