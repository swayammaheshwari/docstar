# Voice: "Hello from MSG91" call to Swayam (11 Dec 2026)

Asked by Swayam ("call me"), yes given for both writes. Env: test.msg91.com via the msg9-test connector. Recipient: Swayam's number (917724884259, see [memory](../../../memory/swayam-test-phone-number.md)).

## Calls

1. `GET /api/v5/voice/templates/?page_size=25&page_num=1`: 200, 105 templates, none says "Hello from MSG91".
2. `GET /api/v5/voice/numbers/`: 200, 86 numbers (used to pick a caller id).
3. `POST /api/v5/voice/templates/` body `{"name":"msg91_hello","voice_name":"en-IN-Standard-A","has_variable":false,"structure":[{"type":"text","value":"Hello from MSG91."}]}`: 201, template id 11611, text became a voice file (value 12624).
4. `POST /api/v5/voice/call/` body `{"template":"msg91_hello","caller_id":"8585478547","client_number":"917724884259"}`: 201 `{"success":true,"message":"Request queued","data":{"id":"d227a5d38e5744eea166f669ec20aa4f"}}`.
5. `GET /api/v5/voice/call-logs/?page_size=3&page_num=1`: 200. The new row: status `failed`, failureReason `Outbound restricted due to blocked prefixes (91)`, charged 0, billing reason "destination country blocked on this number", did_number_id 548.

## Second try (caller id 917314848010, number 432)

6. `POST /api/v5/voice/call/` body `{"template":"msg91_hello","caller_id":"917314848010","client_number":"917724884259"}`: 201 "Request queued", id `82695ad6333f4ecaacdc0a32e973ec4d`.
7. `GET /api/v5/voice/call-logs/?page_size=2&page_num=1`: the row is `failed`, `Outbound restricted due to blocked prefixes (91)`, charged 0, same reason "destination country blocked on this number".

## Result

The call did not ring. The API says 201 "queued" but the call fails a moment later because caller id 8585478547 (number 548) may not dial +91. The success response hides this: only the call log shows it.

## Finding

Send Voice SMS returns 201 "Request queued" even when the call is then refused for a blocked prefix; the user must read the call log. Worth telling MSG91 Voice (feature gap, not a bug). The quickstart already warns about the blocked prefix.

## Next

Both caller ids tried (548 and 432) are blocked for +91. Needs the Voice team to say which number may dial India, or to unblock +91 on one of them.
