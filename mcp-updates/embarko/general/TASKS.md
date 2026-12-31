# Embarko: task log

Provider: Embarko. Newest date first.

## 2026-12-31

- **Missing query params in the Embarko Internal docs** (Done, Claude for Swayam): published `stream` and `source` on Get app logs, and `limit`, `offset` and `sort` on List public gallery apps. The live OpenAPI files list all five. Files: [API calls](2026-12-31-general-api-calls.md).
  - Cause found: a query param that is switched off (`checked: "false"`) is saved in DocStar but left out of the published docs. The first publish changed nothing visible until the params were switched on.
  - Open: 17 more Embarko Internal endpoints have switched-off query params, so their live docs hide them.
  - Open: 5 endpoints in the Embarko collection do the same: Read App Files, Download App Code, List App Feedback, Get App Brief, Remove Preview Env Var Override.
  - Open: 70 endpoints in the Embarko collection are not in Embarko Internal (newest Internal endpoint edit 12 Dec, Embarko 29 Dec). Nine of them take query params.
  - Open: not checked whether a sync from code would overwrite the drafts.
- **Sent the findings to Parakh** (Done, Claude for Swayam): Slack DM with the query param gap and one security issue (details kept in Slack).
  - Open: the security issue is not fixed.
  - Open: Parakh to confirm which API the original question was about.

## 2026-12-30

- **Looked into "query params not passed to this API"** (Partly done, Claude for Swayam): the question did not name the API and no dropped query param was reproduced. The query params tested on the Embarko MCP tools all reached the API. Files: [API calls](2026-12-30-general-api-calls.md).
  - Open: `read_app` has no `source` input for logs.
  - Open: `read_app_files` takes one `path`, while the API takes up to 20.
  - Open: `read_app` marks all its inputs as required, so an AI has to send empty values.
  - Open: analytics with `range=7d` answered 503 (too large to load) for the app tested.
