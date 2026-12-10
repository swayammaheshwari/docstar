# Numbers: read API calls, 10 Dec 2026

Environment: dev (`https://test.msg91.com`), signed-in user token (not copied). Docs: https://app.docstar.io/p/llms.txt?collectionId=6WdEzKH_x2Bx. Redacted: JWT values, client names (`<name>`), long codes (`<longcode>`), header values. No write calls were run. Report: [2026-12-10-numbers-read-test.md](2026-12-10-numbers-read-test.md).

## Crashed APIs

None. No 5xx, empty body or timeout. (Two 404s are documented behaviour.)

Also not a crash but worth a line: the published quickstart page `https://msg91-quickstart.docstar.io/numbers.md` returns front matter with an empty body.

## Calls

### 1. List integrated numbers, paged (happy path)
`GET /api/v5/numbers/integration/?get_all_integration=false&page_size=25&page_number=1`
Headers: `Authorization: Bearer <token>`

Response 200 (first of 25 rows shown, 24 left out):
```json
{"success":true,"message":"integration details","data":{"data":[
 {"id":1199,"client_name":"<name>","longcode_number":"<longcode>","service_selected":"SMS",
  "balance_exhausted_timestamp":"<jwt>",
  "callbacks":[{"callback_id":247,"keyword":null,"webhook":"https://example.com/qa-hook","header":null},
               {"callback_id":249,"keyword":"HELP","webhook":"https://example.com/qa-hook","header":null}],
  "subscription_status":null,"reverse_otp_enabled":false,"inbound_setting":"HELLO,CALLBACK"}],
 "page_count":25,"total_integration_count":136}}
```
Verdict: **mismatch with docs.** `page_count` is 25, the page size, not the number of pages (136 / 25 = 6 pages). `subscription_status` is `null` on some rows (docs say boolean). `keyword` is `null` on a default callback.

### 2. List integrated numbers, header values (same list)
Row for integration 1187 (callback 242):
```json
{"callback_id":242,"keyword":"<keyword>","webhook":"https://test.msg91.com/hello-new/m/l/numbers/integrations","header":{"<name>":"header value present (not copied)"}}
```
Verdict: **fail.** Callback header values come back in clear text (confirms the 9 Dec QA finding). Docs type `header` as a string, the API returns an object.

### 3. List integrated numbers, search by digits
`GET /api/v5/numbers/integration/?get_all_integration=false&page_size=10&page_number=1&longcode_number=9876`

Response 200: 10 rows (all contain the digits), `"page_count":10,"total_integration_count":136`.
Verdict: **mismatch.** `total_integration_count` is the unfiltered total (136), not the number of matches. This is the "search total mismatch" from QA, reproduced.

### 4. List integrated numbers, page past the end, service filter
`GET /api/v5/numbers/integration/?get_all_integration=false&page_size=2&page_number=70&service_selected=VOICE`

Response 200: `{"data":[],"page_count":2,"total_integration_count":136}`
Verdict: pass for an empty page (no error), but the total is again 136 although the filter is VOICE only. `page_count` is 2 = the page size again.

### 5. List integrated numbers, filter plus sort
`GET /api/v5/numbers/integration/?get_all_integration=false&page_size=2&page_number=1&service_selected=VOICE&order_by=longcode_number&order_type=asc`

Response 200: 2 VOICE rows, ordered `<longcode>` ("1111111111111") then `<longcode>` ("2019203918"): a text sort, not numeric. `total_integration_count` 136.
Verdict: pass (filter and sort work); note the sort is text order.

### 6. List integrated numbers, filter by name and service
`GET /api/v5/numbers/integration/?client_name=<name>&service_selected=BOTH`

Response 200: 2 rows. Both have the **same long code** `<longcode>` with service BOTH (integrations 1187 and 1173).
Verdict: **mismatch with docs**: "a number can have only one integration per service", yet one number is integrated twice for BOTH.

### 7. List available long codes, paged
`GET /api/v5/numbers/client/available-longcode/?page_size=5&page_number=1`

Response 200:
```json
{"success":true,"message":"List of Longcode Numbers","data":{"service_available":["VOICE","SMS","BOTH"],"inbound_setting":["CALLBACK","HELLO"],"available_longcode":[],"total_longcode_count":68}}
```
Verdict: **fail.** The list is empty although the total says 68.

### 8. List available long codes, no params
`GET /api/v5/numbers/client/available-longcode/`

Response 200: 12 numbers (first 2 of 12 shown, 10 left out), `"total_longcode_count":68`:
```json
{"longcode_number":"<longcode>","service_selected":"VOICE","public":true,"is_text_enabled":false,"is_international":false,"is_toll_free":false,"server_id":7,"is_didww":false}
```
One row has `public`, `is_text_enabled`, `is_toll_free` and `server_id` all `null`.
Verdict: **mismatch.** 12 rows against a total of 68, and paging (call 7) returns nothing, so numbers 13 to 68 cannot be reached.

### 9. List available long codes, filtered
`GET /api/v5/numbers/client/available-longcode/?longcode_number=98&service_selected=SMS`

Response 200: `{"available_longcode":[],"total_longcode_count":0}`
Verdict: pass (no match is a valid empty result).

### 10. Dial plan pricing, no params
`GET /api/v5/numbers/client-panel-dialplan/`

Response 404:
```json
{"data":null,"errors":"invalid query params, please give either subscription id or dialplan id","hasError":true,"status":"fail"}
```
Verdict: pass (documented 404). Note the error envelope (`errors`, `hasError`, `status`) differs from the success envelope (`success`, `message`).

### 11. Dial plan pricing, dial_plan_id 1, 2 and 3
`GET /api/v5/numbers/client-panel-dialplan/?dial_plan_id=<1|2|3>`

Response 404 each time: `{"data":null,"errors":"dial plan not found","hasError":true,"status":"fail"}`
Verdict: pass for the error; the happy path is **not verified** because no valid plan id was found.

### 12. Dial plan pricing, unknown subscription
`GET /api/v5/numbers/client-panel-dialplan/?subscription_id=<unknown>`

Response 404: `{"data":null,"errors":"no dial plan found for given subscription id","hasError":true,"status":"fail"}`
Verdict: pass.

## Not run (need a yes from Swayam)

- `POST` Integrate a number: creates an integration on a long code.
- `PUT` Update an integration: changes name, inbound setting, keyword callbacks (covers NUM-UPD-13, NUM-LLM-03 and the rename/empty-callbacks finding).
- `DELETE` Delete callbacks: removes callbacks (covers NUM-DEL-01).
