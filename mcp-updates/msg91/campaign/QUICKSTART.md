## Campaign and OneAPI Quickstart

Rules for using the Campaign and OneAPI API through the MSG91 connector. Read this before calling any Campaign or OneAPI endpoint.

Docs: https://app.docstar.io/p/llms.txt?collectionId=_U1dv6azr_Di

### Rules

* **Runs answer 200 "queued" even when nothing is sent.** After every Campaign or OneAPI run, check the result with the run's `request_id` (the OneAPI module's "Check the result of a OneAPI run") and report that result, not the 200.

* **Campaign APIs may be unavailable on the test environment.** QA could not use them on 9 Dec; if a call fails, report the error as returned.

* **Runs need a yes.** Show the channel, template and recipient count, then ask before running.

### Checklist

* [ ] Docs link read first
* [ ] Response body checked for errors, not only the HTTP status
* [ ] Anything that sends, creates, changes or deletes confirmed with the user first
* [ ] No tokens, passwords, codes or internal ids shown
