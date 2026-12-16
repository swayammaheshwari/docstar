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
