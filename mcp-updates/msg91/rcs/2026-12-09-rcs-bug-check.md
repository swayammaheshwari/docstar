# RCS MCP: bug check against the canvas (9 Dec 2026)

Owner: Rashi. Run by Claude for Rashi on the `msg91_rcs_dev` docs (collection `AmfKlOsEZ0A7`) and test.msg91.com.
Source of the bugs: Slack #msg91-mcp-update canvas "Report - BUGS of MCP" (RCS section).
Tracker: "RCS - MSG91 bugs" tab of the Campaign MCP Bug Tracker sheet (Claude artifact).
Only read-only calls (logs and analytics) were made. The request and response bodies were not saved on the day; re-runs should be saved per [memory/save-api-calls-when-testing.md](../../../memory/save-api-calls-when-testing.md).

## Our bugs (docs / MCP)

None. Every RCS item on the canvas is a backend issue.

## MSG91 bugs (backend)

| # | Bug | Verified (9 Dec) |
|---|---|---|
| 1 | Jio agents fail every send | Confirmed. `Trans_testrscfirstsanity` fails with "Unauthorized…", `iPromo_NewChange` with "Failed to fetch token from jio parent". RCS analytics 3 to 9 Dec: 220 sent, 3 delivered, 217 failed. `Promo_promo` works. |
| 2 | `share_location` and media messages fail | Confirmed: "Message type not supported" |
| 3 | `failureReason` holds success text, and inbound replies are logged as delivered | Confirmed in RCS logs |
| 4 | Rich card returns 503 | Not checked (needs a send) |
| 5 | "Bot Detected" page | Not checked (needs a send) |
| 6 | Tester invite returns 500 | Not checked (needs a send) |
| 7 | Block number | Not checked (needs a send) |
| 8 | `m.9m.io` short links | Not checked (needs a send) |

Rows 4 to 8 need real sends. Plan: run them on the working `Promo_promo` agent to Rashi's own number, after a yes.
