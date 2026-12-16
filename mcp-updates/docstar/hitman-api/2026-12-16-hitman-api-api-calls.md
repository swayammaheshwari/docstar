# hitman-api / DocStar MCP: API calls, 2026-12-16

After the dashboard speedup (hitman-api#1131, hitman-ui#3234) merged to prod. Auth: `proxy_auth_token: <token>` on every call (redacted). Org 15356 = DocStar.

## 1. List Collections no longer has pages.rootParentId (check the deploy)
`GET https://api.docstar.io/orgs/15356/collections?exclude=runCollection,environment,docProperties,meta,orgDetails,description,ipAllowlist,theme,gtmId,favicon,customDomain`
- 200. 8 collections; keys: id, name, slug, orgId, isPublic, path, createdBy, updatedBy, type, categories, createdAt, updatedAt, deletedAt, permission. No `pages.rootParentId`.
- Verdict: pass.

## 2. Get Collection (does it return rootParentId?)
`GET https://api.docstar.io/orgs/15356/collections/wAkjF0zqiO2E`
- 200. Full settings plus `pendingFaqsCount`; no `rootParentId` (the spec listed one: fixed in hitman-api `docs/rootparentid-from-pages`).
- Verdict: mismatch with docs (spec fixed).

## 3. New route: pages meta (prod)
`GET https://api.docstar.io/orgs/15356/collection/wAkjF0zqiO2E/pages/meta`
- 200. 81 pages, each `{ id, meta, sharingMeta }` (84.5 KB; trimmed).
- Verdict: pass.

## 4. Update MCP endpoint tool descriptions (stale rootParentId guidance): FAILED
`POST https://api.docstar.io/orgs/15356/collections/RoNWaspA9p3Z/mcp/endpoint-tools`, body `{ "endpointId": "YlLID7nG_3kl", "description": "<new list_collections text>" }` (same for `qgUfz_2XWen8` publish_pages and `E1L3_OzEOGoS` create_page)
- 400 `This endpoint can't be a tool: The endpoint has no full URL (http:// or https://) to call` for all three.
- Verdict: fail (bug). `buildEndpointTool` (utils/endpointToolsUtils.js) needs `http(s)` in `URL` or a `BASE_URL` column; endpoints synced from `api-docs/` use `{{BASE_URL}}`, so no endpoint tool of the DocStar MCP can be edited now. The three tools still say rootParentId comes from List Collections.

## 5. Dashboard timings on prod (browser, org 85919, endpoint page)
- Before (2026-12-16 morning): collections 0 to 3.3 s, then pages/collection/environments to about 9.1 s, endpoint ends about 10.3 s.
- After: collections, environments, pages (`?exclude=meta,sharingMeta`), collection and endpoint all start at 3.6 s; all but collections end by 5.0 s; collections ends 7.8 s; `pages/meta` 8.0 to 9.0 s.
- Collections list for this org: 1,896 collections, 2.3 MB; `description` is 1.4 MB of it. Excluding docProperties/meta/runCollection/orgDetails saves only about 0.3 MB.

## 6. Blog post
- `POST /orgs/15356/pages/goV5ov4QvrqK` (name, urlName, state 1, meta with category Product Updates, title, description, tags): 200, page `bxVOSd8-Vl_f`.
- `POST /orgs/15356/pages/bxVOSd8-Vl_f/ydoc` `{ content }`: 200 "YDoc updated successfully", but the body stayed empty (new page with no doc yet).
- `PATCH /orgs/15356/pages/bxVOSd8-Vl_f/markdown` `{ append }`: 200 `changed: true` (wrote the body).
- `PATCH /orgs/15356/collections/wAkjF0zqiO2E/bulkPublish` `{ rootParentId: goV5ov4QvrqK, pageIds: [bxVOSd8-Vl_f] }`: 200 (twice; the first publish had the empty body).
- Verdict: pass. Live at https://docstar.io/blog/faster-editor-for-large-workspaces. Note for next time: on a new page write the body with PATCH …/markdown, not POST …/ydoc.
