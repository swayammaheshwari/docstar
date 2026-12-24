# API Hub update subscriptions: task log

Provider: DocStar. Owner: Swayam. Newest date first.

## 2026-12-24

- **Review fixes on both API Hub PRs** (Done, pushed, not merged, Claude for Swayam): a project's own request can no longer undo a team disable or password reset, a trailing dot no longer passes the webhook URL check, old delivery logs are pruned daily, and both GitHub syncs now notify the API Hub. Forced-race test: 12 checks failed before the fix, 0 after; 18 route calls passed; hitman-api builds and its sync tests pass. [API calls](https://swayammaheshwari.github.io/docstar/mcp-updates/docstar/api-hub/2026-12-24-api-hub-fix-api-calls).
  - Open: the website `check` workflow fails on `main` as well (`/api-hub` sitemap URLs; one run also failed loading Google Fonts). The Cloudflare build fails on #97, although `npm run cf:build` passes locally; its log is in Cloudflare.
  - Open: translation and JSON-correction jobs also rewrite published content without a notification.
  - Open: `mcpCall` and `moduleJson` tests pass but never exit, on `prod` too.
- **Projects can subscribe to API Hub collection updates** (PRs open, not deployed, Claude for Swayam): [docStarWebsite#97](https://github.com/Walkover-Web-Solution/docStarWebsite/pull/97) (base main) and [hitman-api#1154](https://github.com/Walkover-Web-Solution/hitman-api/pull/1154) (base prod).
  - Website: the team panel moves to `/superadmin` with an API Hub tab (register projects, deliveries, flow editor); `/admin` becomes the project panel (webhook, collections or Select all, delivery log).
  - hitman-api: one event per changed hub collection per 15 s to the Notify flow; the hub list returns `id`.
  - viaSocket: flows "API Hub · Notify" and "API Hub · Deliver" built in the website's embed project.
  - Tested: 28 website API checks on a local database, both panels in a browser, the two flows against stand-in flows. [API calls](https://swayammaheshwari.github.io/docstar/mcp-updates/docstar/api-hub/2026-12-24-api-hub-api-calls).
  - **Open:** merging #97 runs migration 004 on the real database; set `API_HUB_FLOW_KEY` and deploy the website, then set it and `API_HUB_NOTIFY_WEBHOOK_URL` on hitman-api. Copying the Enrich and Publish flows into the embed waits for app sign-ins (DocStar, gtwy, viaSocket Table); the originals still run. Help page and blog not written.
