# Push notification: overview

Web and mobile push notifications: send alerts, automate campaigns, recover carts and track performance.

## At a glance

- **Owner:** Yogesh.
- **MCP servers:**
  - `msg91_push_notification` (prod): https://mcp.docstar.io/connector/msg91_push_notification
  - `msg91_push_notification_dev` (dev): https://mcp.docstar.io/connector/msg91_push_notification_dev
- **Dev API docs (read these first):** https://app.docstar.io/p/llms.txt?collectionId=us_kVoaNIi9I
- **Quickstart page:** https://msg91-quickstart.docstar.io/push-notification
- **Quickstart collection:** `msg91 quickstart` (`NPEwf_8joJVu`, org MSG91 internal); the `msg91_dev` skill links every page.
- **Quickstart rules (from the bugs, approved 10 Dec):** [QUICKSTART.md](QUICKSTART.md), also published on the quickstart page above.
- **Task log:** [TASKS.md](TASKS.md). **About:** [ABOUT.md](ABOUT.md).

## Logs, analytics and export live in Reports, not here

The Push Notification service manages **templates, default templates and FCM projects** only. It has **no** logs, analytics or export endpoint - `/api/v5/pushNotifications/export/` correctly 404s. Those are served by the **Reports** service, which is the single place for logs, analytics and CSV exports for **every** MSG91 channel (SMS, Email, WhatsApp, Voice, RCS, OTP, Push, ...), not just push. Use the Reports MCP (`msg91 reports dev`, collection `mybPlJ2kvWd4`) for:

- **Push Notification Analytics** - `GET /api/v5/report/analytics/notification` (delivery stats grouped by date / templateName / campaignName)
- **Get Push Notification Logs** - `GET /api/v5/report/logs/notification` (per-message logs; start date capped to ~the last 100 days)
- **Search Push Notification Logs** - `POST /api/v5/report/logs/notification` (same, filters in the JSON body)
- **Create Push Notification Export** - `POST /api/v5/report/exports/notification` (queues a CSV; emails a link or sends to SFTP/webhook)

All four take `companyId` and an `isMcpRequest` flag, and were verified working on the Reports **dev** MCP on 10 Dec ([api calls](2026-12-10-push-reports-via-reports-mcp-api-calls.md)). The Reports **prod** collection (`yalX2a_-KQZ5`) is still empty, so prod MCP users can't reach them yet - that's a Reports-repo sync task. The FCM page's "configure your app" widget link goes to **Hello**'s chat widget, so there is no widget API here either.

## Testing so far

QA canvas findings for Push synced on 9 Dec (batch 1).

## Still to test

- Re-test against the 9 Dec QA findings.

## How to test

1. Read the dev API docs link above, then the quickstart page.
2. Call read endpoints first; ask for a yes before anything that sends, creates, changes or deletes.
3. Save every call with payload and response (redacted) under this folder, log the task in `TASKS.md`, and push.
