## Numbers Quickstart

Rules for using the Numbers API through the MSG91 connector. Read this before calling any Numbers endpoint.

Docs: https://app.docstar.io/p/llms.txt?collectionId=6WdEzKH_x2Bx

### Rules

* **Confirm before deleting a callback or setting HELLO inbound.** Neither asks for confirmation today, and HELLO inbound is set without a balance check.

* **Ask for the webhook URL** when adding a keyword. Never reuse a URL from earlier in the chat.

* **Mask callback header values** (auth-style headers) before showing them: the integration listing returns them in clear text.

* **Totals can disagree with rows.** A search can return fewer numbers than its total says: show both and say so.

* **Dial plan pricing** needs a `subscription_id` (the company plan id of a Numbers plan, from the subscriptions company plans list) or a real `dial_plan_id`. Small ids like 1 to 3 return 404, and a plan with no dial plan returns 404 "dial plan not found": say so, don't retry. `pricing` has no currency or unit, so don't guess one.

* **Not possible:** integrated numbers can't be released through the API.

### Checklist

* [ ] Docs link read first
* [ ] Response body checked for errors, not only the HTTP status
* [ ] Anything that sends, creates, changes or deletes confirmed with the user first
* [ ] No tokens, passwords, codes or internal ids shown
