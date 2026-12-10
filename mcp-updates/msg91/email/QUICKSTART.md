## Email Quickstart

Rules for using the Email API through the MSG91 connector. Read this before calling any Email endpoint.

Docs: https://app.docstar.io/p/llms.txt?collectionId=xRtfXs6uRjU7

### Rules

* **Don't trust zeros in `reports-event-wise`.** It returned 0 while the panel showed 866 delivered of 1,588. Say the numbers may be wrong and point to the panel.

* **`email-logs` can return Bad Gateway.** Retry once, then report it.

* **Never print an SMTP password**, even right after resetting it. Tell the user it was reset and where to read it.

* **Sends need a yes.** Show the recipient, template and count, then ask before sending. A 422 payload error on the first try is common: fix the payload and retry once.

### Checklist

* [ ] Docs link read first
* [ ] Response body checked for errors, not only the HTTP status
* [ ] Anything that sends, creates, changes or deletes confirmed with the user first
* [ ] No tokens, passwords, codes or internal ids shown
