# API Hub: task log

Provider: DocStar. Owner: Swayam. Newest date first.

## 2026-12-28

- **Explainer of how the refresh works now** (Done, Claude for Swayam): a private Claude artifact with the flow diagram, the night timeline, where to read logs, how to pause, and what is not proven yet: https://claude.ai/artifact/L3K7mghuAGbYW1bqmQEVyW
- **First real webhook confirmed** (Done, Claude and Swayam): one unchanged 3Scribe endpoint was republished and the signed `collection.updated` event reached the test project about 19 seconds later, delivered on the first attempt. This closes the webhook check that was blocked earlier today.
  - Open: the test project and test receiver flow can be removed once no longer needed.
- **Daily check turned on at 20 a day** (Done, Claude for Swayam): new flow "API Hub · Daily check" runs every 10 minutes from 1 to 5 AM IST: checks 1-3 AM, sends changed collections to the writing batch 4-5 AM, requeues batches unanswered for 48 hours, and calls Sync once. Changes publish automatically. Tested by hand on 2 collections; the first scheduled run is the night of 29 Dec. [Code](refresh-flows/daily-check/).
  - Open: raise to 135 a day after checking the first runs; watch the first publish from a batch answer.
  - Scheduled: on 29 Dec at 9:15 AM IST a one-time task checks the first night and raises to 135 only if it passes.
- **Website database migration for API Hub** (Done, Claude for Swayam): `003_signups` and `004_api_hub` applied from a local machine after the GitHub run of 24 Dec failed. `hub_deliveries` exists, the site pages return 200. A test project is still needed before a webhook can be confirmed.
- **Confirm one real webhook, second check** (Blocked, Claude for Swayam): #1157 is merged and the website has the flow key. No webhook can arrive yet: the website database has no `hub_*` tables, so migration `004_api_hub` is not applied and no project can be registered. The hitman-api key is not verified.
- **Notify address written into hitman-api** (PR open, not merged, Claude for Swayam): [hitman-api#1157](https://github.com/Walkover-Web-Solution/hitman-api/pull/1157). `API_HUB_NOTIFY_WEBHOOK_URL` is no longer read; sending is on when `API_HUB_FLOW_KEY` is set. Build and three related tests pass; no webhook sent through it yet.
- **Confirm one real webhook** (Blocked, Claude for Swayam): [hitman-api#1154](https://github.com/Walkover-Web-Solution/hitman-api/pull/1154) merged and the hub API on production returns `id`. [docStarWebsite#97](https://github.com/Walkover-Web-Solution/docStarWebsite/pull/97) is merged and its pages are live. No webhook yet: `API_HUB_FLOW_KEY` is not set on the website. [API calls](https://swayammaheshwari.github.io/docstar/mcp-updates/docstar/api-hub/2026-12-28-api-hub-api-calls).
  - Open: set the key on the website and hitman-api, and `API_HUB_NOTIFY_WEBHOOK_URL` on hitman-api. The hitman-api settings and the website database migration are not verified.

## 2026-12-26

- **Publish approved extended, first automatic publish** (Partly done, Claude for Swayam): the flow now also updates parameters and bodies (added to, never deleted), matches spec paths under the server base path, has a dry run, and saves the old values first. 3scribe published by ticking its row: description and 2 endpoints live. Code: [publish-flow](../hitman-api/api-hub-crawler/publish-flow/). [API calls](https://swayammaheshwari.github.io/docstar/mcp-updates/docstar/api-hub/2026-12-26-collection-refresh-api-calls).
  - Open: no real publish has changed a parameter or body yet, and the batch-to-publish path has not run by itself.
- **Cost estimate for all 1,889 collections** (Done, Claude for Swayam): about $9 to find sources and $1.10 to write, once, plus about 4,900 search credits. Posted to the R&D Slack channel.
- **Confirm one real webhook** (Blocked, Claude for Swayam): [hitman-api#1154](https://github.com/Walkover-Web-Solution/hitman-api/pull/1154) is still open and waiting for review, with open review comments.
  - Open: also needs the Help page and blog, the two server settings and the website database migration.

## 2026-12-25

- **Submit batch and Collect batch tested** (Done, Claude for Swayam): all 10 answers of the first batch read, 96 of 96 endpoints matched, writing cost $0.0058. Docs that do not cover the service now keep no text (36Blocks had been described as MSG91). A second send of 2 came back in about 3 hours.

## 2026-12-24

- **14-day refresh of the whole API Hub: approach and first flows** (Partly done, Claude for Swayam): all 1,889 hub collections loaded into `collection_findings`, columns added, and the Sync, Check, Submit batch and Collect batch flows built. Check tested on 5 collections ($0.023, 13 search credits). Added a `Run Batch` action to the GTWY plug. Changes publish automatically. [Approach and status](https://swayammaheshwari.github.io/docstar/mcp-updates/docstar/api-hub/2026-12-26-collection-refresh), code in [refresh-flows](refresh-flows/).
  - Open: daily check not turned on; unanswered batches are not retried; Sync has no schedule.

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
