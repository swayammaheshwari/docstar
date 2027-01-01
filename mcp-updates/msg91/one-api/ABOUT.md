# One API

**MSG91 service.** Dynamic multi-channel messaging: switch channels, update templates and set fallback logic from the dashboard in real time, without code changes or redeploying. Also covers OTP routing and alerts.

## About
- **Owner:** Rashi.
- **MCP servers:** none listed in `mcp-updates/data/mcps.json`.
- **Product page:** https://msg91.com/one-api
- **Help center:** https://msg91.com/help
- No dedicated server in `mcp-updates/data/mcps.json`. It was tested as the OneAPI module of the MSG91 test connector.

## In this folder
- `OVERVIEW.md`: what the service is, where its servers and docs are, and what is left to test.
- `TASKS.md`: task log for this module, newest date first.
- `2026-12-10-one-api-bug-check.md` and `2026-12-10-one-api-api-calls.md`: bug check (8 to 10 Dec: our bugs and MSG91 bugs) and every call behind it.
- `YYYY-MM-DD.md`: one file per day with the MCP test updates posted in Slack #msg91-mcp-update for this service, written by the hourly sync.
- Update pages: `YYYY-MM-DD-<name>.html` or `.md`, added by hand.
