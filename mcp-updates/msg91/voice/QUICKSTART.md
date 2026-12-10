## Voice Quickstart

Rules for using the Voice API through the MSG91 connector. Read this before calling any Voice endpoint.

Docs: https://msg91-voice-dev.docstar.io/llms.txt

### Rules

* **Page properly.** Send a valid `page_size` and `page_num` to call-logs: bad values return a 500. Files `page_size` is at most 500, and its error comes back as HTTP 200.

* **Call UUIDs:** call-logs returns dashed UUIDs but Get Call Recording wants the 32-character form without dashes. Strip the dashes first.

* **Send Voice SMS and Execute IVR share one endpoint:** `POST /api/v5/voice/call/`. A `template` in the body means voice SMS, a `flow` means IVR.

* **Calls need a yes.** Ask before any call, click-to-call or IVR run: they place real calls and cost money.

* **Credentials and privacy:** don't fetch sip-credentials or VPN credentials: each SIP call issues a new password for the agent, and a cross-company access check is under review (possible IDOR). Don't show agents' usernames (emails) unless asked.

* **Test account:** calls to +91 numbers may fail with "Outbound restricted due to blocked prefixes (91)". That is account configuration, not an API bug.

* **Flows, voice files and templates can be created and updated.** Use Create a flow or add a node (`module_type` picks a flow or a node type), Create a voice file and Update a template. Confirm first: they create or change data.

* **Incoming calls:** change where a number's calls go with Change where a number's calls go (`type`: `direct`, `team`, `divert`, `flow` or `hello`). Confirm first.

* **Not possible:** there is no endpoint to buy or add a number (you can only list the numbers available to buy) and none to list or create teams. Say so instead of guessing a route.

* **Empty or bad bodies** return a generic 400 without field names: check the required fields yourself first.

### Checklist

* [ ] Docs link read first
* [ ] Response body checked for errors, not only the HTTP status
* [ ] Anything that sends, creates, changes or deletes confirmed with the user first
* [ ] No tokens, passwords, codes or internal ids shown
