## Voice Quickstart

Rules for using the Voice API through the MSG91 connector. Read this before calling any Voice endpoint.

Docs: https://msg91-voice-dev.docstar.io/llms.txt

### Rules

* **Page properly.** Send a valid `page_size` and `page_num` to call-logs: bad values return a 500. Files `page_size` is at most 500, and its error comes back as HTTP 200.

* **Call UUIDs:** call-logs returns dashed UUIDs but Get Call Recording wants the 32-character form without dashes. Strip the dashes first.

* **Send Voice SMS and Execute IVR share one endpoint:** `POST /api/v5/voice/call/`. A `template` in the body means voice SMS, a `flow` means IVR.

* **Calls need a yes.** Ask before any call, click-to-call or IVR run: they place real calls and cost money.

* **Credentials and privacy:** don't fetch sip-credentials or VPN credentials: each SIP call issues a new password for the agent. They are scoped to your company by the authkey, so another company's agent can't be read. Don't show agents' usernames (emails) unless asked.

* **A call can be "queued" and still fail.** Send Voice SMS and click-to-call answer 201 "Request queued" even when the call is then refused. Always read the call log afterwards (`status` and `failureReason`) before telling the user the call went out.

* **Blocked prefix and caller id:** "Outbound restricted due to blocked prefixes (91)" means the caller id has that destination country blocked. List the rules with List country prefixes a number may dial (`did_number_id` and `prefix`), and with the user's yes change them with Block or allow country prefixes (`rules` with `prefix` and `is_blocked: false`). The `caller_id` must be a real number of the company, with balance and a plan. On the test account use a 917314848... number: 8585478547 is a test number and is not valid.

* **Flows, voice files and templates can be created and updated.** Use Create a flow or add a node (`module_type` picks a flow or a node type), Create a voice file and Update a template. Confirm first: they create or change data.

* **Incoming calls:** change where a number's calls go with Change where a number's calls go (`type`: `direct`, `team`, `divert`, `flow` or `hello`). Confirm first.

* **Numbers and teams live in other modules.** For any question about numbers (buy, add, subscribe, search, release, callbacks), use the Numbers module of the MSG91 connector, not this collection. Number purchasing is handled by the Subscription service, and a subscribed number is added to Voice automatically. This collection only lists your voice numbers and changes where their calls go. Listing and creating teams is handled by Hello, so use the Hello module. Don't guess a Voice route for these.

* **Empty or bad bodies** return a generic 400 without field names: check the required fields yourself first.

### Checklist

* [ ] Docs link read first
* [ ] Response body checked for errors, not only the HTTP status
* [ ] Anything that sends, creates, changes or deletes confirmed with the user first
* [ ] No tokens, passwords, codes or internal ids shown
