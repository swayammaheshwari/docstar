# Nameplate API test - 14 Dec 2026

Run by Claude for Rashi Khandelwal through the `msg9-test` connector (test.msg91.com). API calls: [2026-12-14-nameplate-api-calls.md](2026-12-14-nameplate-api-calls.md).

**Verdict: BLOCKED.** No security bugs found. 4 of 20 read calls passed and 16 failed with 403 `insufficient_scope`. 69 write endpoints were not run.

## Scope

The OpenAPI file (`/v1/openapi`) lists 89 endpoints: 20 GETs that need no ID and 69 POST/PUT/PATCH/DELETE endpoints. All 20 GETs that need no ID were run.

| Result | Endpoints |
| --- | --- |
| Pass (200) | `/v1/health`, `/v1/capabilities`, `/v1/me`, `/v1/event-types` |
| Fail (403 insufficient_scope) | agents, inboxes, audit, usage, workspace/retention, webhooks, labels, policy, approvals, suppressions, opt-outs, domains, domains/selectable, credits, subscription, events |
| Not run | 69 write endpoints and every GET that needs an ID (no IDs available) |

## Findings

1. **Owner has no access (blocker).** `/v1/me` shows the signed-in user as workspace `role: owner`, yet every MSG91 Nameplate permission is 0 (`access.level: none`). Every other call then returns 403. Product decision needed: either the owner should get access automatically, or the company admin must grant the Nameplate permissions in MSG91 roles & permissions.
2. **Auth mismatch in docs.** The collection overview says Nameplate takes an `authkey` header and not Bearer, but Bearer worked through the connector (`/v1/me` reports `called_by: session`).
3. The 403 errors are good: each one has `code`, `next_action` and the exact permission in `details`.
4. **Capabilities point to another docs collection.** `docs_url` in capabilities points to collection `M9919MZPDZaP`, but the quickstart uses `n0W-XtQgVwi8`.

## Next

Get view and operate access for Nameplate on the test company account. Then re-run the reads, and run the write flow one call at a time with a yes for each: create agent, create inbox, query threads, preview, send, labels and state, then clean up.
