# API Hub: API calls on 2026-12-30

Check of the first full-volume night of the collection refresh (30 Dec 2026, 01:00 IST on, 137 collections). All calls were reads. Nothing was changed. Keys, webhook addresses, headers and row ids are left out. Flow run logs were read with `limit` 50 and the `page` shown.

| # | Call | Payload | Status | Response |
| --- | --- | --- | --- | --- |
| 1 | GET viaSocket run logs, "API Hub · Daily check" | pages 1-2 | 200 | 36 of 36 check runs and 24 submit runs, all success; 137 collections. Reported: 105 changed, 0 unchanged, 16 no official docs, 16 "timeout of 45000ms exceeded". Longest run 45.6 s |
| 2 | GET viaSocket run logs, "API Hub · Check collection" | pages 1-4 | 200 | 137 runs, all finished and saved: 114 changed, 0 unchanged, 23 no official docs. Median 26.3 s, longest 57.5 s, 15 over 45 s, none stopped at the 58 s limit |
| 3 | GET viaSocket run logs, "API Hub · Submit batch" | page 1 | 200 | 6 batches, 114 collections (20, 20, 20, 20, 20, 14), 04:00-04:25 IST; none refused or skipped; the other 18 runs: nothing queued |
| 4 | GET viaSocket run logs, "API Hub · Collect batch" | pages 1-2 (page 2 empty) | 200 | 6 answers, 114 collections: 100 saved, 14 failed, 0 unanswered; last at 05:32 IST |
| 5 | GET viaSocket run logs, "API Hub · Publish approved" | pages 1-5 | 200 | 228 runs, all success: 100 published, 128 skipped as "not approved". 2,752 endpoints updated, 0 failed. Longest run 23.0 s |
| 6 | GET viaSocket run logs, "API Hub · Notify" | pages 1-3 | 200 | 109 runs, all success, no subscribers on any |
| 7 | GET `https://api.docstar.io/p/global-hub` | `search` = `blink`, `aura`, `breeze` (`limit` 5), `bigml` (`limit` 2) | 200 | the new descriptions are live on all four |

## Results behind the counts

- **The 16 timeouts** were only the daily check giving up after 45 s. Each check finished by itself and saved: 9 changed, 7 no official docs.
- **No official docs (23):** `abcsubmit`, `activityinfo`, `altoviz`, `aero_workflow`, `assembla`, `aiscraper`, `acuity_scheduling`, `aiseo`, `auth0`, `apper`, `ax_semantics`, `askhandle`, `advogalia`, `akkio`, `adroll`, `agencyaccess`, `boardcrm`, `bitbucket`, `bounceshield`, `agile_crm`, `7todos`, `bika_ai`, `beatandraise`. For `acuity_scheduling`, `adroll` and `agile_crm` a docs address was found but nothing could be read from it. For `bitbucket` the links found were dropped as "not official".
- **Failed answers (14), all "The docs found do not describe this service":** `airspeed`, `ai_studios_by_deep_brain`, `allmysms`, `arihant_plus`, `articulate`, `automox`, `autopilot`, `base64_ai`, `beamer`, `behuman_online`, `bigin`, `action1`, `acumbamail`, `agent_mailbox_by_ridian`.
- **Endpoints described / total, where not all were:** `anny` 150/448, `arcnm` 150/367, `audiopod_ai` 149/494, `billingmart` 150/400, `axiom` 107/108. Submit batch sends only the first 150 endpoints of a collection (`submit.js`).

## Descriptions opened

| Collection | Right service? | Note |
| --- | --- | --- |
| `blink` | Yes | link shortener (bl.ink), matches the endpoints; the docs read were for API v3, the endpoints are v4 |
| `aura` | Yes | leads, calls and payments API, matches the endpoints |
| `breeze` | Yes | project management API, matches the endpoints |
| `bigml` | Right company, wrong scope | describes only OptiML; 1 of its 42 endpoints is for OptiML. Opened as a fourth because the text looked too narrow |

## CRASHED

- None of the calls above returned a 5xx, and no flow run failed.
