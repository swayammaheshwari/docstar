# SMS dashboard collection: endpoint docs updated (9 Dec 2026)

Collection `-eQnIaZJiRoC` in the MSG91 internal org (83451), module `sms`. The endpoints were taken from the dashboard code and had no body, no sample responses and no test notes. After the 9 Dec test, 8 endpoints were updated and republished (state 2).

Only the docs can be changed in the collection. The bugs that need API or backend code changes are still open: see [2026-12-09-sms-bugs-index.md](2026-12-09-sms-bugs-index.md).

| Endpoint | Page id | What changed |
| --- | --- | --- |
| getAllSmsTemplateUrl | 5Ij9w2yASZK3 | Notes: 10 rows per page, `page_size` ignored, `dlt_verified` values, internal fields. Sample response added. |
| getBlockedNumbers | pRXriPMtKZru | Body `{}` added. Row fields noted. Sample response added. |
| addBlockedNumbers | 1P8w-SqaKCH_ | Known issue: body field names unknown ("Mobile Numbers Missing", error as HTTP 200). Sample error added. |
| deleteBlockedNumbers | Bflx-3UE1FuK | Known issue: route returns 404 "Route Missing". |
| allowedActions | 4TodHUU50_H3 | Known issue: route returns 404 "Route Missing". |
| getDltAiTemplates | ox1x8tPpd2IV | Known issue: HTTP 500, empty body. |
| getReassignClientsUrl | uzNNfOlrIAPI | Known issue: HTTP 500, empty body. |
| getIpSecuritySetting | l2m_gSaaanVs | Known issue: blocked by the API-security gate (HTTP 200 "access denied"); panel-only. |

Not changed (needs the API or backend team): URLs of the two 404 routes, the `/api/v5/flows` auth, the log `limit` 403, timezone mix, analytics metadata. The remaining ~59 endpoints were not tested and are untouched.
