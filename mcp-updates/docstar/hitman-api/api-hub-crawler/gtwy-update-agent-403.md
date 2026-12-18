# gtwy: "You don't have access to update this agent" (403) for an Admin

**Date:** 2026-12-18 · **gtwy org:** 5982 (Techdoc) · **user id:** 10150 · **role:** Admin (custom role id 16)

## What happens

The user can **create** agents in org 5982, but every **update** or **publish** of an agent version is refused with 403. That includes an agent the same user created a minute earlier.

| Call | Agent / version | Result |
|---|---|---|
| Update version (prompt, memory) | Docstar Crawler `6b23cb5298dde029eb7033ce` / `6b23cb5298dde029eb7033d0` | 403 |
| Publish version | same | 403 |
| Create agent "DocStar Source Finder" | new `6b250a266ad58e50b2266621` | 202, created |
| Update version (prompt, built-in tool `Gtwy_Web_Search`) | new agent / `6b250a266ad58e50b2266623` | 403 |

Response body every time:

```json
{"success": false, "message": "You don't have access to update this agent"}
```

The user's role permissions (from current-user details) include `create_agent`, `publish_version`, `discard_version`, `get_agent`, `view_agent`, `clone_agent`. There is no update permission for agents, and `publish_version` is listed but still refused. Both agents have `editAccess: []` in their settings.

## Curl to reproduce

The token is the signed-in user's proxy token (left out here).

```bash
# 1. Update a draft version (refused with 403)
curl -X PUT 'https://db.gtwy.ai/api/versions/6b250a266ad58e50b2266623' \
  -H 'proxy_auth_token: <PROXY_TOKEN_OF_USER_10150_IN_ORG_5982>' \
  -H 'Content-Type: application/json' \
  -d '{
    "service": "openai",
    "gpt_memory": false,
    "built_in_tools": ["Gtwy_Web_Search"],
    "configuration": {
      "model": "gpt-6-luna",
      "type": "chat",
      "prompt": "You find the OFFICIAL API documentation sources for one service listed on the DocStar API Hub..."
    }
  }'

# 2. Publish a version (refused with 403)
curl -X POST 'https://db.gtwy.ai/api/versions/publish/6b23cb5298dde029eb7033d0' \
  -H 'proxy_auth_token: <PROXY_TOKEN_OF_USER_10150_IN_ORG_5982>' \
  -H 'Content-Type: application/json' \
  -d '{"generate_summary": false}'
```

Answer for both:

```
HTTP 403
{"success":false,"message":"You don't have access to update this agent"}
```

## Related: built-in tool cannot be enabled per call

Sending `configuration.built_in_tools: ["Gtwy_Web_Search"]` in a chat completion runs fine (16 s), but `tools_data` is empty: no search runs. So the tool has to be set on the version, which needs the update above.

## What we need

1. Update and publish rights on agents in org 5982 for user 10150 (or a fix if Admin should already have them).
2. Confirm whether `built_in_tools` can be overridden per chat-completion call.

## Why

The DocStar API Hub crawler (viaSocket flows) uses a gtwy "Source Finder" agent with GTWY Web Search to find each provider's official API docs.
