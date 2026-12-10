# SMS and WhatsApp send test: API calls made on 10 Dec 2026

Run by Claude for Swayam Maheshwari, to his own number, after his yes to each send. Environment: `https://test.msg91.com` through the MSG91 dev connector (`Authorization: Bearer <token>`, filled in by the connector). Redaction rules: [`memory/save-api-calls-when-testing.md`](../../../memory/save-api-calls-when-testing.md). Phone numbers, DLT IDs, message IDs and tokens are replaced with placeholders; long lists are trimmed.

Result: SMS sent and **Delivered**. WhatsApp accepted (200), delivery not confirmed.

### 1. List SMS templates, legacy endpoint (SMS-CON-03 retest)
`GET /api/v5/flows`
Response: **200** (content-type `text/html`)
```json
{ "message": "No Authorisation Provided", "type": "error" }
```
Verdict: fail, the endpoint wants an `authkey`, not the Bearer token. Retried after a fresh sign-in and WhatsApp calls worked; same result.

### 2. List SMS templates, dashboard endpoint
`GET /api/v5/sms/getAllSmsTemplate`
Response: **200** (trimmed to 1 of 10 rows)
```json
{ "data": { "data": [ { "id": "<id>", "sender_id": "<sender>", "template_id": "<template_id>", "template_name": "OTP_Content_for_widgets", "template": "Your OTP for MSG91 account is ##OTP##. Do not share this OTP with anyone for security reasons.", "dlt_verified": "10", "variables": ["OTP"] } ], "itemsPerPage": 10, "pageNumber": 1, "totalEntityCount": 84, "totalPageCount": 9 }, "status": "success", "hasError": false, "errors": [] }
```
Verdict: pass with Bearer.

### 3. Send SMS
`POST /api/v5/flow`
Body:
```json
{ "template_id": "<template_id>", "recipients": [ { "mobiles": "<own number>", "OTP": "123456" } ] }
```
Response: **200**
```json
{ "message": "<request_id>", "type": "success" }
```
Verdict: pass. The Bearer token is accepted here (unlike call 1).

### 4. SMS logs filtered by request id
`POST /api/v5/report/logs/p/sms?startDate=2026-12-10&endDate=2026-12-10&requestId=<request_id>`
Response: **200**
```json
{ "data": [], "metadata": { "total": 0 } }
```
Verdict: fail, empty for the request id returned by call 3 (about 8 seconds after the send; may be log delay).

### 5. SMS logs, unfiltered
`POST /api/v5/report/logs/p/sms?startDate=2026-12-10&endDate=2026-12-10`
Response: **200** (trimmed to the test row)
```json
{ "data": [ { "requestDate": "2026-12-10 12:28:27", "status": "Delivered", "deliveryDate": "2026-12-10", "deliveryTime": "06:58:29", "telNum": "<own number>", "sentDateTime": "2026-12-10 12:28:27" } ], "metadata": { "total": 3 } }
```
Verdict: pass, row is Delivered. The mixed IST (`requestDate`, `sentDateTime`) and UTC (`deliveryTime`) timezones from 9 Dec are still there.

### 6. WhatsApp integration status
`GET /api/v5/whatsapp/whatsapp-status/?name_required=true`
Response: **200** (trimmed)
```json
{ "status": "success", "hasError": false, "data": { "has_whatsapp_integration": true, "integrated_numbers_with_templates": [ { "number": "<number>", "name": "<name>", "currency": "INR" } ], "ttl_range": { "AUTHENTICATION": [600, 30, 900], "MARKETING": [2592000, 43200, 2592000], "UTILITY": [43200, 30, 43200] } }, "errors": null }
```
Verdict: pass.

### 7. List WhatsApp templates
`GET /api/v5/whatsapp/v2/get-template/<integrated_number>/?status=approved&page_num=1&page_size=10`
Response: **200** (trimmed to 1 of 10 groups; `total_count` 994)
```json
{ "status": "success", "hasError": false, "data": [ { "category": "MARKETING", "name": "festive_offer_r", "namespace": "<namespace>", "languages": [ { "language": "en", "status": "approved", "variables": ["body_1"] } ], "is_disabled": 0 } ], "page_num": 1, "page_size": 10, "total_count": 994 }
```
Verdict: pass.

### 8. Send a WhatsApp template message
`POST /api/v5/whatsapp/whatsapp-outbound-message/`
Body:
```json
{ "integrated_number": "<number>", "content_type": "template", "payload": { "messaging_product": "whatsapp", "to": "<own number>", "type": "template", "template": { "name": "festive_offer_r", "namespace": "<namespace>", "language": { "code": "en", "policy": "deterministic" }, "components": { "body_1": { "type": "text", "value": "Swayam" } } } } }
```
Response: **200**
```json
{ "status": "success", "hasError": false, "data": { "message_uuid": "<uuid>", "message": "Your request is in process, please check delivery report for status" }, "errors": null }
```
Verdict: pass (accepted). Delivery not confirmed: no delivery-report endpoint found in the WhatsApp docs.

### 9. SMS template list, page 2 with `pageNumber` (docs parameter)
`GET /api/v5/sms/getAllSmsTemplate?pageNumber=2` (also tried 3 to 9)
Response: **200**, every call returned the same first 10 rows with `"pageNumber": 1`.
Verdict: **fail**, the documented `pageNumber` parameter is ignored.

### 10. SMS template list with `page` and `page_number`
`GET /api/v5/sms/getAllSmsTemplate?page=2`, `?page_number=2`
Response: **200**, first page again (`"pageNumber": 1`) for both.
Verdict: fail, both ignored.

### 11. SMS template list with `pageNo`
`GET /api/v5/sms/getAllSmsTemplate?pageNo=2` (then 3 to 9)
Response: **200**, correct page each time (`"pageNumber": "2"` to `"9"`, as a string). 84 templates over 9 pages, last page has 4.
Verdict: pass. The working parameter is `pageNo`, not `pageNumber`.

### 12. WhatsApp message delivery check (result of call 8)
Not an API call. Swayam reported that the WhatsApp message sent in call 8 (accepted, 200) **never arrived** on his phone. No per-message report endpoint is in the WhatsApp docs (reports module only has insights, filters, pricing, timezones, number options), so the cause could not be checked.
Verdict: **fail**, accepted but not delivered. Possible causes (not confirmed): the test environment does not send to real WhatsApp, the sender number is not a live Meta number, or the recipient is not opted in for a marketing template.

### 13. Send a WhatsApp UTILITY template message (retry of call 8)
`POST /api/v5/whatsapp/whatsapp-outbound-message/`
Body:
```json
{ "integrated_number": "<number>", "content_type": "template", "payload": { "messaging_product": "whatsapp", "to": "<own number>", "type": "template", "template": { "name": "cod_confirmation_template_1796715219", "namespace": "<namespace>", "language": { "code": "en", "policy": "deterministic" }, "components": { "body_1": { "type": "text", "value": "Swayam" }, "body_2": { "type": "text", "value": "TEST-ORDER-1" }, "body_3": { "type": "text", "value": "0001" }, "body_4": { "type": "text", "value": "100" } } } } }
```
Response: **200**
```json
{ "status": "success", "hasError": false, "data": { "message_uuid": "<uuid>", "message": "Your request is in process, please check delivery report for status" }, "errors": null }
```
Verdict: accepted (same sender as call 8, UTILITY instead of MARKETING). Delivery: see result below.

Result of call 13: Swayam reported the UTILITY message **did not arrive either** (call 8 did not arrive). Category is not the cause.

### 14. List WhatsApp numbers (diagnose the sender)
`GET /api/v5/whatsapp/whatsapp-client-panel/number/`
Response: **200** (trimmed to the sender used in calls 8 and 13; 7 numbers in total, 6 active, 1 inactive)
```json
{ "status": "success", "hasError": false, "data": [ { "id": "<id>", "whatsapp_number": "<sender>", "status": "active", "vendor_id": 4, "quality_score": "GREEN", "messaging_limit_tier": "TIER_UNLIMITED", "throughput_level": "STANDARD", "mm_lite_enabled": true, "direct_send_enabled": true, "outbound_webhook": "<webhook url>", "cashfree_client_id": "<client id>", "cashfree_client_secret": "secret value present (not copied)", "whatsapp_business_account_id": "<waba id>" } ], "errors": null }
```
Verdict: pass for the sender (active, GREEN quality, unlimited tier, a real Meta WABA), so the sender is not why the messages did not arrive. **Security finding:** the response returns `cashfree_client_secret` (and client id, payment UPI id and webhook URLs) in plain text. See finding 9 in the report.

### 15. Send a WhatsApp UTILITY template message from a second sender
`POST /api/v5/whatsapp/whatsapp-outbound-message/`
Body: same as call 13, with `integrated_number` set to a second active, GREEN sender in the same WABA, and Order ID `TEST-ORDER-2`, Order Number `0002`.
Response: **200**
```json
{ "status": "success", "hasError": false, "data": { "message_uuid": "<uuid>", "message": "Your request is in process, please check delivery report for status" }, "errors": null }
```
Verdict: accepted. Delivery: see the result below.
