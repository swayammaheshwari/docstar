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
