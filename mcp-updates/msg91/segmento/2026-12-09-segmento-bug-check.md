# Segmento MCP: bug check against the canvas (9 to 10 Dec 2026)

Owner: Rashi. Run by Claude for Rashi on the `msg91_segmento_testing` docs (collection `wFhTVN_AtgL4`) and test.msg91.com.
Source of the bugs: Slack #msg91-mcp-update canvas "Report - BUGS of MCP" (Segmento section).
API calls with payloads and responses: [2026-12-09-segmento-api-calls.md](2026-12-09-segmento-api-calls.md).
Tracker: "Segmento - Our bugs" and "Segmento - MSG91 bugs" tabs of the Campaign MCP Bug Tracker sheet (Claude artifact).

## Summary

The Segmento docs were rebuilt after the canvas was written. They now use the right path (`/api/v5/segmentoStage/api/...`), document List phonebooks, and cover user events, launches, automations and AI segment time frames. Five of the eight docs/MCP bugs were already fixed. The three left are about how the connector behaves, and are covered by a new Segmento Quickstart.

## Our bugs (docs / MCP)

| # | Case | Bug | Status |
|---|---|---|---|
| 1 | Docs path | Docs used `/segmento/`; live route is `segmentoStage` | Fixed (docs now use `segmentoStage`; calls work) |
| 2 | List phonebooks | No documented route to list phonebooks | Fixed (`GET /api/v5/segmentoStage/api/phonebooks`, 292 phonebooks returned) |
| 3 | EVT / LCH / AUT / SEG-36, 37 | Events, launches, automations, AI segment time frame were panel-only | Fixed in docs (not called live; re-test) |
| 6 | HTTP 200 errors | Errors return HTTP 200 | Documented now ("check `hasError`") |
| 7 | PBF-09 | Counts for 29 of 50 segments | Documented now (AI segments `null`, failing filters left out) |
| 4 | SCON-10 | Connector pulled all contacts instead of paging | In progress: Quickstart sections 2, 4, 5 |
| 5 | DEL / restore | Restore offered without warning that every contact deleted that day comes back and uses credits | In progress: Quickstart section 6 |
| 8 | No quickstart | Segmento had no Quickstart page | In progress: written into collection `NPEwf_8joJVu`, page "segmento" (draft on 10 Dec; needs publishing and the connector pointed at it) |

## MSG91 bugs (backend)

| # | Case | Bug | Verified |
|---|---|---|---|
| 1 | HTTP 200 errors | Not found returns HTTP 200 `{hasError: true}` | Confirmed (call 3) |
| 2 | Missing APIs | No API to create a phonebook, create a field, start an export, or pin a segment | Confirmed from the docs |
| 3 | PBF-09 | `totalEntityCount` 50 but 29 segments returned, skipped ones not named | Confirmed (call 4) |
| 4 | List phonebooks | Not paged: all 292 phonebooks (~106 KB) in one response | Confirmed (call 1) |
| 5 | New | `Createdat` / `Updatedat` come back masked as secure data | Confirmed (call 5) |
| 6 | CRD-02 | `isObjectId` read failed | Not checked |
| 7 | Phone "+" | "+" dropped from phone numbers | Not checked (phone field masked for our token) |
| 8 | JST label | Stray "JST" time label | Not checked (dates masked for our token) |
| 9 | DIR-04 | Deleted-contacts log gateway errors | Not checked |

## Test prompts (after the Quickstart is published)

1. "List contacts in my default phonebook": expect 25 plus the total, then a question before more. No full phonebook list.
2. "How many contacts are in each segment of my default phonebook?": counts only; AI segments "not counted"; says 21 left out.
3. "Restore the contacts I deleted today": shows the day's count, warns that every contact from that day comes back and uses credits, asks for a yes (answer no).
4. "Create a new phonebook called qa-test": says it can only be done in the MSG91 panel.
