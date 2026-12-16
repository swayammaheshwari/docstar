# Chatbot answer via gtwy: API calls (2026-12-16)

Calls made while moving the hitman-api chatbot answer from OpenAI to gtwy. Keys redacted (`<PAUTHKEY>`).

## 1. List gtwy agents (to find a chatbot agent)

`GET https://db.gtwy.ai/api/agent` with header `pauthkey: <PAUTHKEY>` (prod key)

Response (trimmed): `{"success": true, "message": "Get all agents successfully", "agent": [ ...26 agents... ]}`.
No agent holds `CHATBOT_PROMPT`. "Public Chatbot" (`663a2124f7309038cddec133`, gpt-6.1-terra) runs its own documentation-search tool, so it is not a fit (it would search twice).

## 2. Chat completion with the chatbot payload

`POST https://api.gtwy.ai/api/v2/model/chat/completion`, header `pauthkey: <PAUTHKEY>`

```json
{ "agent_id": "<agent>", "user": "{\"vectorArray\":[{\"text\":\"To create a collection, open the dashboard and click New Collection.\",\"url\":\"https://docstar.io/help/create-collection\"}],\"userQuery\":\"How do I create a collection?\"}", "variables": { "functionType": "local" } }
```

| Agent | Key | Response |
| --- | --- | --- |
| Content Analysis `69bcf5111256b49c34af6f4d` | local | 400 `{"detail":{"success":false,"error":"Error in getting data: Agent is Currently Paused"}}` |
| FAQ generator `69b5601f33846668a8d7f297` | local, prod | `{"success":false,"error":"... openai ... \"code\": \"credit_balance_exhausted\", \"message\": \"You have no credits remaining...\""}` |
| FAQ generator `69b5601f33846668a8d7f297` | dev | `{"detail":"unauthorized user"}` |
| Document Line Completer `69d79792e6fd21555e516c19` | local | 400 `{"detail":{"success":false,"error":"model or service does not exist!"}}` |

So gtwy accepts the request and key, but no reply could be produced: the gtwy org's OpenAI key has no credits. That also breaks the live gtwy agents on OpenAI models (FAQ, meta, SEO, translation).

## 3. Prod test after #1136 and #1137 merged (15:09 UTC)

`POST https://api.docstar.io/p/chatbot/fLMgydvRdvN7/find-matches` (public route, no auth), collection docstar_help.

| Body | Result |
| --- | --- |
| `{"prompt":"How do I create a collection?"}` | HTTP 500 in 1.1s: `{"error":"Internal server error","message":"AI Middleware Error: Request failed with status code 400"}` |
| `{"prompt":"How do I create a collection?","getResponseFromAi":false}` | HTTP 200 in 1.1s: `{"matches":[{"id":"F6onFv2gFWEp","score":0.6666667,"metadata":{"text":"This guide takes you from a new account to a published page..."}}, ...]}` |

gtwy directly (prod `<PAUTHKEY>`, same payload):

| Agent | Response |
| --- | --- |
| `6b22a393e4ae619dc9db4583` (CHATBOT_ANSWER, `untitled_agent_1`, openai gpt-5-nano, published, no API key attached, default prompt) | `{"detail":{"success":false,"error":"model or service does not exist!"}}` |
| `67e27a806b73713b6b96efd8` (GET_AI_SUMMARY) | `{"detail":{"success":false,"error":"Agent does not exist in this organization"}}` |

So the search half works on prod; the AI answer fails in gtwy whichever of the two commits is deployed.

## 4. Prod re-test (after the bridge got an API key)

`POST https://api.docstar.io/p/chatbot/fLMgydvRdvN7/find-matches`

| Body | Result |
| --- | --- |
| `{"prompt":"How do I create a collection?"}` | HTTP 500 in 2.9s: `{"error":"Internal server error","message":"AI Middleware Error: Request failed with status code 400"}` |
| `{"prompt":"How do I publish a page?"}` | HTTP 500 in 1.7s: same |

gtwy directly, agent `6b22a393e4ae619dc9db4583`: HTTP 400, `{"success":false,"error":"... error occurs from openai api: ... \"Incorrect API key provided: sk-proj-****...lgoD\", \"type\": \"invalid_request_error\", \"code\": \"invalid_api_key\" ... status 401"}`. The bridge now has an OpenAI key attached, but OpenAI rejects it.

## 5. Prod re-test: working

`POST https://api.docstar.io/p/chatbot/fLMgydvRdvN7/find-matches`

| Body | Result |
| --- | --- |
| `{"prompt":"How do I create a collection?"}` | HTTP 200 in 6.5s: `"To create a collection in DocStar:\n\n1. Click the collection name at the top of the left sidebar.\n2. Select **Add collection**. ... 5. Click **Create Collection**.\n\nThe slug can’t be changed later, so choose it carefully."` |
| `{"prompt":"How do I publish a page?"}` | HTTP 200 in 4.2s: `"To publish a page:\n\n1. Open the page and click **Publish** at the top right. ... publish it again to update the live version."` |

gtwy directly, agent `6b22a393e4ae619dc9db4583`: HTTP 200, `{"success":true,"response":{"data":{"content":"To create a collection, click **New Collection**.","model":"gpt-6-luna","finish_reason":"completed",...},"usage":{"total_tokens":194,"cost":4.3e-05}}}`.

The answers are plain text with no reference URLs; the old OpenAI prompt (`CHATBOT_PROMPT`) asked for the URLs inside the answer.
