# API Hub crawler: review fixes and re-run (2026-12-19), API calls

Secrets are redacted. The enrich webhook key lives only in the live flow step `get_endpoints` (the repo copy shows `<ENRICH_WEBHOOK_KEY>`).

## Reads
- viaSocket `list_flows` / `get_flow` for `scrilDJieYja` (Enrich, v8.1), `scri5qSY4hFz` (Save enrichment), `scrioECNRI5z` (Publish approved): 200.
- DB Dash `GET /dbs/getAll`, `GET /dbs/dbs/6b226f6c26a363d42882a7a3`, `GET /dbs/<db>/tbl1222pe/field`: 200. Table webhook `publishTrigger` (updateRow, whole table) → `scrioECNRI5z`.
- DB Dash `GET /<db>/tbl1222pe?fields=…&limit=200`: 24 rows, all 2026-12-18, none approved or published, Calendly ×3, `old_description` and `spec_urls` empty everywhere (rows predate v8.1).
- DB Dash `GET /<db>/tblzdd8yj`: 5 blank starter rows. `GET /<db>/tblr27aak` (first 200): 115 FAILED, 85 PROCESSED, 45 distinct slugs.
- Local: `https://data.jsdelivr.com/v1/packages/gh/<owner>/<repo>@<branch>?structure=flat` lists stripe/openapi and twilio/sendgrid-oai; github/rest-api-description answers 403 "Package size exceeded the configured limit of 50 MB".
- Local test of `fetch_docs.js` with api.github.com forced to 403: stripe → 717 ops via jsDelivr; github → warning "GitHub file list unavailable…".

## Writes
- viaSocket `save_flow_steps` `scrilDJieYja`: v9.1, then v10.1 (guards). 201.
- viaSocket `save_flow_steps` `scrioECNRI5z`: v3.1. 201.
- viaSocket `PUT /projects/proj4255/scripts/scri5qSY4hFz/status?status=2`: 200, Save enrichment paused.
- DB Dash `PATCH /<db>/tbl1222pe` where `autonumber IN (7, 8) AND slug = 'calendly'` → `slug: calendly_duplicate, status: error, approved: false, notes: "Duplicate of row #13 … Delete this row."`: 200.
- DB Dash `PATCH` the empty row (#30) made by the keyless test → `slug: junk_test_row, status: error`: 200.
- DB Dash `PATCH` `autonumber = 15` (box) → `status: error`, note "waiting for AI batch, do not approve": 200.
- DB Dash has no delete-rows endpoint (docs list insert/update/upsert/restore only) and the viaSocket Table app has no delete action, so rows #7, #8, #30 are left for a manual delete.

## Test runs
- `POST https://flow.sokt.io/func/scrilDJieYja` with `{"collections":[{box}]}` and no key: get_endpoints threw "Unauthorized", but viaSocket kept running the later steps (gtwy spent ~$0.0015) and save_finding added empty row #30. Also: in a once-per-item run the child request has `query: {}` (the URL query is not passed on). Fixed in v10.1: every step returns early when `get_endpoints` has no `collection_id`; the key is read from each item's body first.
- `POST …/scrilDJieYja` with 7 items (box, freshdesk, quickbooks, github, stripe, sendgrid, pipedrive), key in each item: queued.
  - github: spec `api.github.com.json`, 1307 ops, 21 match ours, enriched.
  - stripe: spec `latest/openapi.spec3.json`, 737 ops, 29 match, enriched.
  - pipedrive: v1 YAML, 212 ops, 37 match, enriched.
  - freshdesk: docs page, enriched. quickbooks: llms.txt, enriched (notes say the docs read are QuickBooks Desktop, not Online: check before approving). sendgrid: llms.txt + 3 pages, enriched (stale `spec_url` kept: a null in an update does not clear the cell).
  - box: Box OpenAPI from GitHub, 294 ops, 16 match; run PAUSED on AI batch `batch_6b26225c81908190b6a23f5002f7d9ed` at 06:31 UTC.
- Publish approved logs 06:20–06:25 UTC: 10 runs from the row updates above, all "skip (not approved)"; nothing written to DocStar.

## Publish run: 20 collections approved (2026-12-19)
- DocStar MCP `GET https://api.docstar.io/orgs/85919/collections/lo3rAP0i9dQQ/endpoints` (`proxy_auth_token: <redacted>`): 403 "Invalid organization" (the MCP user is not in org 85919), so no outside backup was possible.
- viaSocket `POST /automations/run-action` techDoc List Collection Endpoints (`rowvl5aaqskx`) for typeform: 200 (9 endpoints; live descriptions were internal viaSocket build notes).
- viaSocket `save_flow_steps` `scrioECNRI5z` v4.1: new `backup` step (List Collection Endpoints + public `GET /p/getSideBarData?slug=`) writes the live text into the row before any write; update steps run only when the backup succeeded. 201.
- DB Dash `PATCH` `slug = 'typeform' AND status = 'enriched'` → `approved: true`: 200. Publish run: backup saved `old_description` and 9 endpoint `old` values; 9/9 updated, 9 pages published. Live check: `getSideBarData` with a cache-buster shows the new description (the plain URL was a cached copy for a few minutes); `typeform.docstar.io/forms/retrieve-a-form` shows "Retrieves a form by form ID."
- DB Dash `PATCH` `slug IN (19 slugs) AND status = 'enriched'` → `approved: true`: 200, 19 rows.
- Results 06:52 UTC: 18/20 `Done`; dropbox 21/22 and zoom 19/20, one endpoint each answered 404 on Update Endpoint (`pNbsDUdZ4Ne` has 11 characters: an id from the older AI output, not a real endpoint id). Those two rows have no `published_at` and `needs_review: true`.
- Live: stripe, github, hubspot, clio, typeform: `docstar.io/api-hub/<slug>` 200, `<slug>.docstar.io` 200, new description in `getSideBarData`. `stripe.docstar.io/customers/create-customer` shows "Creates a customer."

## Dropbox and Zoom re-run (2026-12-19)
- DB Dash `GET tbl1222pe?filter=slug IN ('dropbox','zoom')`: 200. Saved as `api-hub-crawler/backups/dropbox-2026-12-19.json` and `zoom-2026-12-19.json` (original DocStar text in `old_description` / `endpoint_descriptions[].old`, first published AI text in `description`), because the re-run overwrites the row.
- `POST https://flow.sokt.io/func/scrilDJieYja` with `{"collections":[{dropbox},{zoom}]}`, key `<redacted>` in each item: "Flow Queued". Rows enriched at 07:08 UTC (docs: llms.txt + 3 pages, confidence high). Ids now correct: `pNbsDUd2Z4Ne` (dropbox restore) and `bA_PxNdU8NzY` (zoom connection test).
- DB Dash `PATCH` `slug IN ('dropbox','zoom') AND status = 'enriched'` → `approved: true`: 200. Publish 07:09 UTC: zoom 20/20, dropbox 22/22, `needs_review: false`. Live: `docstar.io/api-hub/dropbox` and `/zoom` 200 with the new description.

## New endpoints from the provider spec (2026-12-19)
- DB Dash `POST /dbs/6b226f6c26a363d42882a7a3/tbl52ug13/field` (12 fields: slug, collection_id, method, path, tag, payload json, status select pending/created/failed/skipped, skip checkbox, docstar_id, parent_page_id, error, created_in_docstar_at): 200 each. Table `new_endpoints`.
- Local dry run of `plan_new_endpoints.js` (node, real spec downloads, table calls mocked): box 295 ops / 150 queued, clickup 138/138, stripe 737/150, pipedrive 213/150 (YAML URL swapped to its .json), trello 261/150, clio 334/150, github 1307/150.
- viaSocket `run-action` techDoc List Pages (`rowawcdeyhjh`) for box `bOFKG_XQrps5`: 200 (root page `GdnWOzj-jlET`, 9 modules).
- viaSocket `run-action` techDoc Create Endpoint (`row1zqaj7q3o`) in Box > Files with JSON-string `body`, `headers`, `params`, `pathVariables`, `bodyDescription`, `sampleResponse`, `docViewData` and `additional_fields`: 200, endpoint `HJLTzkNjdGKK` "Get file thumbnail" (draft, published later by the Publish run).
- viaSocket `save_flow_steps` `scrioECNRI5z`: v5.1 (create_new_endpoints step), v6.1 (paged table read, `#fragment` stripped from URLs). 201.
- viaSocket `save_flow_steps` `scrilDJieYja`: v11.1 (plan_new_endpoints step), v12.1 (paged table read, `#fragment` paths, per-operation `servers`). 201.
- `POST https://flow.sokt.io/func/scrilDJieYja` `{"collections":[{box}]}`, key `<redacted>`: "Flow Queued". Run log (`GET /logs/scriptid/scrilDJieYja/recent`): success, plan step "spec 295 ops, 278 missing, 0 already queued, 150 newly queued".
- Found: the viaSocket Table getRows action caps `limit` at 100 (request went out as `limit=100`); `offset` works (offset 100 returned the last 50 Box rows). Both steps now read in pages of 100.
- viaSocket `run-action` updateRows (`rowf0yq39`) on `tbl52ug13`: 3 Box rows: revoke payload URL fixed to `https://api.box.com/oauth2/revoke`; `/authorize` and `/oauth2/token#refresh` set `skip: true, status: skipped` (already in the Connection module). "Updated 3 of 3 records."
- DB Dash `PATCH tbl1222pe` `slug = 'box' AND status = 'enriched'` → `approved: true`: 200. Publish result: "Endpoint descriptions: 20 updated, 0 failed / New endpoints from the spec: 148 created, 0 failed / Pages published: 205 / Done 08:03 UTC".
- Live: `getSideBarData?slug=box&cb=` shows 168 endpoints in 46 modules; `box.docstar.io/tasks/remove-task` 200 with `api.box.com/2.0/tasks/:task_id`; `box.docstar.io/shared-links-files-/get-shared-link-for-file` 200 (DocStar made the module slug from "Shared links (Files)" with a trailing dash).

### Run on 8 more collections (2026-12-19, 08:40-08:52 UTC)
- `POST https://flow.sokt.io/func/scrilDJieYja` with 8 collections (stripe, github, clio, trello, clickup, pipedrive, todoist, calendly), key `<redacted>`: "Flow Queued". All 8 rows `enriched` by 08:43.
- DB Dash `GET tbl52ug13` (filter by slug, paged): queued rows present for all 8.
- DB Dash `PATCH tbl1222pe` `slug IN (8 slugs) AND status = 'enriched'` → `approved: true`: 200, 8 rows.
- DB Dash `GET tbl1222pe` `publish_result` (08:51 UTC), new endpoints created / failed: stripe 150/0, github 150/0, clio 150/0, trello 150/0, pipedrive 150/0, clickup 108/0, todoist 111/0, calendly 71/0. Existing descriptions: 324 updated, 0 failed.
- `getSideBarData` endpoints now: stripe 179, github 195, clio 203, trello 193, clickup 141, pipedrive 225, todoist 139, calendly 90.
- Live: `github.docstar.io/gists/get-a-gist` 200 (`api.github.com/gists/:gist_id`); `clio.docstar.io/contacts/return-the-data-for-a-single-contact` 200 (`app.clio.com/api/v4/contacts/:id.json`).
