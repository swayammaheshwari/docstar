# gtwy agents: API calls from the agent cleanup and the GET_AI_SUMMARY check (2026-12-17)

Run by Claude for Swayam, through the gtwy MCP (signed in as the account owner, Admin in the Techdoc org). Goal: archive (`bridge_status` 0) the agents hitman-api and hitman-ui don't use, and test whether the `GET_AI_SUMMARY` agent still works.

Org ids, user ids and tokens are redacted (`<techdoc-org>`, `<owner-user-id>`). Agent ids are kept so the calls can be repeated.

## Crashed APIs
None. No 5xx, no empty body, no timeout. Two calls returned **403** (entries 1 and 2) and two returned **404 / 400** (entries 3 and 4); they are listed because they are the failures to look at.

## Summary
| # | Call | Result |
|---|---|---|
| 1 | `PUT /api/agent/69d88d6c8941a17f47aba553` (Feedback Collector), `bridge_status: 0` | **403** |
| 2 | `PUT /api/agent/69d79792e6fd21555e516c19` (Document Line Completer), `bridge_status: 0` | **403** |
| 3 | `GET` agent `67e27a806b73713b6b96efd8` (`GET_AI_SUMMARY`) in Techdoc | **404** Agent not found |
| 4 | run agent `67e27a806b73713b6b96efd8` in Techdoc | **400** Agent does not exist in this organization |
| 5 | create agent "Docstar AI Summary" (Techdoc) | **202** accepted; agent `6b23df60d879951ddff7f92f` appeared (GTWY named it "Docstar Html Editor") |
| 6 | update version `6b23df60d879951ddff7f931` (attach API key) on the **just created** agent | **403** |
| 7 | run agent `6b23df60d879951ddff7f92f` | **200** works, returns HTML |
| 8 | publish version `6b23df60d879951ddff7f931` | **403** |

## About the 403 (entries 1 and 2)
The gtwy docs for Update Agent (`https://gtwy.docstar.io/agents/update-agent.openapi.yml`) say:

> Write access check (requireAdminRole): admins always pass; on routes with an agent/version id in the path, editors/viewers must be in the agent's users list. Only the dashboard JWT carries a role - pauthkey and proxy_auth_token callers get 403 on those id routes.

So there are two possible causes, and I did not tell them apart:
- the MCP signs in with `proxy_auth_token`, which gets 403 on every `/api/agent/{agent_id}` route even for an Admin, or
- the two agents belong to other users (Feedback Collector and Document Line Completer have different owner ids from the signed-in user) and the signed-in user is not in their users list.

**Update, same day:** entries 6 and 8 are the same 403 on an agent the signed-in user created minutes earlier (owner id equals the signed-in user). So ownership is not the cause: every `/api/agent/...` and version write call through the gtwy MCP gets 403, even on the user's own agent. That matches the first cause (the `proxy_auth_token` sign-in is refused on id routes).

## Calls

### 1. Archive Feedback Collector (403)
`PUT https://db.gtwy.ai/api/agent/69d88d6c8941a17f47aba553` (called through the gtwy MCP tool `update_agent`, org switched to Techdoc `<techdoc-org>` first)
Headers: `proxy_auth_token: <token>`, `Content-Type: application/json`

Request:
```json
{ "bridge_status": 0 }
```
Response: **403**
```json
{ "success": false, "message": "You don't have access to update this agent" }
```
Verdict: fail. The owner of this agent is `<owner-user-id>` (not the signed-in user).

### 2. Archive Document Line Completer (403)
`PUT https://db.gtwy.ai/api/agent/69d79792e6fd21555e516c19` (gtwy MCP tool `update_agent`, Techdoc org)
Headers: `proxy_auth_token: <token>`, `Content-Type: application/json`

Request:
```json
{ "bridge_status": 0 }
```
Response: **403**
```json
{ "success": false, "message": "You don't have access to update this agent" }
```
Verdict: fail. The owner of this agent is `<owner-user-id>` (not the signed-in user).

### 3. Look up the GET_AI_SUMMARY agent (404)
gtwy MCP tool `get_agent`, `agent_id` = `67e27a806b73713b6b96efd8`, Techdoc org active. This is the id of `GET_AI_SUMMARY` in `hitman-api/utils/Enums/bridgeId.js` (same file in `origin/prod`).

Response: **404**
```json
{ "success": false, "message": "Agent not found" }
```
Verdict: fail. The agent is not in Techdoc. It is also not in the personal org of the signed-in user (checked with list agents; the `crawler` org was not checked).

### 4. Run the GET_AI_SUMMARY agent (400)
gtwy MCP tool `run_agent`, `agent_id` = `67e27a806b73713b6b96efd8`, Techdoc org active.

Request:
```json
{ "agent_id": "67e27a806b73713b6b96efd8", "user": "test selection" }
```
Response: **400**
```json
{ "detail": { "success": false, "error": "Agent does not exist in this organization" } }
```
Verdict: fail. No credits were spent (the agent does not exist).

### 5. Create the replacement agent (202)
gtwy MCP tool `create_agent` (Techdoc org active).

Request:
```json
{ "name": "Docstar AI Summary", "bridgeType": "api", "purpose": "An editor assistant for Docstar pages. It receives the HTML of the text the user selected (or the surrounding page content) as the user message, plus the user's instruction as {{userPrompt}}, and returns the rewritten or summarised content as clean HTML only." }
```
Response: **202**
```json
{ "success": true, "accepted": true, "message": "Agent creation started" }
```
Creation is asynchronous: the first list agents call (28 agents) did not show it; a second call 8 seconds later did (29 agents). GTWY chose the name **Docstar Html Editor**, slug `docstar_ai_summary`, agent `6b23df60d879951ddff7f92f`, version `6b23df60d879951ddff7f931` (draft, `published_version_id` null, `openai/gpt-5.6-luna`, no API key set, fall back `gemini/gemini-2.5-flash`). The generated prompt keeps `{{userPrompt}}` as the editing command and says to return clean HTML only.
Verdict: pass (the name was changed by GTWY, not by us).

### 6. Attach the API key to the draft version (403)
gtwy MCP tool `update_version`, `version_id` `6b23df60d879951ddff7f931`.

Request:
```json
{ "apikey_object_id": { "openai": "<default_key_prod id>" } }
```
Response: **403**
```json
{ "success": false, "message": "You don't have access to update this agent" }
```
Verdict: fail. The agent was created by the same signed-in user a minute earlier.

### 7. Run the new agent (200)
gtwy MCP tool `run_agent`, `agent_id` `6b23df60d879951ddff7f92f` (draft, no explicit API key, so the org default key was used). Same inputs as hitman-api's `getAiSummary`: source HTML as `user`, `userPrompt` and `pageId` as variables.

Request:
```json
{ "agent_id": "6b23df60d879951ddff7f92f",
  "user": "<p>Docstar lets teams publish API docs and an MCP server from one collection. It also gives each endpoint a CLI command. Setup takes a few minutes.</p>",
  "variables": { "userPrompt": "make it one short sentence", "pageId": "test" } }
```
Response: **200**
```json
{ "success": true, "response": { "data": { "content": "<p>Docstar lets teams quickly publish API docs, an MCP server, and CLI commands from one collection.</p>", "model": "gpt-5.6-luna", "finish_reason": "completed", "fallback": false }, "usage": { "total_tokens": 328, "cost": 0.0001176 } } }
```
Verdict: pass. `response.data.content` is the field hitman-ui reads (`generateAiSummary` in `src/services/generalApiService.js`). Long ids trimmed.

### 8. Publish the draft version (403)
gtwy MCP tool `publish_version`, `version_id` `6b23df60d879951ddff7f931`.

Response: **403**
```json
{ "success": false, "message": "You don't have access to update this agent" }
```
Verdict: fail (same 403 as entries 1, 2 and 6). The version stays a draft; it has to be published in the gtwy dashboard.

### 9. Re-check the new agent after "published in the dashboard" (still a draft)
gtwy MCP tools `get_agent` (`6b23df60d879951ddff7f92f`) and `get_version` (`6b23df60d879951ddff7f931`), Techdoc org, after Swayam said the version was published in the dashboard.

Response: **200** for both. Relevant fields:
```json
{ "published_version_id": null, "is_drafted": true, "apikey": "", "updatedAt": "2026-12-17T13:10:56.535Z" }
```
Verdict: mismatch. `updatedAt` is unchanged since creation and `published_version_id` is still null, so no publish or key attach is visible (or the read is cached).

### 10. Run the new agent again (200)
gtwy MCP tool `run_agent`, `agent_id` `6b23df60d879951ddff7f92f`.

Request:
```json
{ "agent_id": "6b23df60d879951ddff7f92f",
  "user": "<h2>Getting started</h2><p>To publish your docs, create a collection, add a few pages and endpoints, then press <b>Publish</b>. DocStar gives you public API docs, an MCP server and CLI commands from that one collection.</p><ul><li>Create a collection</li><li>Add pages</li><li>Publish</li></ul>",
  "variables": { "userPrompt": "summarise in two short sentences", "pageId": "test" } }
```
Response: **200**
```json
{ "success": true, "response": { "data": { "content": "<h2>Getting started</h2><p>Create a collection, add pages and endpoints, then click <strong>Publish</strong>. DocStar generates public API documentation, an MCP server, and CLI commands from the collection.</p>", "model": "gpt-5.6-luna", "finish_reason": "completed", "fallback": false }, "usage": { "total_tokens": 405, "cost": 0.000162 } } }
```
Verdict: pass. Valid HTML, keeps the heading, two sentences as asked, main model used (`fallback` false).

### 11. After #1143 was merged: re-check and run again (still a draft; run works)
`get_agent` (`6b23df60d879951ddff7f92f`) and `run_agent`, Techdoc org. hitman-api#1143 merged into `prod` at 13:16 UTC (merge commit `d99339c5`); `origin/prod` now has `GET_AI_SUMMARY = "6b23df60d879951ddff7f92f"`.

`get_agent` response: **200**, `published_version_id` still `null`, `apikey` still `""`, `updatedAt` still `2026-12-17T13:10:56.535Z`.

`run_agent` request:
```json
{ "agent_id": "6b23df60d879951ddff7f92f",
  "user": "<p>Our API returns a 429 status code when a client sends too many requests in a short time. The response includes a Retry-After header that tells the client how many seconds to wait before trying again.</p>",
  "variables": { "userPrompt": "rewrite in a friendly tone", "pageId": "test" } }
```
Response: **200**
```json
{ "success": true, "response": { "data": { "content": "<p>Our API returns a <code>429</code> status code when a client sends too many requests in a short period. The response includes a <code>Retry-After</code> header that tells the client how many seconds to wait before trying again.</p>", "model": "gpt-5.6-luna", "finish_reason": "completed", "fallback": false }, "usage": { "total_tokens": 368, "cost": 0.0001546 } } }
```
Verdict: pass for the contract (200, valid HTML in `response.data.content`). Weak on the instruction: "rewrite in a friendly tone" came back almost unchanged (only "time" became "period" and the code terms got `<code>` tags). The prompt tells the agent not to add anything beyond the source, so it is conservative; it would need a stronger "apply the requested tone" line, which could not be edited from here (403 on version update).

### Other calls made (all 200, bodies not copied)
- list api keys, Techdoc: 200, 33 keys (masked); secret values present (masked), not copied. Used `default_key_prod` (openai, status working), which the old summary agent used
- get current user: 200 (response included org access tokens: secret values present, not copied)
- switch organization Techdoc `<techdoc-org>` and back to the personal org: 200 each, response carries a JWT (secret value present, not copied)
- list agents, Techdoc: 200, 28 agents (17 enabled, 11 disabled, 23 published); full list not copied
- list agents, personal org: 200, 5 agents; no `67e27a806b73713b6b96efd8`
- search docs "how do I archive an agent": 200. Answer: there is no archive operation; set `bridge_status` to `0`

## What this means for hitman-api
`getAiSummary` in `controllers/aiControllers.ts` (route `POST /ai/generate-summary`, called by hitman-ui in `src/services/generalApiService.js`) passes `GET_AI_SUMMARY` to gtwy as `agent_id`. Entries 3 and 4 show gtwy rejects that id, so the call fails with the gtwy error and `getDataFromAIMiddleware` throws "AI Middleware Error: ..." (read from the code, not run against the endpoint: I had no prod JWT).

## The fix
`utils/Enums/bridgeId.js` on branch `fix/ai-summary-agent` (from `origin/prod`): `GET_AI_SUMMARY` = `6b23df60d879951ddff7f92f`. PR [hitman-api#1143](https://github.com/Walkover-Web-Solution/hitman-api/pull/1143) (base prod), **merged** 2026-12-17 13:16 UTC. `npm run build` passes. The same file in `hitman-api-gtwy` and `hitman-api-collection-webhook` is not changed.

## Not run
- `POST https://api.docstar.io/ai/generate-summary`: needs a prod user JWT and would call the real gtwy agent path.
- The same archive call on **Docstar API Scout**: the owner asked to keep it enabled.
