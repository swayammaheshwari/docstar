# SMS dashboard: new endpoints, read-only test (11 Dec 2026)

Tested the 12 GET endpoints among the 25 added to the `msg91 sms dashboard` collection today, through the msg91 dev MCP (`call_any_read_api_of_msg91_dev`), signed-in user's token, `Authorization: Bearer <token>`. Base `https://test.msg91.com`.

## Crashed APIs
- `GET /api/v5/virtual-number/callbackurl` : HTTP 200 with an empty body (also with `longcode`).
- `GET /api/v5/virtual-number/replymessage` : HTTP 200 with an empty body (also with `longcode`).
- `GET /api/v5/virtual-number/email` : HTTP 200 with an empty body (also with `longcode`).

## Calls

### 1. getSenderIds
`GET /api/v5/panel/getSenderIds`
Response 200: `{ "data": ["12121", "1222565756", ... ], "status": "success", "hasError": false, "errors": [] }` (about 170 sender IDs, only the first two shown).
Verdict: pass.

### 2. getUserClient
`GET /api/v5/reseller/getUserClient`
Response: connector error "refused the request as unauthorized (401)". The user is signed in. The account probably is not a reseller.
Verdict: fail (401). Not known whether the API or the connector returned it.

### 3. getUserInfo
`GET /api/v5/reseller/getUserInfo`
Response: same 401 as call 2.
Verdict: fail (401).

### 4. getAllUserSenderWiseConsumption
`GET /api/v5/reseller/getAllUserSenderWiseConsumption`
Response: same 401 as call 2.
Verdict: fail (401).

### 5. phonebookGroup
`GET /api/v5/phonebook/group`
Response 200 (`content-type: text/html`, body is a JSON string): `{"data":{"msg_type":"error","msg":"No group."},"status":"success","hasError":true,"errors":[]}`
Verdict: pass for an account with no groups, but `status` says success while `hasError` is true, and the content type is `text/html`.

### 6. getContactMoreFields
`GET /api/v5/phonebook/getContactMoreFields`
Response 200 (`text/html`): `{"data":{"contactMoreFields":null,"allMoreFields":[]},"status":"success","hasError":true,"errors":[]}`
Verdict: mismatch: success data with `hasError: true`.

### 7. phonebookContact (no group)
`GET /api/v5/phonebook/contact` (no `group`)
Response 200 (`text/html`): `{"data":[],"status":"error","hasError":true,"errors":["Please select at least one group."]}`
Verdict: pass (the `group` query is required). The test account has no groups, so a call with a real group was not possible.

### 8. keyword
`GET /api/v5/virtual-number/keyword`
Response 200 (`text/html`): `{"data":{"data":[{"key_id":..., "longcode":"<longcode>", "keyword":"qwdsadasd", ...}], "headers":[...], "metadata":{"total":"1"}},"status":"success","hasError":true,"errors":[]}` (1 row).
Verdict: works, but `hasError: true` on a successful list. Row also holds `user_pid` (internal id, not copied).

### 9. longcode
`GET /api/v5/virtual-number/longcode`
Response 200 (`text/html`): `{"data":["<longcode>","<longcode>"],"status":"success","hasError":true,"errors":[]}`
Verdict: works, `hasError: true` on success.

### 10. callbackUrl **CRASHED**
`GET /api/v5/virtual-number/callbackurl`, then again with query `longcode=<longcode>`
Response: HTTP 200, `content-type: text/html`, empty body, both times.
Verdict: crashed (empty body). The docs list no parameters, so the right ones are unknown.

### 11. replyMessage **CRASHED**
`GET /api/v5/virtual-number/replymessage`, then with `longcode=<longcode>`
Response: HTTP 200, empty body, both times.
Verdict: crashed (empty body).

### 12. email **CRASHED**
`GET /api/v5/virtual-number/email`, then with `longcode=<longcode>`
Response: HTTP 200, empty body, both times.
Verdict: crashed (empty body).

### 13. getInbox
`GET /api/v5/virtual-number/getInbox`
Response 200 (`text/html`): `{"data":{"data":[],"headers":[{"key":"keyword",...},{"key":"from",...},{"key":"message",...},{"key":"receive_time",...}]},"status":"success","hasError":true,"errors":[]}`
Verdict: works (empty inbox), `hasError: true` on success.

## Write call (confirmed by the user before sending)

### 14. addClientByReseller **401**
`POST https://test.msg91.com/api/v5/reseller/addClientByReseller`
Headers: `Authorization: Bearer <token>`, `content-type: application/json`

Request (body taken from the dashboard's "Add client" form, `clients.component.ts`; user's own number, placeholder email, `is_mail: "0"`):
```json
{ "sub_acc_flag": "", "user_full_name": "DocStar Test Client", "user_name": "docstar_test_client", "user_country_code": "91", "user_mobile_number": "<phone>", "user_email": "<email>", "user_company_name": "DocStar Test", "user_unique_name": "docstar_test_client", "user_industry": "IT", "personel": "organization", "new_signup": "0", "is_mail": "0" }
```
Response: connector error "refused the request as unauthorized (401)". No account was created.
Verdict: fail (401), same as the reseller GETs: this account is not a reseller or lacks permission.

## Block-number calls (SMS-BLK-02, confirmed by the user before sending)

`POST https://test.msg91.com/api/v5/sms/addBlockedNumbers`, headers `Authorization: Bearer <token>`, `content-type: application/json`. Body field names taken from the dashboard code (`IAddBlacklistNumbersRequest`).

### 15. Body `{countryCode, mobileNums}`
Request: `{ "countryCode": 91, "mobileNums": "<phone>" }`
Response 200: `{"data":[],"status":"error","hasError":true,"errors":"Reason Missing or length should be less than 50"}`
Verdict: field names accepted (no more "Mobile Numbers Missing"); `reason` is required. Nothing blocked.

### 16. Body plus `reason`
Request: `{ "countryCode": 91, "mobileNums": "<phone>", "reason": "docstar api test" }`
Response 200: `{"data":[],"status":"error","hasError":true,"errors":"Type Missing/Invalid"}`
Verdict: `type` is required too; its allowed values are not in the dashboard code or the docs. Nothing blocked. Delete (`deleteBlockedNumbers`) was not run because nothing was blocked.

### 17. Block on the panel route (works)
`POST https://test.msg91.com/api/v5/panel/addBlockedNumbers`
Request: `{ "countryCode": 91, "mobileNums": "<phone>" }`
Response 200: `{"data":{"msg":"Numbers blocked successfully"},"status":"success","hasError":false,"errors":[]}`
Verdict: pass. Same body as the dashboard; no `reason` or `type` needed.

### 18. List blocked numbers (panel route)
`POST https://test.msg91.com/api/v5/panel/getBlockedNumbers`, request `{ "page": 1, "limit": 10 }`
Response 200: `{"data":{"blocked_numbers":["<phone>", ... 10 items],"count":10,"total_count":"24","page":1,"last_page":3},"status":"success","hasError":false,"errors":[]}`
Verdict: pass. Total 24 after the block.

### 19. Unblock on the panel route (works)
`POST https://test.msg91.com/api/v5/panel/deleteBlockedNumbers`
Request: `{ "deleteAll": 0, "mobileNums": "<phone>" }`
Response 200: `{"data":{"msg":"Number Removed Successfully"},"status":"success","hasError":false,"errors":[]}`
Verdict: pass.

### 20. List again (check)
Same as 18 with `limit: 1`: `total_count` is "23". The number is removed.
Verdict: pass. Block and unblock work end to end on the `/api/v5/panel/` routes; the `/api/v5/sms/` routes are the ones that fail (SMS-BLK-02 and SMS-BLK-04).

### 21. Reproduce SMS-BLK-02 and SMS-BLK-04 on the old `/api/v5/sms/` routes
`POST https://test.msg91.com/api/v5/sms/addBlockedNumbers`
- Request `{ "mobile": "<phone>" }`: 200, `{"data":[],"status":"error","hasError":true,"errors":"Mobile Numbers Missing"}`. Verdict: reproduced.
- Request `{ "mobiles": "<phone>" }`: same answer. Verdict: reproduced.

`POST https://test.msg91.com/api/v5/sms/deleteBlockedNumbers`, request `{ "deleteAll": 0, "mobileNums": "<phone>" }`: 404, `{"type":"error","msg":"Route Missing"}`. Verdict: reproduced.
Nothing was blocked by these calls.

## Not run
The other 12 POST endpoints: addClientByReseller, updateUserAccountStatus, enableDisableDoubleDecode, enableDisableIP, insertIp, addBalanceToClient, resellerMobileNoChange, changeDemoStatus, updateUserRole, changeUserPassword, updatePricing, editUserProfile. Reasons: they all act on an existing client `userId` (this account has no clients), they change reseller accounts (balance, password, pricing, status, mobile number, IP security), the collection has no request bodies for them yet (they were added without), and the three reseller GETs above already answer 401. Waiting for the user's yes and a body for each.

## Findings
- Reseller endpoints answer 401 for this account.
- Several virtual-number and phonebook GETs return `hasError: true` with `status: success` and a `text/html` content type.
- callbackurl, replymessage and email return an empty 200.

## Re-run on 12 Dec 2026 (SMS-BLK-02 and SMS-BLK-04 on the panel routes)

### 22. Block (panel route)
`POST https://test.msg91.com/api/v5/panel/addBlockedNumbers`, request `{ "countryCode": 91, "mobileNums": "<phone>" }`
Response 200: `{"data":{"msg":"Numbers blocked successfully"},"status":"success","hasError":false,"errors":[]}`
Verdict: pass.

### 23. List with GET (wrong method)
`GET https://test.msg91.com/api/v5/panel/getBlockedNumbers` returns 200 with `status: error`, `errors: ["Invalid Request"]`. The list is a POST route (call 18). Docs should say POST.
Verdict: gap, not a crash.

### 24. List after block
`POST .../getBlockedNumbers` with `{ "page": 1, "limit": 50 }`: `total_count` "25", the number is in the list.
Verdict: pass.

### 25. Unblock
`POST .../deleteBlockedNumbers`, request `{ "deleteAll": 0, "mobileNums": "<phone>" }`. Response 200: "Number Removed Successfully".
Verdict: pass.

### 26. List after unblock
Same as call 24: `total_count` "24", the number is gone. The total was 23 on 11 Dec and 24 before this block, so one other number was added to the account in between (not by this test).
Verdict: pass. Block, list and unblock still work end to end on the panel routes.
