# Report DocStar MCP problems in #docstar-internal

**Level: compulsory.**

## Rule

If you see a problem in the DocStar MCP itself (the DocStar connector, `mcp.docstar.io/connector/<slug>` servers, or the DocStar tools such as `list_collections`, `get_mcp_server`, `create_page`, `publish_pages`, `call_any_api_of_docstar`), report it in Slack **#docstar-internal** (`C08QNJNSA2D`, private). Do this in the same task, even if the problem is not what you were asked to look at.

This is about DocStar's own tooling. A bug in an MSG91 service found while testing goes to that service's bug channel instead (see `mcp-updates/data/service-channels.json`).

## Why

DocStar is our own product, so a problem in its MCP is a problem for the team to fix, and it is easy to lose when it only shows up in a long chat.

## How to apply

1. Post with `slack_send_message` to `C08QNJNSA2D`. Keep it short:
   - a bold title: `*DocStar MCP problem: <what>*`
   - the tool or server name, and what you called
   - what you expected and what happened (HTTP status, error text, wrong result)
   - how to reproduce it in one or two steps
   - the date, and who or what was running it
2. Redact before you post: no keys, tokens, JWTs, cookies, phone numbers, personal emails, customer IDs.
3. If it came up while testing a module, also save the failing call with its payload and response per [save-api-calls-when-testing.md](save-api-calls-when-testing.md).
4. Do not post the same problem twice on the same day. Do not fix or work around it silently without saying so.
5. Known behaviour to report if it surprises someone: `get_mcp_server` creates a server when none exists, so it must not be used to list servers (use `list_collections`).

## Example

````
*DocStar MCP problem: list_collections returns 500 with exclude=environment*
Tool: `list_collections` (DocStar connector). Called with `exclude=runCollection,environment`.
Expected: the collection list. Got: HTTP 500 "Something went wrong". Reproduce: call it twice, same result.
2026-12-09, run by Claude for Swayam.
````
