# Segmento API calls: 9 Dec 2026

Calls made for the [Segmento bug check](2026-12-09-segmento-bug-check.md), in order. Base `https://test.msg91.com`, through the `msg9-test` connector, header `Authorization: Bearer <token>`. All read-only. Redacted: company id, contact ids, emails and phone numbers. `<phonebook>` is the account's default phonebook.

### 1. List phonebooks (happy path, size)
`GET /api/v5/segmentoStage/api/phonebooks`

Response: **200**
```json
{ "data": [
  { "id": "<phonebook>", "company_id": "<company>", "name": "msg91testwhatsapp", "collection_name": "pb_<company>_<phonebook>",
    "deleted_at": null, "is_default_phonebook": 1, "cdp_configuration": { "cdpEnabled": true }, "parent_id": null },
  "... 291 more phonebooks left out"
], "errors": [], "hasError": false, "status": "success" }
```
Verdict: pass, matches docs. The list is not paged: 292 phonebooks, about 106 KB in one response.

### 2. Docs check (not an API call)
Read the Segmento docs index and the Contacts, Phonebooks and fields module pages, plus the List phonebooks, Get contact counts per segment, Get a contact and Filter contacts endpoint pages. All use `/api/v5/segmentoStage/api/...` and say errors come back as HTTP 200 with `hasError`.

### 3. Get a contact that does not exist (bad input)
`GET /api/v5/segmentoStage/api/v1/phonebooks/<phonebook>/contacts/does-not-exist-qa-9dec`

Response: **200**
```json
{ "errors": "Contact not Found.", "hasError": true, "status": "fail" }
```
Verdict: matches docs, but a not-found returning HTTP 200 is the MSG91 bug (a 404 is expected).

### 4. Get contact counts per segment (PBF-09)
`GET /api/v5/segmentoStage/api/v1/phonebooks/<phonebook>/analytics?pageNo=1&itemsPerPage=50`

Response: **200**
```json
{ "data": [ {
    "phonebookName": "msg91testwhatsapp", "contactsCount": 170,
    "segments": [
      { "id": "<segment>", "name": "pathOperator_testing_2", "contactsCount": 0 },
      { "id": "<segment>", "name": "chandan_ai", "contactsCount": null },
      "... 27 more segments left out (29 in total, 9 with contactsCount null)"
    ],
    "itemsPerPage": 50, "pageNo": 1, "totalPage": 1, "totalEntityCount": 50 } ],
  "status": "success", "hasError": false, "errors": [] }
```
Verdict: docs now explain it; backend still returns 29 of 50 and does not name the 21 skipped segments.

### 5. Filter contacts, first page with count (paging)
`POST /api/v5/segmentoStage/api/v1/phonebooks/<phonebook>/contacts/filters`

Request:
```json
{ "pageNo": 1, "itemsPerPage": 5, "get_count": true }
```
Response: **200**
```json
{ "data": { "data": [
    { "id": "<objectId>", "fields": { "Contact_id": "<phone>", "Name": "Test User", "Email": "<masked email>",
      "Anonymous": "******", "Createdat": "20********09", "Updatedat": "20********47", "Phonenumber": "91********02" } },
    "... 4 more contacts left out"
  ],
  "itemsPerPage": 5, "pageNumber": 1, "totalEntityCount": 170, "totalPageCount": 34, "total_count": 170 },
  "status": "success", "hasError": false, "errors": [] }
```
Verdict: paging works (pass). `Createdat` and `Updatedat` come back masked like secure fields (new MSG91 bug). `Contact_id` keeps the leading "+", but `Phonenumber` is masked so the "+" bug can't be checked with this token.

## Not run
- Restore contacts deleted on a day, Delete contacts: change data.
- Launches, triggers, Send user events: send messages or change data.
- Deleted-contacts log (DIR-04) and the `isObjectId` read (CRD-02): left for the next run.
