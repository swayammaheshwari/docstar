# OTP Widget (OTP tokens): API calls, 2026-12-11

Tested by Claude for Rashi through the `msg9-test` connector (MSG91 dev). These are the shared MSG91 tokens that Segmento's contact APIs take; Segmento has no token endpoints of its own. Part of the Segmento endpoint-gap check: [../segmento/2026-12-11-segmento-endpoint-gaps-test-report.md](../segmento/2026-12-11-segmento-endpoint-gaps-test-report.md).

Redacted: token values, user ids.

## Crashed APIs

None.

## Calls

### 1. List tokens (Segmento item 7, list)
`GET https://test.msg91.com/api/v5/otp/getAllTokens?pageNo=1&itemsPerPage=100`
Headers: `Authorization: Bearer <token>`

Response: **200** (trimmed: 91 tokens, 90 left out)
```json
{"data":{"data":[{"token_id":"831","token":"<token>","name":"arshaaaaan","status":{"value":"1","name":"Enabled"}}],"itemsPerPage":100,"pageNumber":1,"totalEntityCount":"91","totalPageCount":1},"status":"success","hasError":false,"errors":[]}
```
Verdict: pass. Token values come back in full in the list, so anything that prints this list must mask them.

### 2. Create a token (Segmento items 6 and 7, generate/create)
`POST https://test.msg91.com/api/v5/otp/generateNewToken`
Headers: `Authorization: Bearer <token>`, `content-type: application/json`

Request (approved by Rashi):
```json
{ "name": "TestingHedwig" }
```
Response: **200**
```json
{"data":{"token_id":834,"token":"<token: secret value present, not copied>","name":"TestingHedwig","status":{"value":1,"name":"Enabled"},"limit":3,"limitTime":300,"limitBlockTime":86400,"lastUpdatedBy":"<user-id>","lastUpdatedAt":"2026-12-11 11:03:19","createdBy":"<user-id>","createdAt":"2026-12-11 11:03:19"},"status":"success","hasError":false,"errors":[]}
```
Verdict: pass. Token 834 created, enabled, default throttle 3 calls per 300 s, then blocked for 86400 s. Docs mismatch (minor): the docs example shows ids and numbers as strings; this response returns them as integers.

### 3. Find the new token in the list
`GET https://test.msg91.com/api/v5/otp/getAllTokens?search=TestingHedwig`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
{"data":{"data":[{"token_id":"834","token":"<token>","name":"TestingHedwig","status":{"value":"1","name":"Enabled"},"limit":"3","limitTime":"300","limitBlockTime":"86400","createdAt":"2026-12-11 11:03:19"}],"itemsPerPage":25,"pageNumber":1,"totalEntityCount":"1","totalEntityCountWithoutFilter":"92","totalPageCount":1},"status":"success","hasError":false,"errors":[]}
```
Verdict: pass. Total went from 91 to 92.

## Not run

- **Delete a token** (Segmento item 7, delete): there is no delete endpoint in the API or the panel. A token can only be disabled with `POST /api/v5/otp/updateToken`. Token 834 stays enabled until someone disables it.
