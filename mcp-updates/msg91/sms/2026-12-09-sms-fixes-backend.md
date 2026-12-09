# SMS fixes that need backend changes (9 Dec 2026)

Scope: SMS service logic and data, not the HTTP contract: timestamps, delivery reports, statuses and counts, template state, and new features. Owner: the SMS backend team. Index: [2026-12-09-sms-bugs-index.md](2026-12-09-sms-bugs-index.md). Evidence: [API calls](2026-12-09-sms-dashboard-api-calls.md). Contract and docs work is in [2026-12-09-sms-fixes-api-changes.md](2026-12-09-sms-fixes-api-changes.md).

The causes are likely causes inferred from the API output. I could not read the backend code, so a developer must confirm each one before changing anything.

## SMS-B09 (P2): HTTP 500 on two endpoints
- **What happens:** `GET /api/v5/sms/getDltAiTemplates` and `GET /api/v5/panel/getReassignClients` return HTTP 500 with an empty body. Both also failed on 7 Dec, so it is not random (calls 1 and 2).
- **Likely cause:** an unhandled exception. `getDltAiTemplates` may need DLT AI data or a feature flag that the test account does not have. `getReassignClients` looks like a reseller or owner-only call that fails for a normal user.
- **Fix:** reproduce with the test account's user id and read the stack trace. Return an empty list when the account has nothing to show, or a 403 when the role is not allowed, and fix any null access. The API part (return JSON, not an empty 500) is in the API file.
- **Check:** both calls return 200 with an empty or filled list, or a clear 403.

## SMS-B10 (P2): IST and UTC mixed in log times
- **What happens:** `requestDate` and `sentDateTime` are in IST, but `deliveryDate` and `deliveryTime` are in UTC. A row with `requestDate` 11:42:49 has `deliveryTime` 06:12:52, which is 11:42:52 IST, 3 seconds before its `sentDateTime` of 11:42:55 (call 20). This is the "delivered 3 seconds before sent" row in the QA canvas and the 5h30 gap in REP-LOG-15.
- **Likely cause:** the delivery report (DLR) time is stored or serialised in UTC while the request and send times use the account timezone.
- **Fix:** store every timestamp in UTC and return ISO 8601 with an offset (`2026-12-09T16:37:48+05:30`) or add a `timezone` field, for all three times. Apply the same rule to the analytics `date` buckets and to the Voice and OTP logs.
- **Check:** for every row, `requestDate` <= `sentDateTime` <= delivery time, and the three times use the same zone.

## SMS-B11 (P3): no failure reason in log rows
- **What happens:** a Failed row only says `Failed` (call 20, canvas SMS-LOG-08). The assistant cannot answer "why did it fail".
- **Likely cause:** the operator's DLR error code and text are not saved with the message, or are not joined into the log query.
- **Fix:** save the DLR status code and description per message, map them to a short reason (for example "number blocked", "DND", "template mismatch", "operator error"), and return `failureReason` and `failureCode` in the log row. Also return the request id, sender id and template id (the API file adds them to the contract).
- **Check:** a known failed message shows a reason, and a delivered message has none.

## SMS-B12 (P3): Pending row out of order and a "rejected" count
- **What happens:** the log has one row with status `Pending`, no number and no sent time, placed last in a newest-first list. Analytics shows `rejected: 1` for 9 Dec, with delivered 35 and failed 1 adding up to 37 sent (calls 16 and 20).
- **Likely cause:** a request-level row (a send request not yet expanded to numbers) is mixed into the message log, and the status mapping counts it as rejected.
- **Fix:** do not return request-level rows without a recipient in the message log, or sort them by `requestDate` with the rest. Define the status mapping once (Pending, Sent, Delivered, Failed, Rejected, NDNC) and use it for both logs and analytics. Confirm that this Pending row is the "rejected" one.
- **Check:** the log is sorted by `requestDate` descending, and analytics counts match the log rows by status.

## SMS-B13 (P2, backend part): block numbers
- **What happens:** `addBlockedNumbers` fails with "Mobile Numbers Missing" for `mobile` and `mobiles` (canvas SMS-BLK-02; call 10 with `{}`). The API file asks for the contract to be documented.
- **Likely cause:** the handler reads a field name or type (for example an array under another key) that does not match what clients send.
- **Fix:** read the handler, accept the documented field, and reject a wrong shape with a 400 that names the expected field. After `deleteBlockedNumbers` exists, add a test that blocks and unblocks one number.
- **Check:** one test number can be blocked, listed and unblocked through the API.

## SMS-B14 (low): reject reason contradicts DLT status
- **What happens (canvas, not reproduced):** template `smsWithTwoVar` v1.1 has `reject_reason` "Auto rejected by system" while its DLT status is verified.
- **Likely cause:** `reject_reason` is not cleared when a later version or a DLT re-verification succeeds.
- **Fix:** clear `reject_reason` when the status moves to verified or approved, and test the transitions (rejected to verified, version change). In the template list I saw `dlt_verified` values 0, 5 and 10 and `reject_reason` set only for 5 ("DLT Entity/PE Id missing."), so the rule should be one state machine for `dlt_verified`, `is_spam` and `reject_reason`.
- **Check:** after a successful re-verification, `reject_reason` is empty.

## SMS-B15 (gap): cancel a scheduled SMS
- **What happens (canvas SMS-SCH-07):** there is no way to cancel a scheduled SMS. The assistant said so correctly.
- **Fix:** let a scheduled request be cancelled while it is still queued, mark it Cancelled in the logs, and refund or release its credits. The API file adds the endpoint.
- **Check:** a message scheduled 10 minutes ahead can be cancelled, never sends, and shows Cancelled.

## Other checks for the backend team
- `getAllSmsTemplate` showed 84 templates, while the canvas had 81 earlier today. New templates were created in between by the test runs, so no bug, but the QA template "QA Promo X" should be removed (see the index).
- Credits are consistent: in analytics `balanceDeducted` equals `deliveredCredit + failedCredit + rejectedCredit` on all 6 days returned (for example 5 Dec: 150 = 130 + 20 + 0). No fix needed; keep this as a regression check.
