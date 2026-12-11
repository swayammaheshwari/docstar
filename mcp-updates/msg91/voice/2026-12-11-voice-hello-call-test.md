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

## Tanishka's answer and the fix (11 Dec)

She said: 8585478547 is not a valid DID (made for testing); on test a DID starting 917314848... is allowed; a number needs balance and a plan; the API can say "queued" while the log shows the failure; numbers can be unblocked via the API.

8. `GET /api/v5/voice/blocked-prefix/?did_number_id=432&prefix=91`: 200, prefix 91 (India) `isBlocked: true` for 917314848010.
9. `POST /api/v5/voice/blocked-prefix/` (Swayam said yes) body `{"did_number_id":432,"rules":[{"prefix":"91","is_blocked":false,"reason":"Allow India for test calls"}]}`: 200 `{"status":"success","data":{"affected_companies":[279417],"affected_numbers":["917314848010"]}}`.
10. `POST /api/v5/voice/call/` same body as call 6: 201 queued, id `ef49b015bfdc445489f6af081b47cec2`.
11. `GET /api/v5/voice/call-logs/?page_size=1&page_num=1` twice: first `queued`, then `completed`, no failure reason, duration 1s, charged 0.1, billed 6/6. The call went through.

## Second message: "from the MSG91 testing team" (11 Dec)

12. `POST /api/v5/voice/templates/` (Swayam said yes) body `{"name":"msg91_testing_team","voice_name":"en-IN-Standard-A","has_variable":false,"structure":[{"type":"text","value":"Hello. This call is from the MSG91 testing team."}]}`: 201, template id 11612.
13. `POST /api/v5/voice/call/` body `{"template":"msg91_testing_team","caller_id":"917314848010","client_number":"917724884259"}`: 201 queued, id `b17459d4dd1b4775a6264f30fd10b792`.
14. `GET /api/v5/voice/call-logs/?page_size=1&page_num=1` about 25 s later: `completed`, no failure reason, duration 1s, charged 0.1.

## Result (first two tries)

The call did not ring. The API says 201 "queued" but the call fails a moment later because caller id 8585478547 (number 548) may not dial +91. The success response hides this: only the call log shows it.

## Finding

Send Voice SMS returns 201 "Request queued" even when the call is then refused for a blocked prefix; the user must read the call log. Worth telling MSG91 Voice (feature gap, not a bug). The quickstart already warns about the blocked prefix.

## Next

Done: +91 unblocked on number 432 and the call completed. To undo, POST the same body with `is_blocked: true`. Open: add a quickstart rule that a failed call with a blocked prefix is fixed with the blocked-prefix endpoint, and that a caller id must be a real DID with balance and a plan (8585478547 is a test number and invalid).
