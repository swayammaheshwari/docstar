# Embarko - API calls - 30 Dec 2026

Goal: check whether query params reach the API through the Embarko MCP tools. All calls were read-only. `<app>` is one live app used for testing; its code, logs, names and ids are not copied.

## Crashed APIs

- `GET /api/apps/<app>/analytics?range=7d`: 503 `analytics_timeout` (call 3).

### 1. List workspaces (happy path)
`GET https://ship.embarko.ai/api/workspaces`
Headers: `Authorization: Bearer <token>`

Response: **200**, a list of 3 workspaces (names and ids not copied).

Verdict: pass.

### 2. Find an app by address (query param reaches the API)
MCP tool `find_app_by_address` → `GET https://ship.embarko.ai/api/find-app?address=<app>.embarko.app`

Response: **200**
```json
{ "matchedBy": "platform_address", "yourAccess": { "label": "Can edit" }, "code": { "available": true } }
```
Verdict: pass.

### 3. CRASHED - Analytics for 7 days
MCP tool `read_app` → `GET https://ship.embarko.ai/api/apps/<app>/analytics?range=7d`

Request:
```json
{ "action": "analytics", "appName": "<app>", "range": "7d", "stream": "", "topic": "", "projectId": "", "deploymentId": "" }
```
Response: **503**
```json
{ "error": "This report is too large to load right now. Try a shorter range.", "code": "analytics_timeout" }
```
Verdict: CRASHED (5xx). Not retried with the same range.

### 4. Logs from stderr (query param reaches the API)
MCP tool `read_app` → `GET https://ship.embarko.ai/apps/<app>/logs?stream=stderr`

Request:
```json
{ "action": "logs", "appName": "<app>", "stream": "stderr", "range": "", "topic": "", "projectId": "", "deploymentId": "" }
```
Response: **200**, `"stream": "stderr"`, `"source": "runtime"` (log text not copied).

Verdict: pass.

### 5. Analytics with an invalid range (bad input)
MCP tool `read_app` → `GET https://ship.embarko.ai/api/apps/<app>/analytics?range=bogus`

Response: **400**
```json
{ "error": "Validation failed", "code": "validation_failed", "details": [{ "path": "", "message": "Invalid enum value. Expected '24h' | '7d' | '30d' | '90d' | 'all', received 'bogus'" }] }
```
Verdict: pass, so `range` is passed on.

### 6. Read one file of the app (query param reaches the API)
MCP tool `read_app_files` → `GET https://ship.embarko.ai/api/apps/<app>/files?path=package.json`

Response: **200**, one file returned (content not copied).

Verdict: pass.

### 7. Generic read tool with a query (bad input)
MCP tool `call_any_read_api_of_embarko`
`GET https://ship.embarko.ai/api/apps/<app>/analytics`, query `{ "range": "bogus" }`
Headers: `Authorization: Bearer <token>`

Response: **400**, same validation error as call 5.

Verdict: pass, `query` is passed on.

## DocStar reads

All `GET https://api.docstar.io/...` with `proxy_auth_token: <token>`, all **200**, responses not copied.

- `/api/organizations`
- the Embarko organization's collections (`list_collections`)
- `/orgs/<orgId>/collections/<collectionId>/mcp/tools` (Embarko collection)
