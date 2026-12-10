# Segmento: canvas re-check (10 Dec)

Done by Claude for Rashi through the msg9-test connector, base `https://test.msg91.com/api/v5/segmentoStage/api`. Every call sent `Authorization: Bearer <token>` (filled in by the connector). Read-only: nothing was created, changed, deleted or sent (the Filter contacts call is a POST that only reads). Redacted: emails, company ids, object ids, phonebook ids other than the default.

## Crashed APIs

None.

## Status of the Segmento lines on the Slack canvas

| Line | Status |
|---|---|
| 1. HTTP 200 for errors | MSG91 (still: not found = 200 `hasError: true`). Fixed for the AI: quickstart section 3 |
| 2. Wrong path in docs | Fixed (docs use `segmentoStage`) |
| 3. Missing routes (list phonebooks; create phonebook, field, export) | List phonebooks: fixed. Create phonebook / field / start export: MSG91 (no API; quickstart section 8 says use the panel) |
| 4. Whole-dataset pulls (SCON-10) | Fixed for the AI (quickstart sections 2, 4, 5); not yet tried in a fresh chat |
| 5. Mixed auth guidance | Fixed (quickstart: Bearer only) |
| 6. Panel-only features | Events, launches, automations, AI time frame, launch lists, permanent delete: fixed in docs. Segment pin: now in the API (Update a segment, `is_pin`), so quickstart section 8 is out of date |
| Data accuracy: 29 of 50 counts (PBF-09) | MSG91 (still: page 1 of 25 shows 17, total 50). Fixed for the AI: quickstart section 5 |
| Data accuracy: `isObjectId` read (CRD-02) | MSG91: `isObjectId=true` gives "The is object id field must be true or false."; `isObjectId=1` works. Docs say `true` |
| Data accuracy: "+" dropped, "JST" label | Not checkable (phone and dates masked for our token) |
| Restore is by whole day | By design. Fixed for the AI: quickstart section 6 warns first |
| Restore log lag (DIR-04) | Not reproduced: deleted-contacts log answered in 2.2 s |
| LLM corrected itself | Not a bug |
| Batch 5 #8: DELETE segment "unauthorized" | Likely fixed: a delete on a missing segment answers "Segment Not Found", not "unauthorized" (no real segment archived; the default phonebook is at the 50-segment limit) |
| Batch 5 #8: event type lookup "unauthorized" | Fixed: works. New MSG91 bug: `itemsPerPage` breaks it ("invalid argument to $limit") |
| Batch 5 #8: errors as HTTP 200 | MSG91 (same as line 1) |
| Batch 5 #2: Segmento DEL-01 deleted without asking | Fixed for the AI: quickstart section 6; not yet tried in a fresh chat |

New (MSG91): in Filter contacts and Get a contact, `Email` is masked but `Contact_id` holds the same email unmasked; `Createdat` / `Updatedat` are masked as secure data.

## Calls

### 1. Quickstart page (live)
`GET https://msg91-quickstart.docstar.io/segmento.md` → **200**, 10 sections, last updated 10 Dec 05:28 UTC. Verdict: live.

### 2. List phonebooks
`GET /phonebooks` → **200**, 292 phonebooks in one response (106 KB), no paging fields. Default phonebook `msg91testwhatsapp`. Verdict: still not paged (MSG91; quickstart covers it).

### 3. Contact counts per segment
`GET /v1/phonebooks/<phonebook>/analytics` → **200**: `contactsCount` 97, 17 segments on page 1 (`itemsPerPage` 25), `totalEntityCount` 50, one AI segment `contactsCount: null`. Verdict: PBF-09 still present.

### 4. Get a contact that does not exist
`GET /v1/phonebooks/<phonebook>/contacts/does-not-exist-qa-10dec` → **200** `{"errors":"Contact not Found.","hasError":true,"status":"fail"}`. Verdict: error as 200 (MSG91).

### 5. Event types, wrong path
`GET /v1/phonebooks/<phonebook>/eventTypes` → **200** `{"errors":"Route not found","hasError":true}`. My path was wrong; the docs give `/v1/eventTypes/{pb}`.

### 6. Deleted-contacts log
`GET /v1/phonebooks/<phonebook>/deletedContacts` → **200** in 2.2 s: 7 days, e.g. 10 Dec 92, 9 Dec 47, 7 Dec 142 contacts. Verdict: DIR-04 not reproduced.

### 7. Filter contacts, 2 per page
`POST /v1/phonebooks/<phonebook>/contacts/filters` body `{"pageNo":1,"itemsPerPage":2}` → **200**, 2 of 97. `Contact_id` = `<email>` (unmasked), `Email` = `ma********om`, `Createdat` = `20********07`. Verdict: paging works; masking inconsistent.

### 8. Get a contact by objectId, `isObjectId=true`
`GET /v1/phonebooks/<phonebook>/contacts/<object-id>?isObjectId=true` → **200** `{"status":"fail","hasError":true,"errors":["The is object id field must be true or false."]}`. Verdict: CRD-02 still present.

### 9. Event types, documented path with paging
`GET /v1/eventTypes/<phonebook>?itemsPerPage=3` → **200** `{"errors":"invalid argument to $limit stage: Expected a number in: $limit: \"3\"","hasError":true}`. Verdict: paging param breaks the call (MSG91).

### 10. Get a contact by objectId, `isObjectId=1`
Same as call 8 with `isObjectId=1` → **200**, the contact. Verdict: works with `1`.

### 11. Plan features, guessed path
`GET /v1/phonebooks/<phonebook>/plan-features` → **200** `{"errors":"Route not found"}`. My guess; not used.

### 12. Event types, no paging
`GET /v1/eventTypes/<phonebook>` → **200**, 3 event types (`Activity`, `domain-time-tracking`, `update-order-fulfillment-shopify`) with their properties. Verdict: lookup works (no "unauthorized").

### 13. Docs read
Segmento collection `llms.txt` and the Contacts, Segments, Phonebooks and fields, User events listings; "List event types of a phonebook" and "Archive a segment" endpoint pages. "Update a segment" says it changes "name, filters, pin or view".

## Not run

- DELETE segment (Batch 5 #8): archives a real segment.
- Fresh-chat prompts for paging, counts, restore warning and "create a phonebook": for Rashi.

## Follow-up: DELETE segment (Batch 5 #8), with Rashi's yes

### 14. Create a throwaway segment in the default phonebook
`POST /v1/phonebooks/<phonebook>/segments`
```json
{"name":"qa-delete-test-10dec","query":{"condition":"and","rules":[{"field":"Name","operator":"is null"}]}}
```
Response: **200** `{"status":"fail","hasError":true,"errors":["You can only create 50 segments per phonebook."]}`. Verdict: nothing created (the phonebook is at the 50-segment limit).

### 15. Archive a segment that does not exist
`DELETE /v1/phonebooks/<phonebook>/segments/999999999`

Response: **200** `{"errors":"Segment Not Found","hasError":true,"status":"fail"}`. Verdict: the call gets past the permission check and reaches the segment lookup; no "unauthorized". Archiving a real segment was not tried.
