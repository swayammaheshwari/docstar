# Embarko - API calls - 31 Dec 2026

Goal: compare the query params in Embarko Internal with the Embarko collection, then draft the missing ones. `<app>` is one live app used for testing; its logs, names and ids are not copied.

## Crashed APIs

None.

### 1. Gallery with an invalid sort (bad input)
MCP tool `call_any_read_api_of_embarko`
`GET https://ship.embarko.ai/api/public/showcase`, query `{ "limit": 1, "sort": "bogus" }`

Response: **400**
```json
{ "error": "Validation failed", "code": "validation_failed", "details": [{ "path": "sort", "message": "Invalid enum value. Expected 'featured' | 'liked', received 'bogus'" }] }
```
Verdict: pass, so the API accepts `sort`.

### 2. Logs with an invalid source (bad input)
MCP tool `call_any_read_api_of_embarko`
`GET https://ship.embarko.ai/apps/<app>/logs`, query `{ "source": "bogus" }`
Headers: `Authorization: Bearer <token>`

Response: **200**, `"source": "runtime"`, `"stream": "stdout"` (log text not copied).

Verdict: mismatch, an unknown `source` is ignored without an error.

### 3. Gallery list
`GET https://ship.embarko.ai/api/public/showcase?limit=200`

Response: **200**, 147 apps (body not copied).

Verdict: pass.

## DocStar reads

All `GET https://api.docstar.io/...` with `proxy_auth_token: <token>`, all **200**, responses not copied.

- `/orgs/<orgId>/collections/<collectionId>/mcp/tools` (Embarko Internal)
- `/orgs/<orgId>/collections/<collectionId>/endpoints` (Embarko Internal and Embarko)
- `/published-version/<endpointId>` for the two drafted endpoints: the published versions still have the old params.

## DocStar writes

### 4. Draft the params for Get app logs
`PUT https://api.docstar.io/orgs/<orgId>/endpoints/<endpointId>`

Request:
```json
{ "params": {
  "stream": { "checked": "false", "value": "", "description": "Output stream to read: stdout or stderr. A crashing app often writes only to stderr." },
  "source": { "checked": "false", "value": "", "description": "Overrides the default choice: runtime (the app's own output) or build (the latest build's output)." }
} }
```
Response: **200**, the endpoint with both params, `"state": 1` (draft).

Verdict: pass.

### 5. Draft the params for List public gallery apps
`PUT https://api.docstar.io/orgs/<orgId>/endpoints/<endpointId>`

Request:
```json
{ "params": {
  "limit": { "checked": "false", "value": "", "description": "1-200, default 60." },
  "offset": { "checked": "false", "value": "", "description": "Apps to skip, for the next page: 0-10000, default 0." },
  "sort": { "checked": "false", "value": "", "description": "featured (featured apps first, then newest; default) or liked (most liked first)." }
} }
```
Response: **200**, the endpoint with all three params, `"state": 1` (draft).

Verdict: pass.
