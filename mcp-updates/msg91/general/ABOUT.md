# General

**MSG91 service.** Updates that cover several services at once, plus the core `msg91_dev` server and the MSG91 Dashboard APIs server (`msg91_internal`).

## About
- **Owner:** none, by design. General is a common area for cross-service work, not a service.
- **MCP servers:** `msg91_internal` (prod), `msg91_dev` (dev) at `https://mcp.docstar.io/connector/<slug>`.
- **Help center:** https://msg91.com/help

## In this folder
- `OVERVIEW.md`: what the service is, where its servers and docs are, and what is left to test.
- `TASKS.md`: task log for this module, newest date first.
- `YYYY-MM-DD.md`: one file per day with the MCP test updates posted in Slack #msg91-mcp-update for this service, written by the hourly sync.
- Update pages: `YYYY-MM-DD-<name>.html` or `.md`, added by hand.
