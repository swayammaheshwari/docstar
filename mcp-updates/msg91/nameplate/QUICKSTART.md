## Nameplate Quickstart

Rules for using the Nameplate API through the MSG91 connector. Read this before calling any Nameplate endpoint.

Docs: https://app.docstar.io/p/llms.txt?collectionId=n0W-XtQgVwi8

### Rules

* **Nameplate uses an `authkey` header,** not the Bearer token the other MSG91 services use. Follow the collection's variables.

* **Order of use:** Meta capabilities, then create an inbox, then query threads, then send.

### Checklist

* [ ] Docs link read first
* [ ] Response body checked for errors, not only the HTTP status
* [ ] Anything that sends, creates, changes or deletes confirmed with the user first
* [ ] No tokens, passwords, codes or internal ids shown
