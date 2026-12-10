# Push Notification logs/analytics/export via the Reports MCP - API calls (10 Dec 2026)

Goal: confirm that push notification **logs, analytics and export** are served by the **Reports** service (not the Push Notification service), and that they work through the MCP. This backs the decision *not* to duplicate them into the Push Notification collection, and the cross-link added to OVERVIEW.md / QUICKSTART.md.

Base URL: `https://test.msg91.com`. Auth: `Authorization: Bearer <token>`. Company: `<companyId>` (test company). All reads sent `isMcpRequest=true`.

Context - the Push Notification service does **not** serve these (correctly 404):

- `GET /api/v5/pushNotifications/export/` -> 404 "requested URL was not found"
- `GET /api/v5/pushNotifications/widget/` -> 404 (widget belongs to Hello, not push)

### 1. Push Notification Analytics (read, happy path)
`GET /api/v5/report/analytics/notification`
Query: `companyId=<companyId>`, `startDate=2024-11-01`, `endDate=2024-11-30`, `timeZone=+05:30`, `isMcpRequest=true`

Response: **200**
```json
{
  "data": [
    { "date": "2024-11-04", "total": 4, "sent": 4, "delivered": 0, "failed": 0, "clicked": 0 },
    { "date": "2024-11-30", "total": 2, "sent": 2, "delivered": 0, "failed": 0, "clicked": 0 }
  ],
  "total": { "total": 13, "sent": 13, "delivered": 0, "failed": 0, "clicked": 0 },
  "metadata": { "total": 8, "paginationToken": "<token>" }
}
```
Verdict: pass. Real push analytics returned, grouped by date, with a grand total (13 sent in Nov 2024). (8 date rows; 2 shown, 6 omitted.)

### 2. Get Push Notification Logs (read) - recency limit
`GET /api/v5/report/logs/notification`
Query: `companyId=<companyId>`, `startDate=2024-12-01`, `endDate=2024-12-07`, `limit=5`, `isMcpRequest=true`

Response: **200** with an error body
```json
{ "error": "Duration exceeds, allowed limit is 100 days." }
```
Verdict: mismatch worth noting - the window was only 7 days, but the start date is ~2 years back. The limit is on **how far back the start date may be (~100 days)**, not the span; the message wording ("Duration exceeds") is misleading. Analytics (call 1) has no such recency cap.

### 3. Get Push Notification Logs (read, recent window)
`GET /api/v5/report/logs/notification`
Query: `companyId=<companyId>`, `startDate=2026-09-05`, `endDate=2026-12-09`, `limit=5`, `isMcpRequest=true`

Response: **200**
```json
{
  "data": [
    { "companyId": "<companyId>", "status": "delivered", "templateName": "aiqa_popup_nomobile",
      "campaignName": "pushnotify3", "nodeId": "28273", "type": "notification",
      "timestamp": "2026-12-07 13:17:25", "contactId": "<uuid>", "UUID": "<uuid>",
      "content": "<html>... popup test ...</html>", "originRealIP": "<ip>" }
  ],
  "metadata": { "total": 904, "paginationToken": "<token>", "limit": 5 }
}
```
Verdict: pass. 904 rows in the last ~95 days; per-message rows with template, campaign, status, timestamp. (5 rows returned, 899 omitted. Note: rows carry `contactId`/`UUID` and `originRealIP` - treat as sensitive.)

### 4. Search Push Notification Logs (read, POST body)
`POST /api/v5/report/logs/notification`
Query: `companyId=<companyId>`, `isMcpRequest=true`
```json
{ "startDate": "2026-09-05", "endDate": "2026-12-09", "limit": 5 }
```
Response: **200** - identical data to call 3 (same 904 total), filters read from the JSON body.
Verdict: pass. POST/search variant works; body-driven filters.

### 5. Create Push Notification Export (write) - NOT RUN
`POST /api/v5/report/exports/notification`
Not run: it queues a CSV export **and emails a download link** to the company's tech-alert addresses (an outward side effect). Held pending an explicit yes from the owner. Body shape (from docs): `{ startDate, endDate, companyId, channel? (mail|sftp|webhook), fields?, templateName?, status?, ... }`.

## Conclusion

Push logs, analytics and export live in the **Reports** service and work through the Reports MCP. The Push Notification service correctly 404s on `/export/`. Same pattern holds for every channel (sms, email, whatsapp, voice, ...): Reports is the single place for logs, analytics and exports. So we cross-link from the Push docs to Reports rather than duplicating the endpoints into the Push collection. The prod Reports collection (`yalX2a_-KQZ5`) is still empty, so these are only reachable on the Reports **dev** MCP for now.
