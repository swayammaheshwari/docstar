# Voice MCP test: read-only endpoints (9 Dec 2026)

Tester: Claude, run for Swayam Maheshwari (Voice owner). Environment: test.msg91.com through the MSG91 dev connector (Bearer token only). The dedicated `msg91 voice dev` server was not connected in this session, so the Voice module of the dev connector was used.

Every call with its payload and response (redacted) is in [2026-12-09-voice-api-calls.md](2026-12-09-voice-api-calls.md).

## Scope

- **Tested (read-only, 13 calls):** list company agents, call logs, voice templates, voice files, report logs, report analytics, and bad-input cases on them.
- **Tested (write paths, safe only, 12 calls):** Send Voice SMS, Execute IVR, Click to Call and Create Template with empty or invalid input only (no call placed, nothing created), plus Get Call Recording with fake and real-format UUIDs.
- **Not run on purpose:** any valid send, call or template create (they place calls, spend money or create data); Get sip-credentials and Get VPN credentials (they return credentials; also the canvas flags a possible IDOR on the first, which needs a dev check).
- No phone numbers, emails, IPs or tokens from the responses are copied here.

## Results

| Endpoint | Result |
| --- | --- |
| `GET /api/v5/voice/company-agent-list/` | 200. Works with the Bearer token. Returns every agent of the company (about 150), each with an id and a username. |
| `GET /api/v5/voice/call-logs/` | 200. `page_size` works (3 rows, count 8,659). |
| `GET /api/v5/voice/templates/` | 200. Paging and sorting work (3 rows, count 103). An unknown template id returns 200 with an empty list. |
| `GET /api/v5/voice/files/` | 200. `page_size` works (3 rows, count 136). |
| `GET /api/v5/report/logs/voice` | 200 for a 3-day range. |
| `GET /api/v5/report/analytics/p/voice` | 200 for a 7-day range. Per-day totals add up (26 calls: 12 completed, 14 failed). |

## Write-path results (safe, invalid input only)

| Call | Result |
| --- | --- |
| `POST /api/v5/voice/call/` with `{}` (Send Voice SMS) | 400 `The browser (or proxy) sent a request that this server could not understand.` No field names. |
| `POST /api/v5/voice/call/` with a fake template and an invalid number | 400 `Invalid number +abc`. Only the number is reported; the fake template and caller ID are not mentioned. |
| `POST /api/v5/voice/call/` with a fake flow (Execute IVR) | 400, same as above. |
| `POST /api/v5/voice/call/ctc` with `{}` | 400, same generic message. |
| `POST /api/v5/voice/call/ctc` with bad caller ID and numbers | 400 with clear per-field errors (length 8 to 15, must be numeric). This is the best-behaved endpoint. |
| `POST /api/v5/voice/templates/` with `{}` | 400, same generic message. |
| `GET /api/v5/voice/call-recording/<uuid>` with a 32-hex UUID that doesn't exist | 404 `Call Recording Not found`. |
| Same with a dashed UUID | 400 `Invalid call_uuid format`. |
| Same without `expiry` | 400 `Expire Time Required` (docs say 401). |
| Same with `expiry=999999999` | 400 `Expiry must be between 1 and 604800 seconds (within 7 days)`. |

## Bugs and mismatches

1. **P2, call-logs crashes on bad paging.** `page_size=abc` with `page_num=-1` returns HTTP 500 `Something went wrong...` instead of a 400 with a reason.
2. **P2, analytics gives the wrong error for a bad date.** `startDate=09-12-2026` returns HTTP 200 with `Duration exceeds, allowed limit is 31 days`. The docs say the error should be about the `yyyy-MM-dd` format.
3. **P2, report logs ignores the 3-day limit.** The docs say the range must be at most 3 days. A 9-day range returned 200 and a 60 KB response.
4. **P2, timezone mismatch between the two log endpoints.** The same call shows 07:31:11 in call-logs and 13:01:11 in report logs (5h30 apart). This matches the canvas finding REP-LOG-15.
5. **P2, country differs between endpoints.** The same call shows country `Afghanistan` in call-logs and `India` in report logs. Another +91 destination shows `United States` in call-logs.
6. **P2, internal details in the analytics response.** `metadata` includes a job id, a dataset id, a table id, query statistics (processed and billed bytes) and a JWT-shaped `paginationToken`. These are internal and should not reach API clients. (The JWT-style token was also noted for OTP analytics.)
7. **P3, errors come back as HTTP 200.** Bad dates on report logs and analytics, and `page_size=5000` on files (`'page_size' greater than 500 not allowed`), all return 200 with the error in the body.
8. **P3, docs gaps.**
   - Get Template has no response schema in the docs.
   - Call logs and files return fields the docs don't list (`call_flow_trace`, `template_name`, `flow_name`, `billing_breakdown`, `content`).
   - Every Voice doc names an `authkey` header, but the connector only sends a Bearer token (it works for Voice).
   - Analytics with no dates returns the last days instead of the documented date error.
   - The two log endpoints use different field names (snake_case against camelCase).
9. **Info, privacy.** The company agent list exposes every agent's username (work and personal emails) to any signed-in user. Report logs include the caller's IP (`originRealIP`). Decide whether both should be returned.
10. **P2, call-logs UUID doesn't work in Get Call Recording.** `call-logs` returns dashed UUIDs, but the recording endpoint rejects them (`Invalid call_uuid format`) and wants the 32-character form without dashes (which report logs use). A caller can't pass the UUID from one endpoint to the other.
11. **P3, empty bodies give a generic 400.** Send Voice SMS, Execute IVR, Click to Call and Create Template return a generic server message with no field names for `{}`. Click to Call with bad values does list each field.
12. **P3, validation order.** Send Voice SMS only reports the invalid number; unknown template and caller ID were not reported in the same response.
13. **P3, docs.** Send Voice SMS and Execute IVR use the same URL and method (`POST /api/v5/voice/call/`), told apart only by `template` or `flow` in the body. Get Call Recording docs say 401 for a missing `expiry` and "File not found" for a missing recording; the API returns 400 and "Call Recording Not found".
14. **Info, environment.** Recent Hello calls to +91 numbers fail with `Outbound restricted due to blocked prefixes (91)` on this account. Analytics shows 52 of 64 calls failed since 2 Dec. This is a test-account setting, not an API bug.

## Next

- Re-test after fixes: items 1 to 6 and 10.
- Still to test with a yes from Swayam: a real Send Voice SMS, Click to Call, Execute IVR and Create Template (they place calls and cost balance or create data), and Get Call Recording for a call that has a recording.
- The possible IDOR on Get sip-credentials (VOI-CRD-01) needs a dev check, not a live fetch.
