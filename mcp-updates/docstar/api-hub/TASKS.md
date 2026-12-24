# API Hub update subscriptions: task log

Provider: DocStar. Owner: Swayam. Newest date first.

## 2026-12-24

- **Projects can subscribe to API Hub collection updates** (PRs open, not deployed, Claude for Swayam): [docStarWebsite#97](https://github.com/Walkover-Web-Solution/docStarWebsite/pull/97) (base main) and [hitman-api#1154](https://github.com/Walkover-Web-Solution/hitman-api/pull/1154) (base prod).
  - Website: the team panel moves to `/superadmin` with an API Hub tab (register projects, deliveries, flow editor); `/admin` becomes the project panel (webhook, collections or Select all, delivery log).
  - hitman-api: one event per changed hub collection per 15 s to the Notify flow; the hub list returns `id`.
  - viaSocket: flows "API Hub · Notify" and "API Hub · Deliver" built in the website's embed project.
  - Tested: 28 website API checks on a local database, both panels in a browser, the two flows against stand-in flows. [API calls](https://swayammaheshwari.github.io/docstar/mcp-updates/docstar/api-hub/2026-12-24-api-hub-api-calls).
  - **Open:** merging #97 runs migration 004 on the real database; set `API_HUB_FLOW_KEY` and deploy the website, then set it and `API_HUB_NOTIFY_WEBHOOK_URL` on hitman-api. Copying the Enrich and Publish flows into the embed waits for app sign-ins (DocStar, gtwy, viaSocket Table); the originals still run. Help page and blog not written.
