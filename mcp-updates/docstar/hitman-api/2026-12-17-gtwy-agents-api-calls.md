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

## About the 403 (entries 1 and 2)
The gtwy docs for Update Agent (`https://gtwy.docstar.io/agents/update-agent.openapi.yml`) say:

> Write access check (requireAdminRole): admins always pass; on routes with an agent/version id in the path, editors/viewers must be in the agent's users list. Only the dashboard JWT carries a role - pauthkey and proxy_auth_token callers get 403 on those id routes.

So there are two possible causes, and I did not tell them apart:
- the MCP signs in with `proxy_auth_token`, which gets 403 on every `/api/agent/{agent_id}` route even for an Admin, or
- the two agents belong to other users (Feedback Collector and Document Line Completer have different owner ids from the signed-in user) and the signed-in user is not in their users list.

I did not try the update on an agent the signed-in user owns, so the first cause is neither confirmed nor ruled out.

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

### Other calls made (all 200, bodies not copied)
- get current user: 200 (response included org access tokens: secret values present, not copied)
- switch organization Techdoc `<techdoc-org>` and back to the personal org: 200 each, response carries a JWT (secret value present, not copied)
- list agents, Techdoc: 200, 28 agents (17 enabled, 11 disabled, 23 published); full list not copied
- list agents, personal org: 200, 5 agents; no `67e27a806b73713b6b96efd8`
- search docs "how do I archive an agent": 200. Answer: there is no archive operation; set `bridge_status` to `0`

## What this means for hitman-api
`getAiSummary` in `controllers/aiControllers.ts` (route `POST /ai/generate-summary`, called by hitman-ui in `src/services/generalApiService.js`) passes `GET_AI_SUMMARY` to gtwy as `agent_id`. Entries 3 and 4 show gtwy rejects that id, so the call fails with the gtwy error and `getDataFromAIMiddleware` throws "AI Middleware Error: ..." (read from the code, not run against the endpoint: I had no prod JWT).

## Not run
- `POST https://api.docstar.io/ai/generate-summary`: needs a prod user JWT and would call the real gtwy agent path.
- The same archive call on **Docstar API Scout**: the owner asked to keep it enabled.
