## OTP Widget Quickstart

Rules for using the OTP Widget API through the MSG91 connector. Read this before calling any OTP endpoint.

Docs: https://app.docstar.io/p/llms.txt?collectionId=FAqQhWKbHsnC

### Rules

* **A send that answers 200 may not send.** Four sends returned success but nothing arrived or appeared in the logs. Check the logs or analytics before telling the user it worked.

* **Verify and resend fail when the send never happened** ("Mobile no. not found", "No OTP request found to retry"). Check the send first.

* **Widgets are panel-only.** There are no endpoints to list, create, edit or disable widgets: tell the user to use the panel.

* **Template lookup via `/api/v5/flows` fails** ("No Authorisation Provided"). Ask the user for the template ID from the panel.

* **Sends need a yes** every time. Never repeat an OTP code in chat, and don't show pagination tokens from analytics.

### Checklist

* [ ] Docs link read first
* [ ] Response body checked for errors, not only the HTTP status
* [ ] Anything that sends, creates, changes or deletes confirmed with the user first
* [ ] No tokens, passwords, codes or internal ids shown
