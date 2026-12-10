# Campaign MCP: bug check against the canvas (9 Dec 2026)

Owner: Rashi. Run by Claude for Rashi on the `msg91_campaign_testing` docs (collection `_U1dv6azr_Di`) and test.msg91.com.
Source of the bugs: Slack #msg91-mcp-update canvas "Report - BUGS of MCP" (Campaign section).
Tracker: "Campaign - Our bugs" and "Campaign - MSG91 bugs" tabs of the Campaign MCP Bug Tracker sheet (Claude artifact).
MSG91 bugs were checked live with a test campaign ("QA Verify 9 Dec"), archived afterwards. The individual request and response bodies were not saved on the day; re-runs should be saved per [memory/save-api-calls-when-testing.md](../../../memory/save-api-calls-when-testing.md).

## Our bugs (docs / MCP)

| # | Bug | Status |
|---|---|---|
| 0 | List campaigns called control.msg91.com instead of test.msg91.com | Fixed (now hits test.msg91.com, 200) |
| 15 | `getAll` not documented | Fixed |
| 16 | `is_active` vs `is_complete` mixed up | Fixed |
| 17 | `sms_type` values not documented | Fixed |
| 21 | Campaign name format not documented | Fixed |
| 18 | Docs search finds nothing for campaigns | In progress: msg9-test search covers only the Msg91 dev collection; plan is a quickstart rule to open the Campaign collection and point the Msg91 dev Campaign module at it |
| 23 | No visual flow diagram | Open: draw the flow from "Get the flow as a list of links" |
| 25 | `sender` field not documented | Open: needs the backend to confirm whether `sender` is a real node field |

## MSG91 bugs (backend)

| # | Bug | Verified (9 Dec) |
|---|---|---|
| 1 | SMS step switched to WhatsApp with no number still marked complete | Confirmed |
| 2 | Fake template id accepted | Confirmed |
| 3 | Paging | Not reproduced (need steps) |
| 4 | Flow loop accepted | Confirmed |
| 5 | Unverified sender domain | Not conclusive (need the domain) |
| 6 | Hindi WhatsApp accepted and submitted though the template exists only in "en" | Confirmed (message not delivered) |
| 7 | 6 reply-to addresses queued, then failed 422 | Confirmed |
| 8 | Email template 9046 | Not checked (running the flow sends on every channel) |
| 9 | Unreachable steps still complete | Confirmed |
| 10 | Empty A/B branches complete | Confirmed |
| 11 | 0-delay wait complete | Confirmed |
| 12 | 60/60 A/B split accepted | Fixed (now rejected with 412) |
| 13 | Stale `op_goto_type` after delete | Confirmed |
| 14 | Broken script returns HTTP 200 with an inner 500 | Partly confirmed (no stack trace this time) |
| 19 | Template configurations null on every node | Confirmed |
| 20 | JSON labelled `text/html` | Confirmed |
| 22 | No templates API | Confirmed |
| 24 | No archive date | Confirmed |
| 26 | `need_validation` false even with `validateBeforeSend` | Confirmed |
| 27 | Java/Graal internals in the script step | Needs dev review |

Note: the short form of `sms_type` still gives "sms_type field is required" (412); sending the full field object works. The error message is a backend issue.
