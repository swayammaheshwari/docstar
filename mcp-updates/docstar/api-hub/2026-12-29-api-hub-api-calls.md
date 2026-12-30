# API Hub: API calls on 2026-12-29

Check of the first scheduled night of the daily check (01:00 IST on), before raising it from 20 to 135 collections a day. All calls were reads. Nothing was changed. Keys, connection ids, webhook addresses and headers are left out.

| # | Call | Payload | Status | Response |
| --- | --- | --- | --- | --- |
| 1 | GET viaSocket run logs, "API Hub · Daily check" | limit 50 | 200 | 18 check runs (01:00-03:50 IST) all success, 20 collections: 13 changed, 5 "No official provider documentation could be read", 2 "timeout of 50000ms exceeded" (`alttextlab`, `akurateco`). 12 submit runs, no error. Longest run 50.19 s |
| 2 | GET viaSocket run logs, "API Hub · Submit batch" | limit 50 | 200 | one batch sent at 04:00 IST (14 collections, 380,481 characters); the other 11 runs: nothing queued |
| 3 | DB Dash read of `collection_findings` | `status` = `changed`, limit 50 | 200 | no rows |
| 4 | GET viaSocket run logs, "API Hub · Collect batch" | limit 50 | 200 | 14 answers received: 13 saved, 1 failed (`apex27`: the docs found do not describe the service) |
| 5 | GET viaSocket run logs, "API Hub · Publish approved" | limit 50 | 200 | 13 collections published, 0 endpoint failures; `apex27` not published (not approved) |
| 6 | DB Dash read of `collection_findings` | `batch_status` = `queued`, limit 20 | 200 | no rows |
| 7 | DB Dash read of `collection_findings` | `slug` = `apex27`, limit 1 | 200 | `status` error, `batch_status` failed, `published_at` null |

## CRASHED

- None of the calls above returned a 5xx. Inside the runs, two collection checks hit the 50-second timeout.

## Daily check moved to the full hub (later the same day)

Flow ids are named, webhook addresses and headers are left out.

| # | Call | Payload | Status | Response |
| --- | --- | --- | --- | --- |
| 8 | GET DocStar `/p/global-hub` | `limit` 1 | 200 | `total` 1889 |
| 9 | GET viaSocket flow, "Daily check", "Submit batch", "Check collection" | none | 200 | current steps and triggers |
| 10 | GET viaSocket run logs, "Check collection" | none | 200 | last 10 runs: 17 to 47 s; one stopped at the 58 s limit during the docs search and saved nothing |
| 11 | PUT viaSocket steps, "Daily check" (save and publish) | one step, `daily_check` as in refresh-flows | 201 | published |
| 12 | Set viaSocket trigger, "Daily check" | cron `*/5 1-5 * * *`, Asia/Kolkata | 200 | active |
| 13 | POST "Daily check" webhook | `{"mode":"check","count":4,"dry_run":true}` | 200 | `Flow Queued` |
| 14 | GET viaSocket run logs, "Daily check" | none | 200 | run of call 13: `perDay` 137, 4 never-checked collections picked, nothing written |

## "Refresh now" flow and /admin card (later the same day)

Flow ids are named; webhook addresses, keys and headers are left out.

| # | Call | Payload | Status | Response |
| --- | --- | --- | --- | --- |
| 15 | POST GTWY create agent | name "DocStar API Hub Writer Instant" | 202 | created (not used) |
| 16 | PUT GTWY update and publish that agent's version | model, prompt, JSON response | 403 | "You don't have access to update this agent" |
| 17 | POST viaSocket create flow, set webhook trigger, save steps | "API Hub · Refresh now" | 201 | published |
| 18 | POST "Refresh now" webhook, no key | `{"slugs":["3scribe"]}` | 200 | `{"ok":false,"error":"unauthorized"}` |
| 19 | POST "Refresh now" webhook, made-up key | same | 200 | `unauthorized` |
| 20 | POST docstar.io `/api/internal/hub/targets`, made-up key | `{}` | 401 | refused |
| 21 | DB Dash read of `collection_findings` | `slug` = `3scribe` | 200 | one row |
| 22 | POST "Check collection" webhook | `{"slug":"3scribe","rowid":"<row>","force":true}` | 200 | `changed` in 1.8 s, docs read from `llms.txt` (an overview with no API detail) |
| 23 | DB Dash update of that row | `batch_status` done, previous fingerprint | 200 | taken out of the writing queue; nothing published |
| 24 | DB Dash read of `collection_findings` | `batch_status` = `queued` | 200 | no rows |

## OpenAPI link in the webhook (later the same day)

Public reads only, no sign-in. Nothing was changed.

| # | Call | Payload | Status | Response |
| --- | --- | --- | --- | --- |
| 15 | GET DocStar `/p/generate-llm-text` | `collectionId` of 3scribe, agiled and ai_for_database, with and without `path` | 200 | listings and `.openapi.yml` files; sizes 1.3-10.8 KB |
| 16 | GET `3scribe.docstar.io/transcription/create-transcription-job.openapi.yml` | none | 200 | OpenAPI 3.0.3 YAML, 1,736 bytes |

The webhook change itself was run against a stubbed database with a captured post, so no real webhook was sent.

## Docs reader fix (later the same day)

| # | Call | Payload | Status | Response |
| --- | --- | --- | --- | --- |
| 25 | GET 3Scribe's API page, its `.md` and `llms.txt` | none | 200, 404, 200 | API page 11.5k characters with the endpoints; `llms.txt` is a company overview |
| 26 | DB Dash read of `collection_findings` | `spec_kind` = `docs` | 200 | 32 rows; 18 with a saved writer input, used as test cases |
| 27 | viaSocket save steps, "Check collection" | 5 steps, only `fetch_docs` changed | 201 | published; saved code matches the tested code |
| 28 | POST "Check collection" webhook | `{"slug":"3scribe","rowid":"<row>","force":true}` | 200 | `changed`, `docs_from` `docs_page`, 13597 input characters |
| 29 | DB Dash update of that row, then read of `queued` rows | `batch_status` done, previous fingerprint | 200 | taken out of the queue; no queued rows; nothing published |

## Signed-in "Refresh now" press on 3Scribe (same day)

| # | Call | Payload | Status | Response |
| --- | --- | --- | --- | --- |
| 30 | `/admin` button, then flow "Refresh now" (read from its log) | 1 slug, `3scribe` | 200 | `{"ok":true,"results":[{"slug":"3scribe","status":"sent"}]}`, 3.2 s, at 12:32 IST |
| 31 | DB Dash read of the `3scribe` row | `slug` = `3scribe` | 200 | `batch_status` `done`; published 13:14 IST; description and 2 endpoints updated, 0 failed |
| 32 | viaSocket log of the test webhook receiver | 5 latest runs | 200 | `collection.updated` at 13:14 IST, signature header present, 2 endpoints `published`, each with `openapiUrl` |
| 33 | GET the 2 `openapiUrl` links | none | 200, 200 | OpenAPI 3.0.3 YAML, 1,754 and 1,288 bytes, with the new descriptions |
