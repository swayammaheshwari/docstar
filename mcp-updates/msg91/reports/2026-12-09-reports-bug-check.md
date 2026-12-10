# Reports MCP: bug check against the canvas (9 Dec 2026)

Owner: Rashi. Run by Claude for Rashi on the `msg91_reports_dev` docs (collection `mybPlJ2kvWd4`) and test.msg91.com.
Source of the bugs: Slack #msg91-mcp-update canvas "Report - BUGS of MCP" (Reports section).
Tracker: "Reports - Our bugs" and "Reports - MSG91 bugs" tabs of the Campaign MCP Bug Tracker sheet (Claude artifact).
The request and response bodies of the 9 Dec Reports calls were not saved on the day; re-runs should be saved per [memory/save-api-calls-when-testing.md](../../../memory/save-api-calls-when-testing.md). The voice report route calls are saved in [2026-12-09-voice-report-endpoints-test-api-calls.md](2026-12-09-voice-report-endpoints-test-api-calls.md).

## Our bugs (docs / MCP)

| # | Bug | Status |
|---|---|---|
| 0 | **Security:** the connector let Create Webhook's body `url` replace the request URL and sent the token to an outside host | Critical, open. Details: [security bug](2026-12-09-connector-url-override-security-bug.md) |
| 1 | `startDate` / `endDate` required and `companyId` comes from the token, not documented | Fixed (Quickstart section 2) |
| 2 | Chat said there is no report-webhook endpoint; webhooks and SFTP not explained | Fixed (Quickstart section 5: SFTP is panel-only; List/Create Webhook, Configuration Options, Dry Run; never show header values) |
| 3 | Failures not found | Fixed (Quickstart section 7: analytics with `status=failed`, `groupBy=errorCode,errorDescription`) |
| 4 | Exports not explained | Fixed (Quickstart section 8: Create Export with channel mail, `email` when asked, Get Exports for status, files kept 30 days) |
| 5 | Logs: `fields` list needed, counts from `metadata.total` | Re-test (Quickstart section 9) |
| 6 | Logs: `failureReason` shown for failed rows | Re-test (Quickstart section 9) |

The Reports dev Quickstart is published at https://msg91-reports-dev.docstar.io/quickstart.

## MSG91 bugs (backend)

| # | Bug | Verified (9 Dec) |
|---|---|---|
| 1 | `deliveryTime` returned in UTC, not the account timezone | Confirmed |
| 2 | WhatsApp analytics: submitted is larger than total | Confirmed |
| 3 | `hideMobiles` masks numbers wrongly | Confirmed |
| 4 | Metadata exposes internal table names and billing fields | Confirmed |
| 5 | Every call returned 500 (7 Dec) | Fixed |
| 6 | Email analytics all zeros | Not reproduced (belongs to the Email module) |
| 7 | List Webhooks returns webhook header values unmasked | Confirmed |
