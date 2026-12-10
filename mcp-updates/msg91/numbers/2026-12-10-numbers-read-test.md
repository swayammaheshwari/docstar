# Numbers: read-endpoint test, 10 Dec 2026

Tester: Claude for Swayam. Environment: dev. Scope: the three read endpoints (list integrated numbers, list available long codes, dial plan pricing). Calls and responses: [2026-12-10-numbers-read-api-calls.md](2026-12-10-numbers-read-api-calls.md). No write call was run.

## Result

12 calls, 6 findings, no crashes. Filters, sort and the documented 404s work.

## Findings

| # | Endpoint | Finding | Severity | QA link |
| --- | --- | --- | --- | --- |
| 1 | List integrated | `total_integration_count` ignores filters and search (136 for a 10-row search and for a VOICE filter) | Medium | Reproduces the "2 vs 3" search total mismatch |
| 2 | List integrated | `page_count` equals the page size, not the number of pages | Medium | New |
| 3 | List integrated | Callback `header` values returned in clear text; docs say string, API returns an object | Medium | Confirms the unmasked headers finding |
| 4 | List available | Paged call (`page_size=5&page_number=1`) returns an empty list while the total says 68 | High | New |
| 5 | List available | Unpaged call returns 12 of 68 numbers, so numbers 13 to 68 are unreachable | High | New |
| 6 | List integrated | One number is integrated twice for the same service (BOTH), against the docs' one-per-service rule; `subscription_status` is `null` on some rows | Low | New |

Also: the published quickstart page `numbers.md` has an empty body, and the dial plan happy path was not verified (no valid plan or subscription id found).

## Still to do

Write tests (integrate, update, delete callbacks) need a yes; they cover NUM-UPD-13, NUM-LLM-03, NUM-DEL-01 and the rename response.
