# Push Notification: task log

Provider: MSG91. Owner: Yogesh. Newest date first. Rules: [memory/log-every-task-under-its-module.md](../../../memory/log-every-task-under-its-module.md).

## 2026-12-10

- **Add the push widget endpoint to the dev collection** (Done, Claude for Yogesh): the "create widget" call is a Hello microservice widget (`GET https://testapi.phone91.com/v2/widget/?create_widget=true&microservice_widget=true&ms_id=4`, `HELLO-SESSION` auth). Added a live Widget module with "Create Push Notification Widget" to the push dev collection, and opened MSG91-PushNotification PR #158 (`api-docs/widget/`, `adopt: "Widget"` so the sync fills the same module).
  - Open: review and merge PR #158; its auth (`HELLO-SESSION`) differs from the rest of the collection (Bearer).
- **Check the Push Notification dev MCP write rule** (Done, Claude for Yogesh): its write tool uses the default description, with no "ask before writing" rule (only the skill has it), which is how a tester's template got activated without a yes.
  - Open: add the ask-before-writing line to the tool description, as msg91 dev has.
- **Confirm push logs/analytics/export belong to Reports, add cross-link** (Done, Claude for Yogesh): verified the Push service has no export/widget route (both 404 correctly), and that push analytics, logs, search-logs and export work through the Reports dev MCP (`mybPlJ2kvWd4`). Decided not to duplicate them into the Push collection (they're Reports endpoints, same for every channel); added a cross-link section to [OVERVIEW.md](OVERVIEW.md) and a rule to [QUICKSTART.md](QUICKSTART.md). Files: [API calls](2026-12-10-push-reports-via-reports-mcp-api-calls.md)
  - Open: Reports **prod** collection (`yalX2a_-KQZ5`) is empty, so prod MCP users can't reach push logs/analytics/export - Reports-repo sync task (owner: Rashi).
  - Open: push logs recency error wording ("Duration exceeds, allowed limit is 100 days") is misleading - the cap is on how far back the start date may be, not the span. Reports bug, not push.
  - Not run: Create Push Notification Export (emails a link); held for an explicit yes.
- **Reproduce the push template XSS triage (template 1179)** (Done, Claude for Yogesh): confirmed Popup accepts and stores raw `<script>`/`onerror` HTML unescaped; found Custom has the same gap (new, not in the 9 Dec note); Message correctly rejects it with a 400. Files: [bug report](2026-12-10-push-notification-xss-bug.md), [API calls](2026-12-10-push-notification-xss-api-calls.md)
  - Open: no bug channel for push-notification in `data/service-channels.json` yet, so not posted to Slack. Owner (Yogesh) to forward to the backend team and add a channel.
  - Open: test templates 1179, 1205, 1206 left in test.msg91.com as evidence (no delete-template endpoint); clean up once fixed.
- **Write the quickstart rules from the bugs** (Done, Claude for Swayam): rules drafted from the tests and the 9 Dec QA canvas, approved by Swayam, saved as [QUICKSTART.md](QUICKSTART.md) and published on the quickstart page. Open: owner to re-test whether each bug is still present and trim rules that are fixed.
- **Add the Push notification overview page** (Done, Claude for Swayam): [OVERVIEW.md](OVERVIEW.md) with the servers, docs links, quickstart page, test status and what is left to test.
- **Add the Push Notification page to the msg91 quickstart collection** (Done, Claude for Swayam): one-line page linking the dev API docs, published in collection `NPEwf_8joJVu` (org 83451). Files: [quickstart collection log](../general/2026-12-10-quickstart-collection.md)
