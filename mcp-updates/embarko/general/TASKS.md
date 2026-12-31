# Embarko: task log

Provider: Embarko. Newest date first.

## 2026-12-31

- **Missing query params in the Embarko Internal docs** (Partly done, Claude for Swayam): added `stream` and `source` to Get app logs, and `offset` and `sort` to List public gallery apps. Saved as drafts; the live docs are unchanged. Files: [API calls](2026-12-31-general-api-calls.md).
  - Open: publish the two drafts.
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
