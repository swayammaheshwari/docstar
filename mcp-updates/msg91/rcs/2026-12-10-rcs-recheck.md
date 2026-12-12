# RCS: canvas re-check (10 Dec)

Done by Claude for Rashi through the msg9-test connector. Every call sent `Authorization: Bearer <token>` (filled in by the connector). Redacted: phone numbers, request ids, agent project ids, company ids. Sends were to Rashi's own number after she asked for the re-test.

## Crashed APIs

- `GET /api/v5/report/logs/rcs` (call 1): Bad Gateway from the connector, no response body. Retried after 15 s (call 2), which worked.

## Status of the Batch 2 RCS lines on the canvas

| Line | Status |
|---|---|
| 3. RCS-SNT-01, SNT-04, SNR-01 (Jio agents accept, never deliver) | Dependent (MSG91). Today's Jio send failed again with "Unauthorized". |
| 4. RCS-SNR-11 (rich card 503, no request id) | Fixed. Two rich-card sends returned 200 with a request id and both logged a result. |
| Observations: RCS tester invite and capability check bare 500 | Fixed in docs (both endpoints now say Google RBM only). |

Ours: only the tester-invite/capability docs gap (fixed). Everything else is MSG91's.

The RCS quickstart page was emptied by the 11:49 bulk update; Rashi republished the version in [QUICKSTART.md](QUICKSTART.md) at 12:59. A newer version (drops the 503 rule, adds the Jio failure, "Unreachable number" and rich-card body rules) was drafted and is waiting for Swayam's review.

## Calls

### 1. RCS logs, 3 to 10 Dec (CRASHED)
`GET https://test.msg91.com/api/v5/report/logs/rcs?companyId=<company>&startDate=2026-12-03&endDate=2026-12-10&limit=15`

Response: none. Connector error "Bad Gateway". Verdict: **CRASHED**.

### 2. RCS logs, same query (retry)
Response: **200**, 15 of 229 rows. Last sends on the Jio agents (9 Dec, 8 rows): all `failed`, `failureReason` "Unauthorized: The request requires user authentication." or "Failed to fetch token from jio parent.". The Google agent `Promo_promo` had a send read on 8 Dec. Verdict: Jio bug still present.

### 3. Read the send docs
`https://msg91-rcs-dev.docstar.io/outbound/send-rcs-messages-template-rich-message-or-csv-file-.openapi.yml`: rich card needs `media_url`, `replies_list`, `actions`, `title`, `description`. Capability check and tester invite are named "(Google RBM)". Verdict: docs gap fixed.

### 4. Rich-card send on the Google agent
`POST https://test.msg91.com/api/v5/rcs/send-rcs-message/bulk/`
```json
{"project_id":"<google-agent>","function_name":"rich_card","customer_numbers":["<phone>"],"media_url":"https://upload.wikimedia.org/wikipedia/commons/4/47/PNG_transparency_demonstration_1.png","title":"Testing Hedwig rich card","description":"RCS-SNR-11 re-test, 10 Dec","replies_list":[],"actions":[]}
```
Response: **200** `{"status":"success","hasError":false,"data":{"request_id":"<request-id>","message":"Your request is in process, please check delivery report for status"},"errors":null}`. Verdict: pass (no 503).

### 5. Rich-card send on the Jio agent
Same body with `project_id` of `Trans_testrscfirstsanity`. Response: **200** with a request id. Verdict: pass (no 503).

### 6. RCS logs for today (after 30 s and 90 s)
`GET https://test.msg91.com/api/v5/report/logs/rcs?companyId=<company>&startDate=2026-12-10&endDate=2026-12-10&limit=5`

Response: **200**, 2 rows:
- Google agent: `rich_card`, `failed`, "Unreachable number" (Rashi's number is not an RCS tester for that agent; setup, not a bug).
- Jio agent: `rich_card`, `failed`, "Unauthorized: The request requires user authentication." (same as RCS-SNT-01).

Verdict: RCS-SNR-11 fixed; Jio bug still present.
