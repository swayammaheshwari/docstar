## Push Notification Quickstart

Rules for using the Push Notification API through the MSG91 connector. Read this before calling any Push Notification endpoint.

Docs: https://app.docstar.io/p/llms.txt?collectionId=us_kVoaNIi9I

### Rules

* **Ask for a yes before activating a template.**

* **Never put HTML or script in a template**, and don't pass user text into one: Popup and Custom templates accept and store script content unescaped (confirmed stored XSS, 10 Dec). The Message type rejects it with a 400.

### Checklist

* [ ] Docs link read first
* [ ] Response body checked for errors, not only the HTTP status
* [ ] Anything that sends, creates, changes or deletes confirmed with the user first
* [ ] No tokens, passwords, codes or internal ids shown
