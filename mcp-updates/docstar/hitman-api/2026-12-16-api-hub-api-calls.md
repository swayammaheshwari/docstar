# API Hub: API calls (2026-12-16)

Tested against a local hitman-api (`feat/global-hub`, `http://localhost:2000`, local DB). The local DB has no public collections in org 85919, so for the list test `GLOBAL_HUB_ORG_ID` was swapped to a local org that has two public collections, then put back to `85919` before commit. Tree-builder checks used production `GET https://api.docstar.io/p/getSideBarData?collectionId=…` (no slug support in prod yet).

## Crashed APIs
None.

## 1. List API Hub collections (happy path)
`GET http://localhost:2000/p/global-hub`

Response `200`, `Cache-Control: public, max-age=300`
```json
{"collections":[
  {"name":"Import Feature Check","description":"\"One spec that exercises every importer behavior\"","slug":"import_feature_check"},
  {"name":"Tally","description":"\"Published viaSocket Tally actions/trigger and the Tally.so APIs they call. Auth: API key via Authorization Bearer header (viaSocket auth V1 used by all; V2 latest).\"","slug":"tally"}
]}
```
Verdict: pass. (These descriptions are stored with literal quotes; the website strips them.)

## 2. List with org 85919 on the local DB
`GET http://localhost:2000/p/global-hub` → `200` `{"collections":[]}`. Verdict: pass (no data locally).

## 3. Sidebar data by slug
`GET http://localhost:2000/p/getSideBarData?slug=tally` → `200`
```json
{"id":"<id>","name":"Tally","slug":"tally","description":"\"Published viaSocket Tally …\"","domain":null,"path":null,"type":"api", "...": "…", "pages":[]}
```
Verdict: pass.

## 4. Unknown slug
`GET http://localhost:2000/p/getSideBarData?slug=nope_x` → `404` `Collection not found`. Verdict: pass.

## 5. Slug as an array (bad input)
`GET http://localhost:2000/p/getSideBarData?slug[]=tally` → `404` `Collection not found`. Verdict: pass.

## 6. No identifier
`GET http://localhost:2000/p/getSideBarData` → `404` `Collection not found` (middleware, same as before). Verdict: pass.

## 7. Tree builder vs production sidebar data
`GET https://api.docstar.io/p/getSideBarData?collectionId=xRtfXs6uRjU7` (msg91_email_dev) → 97 pages; `buildTree` placed 96 (all but the invisible root), 82 endpoints, 14 top-level groups. First link `https://msg91-email-dev.docstar.io/sending/send-an-email`.
`GET https://api.docstar.io/p/getSideBarData?collectionId=fLMgydvRdvN7` (docstar_help) → 69 pages, 68 placed; links match `GET /p/published-urls/fLMgydvRdvN7` (e.g. `https://docstar.io/help/welcome-to-docstar/user-onboarding`). Verdict: pass.

## Round 2: on-site docs pages (getPublishedDataByPath)

The website was run against a local stand-in on port 2001 that serves `/p/global-hub` from a fixed list and maps `?slug=` to production collection ids (msg91 → `C6NTmvei0Af4`, msg91_email_dev → `xRtfXs6uRjU7`, docstar_help → `fLMgydvRdvN7`); every other call went to production unchanged.

### 8. Endpoint page data (POST with JSON body)
`GET https://api.docstar.io/p/getPublishedDataByPath?custom_domain=docs.msg91.com&path=sms/send-sms` → `200`
```json
{"publishedContent":{"id":"Z9brvQ5BUQq0","name":"Send SMS","type":4,"requestType":"POST",
 "URL":"<span text-block=\"true\">https://control.msg91.com/api/v5/flow</span>",
 "headers":{"accept":{"value":"application/json","checked":"true"},"authkey":{"value":"Enter your MSG91 authkey","checked":"true"},"content-type":{"value":"<span text-block=\"true\">application/json</span>","checked":"true"}},
 "body":{"type":"JSON","raw":{"value":"{\n  \"template_id\": \"EnterSMStemplateID\", … }","rawType":"JSON"}},
 "bodyDescription":{"payload":{"type":"object","value":{"short_url":{"type":"string"},"recipients":{"type":"array","value":[{"type":"object","value":{"VAR1":{…},"VAR2":{…},"mobiles":{…}}}]}, "…":"…"}}},
 "sampleResponse":[{"status":"200","description":"When SMS is sent successfully","data":{"type":"success","message":"5e1e93cad6fc054d8e759a5b"}}],
 "docViewData":[{"type":"host"},{"type":"body"},"…",{"type":"textBlock","data":"<p><a …>API Failure Reasons</a> …</p>"}],
 "updatedAt":"2026-10-29T10:24:24.252Z"}}
```
Verdict: pass. Fields carry editor markup (`<span text-block>`, `&amp;`); the website strips it.

### 9. Endpoint with query params and a path variable
`GET …/p/getPublishedDataByPath?custom_domain=docs.msg91.com&path=whatsapp/get-templates` → `200`: `requestType` GET, `params` with 6 keys (page_num, page_size, pagination, template_name, template_status, template_language), `pathVariables` `{"0":{"key":"<span…>number</span>","description":"Integrated WhatsApp Number"}}`. Verdict: pass.

### 10. Guide page
`GET …/p/getPublishedDataByPath?custom_domain=docs.msg91.com&path=sms` → `200`, `type` "1", `contents` HTML ("Send SMS: This API lets you easily send SMS…"). Verdict: pass.

### 11. Website lookup the hub uses
`GET https://api.docstar.io/p/getPublishedDataByPath?collectionId=<id>&path=<a/b/c>` for /api-hub/msg91/sms/send-sms, /api-hub/msg91/whatsapp/get-templates, /api-hub/docstar_help/welcome-to-docstar/user-onboarding → all `200`; /api-hub/msg91/sms/not-a-page → page not in the tree, website returns 404 without calling. Verdict: pass.

## Round 3: pagination (hitman-api#1133) and lazy loading (docStarWebsite#94)

### 12. Production list before paging
`GET https://api.docstar.io/p/global-hub` → `200`, 1,896 collections in one response (1.5 MB). GitHub's slug is `github_sivibudhaxn2`, Slack's `slack__uvxh0ecgls5`; `GET /p/getSideBarData?slug=github` → `404`. Verdict: works, but too big for one call.

### 13. Paginated list, local hitman-api (org temporarily swapped to one with 2 public collections)
| Query | Result |
|---|---|
| (none) | 200, both, `page 1, limit 50, total 2, hasMore false` |
| `?limit=1` | 1 item, `hasMore true` |
| `?limit=1&page=2` | the other item, `hasMore false` |
| `?limit=500` | capped to 50 |
| `?search=tal` | Tally only |
| `?page=abc&limit=-3` | page 1 (before the fix limit fell to 1; now falls back to 50, not re-run after the fix) |
| `?search=';%20drop` | 200, empty list (parameterized) |
Verdict: pass.

### 14. Website lazy loading (stand-in pages production's full list the way #1133 does)
`/api-hub` → 50 cards, "1896 APIs · showing 50"; scrolling twice → 150. Search "slack" → 1 match (Slack). `/api-hub?page=3` → cards 101–150 and a link to `?page=4`. `/api-hub/github_sivibudhaxn2` and `/comments/add-issue-comment` render from production. Verdict: pass.

## Round 4: icons (hitman-api#1135, docStarWebsite#94)

### 15. Icon field, local hitman-api (org temporarily swapped)
`GET http://localhost:2000/p/global-hub?limit=2` → `200`
```json
{"collections":[{"name":"Import Feature Check","description":"\"One spec…\"","slug":"import_feature_check","icon":null},{"name":"Tally","description":"\"Published viaSocket Tally…\"","slug":"tally","icon":null}],"page":1,"limit":2,"total":2,"hasMore":false}
```
Verdict: pass (no favicons set locally). `GET …/p/global-hub?limit=-3` → `limit: 50` (confirms the earlier fallback fix).

### 16. Real icons from production (what icon will carry)
`GET https://api.docstar.io/p/getSideBarData?slug=github_sivibudhaxn2` → `favicon: https://stuff.thingsofbrand.com/github.com/images/img65d45fd9b8_github.jpg`; same for gitbook, gitlab, dotdigital. On the website grid: 49 of the first 50 cards have an icon, all loaded within ~6 s (external host is slow), 1 (100Hires) shows the letter badge. Verdict: pass.

## Round 5: worker proxy to <slug>.docstar.io (docStarWebsite#94)

Local harness ran `src/server/apiHubProxy.ts` on port 3200 against production slug hosts. Each request: `GET https://<slug-host><page>` with `techdoc-x-url-host: docstar.io`, `techdoc-x-url-path: api-hub/<slug>`, no `Accept-Encoding`.

| Request (local) | Upstream | Status | Notes |
|---|---|---|---|
| `/api-hub/github_sivibudhaxn2` | `github-sivibudhaxn2.docstar.io/` | 200 (116 KB) | home |
| `/api-hub/github_sivibudhaxn2/comments/add-issue-comment` | same host `/comments/add-issue-comment` | 200 | 14 links under `/api-hub/github_sivibudhaxn2/`, none root-relative |
| `/api-hub/msg91/sms/send-sms` | `msg91.docstar.io/sms/send-sms` | 200 (213 KB) | MSG91 official collection; 13 links under `/api-hub/msg91/` |
| `/api-hub/github_sivibudhaxn2/llms.txt` | same host `/llms.txt` | 200 | |
| `/api-hub/nope_x_y` | `nope-x-y.docstar.io/` | 200 (16 KB) | hitman-ui answers its not-found page with 200 (upstream behaviour) |

Browser: sidebar click on `/api-hub/msg91/sms/send-sms` → `/api-hub/msg91/sms/list-sms-templates` through the proxy. Found in hitman-ui: canonical `https://docstar.io/api-hub/msg91//sms/send-sms` (double slash); prefetches of `/sms/add-template-version` and `/sms/get-template-versions` without the prefix → 404. First attempt forwarded the browser's `Accept-Encoding: zstd` and the harness showed garbled bytes; the proxy now drops `Accept-Encoding`.

## Round 6: landing-page clicks lost the /api-hub prefix (hitman-ui#3236)

### 17. Live check
`GET https://docstar.io/api-hub/100hires` → `200`, `x-api-hub-upstream: 100hires.docstar.io` (worker proxy is live). The server HTML has no endpoint links: the landing page's category items are client-side clicks. In the browser, *List applications* went to `https://docstar.io/applications/list-applications` (prefix lost). Verdict: **fail** (hitman-ui `searchUtils.navigateToPage` ignored `techdoc-x-url-path`).

### 18. After the fix (local hitman-ui build with `NEXT_PUBLIC_API_URL=https://api.docstar.io`, behind a stand-in proxy: `Host: 100hires.docstar.io`, `techdoc-x-url-host: docstar.io`, `techdoc-x-url-path: api-hub/100hires`)
`GET http://localhost:3300/api-hub/100hires` → `200` (87 KB). Click *List applications* → `/api-hub/100hires/applications/list-applications`, h1 "List applications", canonical `https://docstar.io/api-hub/100hires/applications/list-applications` (no double slash). Verdict: pass.

## Round 7: verified collections in /p/global-hub (hitman-api#1138), local DB

Migration `20261217000000-add-verified-to-collections` on local Postgres: `verified | boolean | NOT NULL | default false`. Local API on port 2001.

| Request | Setup | Response | Verdict |
|---|---|---|---|
| `GET /p/global-hub` | no global-org rows, none verified | `{"collections":[],"page":1,"limit":50,"total":0,"hasMore":false}` | pass |
| `GET /p/global-hub` | one org-12177 collection set `verified=true` | `{"collections":[{"name":"Import Feature Check","description":"…","slug":"import_feature_check","icon":null,"verified":true}],"total":1,"hasMore":false}` | pass |
| `GET /p/global-hub?search=zzzz` | same | empty list | pass |
| `GET /p/global-hub` | same, plus `meta.publicAccess.passwordProtected=true` | empty list | pass |
| `GET /p/global-hub` | reset (`verified=false`, meta restored) | empty list | pass |

Schema check: `updateCollectionSchema.validate({verified:true})` and `createCollectionSchema.validate({name:"xyz",verified:true})` → `"verified" is not allowed`.

## Round 8: /p/global-hub/search (hitman-api#1140) and the hub search UI (docStarWebsite#96)

### Endpoint SQL over live data
The query from `searchGlobalHub`, run in local Postgres against a temp table holding the 1,896 live hub collections, for each of the 637 viaSocket slugs in the mismatch sheet: right collection first 595, top 5 602, nothing 26. Examples: `bitrix24` → `bitrix24_crm` (slug_prefix), `claude-connect` → `claude_connector` (slug_prefix), `zoho-calender` → nothing.

### Local API (port 2001, local DB)
| Request | Response | Verdict |
|---|---|---|
| `GET /p/global-hub/search?q=import` (nothing in hub) | `200 {"query":"import","collections":[]}` | pass |
| `GET /p/global-hub/search?q=!!` / `?q=` | `400 {"message":"q must contain a letter or digit"}` | pass |
| `?q=import-feature-check` (collection set verified) | `matchedBy: "slug"`, `verified: true` | pass |
| `?q=IMPORT_feature` | `matchedBy: "slug_prefix"` | pass |
| `?q=importfeaturecheckxyz` | `matchedBy: "query_prefix"` | pass |
| `?q=feature&limit=500` | `matchedBy: "contains"`, limit capped | pass |
| after reset (`verified=false`) | `[]`; `Cache-Control: public, max-age=300` | pass |

### Website (local, stand-in API with production list + same ranking)
`/api/hub/search?q=bitrix24` → Bitrix24 CRM; `claude-connect` → `claude_connector`; `zzqqx` → no-match message; clearing → 1896 APIs, 50 cards; scroll → 100 cards; no console errors.

## Round 9: duplicate collections deleted (production, global org 85919)

### Check before deleting
For each pair, every published endpoint was read with `GET /p/getPublishedDataByPath?collectionId=<id>&path=<page path>` (346 calls) and compared by method + URL path (host dropped, path variables treated alike):

| Pair | Original | `_1` copy | Decision |
|---|---|---|---|
| altoviz | 28 | 28, identical | delete copy |
| bigmailer | 25 | 25, same calls, different names | delete copy |
| clicksend_sms | 65 | 65, identical | delete copy |
| confluence_cloud | 9 | 9, same calls, different names | delete copy |
| heygen | 25 | 25, same calls, different names | delete copy |
| systeme_io | 8 | 8, identical | delete copy |
| nutshell | 1 | 25 | delete the **original**, keep `nutshell_1` |

### Deletes (approved by Swayam)
`DELETE https://api.docstar.io/orgs/85919/collections/<id>` with `proxy_auth_token: <redacted>`, body `{}`. Soft delete (`paranoid`): sets `deletedAt`, renames to `archive_<id>_<name>`.

| id | slug | Status |
|---|---|---|
| `t5lhbk1mKLtD` | altoviz_1 | 200 |
| `pFBp8vRMk1Aa` | bigmailer_1 | 200 |
| `mXnvhLxzccUJ` | clicksend_sms_1 | 200 |
| `flrhYf4ZKzhz` | confluence_cloud_1 | 200 |
| `AqS93NGnyQbx` | heygen_1 | 200 |
| `MrFXTCjNQFJC` | systeme_io_1 | 200 |
| `8sI_8Dznlsyh` | nutshell | 200 |

Each response echoed the collection (`orgId: "85919"`, `isPublic: true`).

### After
`GET /p/getSideBarData?slug=` → 404 for the 7 deleted slugs; 200 for altoviz, bigmailer, clicksend_sms, confluence_cloud, heygen, systeme_io, nutshell_1. `GET /p/global-hub` total 1896 → 1889.

### Round 9 follow-up: after Swayam renamed nutshell_1 → nutshell (DB)
`GET /p/getSideBarData?slug=nutshell` → `Qy3uyNFavsqk`, "Nutshell", 25 endpoints; `?slug=nutshell_1` → 404; `/p/global-hub?search=nutshell` → 1 result, slug `nutshell`. `https://nutshell.docstar.io/` returned 404 for the first few minutes after the rename (stale cache), then 200 on 6 of 6 tries; `/accounts/list-accounts` 200. `https://docstar.io/api-hub/nutshell` and `/api-hub/nutshell/accounts/list-accounts` 200. Old host `nutshell-1.docstar.io`: API lookup 404 (the page answers hitman-ui's empty 200 shell).

## Round 10: archived holders of correct slugs (2026-12-17)
- `GET https://api.docstar.io/orgs/85919/deletedCollections` (header `proxy_auth_token: <redacted>`): 200, 110 archived collections (id, name `archive_<id>_<name>`, slug, deletedAt). 82 of them hold the plain slug of a live suffixed hub collection.
- After Swayam's DB update, for each of the 82: `GET https://api.docstar.io/p/getSideBarData?slug=<plain>` returned 200 and `?slug=<old suffixed>` no longer returned 200 (82/82).
- `GET https://api.docstar.io/p/global-hub?limit=1`: 200, `total: 1889`.
- `https://zoom.docstar.io/`, `hubspot`, `signaturely`, `google-drive`: 200; `https://docstar.io/api-hub/<slug>` for the same four: 200.

## Round 11: last 31 slugs (2026-12-17)
- `GET https://api.docstar.io/orgs/85919/collections` via the DocStar `list_collections` tool (header `proxy_auth_token: <redacted>`): 200, 1889 collections, all public. None of the 31 plain slugs was there.
- `GET https://api.docstar.io/p/getSideBarData?slug=<plain>`: before the change, 404 "Collection not found" for all 31. After it: 200 for 31/31, while the old suffixed slug returns 404 for all 31. frame_io, discord, github and stripe returned 404 for about a minute (stale cache), then 200.
- Hosts `https://<slug>.docstar.io/` for stripe, github, pinecone, webinargeek, ringcentral and whatsapp: 200. `https://docstar.io/api-hub/<slug>`: 200 (github alternated 200/404 for about a minute while the cache cleared).
- `GET https://api.docstar.io/p/global-hub?limit=1`: 200, `total: 1889`.

## Round 12: full audit (2026-12-17)
- DocStar `list_collections` for org 85919 (`proxy_auth_token: <redacted>`): 200, 1889 collections.
- `GET https://api.docstar.io/p/getSideBarData?slug=<slug>` for all 1889: 1885 returned 200 and 4 returned 404 (github, discord, frame_io, stripe: `cf-cache-status: HIT`, `age` ~2360 s; the same URLs with an extra query parameter return 200).
- `GET https://api.docstar.io/p/getSideBarData?slug=` for memory, gupshup, google_forms and callbell: 200, held by public collections outside Global. For productboard, uploadcare, onesignal, zulip and chartmogul: 404.
- `GET https://api.docstar.io/p/global-hub/search?limit=20&q=<viaSocket slug>` for 637 sheet rows: 601 first, 2 top 5, 2 top 20, 1 wrong, 25 empty, 6 rows with no viaSocket slug.
