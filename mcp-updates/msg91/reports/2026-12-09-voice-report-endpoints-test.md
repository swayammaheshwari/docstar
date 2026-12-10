# Reports API test: Voice report routes (9 Dec 2026)

Tester: Claude, run for Swayam Maheshwari. Moved here from the Voice test report on 10 Dec 2026, because the `/api/v5/report/*` routes belong to the Reports team. Environment: test.msg91.com through the MSG91 dev connector (Bearer token only).

Every call with its payload and response (redacted) is in [2026-12-09-voice-report-endpoints-test-api-calls.md](2026-12-09-voice-report-endpoints-test-api-calls.md). The Voice-side findings stay in [../voice/2026-12-09-voice-mcp-test.md](../voice/2026-12-09-voice-mcp-test.md).

## Scope

6 read-only calls on the Voice report routes: report logs (3-day range, 9-day range, bad date) and report analytics (7-day range, no dates, wrong date format). No phone numbers, emails, IPs or tokens from the responses are copied here.

## Results

| Endpoint | Result |
| --- | --- |
| `GET /api/v5/report/logs/voice` | 200 for a 3-day range. |
| `GET /api/v5/report/analytics/p/voice` | 200 for a 7-day range. Per-day totals add up (26 calls: 12 completed, 14 failed). |

## Bugs and mismatches

1. **P2, report logs ignores the 3-day limit.** The docs say the range must be at most 3 days. A 9-day range returned 200 and a 60 KB response.
2. **P2, analytics gives the wrong error for a bad date.** `startDate=09-12-2026` returns HTTP 200 with `Duration exceeds, allowed limit is 31 days`. The docs say the error should be about the `yyyy-MM-dd` format.
3. **P2, timezone mismatch between report logs and Voice call-logs.** The same call shows 13:01:11 in report logs and 07:31:11 in `GET /api/v5/voice/call-logs/` (5h30 apart). This matches the canvas finding REP-LOG-15.
4. **P2, country differs between report logs and Voice call-logs.** The same call shows country `India` in report logs and `Afghanistan` in call-logs. Another +91 destination shows `United States` in call-logs. The country sets the rate, so a wrong value can mean a wrong charge. Report logs looks right; the Voice call-logs side needs a check (shared with the Voice team).
5. **P2, internal details in the analytics response.** `metadata` includes a job id, a dataset id, a table id, query statistics (processed and billed bytes) and a JWT-shaped `paginationToken`. These are internal and should not reach API clients. (The JWT-style token was also noted for OTP analytics.)
6. **P3, errors come back as HTTP 200.** Bad dates on report logs and analytics return 200 with the error in the body.
7. **P3, docs gaps.**
   - Analytics with no dates returns the last days instead of the documented date error.
   - Report logs (camelCase) and Voice call-logs (snake_case) use different field names for the same data.
8. **Info, privacy.** Report logs include the caller's IP (`originRealIP`). Decide whether it should be returned.

## Next

- Re-test after fixes: items 1 to 5.
- Items 3 and 4 involve both the Reports and Voice teams.
