# Reports API for Voice: API calls made on 9 Dec 2026

Report: [2026-12-09-voice-report-endpoints-test.md](2026-12-09-voice-report-endpoints-test.md). Environment: `https://test.msg91.com` through the MSG91 dev connector. All calls use `Authorization: Bearer <token>` (the connector fills it in). Format and redaction rules: [`memory/save-api-calls-when-testing.md`](../../../memory/save-api-calls-when-testing.md). Phone numbers, emails, IPs, call UUIDs and tokens are replaced with placeholders; long lists are trimmed.

Every response also carried the usual headers (`cache-control: no-store`, Cloudflare, `content-type: application/json`). No `Set-Cookie` header was seen.


These calls were moved here from the Voice API calls file: the `/api/v5/report/*` routes belong to the Reports team. Voice calls: [../voice/2026-12-09-voice-api-calls.md](../voice/2026-12-09-voice-api-calls.md).

## Read calls

### 1. Report logs, 3-day range
`GET /api/v5/report/logs/voice?startDate=2026-12-07&endDate=2026-12-09` (header `accept: application/json`)
Response: **200** (1 of 3 shown)
```json
{ "data": [ { "createdAt": "2026-12-07 13:01:11", "status": "completed", "startTime": "2026-12-07 13:01:11", "endTime": "2026-12-07 13:01:23",
  "duration": "1", "charged": "2.00", "destination": "<phone>", "type": "api", "direction": "outbound", "agentId": null, "id": 1855322,
  "source": "API", "callerId": "<phone>", "uuid": "<uuid without dashes>", "disconnectedBy": "source", "recording": false, "ivrRecording": false,
  "rate": "2.00", "billing": "60/6", "country": "India", "network": "walkover", "failureReason": null, "agentName": null,
  "service": "voice", "server": 5, "originRealIP": "<ip>", "templateName": "<name>" } ], "metadata": { "total": 3 } }
```
Verdict: works; same call shows 13:01:11 here and 07:31:11 in call-logs (5h30 apart).

### 2. Report logs, 9-day range
`GET /api/v5/report/logs/voice?startDate=2026-12-01&endDate=2026-12-09`
Response: **200**, about 60 KB of log rows (not saved).
Verdict: mismatch, the docs say the range is at most 3 days.

### 3. Report logs, bad date
`GET /api/v5/report/logs/voice?startDate=not-a-date&endDate=2026-12-09`
Response: **200**
```json
{ "error": "Date must be in 'yyyy-MM-dd HH:mm:ss' or 'yyyy-MM-dd' format" }
```
Verdict: error as HTTP 200.

### 4. Analytics, 7-day range
`GET /api/v5/report/analytics/p/voice?startDate=2026-12-03&endDate=2026-12-09`
Response: **200** (2 of 5 day rows shown)
```json
{ "data": [ { "date": "2026-12-03", "total": 8, "completed": 6, "failed": 2, "duration": 106, "billingDuration": "360", "charge": 12.001, "avgDeliveryTime": 0.25 },
  { "date": "2026-12-04", "total": 10, "completed": 0, "failed": 10, "duration": 0, "billingDuration": "0", "charge": 0, "avgDeliveryTime": 0.2 } ],
  "total": { "total": 26, "completed": 12, "failed": 14, "duration": 135, "billingDuration": 720, "charge": 24.001, "avgDeliveryTime": 0.231 },
  "metadata": { "jobId": "<uuid>", "total": 5, "datasetId": "<internal id>", "tableId": "<internal id>", "tables": ["voice_report"],
    "stats": { "processedBytes": "2564462", "billedBytes": "10485760", "mbsBilled": 10.48576, "cacheHit": false }, "paginationToken": "<JWT, not copied>" } }
```
Verdict: works; totals add up; internal details in `metadata` (see report).

### 5. Analytics, no dates
`GET /api/v5/report/analytics/p/voice`
Response: **200**, the last days of data (2 Dec to 8 Dec, 64 calls, 52 failed), same `metadata` as call 11.
Verdict: mismatch, the docs say a date error.

### 6. Analytics, wrong date format
`GET /api/v5/report/analytics/p/voice?startDate=09-12-2026&endDate=2026-12-09`
Response: **200**
```json
{ "error": "Duration exceeds, allowed limit is 31 days" }
```
Verdict: fail, wrong message and HTTP 200.

