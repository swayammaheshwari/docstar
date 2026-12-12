# Segmento: API calls, 2026-12-11 (endpoint-gap check)

Tested by Claude for Rashi through the `msg9-test` connector (MSG91 dev, `https://test.msg91.com`). Auth header `{"Authorization": "Bearer"}`, token filled in by the connector. Report: [2026-12-11-segmento-endpoint-gaps-test-report.md](2026-12-11-segmento-endpoint-gaps-test-report.md). Subscription calls (create phonebook, plan name) are in [../subscription/2026-12-11-subscription-api-calls.md](../subscription/2026-12-11-subscription-api-calls.md); token calls are in [../otp/2026-12-11-otp-tokens-api-calls.md](../otp/2026-12-11-otp-tokens-api-calls.md).

Redacted: auth key, company id, company email, phone number. Phonebook and field ids are test data and kept.

## Crashed APIs

None. Every call returned JSON.

## Calls

### 1. List phonebooks (find the default phonebook)
`GET https://test.msg91.com/api/v5/segmentoStage/api/phonebooks`
Headers: `Authorization: Bearer <token>`

Response: **200** (trimmed: 295 phonebooks, 294 left out)
```json
{"data":[{"id":864,"name":"msg91testwhatsapp","is_default_phonebook":1,"company_id":"<company-id>"}],"status":"success","hasError":false,"errors":[]}
```
Verdict: pass. Default phonebook is 864. Still not paged (295 in one response).

### 2. Get plan features of phonebook 864 (item 8: plan name)
`GET https://test.msg91.com/api/v5/segmentoStage/api/v1/phonebooks/864/getSubscriptionDetails`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
{"data":{"features":["automations","import_contacts","export_contacts","campaigns","segmentation","user_activity","contact_directory","10"],"subscription":true},"status":"success","hasError":false,"errors":[],"response-time":33.06}
```
Verdict: pass, with two problems: no plan name in the response (use Subscription `companyPlans` for that), and a stray `"10"` in `features`, which is not a feature key.

### 3. List fields of phonebook 864
`GET https://test.msg91.com/api/v5/segmentoStage/api/phonebooks/864/fields`
Headers: `Authorization: Bearer <token>`

Response: **200** (trimmed: 151 fields, 149 left out)
```json
{"data":[{"id":11119,"name":"Anonymous","short_name":"_anon","field_type_id":4,"is_custom_field":0,"is_secured":1,"is_visible":1},{"id":7994,"name":"Contact_id","short_name":"c_id","field_type_id":1,"is_custom_field":0,"is_secured":0,"is_visible":1}],"status":"success","hasError":false,"errors":[]}
```
Verdict: pass. Each field carries `is_secured` and `is_visible`.

### 4. List fields of the new phonebook 3983 (after it was created through Subscription)
`GET https://test.msg91.com/api/v5/segmentoStage/api/phonebooks/3983/fields`
Headers: `Authorization: Bearer <token>`

Response: **200** (trimmed: 12 default fields, 10 left out)
```json
{"data":[{"id":54722,"name":"Contact_id","short_name":"c_id","is_custom_field":0,"is_secured":0,"is_visible":1},{"id":54723,"name":"Name","short_name":"n","is_custom_field":0,"is_secured":0,"is_visible":1}],"status":"success","hasError":false,"errors":[]}
```
Verdict: pass. The Name field (54723) was used for the masking and visibility tests.

### 5. Edit phonebook: rename 3983 (item 2)
`PATCH https://test.msg91.com/api/v5/segmentoStage/api/phonebooks/3983`
Headers: `Authorization: Bearer <token>`, `content-type: application/json`

Request:
```json
{ "name": "Testing Hedwig L2" }
```
Response: **200**
```json
{"data":{"message":"Phonebook Updated Successfully.","phonebook":{"id":3983,"company_id":"<company-id>","name":"Testing Hedwig L2","collection_name":"pb_<company-id>_3983","deleted_at":null,"created_at":"2026-12-11T05:33:17.000000Z","updated_at":"2026-12-11T05:33:42.000000Z","meta":{"anonymous_expiry":7,"known_expiry":null},"is_default_phonebook":0,"cdp_configuration":null,"parent_id":null,"permanently_deleted_on":null,"company":{"id":"<company-id>","client_id":2,"name":"<company-name>","ref_id":"<company-id>","email":"<email>","authkey":"<authkey: secret value present, not copied>","meta":{"id":"<company-id>","email":"<email>","mobno":"<phone>","region":"IN","username":"<company-name>"},"created_at":"2023-06-13T07:34:12.000000Z","updated_at":"2023-06-13T12:22:21.000000Z"}}},"status":"success","hasError":false,"errors":[],"response-time":63.33}
```
Verdict: pass for the rename. **Security bug:** the response includes the company object with the account's `authkey` in plain text, plus the company email and mobile number. A rename response should not return any of these.

### 6. Column masking: secure the Name column of 3983 (item 4)
`PATCH https://test.msg91.com/api/v5/segmentoStage/api/phonebooks/3983/fields/54723`
Headers: `Authorization: Bearer <token>`, `content-type: application/json`

Request:
```json
{ "is_secured": true }
```
Response: **200**
```json
{"status":"fail","hasError":true,"errors":["Validation Error: You do not have permission to alter secure field."]}
```
Verdict: blocked. The endpoint exists, but this sign-in lacks the Secure Data Add/Update permission (as the docs say). The refusal comes back as HTTP 200 instead of 403. Not retried, because the request itself is correct.

### 7. Column visibility: hide the Name column of 3983 (item 5)
`PATCH https://test.msg91.com/api/v5/segmentoStage/api/phonebooks/3983/fields/54723`
Headers: `Authorization: Bearer <token>`, `content-type: application/json`

Request:
```json
{ "is_visible": false }
```
Response: **200** (trimmed: the `operators` list of 9 items left out)
```json
{"data":{"message":"Column updated successfully.","field":{"id":54723,"phonebook_id":3983,"field_type_id":1,"name":"Name","short_name":"n","seq":2,"is_custom_field":0,"is_visible":false,"column_size":null,"alignment":"left","is_ui_deletable":1,"is_secured":0,"is_contact_directory_field":false,"type":{"id":1,"name":"Text","actual_type":"string"}}},"status":"success","hasError":false,"errors":[],"response-time":68.35}
```
Verdict: pass. With a user token this is saved as the caller's own column setting (per the docs), not changed for everyone.

## Not run

- **Import contacts from CSV** (`POST /api/v5/segmentoStage/api/phonebooks/{phonebook}/contacts/import`, item 3): documented, but it takes `multipart/form-data` with a file. The connector's call tool only sends a JSON body, so it cannot be called through the MCP. Nearest JSON route: Save contacts in bulk (up to 1000 per call).

## Re-check at 11:15 IST: plan name on Segmento's own phonebook endpoints

### 8. Get plan features of phonebook 864 (again)
`GET https://test.msg91.com/api/v5/segmentoStage/api/v1/phonebooks/864/getSubscriptionDetails`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
{"data":{"features":["automations","import_contacts","export_contacts","campaigns","segmentation","user_activity","contact_directory","10"],"subscription":true},"status":"success","hasError":false,"errors":[],"response-time":26.17}
```
Verdict: confirmed, no plan name. Stray `"10"` still in `features`.

### 9. Get a phonebook (legacy `/api`), 864
`GET https://test.msg91.com/api/v5/segmentoStage/api/phonebooks/864`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
{"data":{"id":864,"company_id":"<company-id>","name":"msg91testwhatsapp","collection_name":"pb_<company-id>_864","deleted_at":null,"created_at":"2023-06-13T07:34:12.000000Z","updated_at":"2026-11-25T11:17:30.000000Z","meta":{"known_expiry":5,"anonymous_expiry":"6"},"is_default_phonebook":1,"cdp_configuration":{"cdpEnabled":true},"parent_id":null,"is_contact_exists":true,"permanently_deleted_on":null},"status":"success","hasError":false,"errors":[],"response-time":32.95}
```
Verdict: confirmed, no plan or subscription field at all. Segmento has no endpoint that returns a phonebook's plan name; it comes from Subscription (see the Subscription calls file, calls 6 and 7).
