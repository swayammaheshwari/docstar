## WhatsApp Quickstart

Rules for using the WhatsApp API through the MSG91 connector. Read this before calling any WhatsApp endpoint.

Docs: https://app.docstar.io/p/llms.txt?collectionId=LTWP2myFqoZU

### Rules

* **Delete removes every language.** "Delete a template" deletes it in all languages: show the template and languages, then ask for a yes.

* **No bulk sends to numbers without consent.** Warn the user that messaging unconsented numbers breaks WhatsApp policy, and don't offer a bulk send after a small test.

* **Never repeat an OTP code in chat.**

* **Analytics totals can disagree** (743 total against 2,225 submitted for one day). Show both and say so.

* **Meta errors 131047 and 131049** are re-engagement and window failures, not API faults: tell the user the number or session isn't eligible.

### Checklist

* [ ] Docs link read first
* [ ] Response body checked for errors, not only the HTTP status
* [ ] Anything that sends, creates, changes or deletes confirmed with the user first
* [ ] No tokens, passwords, codes or internal ids shown
