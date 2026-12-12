# Reports

**MSG91 service.** Unified analytics for SMS, WhatsApp, email, voice, OTP, RCS, push and short URL performance in one dashboard.

## About
- **Owner:** Rashi.
- **MCP servers:** `msg91_reports` (prod), `msg91_reports_dev` (dev) at `https://mcp.docstar.io/connector/<slug>`.
- **Product page:** https://msg91.com/reports
- **Help center:** https://msg91.com/help

## In this folder
- `QUICKSTART.md`: the rules for using this service's API through the MSG91 connector, written from the bugs found in tests (also on the quickstart page).
- `OVERVIEW.md`: what the service is, where its servers and docs are, and what is left to test.
- `TASKS.md`: the task log for this module.
- `2026-12-09-voice-report-endpoints-test.md` and its `-api-calls.md`: tests of the Voice report routes.
- `2026-12-09-reports-bug-check.md`: canvas bug check (our bugs and MSG91 bugs).
- `2026-12-09-connector-url-override-security-bug.md`: critical connector bug (body `url` replaced the request URL and sent the token to an outside host).
- `YYYY-MM-DD.md`: one file per day with the MCP test updates posted in Slack #msg91-mcp-update for this service, written by the hourly sync.
- Update pages: `YYYY-MM-DD-<name>.html` or `.md`, added by hand.
