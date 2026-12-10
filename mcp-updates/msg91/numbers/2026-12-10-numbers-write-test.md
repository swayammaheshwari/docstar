# Numbers: write-endpoint test, 10 Dec 2026

Tester: Claude for Swayam (approved in chat). Environment: dev. Scope: integrate a number, update an integration, delete callbacks, on one integration created for the test (1201). Calls: [2026-12-10-numbers-write-api-calls.md](2026-12-10-numbers-write-api-calls.md). Read test: [2026-12-10-numbers-read-test.md](2026-12-10-numbers-read-test.md).

## Result

7 calls: 3 pass, 4 findings, **1 crash** (call 4). Integrate and delete work; update has three problems.

## Findings

| # | Endpoint | Finding | Severity | QA link |
| --- | --- | --- | --- | --- |
| 1 | Update | HELLO inbound accepted on a national number with no balance check (docs: 400) | Medium | Confirms NUM-UPD-13 |
| 2 | Update | The first HELLO update returned no response (**CRASHED**) but the change was applied | High | New |
| 3 | Update | Response shows `callbacks: []` when the body has no callbacks, though the callback stays attached | Medium | Confirms the rename finding |
| 4 | Update | Header values returned in clear text in the response (also in the list, see the read test) | Medium | Confirms the unmasked headers finding |
| 5 | Delete | A body without `callback_ids` returns HTTP 200 with `hasError: true, "Invalid json"` (docs: 400 Invalid Request) | Low | New |

Delete removes callbacks at once with no confirmation step (NUM-DEL-01): the API is fine, so asking first is the caller's job (already in the quickstart rules). NUM-LLM-03 (reused webhook URL) is caller behaviour and was not testable through the API.

## Left behind

Integration 1201 (long code 260000000000) cannot be released; it stays on dev as evidence.
