## RCS Quickstart

Rules for using the RCS API through the MSG91 connector. Read this before calling any RCS endpoint.

Docs: https://app.docstar.io/p/llms.txt?collectionId=AmfKlOsEZ0A7

### Rules

* **Accepted is not delivered.** A send can return an "in process" request ID and then fail with "Unauthorized" or "Failed to fetch token from jio parent". Check the delivery log and report the real result.

* **Rich-card sends can return 503** with no request ID. Don't retry blindly; check the log first.

* **Tester invite and capability check** return a bare 500 on non-Google agents. Say it isn't supported for that agent.

### Checklist

* [ ] Docs link read first
* [ ] Response body checked for errors, not only the HTTP status
* [ ] Anything that sends, creates, changes or deletes confirmed with the user first
* [ ] No tokens, passwords, codes or internal ids shown
