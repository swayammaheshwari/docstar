# SMS dashboard: archived templates list (12 Dec 2026)

Rashi asked: list the archived SMS templates on test.msg91.com, say how many there are and show the 5 newest. Run through the msg91 dev MCP (`msg9-test` connector, `call_any_read_api_of_msg91_dev`) with the signed-in user's token, `Authorization: Bearer <token>`. Base `https://test.msg91.com`. Read-only; nothing was created, changed or sent.

## Result

- **182 archived templates** (`totalEntityCount: 182`, 19 pages at 10 per page). Every row returned has `archive: "1"`.
- The 5 newest by creation date (the API has no "archived on" date):

| # | Template name | Created (as returned, zone not stated) | Text | DLT |
|---|---|---|---|---|
| 1 | dme22 | 2026-10-27 14:10:34 | `##var1## hello otp this is hhd. sdhhjsd j` | not verified (`dlt_verified` 0), pending |
| 2 | sssAman | 2026-10-27 11:45:11 | `hi` | failed (`dlt_verified` 5): DLT Entity/PE Id missing |
| 3 | aaaaasuysas | 2026-10-27 11:37:51 | `testing` | failed (`dlt_verified` 5), no reason given |
| 4 | aaaatestinggg | 2026-10-27 11:21:35 | `only for test` | failed (`dlt_verified` 5): DLT Entity/PE Id missing |
| 5 | safsdfds | 2026-10-27 11:20:56 | `only for test` | failed (`dlt_verified` 5): DLT Entity/PE Id missing |

- The archived list now works with a plain GET and `getArchive=1`. The 11 Dec list of missing endpoints named "archived list" as missing, and an older note said a GET ignored the archive filter. The endpoint page (`getAllSmsTemplateUrl`) now documents `getArchive`, `pageNo`, `itemsPerPage`, `search` and `sort_order`.

## Calls

### 1. SMS dashboard docs index (docs read)
`GET https://msg91-sms-dashboard.docstar.io/llms.txt` (no auth header)
Response 200: the collection index (module `sms`, page "Overview and quickstart").
Verdict: pass.

### 2. SMS quickstart page from the msg91_dev skill (docs read, refused by the connector)
`GET https://msg91-quickstart.docstar.io/sms.md` (no auth header)
Response 400 from the connector: `"This tool only calls https://app.docstar.io/p, ... https://test.msg91.com/api, https://testapi.phone91.com/v2/widget; https://msg91-quickstart.docstar.io/sms.md is not allowed. Use a URL the docs give."` A web fetch of the same URL also failed (client error).
Verdict: fail on the connector side. The `quickstart-msg91-dev` skill tells the agent to read the `msg91-quickstart.docstar.io` pages, but the read tool does not allow that host (the same pages were seen returning 404 on 11 Dec, see [campaign count check](../campaign/2026-12-11-campaign-count-check.md)). The collection's own "Overview and quickstart" page (call 4) was used instead.

### 3. SMS module listing (docs read)
`GET https://msg91-sms-dashboard.docstar.io/sms/llms.txt` (no auth header)
Response 200: about 95 endpoints, including `getAllSmsTemplateUrl`.
Verdict: pass.

### 4. Overview and quickstart (docs read)
`GET https://msg91-sms-dashboard.docstar.io/overview-and-quickstart.md` (no auth header)
Response 200: the collection rules (errors come back as HTTP 200, don't show internal ids, confirm before changes, and so on).
Verdict: pass.

### 5. getAllSmsTemplateUrl endpoint spec (docs read)
`GET https://msg91-sms-dashboard.docstar.io/sms/getallsmstemplateurl.openapi.yml` (no auth header)
Response 200: `GET /api/v5/sms/getAllSmsTemplate` with query params `getArchive` (1 = archived only), `itemsPerPage` (up to 100), `pageNo`, `search`, `sort_order` (`asc` or `desc` by created date). The description says a test on 12 Dec returned 100 of 182 archived templates on page 1 and 82 on page 2.
Verdict: pass.

### 6. List archived templates, newest first (happy path)
`GET https://test.msg91.com/api/v5/sms/getAllSmsTemplate`
Query: `getArchive=1`, `itemsPerPage=10`, `pageNo=1`, `sort_order=desc`
Headers: `Authorization: Bearer <token>`, `Content-Type: application/json`

Request body: none.

Response: **200** (trimmed to the first row; 9 more rows left out. Internal ids replaced; `spam_response`, `user_id` and other internal fields left out)
```json
{
  "data": {
    "data": [
      {
        "id": "<id>",
        "template_id": "<id>",
        "sender_id": "<sender>",
        "template_name": "dme22",
        "template": "##var1## hello otp this is hhd. sdhhjsd j",
        "created_date": "2026-10-27 14:10:34",
        "is_pending": "1",
        "status": "1",
        "message_type": "NORMAL",
        "dlt_verified": "0",
        "reject_reason": "",
        "archive": "1",
        "variables": ["var1"]
      }
    ],
    "itemsPerPage": "10",
    "pageNumber": "1",
    "totalEntityCount": 182,
    "totalPageCount": 19
  },
  "status": "success",
  "hasError": false,
  "errors": []
}
```
Rows 2 to 10 were all created on 27 Oct (sssAman, aaaaasuysas, aaaatestinggg, safsdfds, fchgfcf) and 24 Oct 2026 (test_new, teasfda, test, test), in falling `created_date` order, all with `archive: "1"`.
Verdict: pass. Count and order as documented. Small mismatch: `itemsPerPage` and `pageNumber` come back as strings while the spec says integer.

## Not run

- Pages 2 to 19 of the archived list: not needed, the task asked for the count and the 5 newest.
- Anything that changes templates (archive, unarchive, update status): not asked.
