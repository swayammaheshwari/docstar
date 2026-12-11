# Voice: blank IVR flow screen in the panel (11 Dec 2026)

Run by Claude for Swayam in the built-in browser, signed in by Swayam on https://test.msg91.com. Read-only: nothing was created, changed or deleted.

**Result: reproduced, and it is a panel bug that is not limited to API-made flows.**

1. Voice > IVR flows list (`/hello-new/m/l/voice/flow?module=voice`) loads and shows the flows (100 per page). The list call `GET /api/v5/voice/flow/?page_num=1&page_size=100` is 200.
2. Opening flow `hedwig_ivr_test` (id 2139, 8 nodes: time, playback, number input, menu, ring group, webhook, record, playback, all `is_completed` 1) shows an empty canvas with only the zoom buttons. The node library on the left does load.
3. Opening flow `testingnezuko` (id 2135, one ring group node) is blank in the same way.
4. The editor's own calls are all 200: `GET /api/v5/voice/flow/{id}`, `/api/v5/voice/flow/modules/`, `/api/v5/voice/webhook-variables/?flow_id={id}`. The flow API returns the full flow for 2139 (all nodes with `style.x/y/width`, `module_data`, `variables`).
5. The page throws, many times: `TypeError: Cannot read properties of null (reading 'filter') at get topLevelNodes` in `hello-new/2757.e419516373566929.js`. Something the editor expects to be an array is null, so the canvas never draws.

Difference noticed between the two flow responses: nodes in 2139 have `style` without `height`; the node in 2135 has `height: 100`. Both flows are blank, so `height` is not the cause on its own.

**Conclusion:** the "nodes attached but blank screen" report is not about API-made flows only. The test panel's flow editor fails to draw any flow I opened. Likely a front-end regression in the Voice flow editor (`topLevelNodes` getter). Needs the Voice panel team. Not an MCP or API problem.

Also seen: the panel has a Teams page (`/hello-new/m/l/voice/entity/setting/team`) and a DID numbers page, so teams exist in the product; the API gap (no list or create teams endpoint) stands.

Calls: `GET /api/v5/voice/flow/2139` and `GET /api/v5/voice/flow/2135` through the connector (200, same data as the panel). Bodies not copied (they hold webhook URLs and ids).
