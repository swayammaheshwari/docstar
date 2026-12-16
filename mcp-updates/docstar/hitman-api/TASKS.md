# hitman-api (DocStar MCP tool logs): task log

Provider: DocStar. Owner: Swayam. Newest date first.

## 2026-12-16

- **Dashboard speedup: blog and docs check after the merge to prod** (Done, Claude for Swayam): blog published at https://docstar.io/blog/faster-editor-for-large-workspaces (Product Updates). Help docs: nothing tells users to take rootParentId from List Collections. API hub: List Collections already synced; Create Page, Bulk Publish Pages and Get Collection specs fixed on hitman-api `docs/rootparentid-from-pages` (`6e695794`, committed, not pushed). Calls: `2026-12-16-hitman-api-api-calls.md`.
  - Bug: DocStar MCP endpoint tools can't be edited (`POST …/mcp/endpoint-tools` → 400 "no full URL") because synced endpoints use `{{BASE_URL}}`. So `list_collections`, `create_page` and `publish_pages` still tell agents rootParentId comes from List Collections.
  - Measured on prod: the five calls now run in parallel; the collections list (1,896 collections, 2.3 MB, 1.4 MB of it descriptions) is now the slowest call at about 4 s.
- **Dashboard endpoint page slow for orgs with many collections** (PRs open: hitman-api https://github.com/Walkover-Web-Solution/hitman-api/pull/1131, hitman-ui https://github.com/Walkover-Web-Solution/hitman-ui/pull/3234; Claude for Swayam): `app.docstar.io/orgs/85919/.../endpoint/M681sLqMoE0Q` took about 10s. Measured: `GET /orgs/:orgId/collections` 3.3s and `GET /orgs/:orgId/collection/:id/pages` 2.2s, run one after another, with the endpoint call only after the pages call.
  - hitman-api `perf/fast-collection-render` (`cb80083c`): the collections list no longer joins pages (no `pages.rootParentId`); the pages call takes `?exclude=meta,sharingMeta`; new `GET /orgs/:orgId/collection/:collectionId/pages/meta`; migration `pages_collection_id_type_idx (collectionId, type) WHERE deletedAt IS NULL`, built CONCURRENTLY. `npm run build` passes, the migration ran on the local DB, and the handlers were checked against the local DB.
  - hitman-ui PR https://github.com/Walkover-Web-Solution/hitman-ui/pull/3234: collections, environments, collection, pages and endpoint start in parallel; rootParentId comes from the type 0 page; meta loads after the pages; `updatePage` waits for meta so an early edit can't drop saved meta keys. `npm run build` passes.
  - Not checked: speed on production (the local DB has only 34 pages), or the UI in a browser against an API running this branch.
  - Breaking for API callers: List Collections no longer returns `pages.rootParentId`.
  - Docs: API hub spec updated in `api-docs/` (syncs on merge), not published yet. Help: not needed, no change to how the dashboard is used. Blog: not written yet.

## 2026-12-15

- **Log the whole signed-in token for admins only** (Done in working tree, Claude for Swayam; not committed or deployed to hitman-api): `GET /internal/mcp-logs` showed `call.token` masked (`abcd…wxyz`) because the tool flows masked it when they logged it, so the admin route could not unmask it. Now each flow (`callApiFlow.js`, `endpointToolFlow.js`) also logs the whole token on its own `Raw token: ` line (`logRawToken`, `services/toolFlows.js`). Every owner-facing view drops that line (`runOf`); only `?raw` (the admin route) keeps it and returns it as `call.rawToken`. New runs only: runs from before this change have no such line. Updated `test/unit/flowTokenLogging.test.ts` (it used to assert the opposite), `docs/api/platform.md`, `docs/modules/mcp-cli.md`; `npm run build` passes.
  - Risk: the whole token is now stored in viaSocket run history for two weeks, so anyone with viaSocket access to the flow can read it.
  - Docs: API hub / Help / Blog not needed, the route is admin-only and internal.

## 2026-12-16

- **API Hub: `/p/global-hub` + slug on `getSideBarData`, and docstar.io/api-hub** (PRs open, Claude for Swayam): hitman-api `GET /p/global-hub` lists name, description and slug of the public collections of the global org (`GLOBAL_HUB_ORG_ID = "85919"`, hardcoded; password/IP-restricted ones left out; 5-min cache). `GET /p/getSideBarData` now also takes `?slug=`. Website: `/api-hub` (grid + search) and `/api-hub/<slug>` (e.g. `/api-hub/github`: header, MCP URL, "Open full docs", endpoints/guides tree from getSideBarData linking to the published pages), both in the sitemap. PRs: [hitman-api#1132](https://github.com/Walkover-Web-Solution/hitman-api/pull/1132) (base prod), [docStarWebsite#93](https://github.com/Walkover-Web-Solution/docStarWebsite/pull/93) (base main). Calls: [2026-12-16-api-hub-api-calls](https://swayammaheshwari.github.io/docstar/mcp-updates/docstar/hitman-api/2026-12-16-api-hub-api-calls).
  - Order: deploy hitman-api first; until then the hub page is empty and `/api-hub/<slug>` 404s.
  - To check: the GitHub collection's slug in org 85919 must be `github` for `/api-hub/github`.
- **API Hub docs pages on docstar.io** (pushed to [docStarWebsite#93](https://github.com/Walkover-Web-Solution/docStarWebsite/pull/93), Claude for Swayam): `/api-hub/<slug>/<path>` now renders every endpoint and guide on docstar.io from `GET /p/getPublishedDataByPath?collectionId=&path=` (no hitman-api change), in the docs.msg91.com format: sidebar with search, content (URL bar, path/header/query/body tables, responses, text blocks), sticky Request (cURL/JS/Node/Python) and Response panels, Previous/Next. All hub pages are in the sitemap (317 URLs with 3 test collections). Checked in the browser against production MSG91, msg91_email_dev and Help Doc data. Calls: same file, "Round 2".
  - Decide: the hub pages copy the source docs (e.g. docs.msg91.com), so they compete with them in search; canonicals currently point at docstar.io.
