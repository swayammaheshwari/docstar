# Segmento: archived segments (12 Dec)

Checked by Claude for Rashi through the msg9-test connector, base `https://test.msg91.com/api/v5/segmentoStage/api`. Read-only. Every call sent `Authorization: Bearer <token>`.

## Crashed APIs

None.

## Result

| Task | Endpoint | Status |
|---|---|---|
| List archived segments | **List segments** `GET /v1/phonebooks/{pb}/segments?onlyTrashed=true` (or `withTrashed=true` for live + archived) | Works: 87 archived segments in the default phonebook, each with `deleted_at` and `permanently_deleted_on` |
| Archive a segment | **Archive a segment** `DELETE /v1/phonebooks/{pb}/segments/{segment}` | Documented; kept 90 days, automations archived with it (delete re-checked on 10 Dec) |
| Restore a segment | **Restore a segment (legacy)** `PATCH /api/phonebooks/{pb}/segments/{segment}/restore` | Documented, not run (it changes data). Fails with "Limit reached: Max 50 active segments allowed." when the phonebook has 50 live segments; the default phonebook has 50 |
| Get one archived segment | **Get a segment** returns live segments only | No endpoint for one archived segment; use the list with `onlyTrashed` and `search` |

Possible MSG91 bug: segment "time track" was archived on 5 Sep 2026 with `permanently_deleted_on` 2026-12-04, and still shows in the archived list on 12 Dec. Either the 90-day purge did not run, or the date is not the real purge date.

## Calls

1. `GET /v1/phonebooks/<default>/segments?onlyTrashed=true&itemsPerPage=5&include_fields=name,deleted_at,permanently_deleted_on,updated_at` → **200**, 5 of 87 (`totalEntityCount` 87). Newest: `pathOperator_testing` archived 17 Nov, purge 2027-02-15. Oldest on page: `time track` archived 5 Sep, purge 2026-12-04. `query` comes back `null` for archived segments.
2. Same with `onlyTrashed=1` → **200**, same 87.
3. Docs read: Segments module listing, "List segments", "Restore a segment (legacy `/api`)".

## Follow-up: archive a real segment (with Rashi's yes)

4. `DELETE /v1/phonebooks/<default>/segments/6722` (`pathOperator_testing_2`: 0 contacts, 0 automations, never used) → **200** `{"errors":"This action is unauthorized.","hasError":true,"status":"fail"}`.
5. `GET /v1/phonebooks/<default>/segments?search=pathOperator_testing_2&withTrashed=true` → **200**, the segment is still live (`deleted_at: null`). Nothing changed.

Result: **Batch 5 #8 "DELETE segment returns unauthorized" is still open (MSG91).** The 10 Dec "likely fixed" was wrong: a delete on a missing id returns "Segment Not Found" because the segment is looked up before the permission check. The signed-in user lacks the **Segment delete/restore** permission, or the permission check is broken; MSG91 to say which. Restore could not be tested either (same permission).

## Follow-up: Rashi's permissions (read-only)

6. `GET /api/v5/panel/getUserSettings` → **200**: the connector is signed in as Rashi (`rashi@...`).
7. `POST /api/v5/access/getUsersList` `{"pageNo":1,"itemsPerPage":10,"search":"rashi"}` (list only) → **200**: role **Admin** (`ruleId` 2), enabled, active.
8. `POST /api/v5/access/getRuleById` `{"ruleId":2}` (read only) → **200**. Segmento permission levels in the Admin role: Phonebook 2, Contacts 3, **Segment 3**, Automation 3, Column 2, **SecureData 0**. For comparison: Campaign 4, Oneapi 4 (archiving OneAPI flows worked with this role).

Reading: the levels are not documented. Campaign and OneAPI at 4 allow archive; Segment at 3 does not, which fits "This action is unauthorized." on archive. SecureData 0 explains why `Email`, `Createdat` and `Updatedat` come back masked. To be confirmed by MSG91 (what each level means) and by raising Segment to 4 for a re-test.
