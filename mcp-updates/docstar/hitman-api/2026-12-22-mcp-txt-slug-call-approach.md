# mcp.txt and calling APIs by collection slug and path: proposed approach

Date: 2026-12-22. Owner: Swayam. Status: **built, PRs open** ([hitman-api#1149](https://github.com/Walkover-Web-Solution/hitman-api/pull/1149), [hitman-ui#3246](https://github.com/Walkover-Web-Solution/hitman-ui/pull/3246)).

## Goal

An AI assistant using a DocStar MCP server should not need the base URL or the real API route. It reads the parameters from `mcp.txt`, sends the collection slug and the endpoint's docs path, and the DocStar backend works out the real URL.

## Today

- `llms.txt` links each endpoint to its `.openapi.yml`, which has the real host and route.
- The assistant passes that full URL to `call_any_read_api_of_<c>` or `call_any_api_of_<c>`. These tools call the collection's viaSocket flow directly, and the flow calls the API.

## Proposed call

```json
{
  "collection": "msg91-whatsapp",
  "path": "/reports-and-pricing/get-plan-pricing-by-country",
  "query": { "subscription_id": "48213" }
}
```

`path_params`, `headers` and `body` are added only when the endpoint needs them. Full URLs are rejected with a clear error.

MCP tool → new DocStar API → the same viaSocket flow as today → the real API

## Changes

### 1. mcp.txt (hitman-api and hitman-ui)

- New `/mcp.txt`, `/<module>/mcp.txt` and `/<module>/<endpoint>/mcp.txt`.
- An endpoint's file has the collection slug, path, which tool to use (read or write), description, params, headers, body and sample responses. No base URL or API route.
- `llms.txt` stays as it is.

### 2. New DocStar API (hitman-api)

1. Finds the collection by slug, then the published endpoint by path.
2. Gets the real method and route from the docs, and fills in `{{BASE_URL}}` and the path variables.
3. Calls the same flow used today with the full URL and the user's token, so sign-in, allowed base URLs and run logs keep working.
4. Returns the flow's response, with the real URL removed from DocStar's own error messages.

The slug must belong to the same organization as the MCP server.

### 3. MCP tools (hitman-api)

- Both call tools go to the new API, with `collection` and `path` replacing `url`.
- The read tool runs only GET endpoints; the other runs only POST, PUT, PATCH and DELETE.
- The docs tool returns `mcp.txt` content, and the generated skill text is updated.

### 4. Test and release

- Unit tests, build, then an end-to-end test of the pricing endpoint, including the sign-in (401) case.
- A per-collection setting, turned on for `msg91-whatsapp` first.
- PRs to `prod`: hitman-api first, then hitman-ui.

## Points to review

- The route is hidden from the MCP call and docs tools, not from the public: `.openapi.yml`, `.md` and `module.json` still show it. The search tool can also return it if the docs text has it.
- The user's token will pass through the DocStar backend, which it doesn't today. It must not be logged or stored.
- Custom skills that give full API URLs need updating before their collection is switched on.
