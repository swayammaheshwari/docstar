# SMS fixes that need API changes (9 Dec 2026)

Scope: the HTTP contract and docs of the SMS dashboard APIs (`/api/v5/sms/*`, `/api/v5/panel/*`, `/api/v5/report/*/p/sms`, `/api/v5/flows`). Owner: the API / gateway / docs team. Index: [2026-12-09-sms-bugs-index.md](2026-12-09-sms-bugs-index.md). Evidence: [API calls](2026-12-09-sms-dashboard-api-calls.md). Backend work is in [2026-12-09-sms-fixes-backend.md](2026-12-09-sms-fixes-backend.md).

Each item gives what happens, the fix, and how to check it. The causes are likely causes, to be confirmed by a developer.

## SMS-B01 (P3): errors come back as HTTP 200
- **What happens:** bad dates on logs and analytics, access denied, `/api/v5/flows` without auth and add-blocked-numbers with no numbers all return HTTP 200 with the error in the body (calls 6, 8, 11, 14, 17, 19).
- **Fix:** return the right status (400 for validation, 401 for auth, 403 for access denied, 404 for not found) and one error shape everywhere, for example `{ "status": "fail", "hasError": true, "code": "400", "errors": "<message>" }`. Today `errors` is sometimes a string and sometimes a list, and some responses use `msg` or `message`.
- **Check:** each bad call above returns a 4xx with that shape. Clients that read `hasError` keep working.

## SMS-B02 (P2): wrong error for a bad analytics date
- **What happens:** `startDate=09-12-2026` returns "Duration exceeds, allowed limit is 31 days" (call 18). The logs endpoint gives a correct format message for a bad date.
- **Fix:** validate the date format first and return "startDate must be in yyyy-MM-dd format"; check the 31-day limit only after both dates parse. Likely cause: an unparsed date turns into a huge or negative range in the duration check.
- **Check:** `09-12-2026` gives a format error; `2026-10-01` to `2026-12-09` still gives the duration error.

## SMS-B03 (P2): `/api/v5/flows` rejects the Bearer token
- **What happens:** the documented "List SMS Templates" endpoint returns "No Authorisation Provided" for the connector's `Authorization: Bearer` token (call 6, canvas SMS-CON-03). The docs name an `authkey` header, but the connector sends only a Bearer token. `getAllSmsTemplate` accepts the same token.
- **Fix:** make the gateway or auth middleware for `/api/v5/flows` accept the same Bearer token as `/api/v5/sms/*`. If that is not wanted, change the docs and the DocStar collection to point to `getAllSmsTemplate`.
- **Check:** `GET /api/v5/flows` with the connector token returns the template list.

## SMS-B04 (P2): `limit` in the logs body returns a Cloudflare 403
- **What happens:** `POST /api/v5/report/logs/p/sms` with `{ "limit": 3 }` returns a 403 Forbidden HTML page from Cloudflare (calls 12 and 13, ray IDs `a6738f0d19834f9b-BOM` and `a6738f198ae93aab-BOM`). `{}` works. The docs say `limit` can be raised.
- **Fix:** look up those ray IDs in Cloudflare security events to see which WAF rule fired, then add an exception for this JSON body or endpoint. If the rule is intended (for example blocking small numeric bodies), document the allowed shape instead.
- **Check:** the same request returns rows, and a larger `limit` such as 1000 is accepted.

## SMS-B05 (P2): analytics exposes internals
- **What happens:** `metadata` includes `jobId`, `datasetId`, `tableId`, `tables` (`report_data`, `request_data`, `short_url_event`), `stats` (bytes processed and billed) and a JWT-style `paginationToken` (call 16). The same appears in Voice analytics.
- **Fix:** remove `metadata` from the public response, or reduce it to `total` and an opaque pagination cursor that is not a JWT and carries no dataset or table names. Keep the details in server logs.
- **Check:** the response has no job, dataset, table or byte-stat fields and no decodable token.

## SMS-B06 (P3): `getAllSmsTemplate` ignores `page_size`
- **What happens:** `page_size=2` still returns 10 rows (`itemsPerPage: 10`) (call 9).
- **Fix:** support `page_size` (with a maximum, as files do with 500) and `page_num`, or document the real parameter names (for example `itemsPerPage`).
- **Check:** `page_size=2` returns 2 rows and the right page count.

## SMS-B07 (P3): missing routes
- **What happens:** `GET /api/v5/allowed-actions/` and `POST /api/v5/sms/deleteBlockedNumbers` return 404 "Route Missing" (calls 3 and 11). Both are in the collection. `deleteBlockedNumbers` matters because blocking can't be undone without it.
- **Fix:** add the routes, or remove them from the collection and docs if the panel uses other URLs. Check the route names against the panel code (`libs/urls/sms/src/index.ts` lines 55 and 89 are the references in the collection).
- **Check:** both calls return 200 or a documented validation error, not "Route Missing".

## SMS-B08 (P2): the API-security gate
- **What happens:** 9 dashboard endpoints (auth keys, IP security, whitelist, `apiPageAccessValidation` and others) answer HTTP 200 with `{ "redirectUrl": "test.msg91.com/api_login_security.php", "errors": ["access denied"] }` (call 8, and the 7 Dec test). A bearer-token client cannot pass it.
- **Fix:** return 401 or 403 as JSON with no redirect URL. Decide whether MCP tokens may call these endpoints. If not, remove them from the MCP collection (they are panel-only) so the connector does not offer calls that always fail.
- **Check:** denied calls return a 4xx JSON error, and the collection lists only endpoints that work with the connector token.

## SMS-B09 (P2, API part): HTTP 500 with an empty body
- **What happens:** `getDltAiTemplates` and `getReassignClients` return HTTP 500 and nothing else (calls 1 and 2).
- **Fix:** catch the error and return a JSON error with a message and a request id. The root cause is in [the backend file](2026-12-09-sms-fixes-backend.md#sms-b09-p2-http-500-on-two-endpoints).
- **Check:** the response is JSON with a message, never an empty body.

## SMS-B11 (P3, API part): richer log rows
- **What happens:** log rows only have `requestDate`, `status`, `deliveryDate`, `deliveryTime`, `telNum`, `sentDateTime` (call 20). The docs describe filtering by `requestId` and trimming with `fields`.
- **Fix:** add `requestId`, `senderId`, `templateId`, `failureReason` (and `flowId` where it applies) to the row, support the `requestId` filter and the `fields` list, and document them. The data must come from the backend (see the backend file).
- **Check:** a log row for a failed message shows a reason; `requestId` returns one request.

## SMS-B13 (P2, API part): block-number contract
- **What happens:** `addBlockedNumbers` with `{}` returns "Mobile Numbers Missing" as HTTP 200 (call 10). Suhani found it fails with both `mobile` and `mobiles` (canvas SMS-BLK-02). The docs don't say what the body is.
- **Fix:** document the exact body (field name, array or string, `type` codes, `reason`), put an example in the collection, and return a 400 that names the expected field, for example "send `mobileNumbers` as an array".
- **Check:** the documented example blocks one test number, `getBlockedNumbers` shows it, and `deleteBlockedNumbers` (SMS-B07) removes it.

## SMS-B15 (gap, API part): cancel a scheduled SMS
- **Fix:** add an endpoint such as `POST /api/v5/sms/cancelScheduled` with a request id. The logic is in the backend file.

## SMS-B16 (P3): internal fields in the template list
- **What happens:** each template carries `spam_response` (a JSON string with matched rejected-template ids and percentages), `user_id`, `created_by`, `matched_percentage_*` and many unused flow fields (call 9).
- **Fix:** return only the fields a client needs, parse `spam_response` into a real object or drop it, and use one type for numbers (counts are strings in some responses and numbers in others).
- **Check:** the template row is small and typed.

## SMS-B17 (P3): docs gaps
Add to the docs and the collection:
- block `type` codes (`[1,2]`, `[1]`) and `status` values;
- `dlt_verified` values seen (0, 5, 10) and `is_spam` values;
- the logs endpoint method (POST documented, GET also works) and the `limit` rules;
- response schemas for Get Template and the template list;
- the 3-day logs and 31-day analytics limits (the Voice logs endpoint ignored its 3-day limit; check SMS too);
- which endpoints accept a Bearer token and which are panel-only (SMS-B08).

## SMS-B18 (P3): days with no traffic are skipped
- **What happens:** analytics for 3 to 9 Dec returns 6 rows; 6 Dec is missing (call 16).
- **Fix:** return a zero row for each day in the range so charts need no gap filling.
- **Check:** a 7-day range returns 7 rows.

## SMS-B19 (P3): wrong content type
- **What happens:** the body of `/api/v5/flows` (no auth) and of the 404 on `allowed-actions` is JSON but labelled `text/html` (calls 3 and 6).
- **Fix:** send `application/json` for every JSON body, errors included.
- **Check:** `content-type` is `application/json` on those calls.
