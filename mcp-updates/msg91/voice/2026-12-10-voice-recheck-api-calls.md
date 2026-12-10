# Voice: re-check API calls, 10 Dec 2026

Environment: dev (`https://test.msg91.com`), signed-in user token (not copied). Only reads and two negative calls that cannot issue credentials. Redacted: phone and long-code numbers (`<number>`). Report: [2026-12-10-voice-recheck.md](2026-12-10-voice-recheck.md).

## Crashed APIs

None. No 5xx, empty body or timeout.

## Docs read (no API call)

Voice docs `https://msg91-voice-dev.docstar.io/llms.txt` now list: Flows (create a flow or add a node, update, delete, copy, get, list, node types), Voice files (create, add version, activate, delete version, play, preview), Voice templates (create, **update**, list, preview, variable types), Numbers (list, get, mark integrated, **change where a number's calls go**), Agents (list company agents, **replace an agent or team everywhere**), Connectivity credentials and Agent connection credentials (SIP, VPN, STIR/SHAKEN). There is no endpoint to buy a number, and none to list or create teams.

## Calls

### 1. List flows (paged)
`GET /api/v5/voice/flow/?page_size=3&page_num=1`
Response 200:
```json
{"status":"success","data":{"data":[{"id":2139,"name":"hedwig_ivr_test","is_completed":1,"timezone":"Asia/Kolkata","variables":null},{"id":2135,"name":"testingnezuko","is_completed":1,"timezone":"Asia/Kolkata","variables":null},{"id":2124,"name":"newflowtest","is_completed":1,"timezone":"Asia/Kolkata","variables":null}],"page_size":3,"page_num":1,"count":168},"hasError":false,"errors":null}
```
Verdict: pass, matches the docs (168 flows).

### 2. List own numbers (paged)
`GET /api/v5/voice/numbers/?page_size=3&page_num=1`
Response 200 (3 rows, each with `id`, `server_id`, `did_number` `<number>`, `assign_type`, `assign_to`, `sticky_agent`, `is_waiting_enabled`, `waiting_duration`, `waiting_file_id`, `recording_alert_voice`, `bot_id`, `bot_name`, `vpn_required`), `"count":86,"show_unassigned":true,"show_no_caller_id":false`. One row has `assign_type:"flow","assign_to":2139`; two have `assign_type:null`.
Verdict: pass. `assign_type` and `assign_to` show how incoming calls are routed, so incoming-call routing is readable.

### 3. List numbers available to buy
`GET /api/v5/voice/numbers/?public=1&page_size=3&page_num=1`
Response 200: 3 rows, same shape, `"count":135`. Some rows have `waiting_duration: null`.
Verdict: pass for listing. No endpoint in the docs buys or adds a number.

### 4. SIP credentials, no params
`GET /api/v5/voice/public/sip-credentials/`
Response (HTTP status 200): `{"data":null,"errors":"Invalid input passed.","hasError":true,"status":"fail"}`
Verdict: **mismatch.** The docs say 400 for a validation error; the API answers HTTP 200 with the error in the body.

### 5. SIP credentials, fake agent
`GET /api/v5/voice/public/sip-credentials/?agent_id=999999999&agent_username=no_such_agent`
Response 404: `{"data":null,"errors":"agent not found in company, failed to create sip credentials","hasError":true,"status":"fail"}`
Verdict: pass. An id outside the company is refused. This does **not** prove or disprove the IDOR (see the report).

## Not run

- `GET /api/v5/voice/public/sip-credentials/` for a real agent: the docs say each call **issues a new password**, so it would change a real agent's login. It needs the owner's yes.
- A call with another company's agent id (the real IDOR test): needs a second account.
- Real send, click-to-call, IVR run and template create: place calls or create data; need Swayam's yes.
