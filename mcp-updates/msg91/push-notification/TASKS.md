# Push Notification: task log

Provider: MSG91. Owner: Swayam Maheshwari. Newest date first. Rules: [memory/log-every-task-under-its-module.md](../../../memory/log-every-task-under-its-module.md).

## 2026-12-10

- **Reproduce the push template XSS triage (template 1179)** (Done, Claude for Yogesh): confirmed Popup accepts and stores raw `<script>`/`onerror` HTML unescaped; found Custom has the same gap (new, not in the 9 Dec note); Message correctly rejects it with a 400. Files: [bug report](2026-12-10-push-notification-xss-bug.md), [API calls](2026-12-10-push-notification-xss-api-calls.md)
  - Open: no bug channel for push-notification in `data/service-channels.json` yet, so not posted to Slack. Owner (Yogesh) to forward to the backend team and add a channel.
  - Open: test templates 1179, 1205, 1206 left in test.msg91.com as evidence (no delete-template endpoint); clean up once fixed.
- **Write the quickstart rules from the bugs** (Done, Claude for Swayam): rules drafted from the tests and the 9 Dec QA canvas, approved by Swayam, saved as [QUICKSTART.md](QUICKSTART.md) and published on the quickstart page. Open: owner to re-test whether each bug is still present and trim rules that are fixed.
- **Add the Push notification overview page** (Done, Claude for Swayam): [OVERVIEW.md](OVERVIEW.md) with the servers, docs links, quickstart page, test status and what is left to test.
- **Add the Push Notification page to the msg91 quickstart collection** (Done, Claude for Swayam): one-line page linking the dev API docs, published in collection `NPEwf_8joJVu` (org 83451). Files: [quickstart collection log](../general/2026-12-10-quickstart-collection.md)
