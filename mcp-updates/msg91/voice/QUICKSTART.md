## Voice Quickstart

Rules for using the Voice API through the MSG91 connector. Read this before calling any Voice endpoint.

Docs: https://msg91-voice-dev.docstar.io/llms.txt

### Rules

* **Page properly.** Send a valid `page_size` and `page_num` to call-logs: bad values return a 500. Files `page_size` is at most 500, and its error comes back as HTTP 200.

* **Call UUIDs:** call-logs returns dashed UUIDs but Get Call Recording wants the 32-character form without dashes. Strip the dashes first.

* **Send Voice SMS and Execute IVR share `POST /api/v5/voice/call/`.** A `template` in the body means voice SMS, a `flow` means IVR.

* **Calls need a yes.** Ask before any call, click-to-call or IVR run: they place real calls and cost money.

* **Credentials and privacy:** don't fetch sip-credentials or VPN credentials (possible IDOR, under check). Don't show agents' usernames (emails) unless asked.

* **Test account:** calls to +91 numbers may fail with "Outbound restricted due to blocked prefixes (91)". That is account configuration, not an API bug.

* **Not possible:** there is no create-flow, add-flow-step, create-voice-file or update-template endpoint. Say so instead of guessing a route.

* **Empty or bad bodies** return a generic 400 without field names: check the required fields yourself first.

### Checklist

* [ ] Docs link read first
* [ ] Response body checked for errors, not only the HTTP status
* [ ] Anything that sends, creates, changes or deletes confirmed with the user first
* [ ] No tokens, passwords, codes or internal ids shown
