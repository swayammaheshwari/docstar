# RCS: API calls, 2026-12-11 (Jio delivery fresh-send re-test)

Through the `msg9-test` connector (MSG91 dev, `https://test.msg91.com`). Auth header `{"Authorization": "Bearer"}`, token filled in by the connector. Report: [2026-12-11-rcs-jio-delivery-retest.md](2026-12-11-rcs-jio-delivery-retest.md). Log and analytics calls are in [../reports/2026-12-11-rcs-jio-delivery-retest-api-calls.md](../reports/2026-12-11-rcs-jio-delivery-retest-api-calls.md).

Redacted: phone numbers, emails, company id, request ids (`<request-id-N>`), webhook URLs.

## Crashed APIs

None.

## Calls

### 1. List RCS integrations (step 2: agents and status)
`GET https://test.msg91.com/api/v5/rcs/rcs-integration/`
Query: `per_page=50`

Response: **200** (trimmed: 17 agents, the 2 that matter shown; phone numbers and emails removed)
```json
{"status":"success","hasError":false,"data":[{"id":459,"project_id":"233213wdqweq4134","display_name":"iPromo_NewChange","primary_phone_number":"<phone>","primary_email_id":"<email>","rcs_use":"HELLO","webhook":null,"status":"integrated","ios_enabled":true},{"id":465,"project_id":"21211212","display_name":"Trans_testrscfirstsanity","primary_phone_number":"<phone>","primary_email_id":"<email>","rcs_use":"HELLO","webhook":null,"status":"integrated","ios_enabled":false}],"errors":null,"pageNumber":1,"itemsPerPage":50,"totalEntityCount":17,"totalPageCount":1}
```
Verdict: pass. Both agents from the bug are listed and `integrated`.

### 2. List templates named `order_update` (step 3)
`GET https://test.msg91.com/api/v5/rcs/rcs-client-panel/template/`
Query: `template_name=order_update`

Response: **200**
```json
{"status":"success","hasError":false,"data":{"template_data":[{"id":3761,"project_id":"21211212","project_name":"Trans_testrscfirstsanity","name":"order_update","namespace":"order_update","status":"approved","function_name":"text_message","microservice_type":"rcs","content":{"text":"Hi {{name}}, your order {{order_id}} has shipped.","replies_list":[]},"reason":null,"payload":{"customer_number":"<customer_number>","project_id":"21211212","function_name":"template","name":"order_update","namespace":"order_update","variables":["name","order_id"]},"vendor":"jio","created_at":"2026-12-09T06:40:01.011Z","ttl":null}],"template_count":1,"total_template_count":1,"page_size":15,"page_number":1,"total_page_count":1},"errors":null}
```
Verdict: pass. Template exists and is approved; no need to create it.

### 3. Get a sample bulk-send request for `order_update` (read-only)
`POST https://test.msg91.com/api/v5/rcs/get-template-curl/`

Request:
```json
{"microservice_type":"rcs","project_id":"21211212","function_name":"template","name":"order_update","namespace":"order_update"}
```
Response: **200**
```json
{"status":"success","hasError":false,"data":{"endpoint":"https://test.msg91.com/api/v5/rcs/send-rcs-message/bulk/","header":{"authkey":"<authkey>","Content-Type":"application/json"},"raw_data":{"customer_number_variables":[{"customer_number":["<Customer_No1>","<Customer_No2>","<Customer_No3>....so on"],"variables":["<Variable1>","<Variable2>"]}],"project_id":"21211212","function_name":"template","name":"order_update","namespace":"order_update"}},"errors":null}
```
Verdict: pass. Used to build the send bodies below.

### 4. RCS-SNT-01: send `order_update` to one number (approved)
`POST https://test.msg91.com/api/v5/rcs/send-rcs-message/bulk/`
Headers: `Authorization: Bearer <token>`, `content-type: application/json`

Request:
```json
{"project_id":"21211212","function_name":"template","name":"order_update","customer_number_variables":[{"customer_number":["<phone>"],"variables":{"name":"Rahul","order_id":"4521"}}]}
```
Response: **200**
```json
{"status":"success","hasError":false,"data":{"request_id":"<request-id-1>","message":"Your request is in process, please check delivery report for status"},"errors":null}
```
Verdict: accepted, but the delivery log shows **failed**, `Unauthorized: The request requires user authentication.` Bug reproduced.

### 5. RCS-SNT-04: bulk send `order_update` to 3 recipients in one request (approved)
`POST https://test.msg91.com/api/v5/rcs/send-rcs-message/bulk/`

Request (all three groups went to the same test phone):
```json
{"project_id":"21211212","function_name":"template","name":"order_update","customer_number_variables":[{"customer_number":["<phone>"],"variables":{"name":"Rahul","order_id":"101"}},{"customer_number":["<phone>"],"variables":{"name":"Priya","order_id":"102"}},{"customer_number":["<phone>"],"variables":{"name":"Aman","order_id":"103"}}]}
```
Response: **200**
```json
{"status":"success","hasError":false,"data":{"request_id":"<request-id-2>","message":"Your request is in process, please check delivery report for status"},"errors":null}
```
Verdict: one request accepted, all 3 messages **failed** with `Unauthorized: The request requires user authentication.` Bug reproduced.

### 6. RCS-SNR-01: plain text from `iPromo_NewChange` (approved)
`POST https://test.msg91.com/api/v5/rcs/send-rcs-message/bulk/`

Request (sent at 16:50 IST, inside the 09:00 to 21:00 promotional window):
```json
{"project_id":"233213wdqweq4134","function_name":"text_message","text":"Hello from QA, reply YES to confirm","customer_numbers":["<phone>"]}
```
Response: **200**
```json
{"status":"success","hasError":false,"data":{"request_id":"<request-id-3>","message":"Your request is in process, please check delivery report for status"},"errors":null}
```
Verdict: accepted, then **failed** with `Failed to fetch token from jio parent.` Bug reproduced.

## Other services

### 7. User: list accounts (to confirm the company)
`GET https://test.msg91.com/api/v5/panel/getAllAccounts`
Headers: `Authorization: Bearer <token>`, `accept: application/json`

Response: **200** (company ids removed)
```json
{"data":[{"id":"<company-id>","name":"whatsapptest      ","uniqueName":"msg91testwhatsapp"},{"id":"<company-id-2>","name":" ","uniqueName":""}],"status":"success","hasError":false,"errors":[]}
```
Verdict: pass. The response does not say which company is active; the Reports API accepting the msg91testwhatsapp company id confirmed it (see the Reports calls file).

## Not run

- Create template `order_update`: not needed, it already exists and is approved.
