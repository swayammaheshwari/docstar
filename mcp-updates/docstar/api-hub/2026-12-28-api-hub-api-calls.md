# API Hub: API calls on 2026-12-28

Read-only check, after hitman-api#1154 merged, of what is live for the webhook test. No sign-in and no key was sent. Nothing was changed.

| # | Call | Payload | Status | Response |
| --- | --- | --- | --- | --- |
| 1 | GET https://api.docstar.io/p/global-hub?limit=1 | none | 200 | collection keys: description, icon, id, name, slug, verified (`id` is new in #1154) |
| 2 | GET https://docstar.io/admin | none | 200 | page |
| 3 | GET https://docstar.io/superadmin | none | 200 | page (new in docStarWebsite#97) |
| 4 | GET https://docstar.io/zz-not-a-page-check | none | 404 | control for 2 and 3 |
| 5 | POST https://docstar.io/api/internal/hub/targets | `{}` | 503 | `{"message":"API_HUB_FLOW_KEY is not set."}` |
| 6 | GET https://docstar.io/api/project/me | none | 401 | `{"message":"Sign in to continue."}` |

## CRASHED

- Call 5, POST https://docstar.io/api/internal/hub/targets: 503. This is a 5xx, so it is listed here; it is a deliberate JSON refusal because a setting is missing, not a crash.

## Second check, after hitman-api#1157 merged (about 12:06 IST)

| # | Call | Payload | Status | Response |
| --- | --- | --- | --- | --- |
| 7 | POST https://docstar.io/api/internal/hub/targets | `{}`, no key | 401 | `{"message":"Unauthorized"}` (the website now has the flow key) |
| 8 | GET viaSocket flow logs for "API Hub · Notify" | none | 200 | one run only, the test of 24 Dec; nothing from hitman-api yet |
| 9 | GET https://flow-api.viasocket.com/scripts/<notify flow> | none | 404 | `Route does not exist` (wrong address on my side) |
| 10 | GET viaSocket flow audit history for "API Hub · Notify" | none | 200 | `get_targets` was changed and published after the 24 Dec test run |
| 11 | Read-only query of the website database (tables named `hub_*`) | none | ok | none found: migration `004_api_hub` is not applied |

## Migration run on the website database (approved in chat)

| # | Call | Payload | Status | Response |
| --- | --- | --- | --- | --- |
| 12 | `node --env-file=.env scripts/migrate.mjs` in docStarWebsite | `003_signups`, `004_api_hub` | ok | both applied |
| 13 | Read-only query of the website database (tables named `hub_*`) | none | ok | `hub_deliveries`, 0 rows |
| 14 | GET https://docstar.io/, /superadmin, /admin, /api-hub | none | 200 | pages |

## Looking for the test project

| # | Call | Payload | Status | Response |
| --- | --- | --- | --- | --- |
| 15 | Read-only query of the website database (hub projects, deliveries) | none | ok | 0 projects, 0 deliveries |
| 16 | docstar.io/superadmin/hub, Projects tab, in the signed-in browser | none | 200 | "No projects yet." |

## Test receiver flow

| # | Call | Payload | Status | Response |
| --- | --- | --- | --- | --- |
| 17 | viaSocket: create flow "API Hub · Test receiver", set a webhook trigger, save one `record` step | one step that logs the event headers and body | 201 / 200 / 201 | flow active |
| 18 | POST https://flow.sokt.io/func/<test receiver> | `{"check":"from claude, not a DocStar webhook"}` | 200 | the body echoed back |
| 19 | GET viaSocket flow logs for the test receiver | none | 200 | one run, success, body recorded |
| 20 | Read-only query of the website database, and the Projects tab again, before publishing | none | ok / 200 | still 0 projects; nothing published |

## Daily check (step 6)

| # | Call | Payload | Status | Response |
| --- | --- | --- | --- | --- |
| 21 | viaSocket: create "API Hub · Daily check", webhook trigger for testing, save one `daily_check` step | code in [refresh-flows/daily-check](refresh-flows/daily-check/) | 201 / 200 / 201 | published |
| 22 | POST <daily check webhook> | `{"mode":"check","count":2,"dry_run":true}` | 200 | picked `airtop`, `alt_text_generator` |
| 23 | POST <daily check webhook> | `{"mode":"check","count":2}` | 200 | `alphainsider` changed (queued); `aidaform` error, "No official provider documentation could be read" |
| 24 | POST <daily check webhook> | `{"mode":"submit","dry_run":true}` | 200 | not sent; 1 ready: `alphainsider`, 5,794 characters |
| 25 | viaSocket: replace the trigger with cron `*/10 1-5 * * *`, Asia/Kolkata; read the flow back | none | 200 | active, "Every 10 minutes, between 1 AM and 5 AM, every day" |
| 26 | Read-only query of the website database after the project was registered | none | ok | 1 project, active; no webhook address and no collection yet; 0 deliveries |
| 27 | The same query again, and a look at docstar.io/admin | none | ok / 200 | still no webhook address or collection; /admin shows the sign-in form |

## Real webhook (step 5)

| # | Call | Payload | Status | Response |
| --- | --- | --- | --- | --- |
| 28 | Read-only query after the project was saved | none | ok | 1 project, webhook set, collection 3Scribe, 0 deliveries |
| 29 | DocStar `GET /collections/<3Scribe id>` (wrong path) | none | 404 | "Cannot GET" |
| 30 | DocStar list pages of 3Scribe | none | 200 | 2 endpoints, both published, no drafts waiting |
| 31 | DocStar bulk publish of one unchanged endpoint, "List jobs", at 07:08:58Z | root page id and one page id | 200 | both pages republished |
| 32 | Read-only query of the website database | none | ok | 1 delivery: `collection.updated`, `3scribe`, delivered, HTTP 200, 1 attempt, 07:09:17Z |
| 33 | viaSocket logs of the Notify flow | none | 200 | one run at 07:09:16Z, 1 target handed to delivery |
| 34 | viaSocket logs of the test receiver | none | 200 | received the signed `collection.updated` event for `3scribe` |
| 35 | viaSocket logs of Daily check at 12:48 IST | none | 200 | only the 3 hand runs (the 2 real checks took 45.6 s of a 58 s limit); no scheduled run yet, so it stays at 20 |
| 36 | Scheduled a one-time check for 29 Dec 9:15 AM IST that raises Daily check to 135 only if the first night passes | none | created | not run yet |
