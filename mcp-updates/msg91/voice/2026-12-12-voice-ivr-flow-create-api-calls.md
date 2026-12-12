# Voice: create an IVR flow with a playback step, API calls, 12 Dec 2026

Environment: dev (`https://test.msg91.com`), through the msg9-test connector (MSG91 dev MCP), signed-in user token (not copied). Run by Claude for Rashi. Goal: create the IVR flow `qa_user_test_flow` and add a playback step `qa_user_test_play` to it. The two create calls were shown to Rashi first and run after her yes. Nothing was called, sent or charged. Task log: [TASKS.md](TASKS.md).

## Crashed APIs

None. No 5xx, empty body or timeout.

## Docs read (no API call)

- `https://msg91-voice-dev.docstar.io/llms.txt`: the Flows module lists create a flow or add a node, update, delete, copy, get, list and node types.
- `https://msg91-voice-dev.docstar.io/overview-and-quickstart.md`: nodes (steps) use the same `POST /api/v5/voice/flow/` as flows, with `module_type` set to the node type plus `flow_id`, `name` and `style`; `style` must be `{x, y, width: 250}`; errors often come back as HTTP 200 with `status: fail`.
- `flows/create-a-flow-or-add-a-node-to-a-flow.openapi.yml`: `module_data` for `playback` accepts an optional `file_id`.
- `https://msg91-quickstart.docstar.io/voice.md` (the Voice quickstart named in the `quickstart-msg91-dev` skill): **not readable**, the fetch failed with a client error. The overview page above was used instead.

## Calls

### 1. Check the name is free (read)
`GET https://test.msg91.com/api/v5/voice/flow/?name=qa_user_test`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
{"status":"success","data":[],"hasError":false,"errors":null}
```
Verdict: pass. No flow with that name, so the create will not hit the unique-name rule.

### 2. List flow node types (read)
`GET https://test.msg91.com/api/v5/voice/flow/modules/`
Headers: `Authorization: Bearer <token>`

Response: **200** (9 types, trimmed to the fields that matter)
```json
{"status":"success","data":[
  {"name":"Ring Group","value":"ring_group","is_enabled":true},
  {"name":"Webhook","value":"webhook","is_enabled":true},
  {"name":"Playback","value":"playback","icon":"play_arrow","is_enabled":true},
  {"name":"Record","value":"record","is_enabled":true},
  {"name":"Number Input","value":"number_input","is_enabled":true},
  {"name":"Menu Conditions","value":"menu","is_enabled":true},
  {"name":"Time Conditons","value":"time","is_enabled":true},
  {"name":"SMS","value":"sms","is_enabled":false},
  {"name":"Mail","value":"mail","is_enabled":false}],
 "hasError":false,"errors":null}
```
Verdict: pass. Playback is enabled. Small typo in the API's label: "Time Conditons".

### 3. Create the flow (write, run after Rashi's yes)
`POST https://test.msg91.com/api/v5/voice/flow/`
Headers: `Authorization: Bearer <token>`, `content-type: application/json`

Request:
```json
{
  "module_type": "flow",
  "name": "qa_user_test_flow",
  "style": { "x": 500, "y": 200, "width": 250 },
  "module_data": { "timezone": "Asia/Kolkata" }
}
```
Response: **200**
```json
{"status":"success","data":{"flow_id":2141,"name":"qa_user_test_flow","timezone":"Asia/Kolkata"},"hasError":false,"errors":null}
```
Verdict: pass. Flow 2141 created.

### 4. Add the playback step (write, run after Rashi's yes)
`POST https://test.msg91.com/api/v5/voice/flow/`
Headers: `Authorization: Bearer <token>`, `content-type: application/json`

Request:
```json
{
  "module_type": "playback",
  "name": "qa_user_test_play",
  "flow_id": 2141,
  "style": { "x": 500, "y": 430, "width": 250 }
}
```
Response: **200**
```json
{"status":"success","data":{"playback_id":2378,"name":"qa_user_test_play"},"hasError":false,"errors":null}
```
Verdict: pass. Playback step 2378 added. No `file_id` was sent (Rashi named no audio file), so the step has no audio yet.

### 5. Read the flow back (read)
`GET https://test.msg91.com/api/v5/voice/flow/2141`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
{"status":"success","data":{
  "module_type":"flow","id":2141,"name":"qa_user_test_flow",
  "style":{"x":500,"y":200,"width":250},
  "module_data":{"op_start_type":null,"op_start":null,"op_sms_type":null,"op_sms":null,"op_api_type":null,"op_api":null,"is_completed":0,"timezone":"Asia/Kolkata"},
  "modules":{"playback":{"2378":{"id":2378,"name":"qa_user_test_play","style":{"x":500,"y":430,"width":250},
    "module_data":{"play_type":null,"op_success":null,"op_success_type":null,"variable_mapping":null,"is_completed":0}}}},
  "variables":{"#caller_id":"caller_id","#source":"source","#destination":"destination"},
  "template_variables":{"#caller_id":"caller_id","#source":"source","#destination":"destination"}},
 "hasError":false,"errors":null}
```
Verdict: pass. The flow holds the playback step. Flow and step both show `is_completed: 0`: no start step is set (`op_start` is null) and the step has no audio (`play_type` is null).

## Not run

- Attach a voice file to `qa_user_test_play` and set it as the flow's start step (`PUT /api/v5/voice/flow/`): Rashi named no file; needs her choice and a yes.
- Run the IVR (`POST /api/v5/voice/call/` with `flow`): places a real call and costs money; not asked for.
