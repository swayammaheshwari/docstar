# hitman-api (DocStar MCP tool logs): task log

Provider: DocStar. Owner: Swayam. Newest date first.

## 2026-12-15

- **Log the whole signed-in token for admins only** (Done in working tree, Claude for Swayam; not committed or deployed to hitman-api): `GET /internal/mcp-logs` showed `call.token` masked (`abcd…wxyz`) because the tool flows masked it when they logged it, so the admin route could not unmask it. Now each flow (`callApiFlow.js`, `endpointToolFlow.js`) also logs the whole token on its own `Raw token: ` line (`logRawToken`, `services/toolFlows.js`). Every owner-facing view drops that line (`runOf`); only `?raw` (the admin route) keeps it and returns it as `call.rawToken`. New runs only: runs from before this change have no such line. Updated `test/unit/flowTokenLogging.test.ts` (it used to assert the opposite), `docs/api/platform.md`, `docs/modules/mcp-cli.md`; `npm run build` passes.
  - Risk: the whole token is now stored in viaSocket run history for two weeks, so anyone with viaSocket access to the flow can read it.
  - Docs: API hub / Help / Blog not needed, the route is admin-only and internal.
