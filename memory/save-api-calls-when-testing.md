# Save the APIs you called when testing a module

**Level: compulsory.**

## Rule

Whenever you test any module (an MCP server, a service, an endpoint), save every API you called to the repo, **with the payload you sent and the response you got**. Do this in the same task, before you report the results. A test report without the calls behind it is not finished.

## Why

- The team can repeat a test and compare results later (for example after a fix).
- A bug report is easy to check when the exact request and response are next to it.
- The calls are the evidence for the Slack summary and the work update.

## How to apply

1. **Where:** `mcp-updates/<provider>/<service>/YYYY-MM-DD-<service>-api-calls.md` (for example `mcp-updates/msg91/voice/2026-12-09-voice-api-calls.md`). If one test spans several services, split the calls by service. Link the file from the test report (`YYYY-MM-DD-<name>.md`) in the same folder.
2. **One entry per call**, in the order you ran them, with:
   - a short title and the test goal (happy path, bad input, limit, and so on)
   - method and full URL, the query, and the headers that matter (never the token)
   - the request body, as JSON
   - the HTTP status and the response body (trim long lists to the first one or two items and say how many were left out)
   - a one-line verdict: pass, fail, or mismatch with the docs
3. **Calls you decided not to run** go in a short "Not run" list with the reason (for example "places a real call", "returns credentials").
4. **Redact before you save**, because the repo is public. Replace with placeholders such as `<authkey>`, `<token>`, `<phone>`, `<email>`, `<ip>`, `<uuid>`: auth keys and tokens (also JWT-shaped values and pagination tokens), cookies, phone numbers, personal emails, IP addresses, customer and company IDs, passwords, webhook secrets. If a response only shows that a secret was exposed, write "secret value present (not copied)" and name the field.
5. **Crashed APIs must be in the file (compulsory).** If an API crashes during the test (HTTP 5xx, empty body, timeout, connection reset, or an HTML error page instead of JSON), save that call like any other and mark it **CRASHED** in its title and verdict, with the exact request and whatever came back (status, or "no response" and the error). Also list it under a "Crashed APIs" heading at the top of the file, one line each (method, path, what happened), so we can see which APIs crashed without reading every entry. Do not drop a crashed call because it has no useful response, and do not retry it until it works and then save only the retry; save the crash, then the retry as a separate entry.
6. **Keep it as it was:** do not edit a response to make it look better. Redact and trim only.
7. Commit it together with the report (see `AGENTS.md` for the push rules).

## Entry format

````markdown
### 3. Click to Call with bad numbers (bad input)
`POST https://test.msg91.com/api/v5/voice/call/ctc`
Headers: `Authorization: Bearer <token>`, `content-type: application/json`

Request:
```json
{ "caller_id": "000", "destination": "abc", "destinationB": ["xyz"] }
```
Response: **400**
```json
{ "errors": { "caller_id": ["Length must be between 8 and 15."] }, "message": "Invalid Request", "success": false }
```
Verdict: pass, clear per-field errors.
````
