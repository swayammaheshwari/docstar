## Subscription Quickstart

Rules for using the Subscription API through the MSG91 connector. Read this before calling any Subscription endpoint.

Docs: https://app.docstar.io/p/llms.txt?collectionId=uAjlFa0UcIGl

### Rules

* **Never call List plans unfiltered.** `GET /user/plans` returns every plan of every product (about 619,000 characters) and can't be read. Use Compare plans with `microservice_id` instead.

* **Always send a currency to Country-wise prices.** `fetchDialPlanInfo` docs mark `currency` optional, but the API returns 422 without it.

* **Use a page size on every list call.** Send `per_page` to subscribed plans and payment logs. Lists run to thousands of rows.

* **Treat the CSV export as an email trigger.** It does not return a file; it returns JSON saying the file will be emailed. Tell the user to check their email.

* **Credit balance returns a list**, including inactive records (`is_active: 0`). Pick the active one; don't assume a single object.

* **Extra unit price may return 403** (`authAdminUser`) with a normal key. Say it needs admin access; don't retry.

* **Past months usage can be empty** (`data: []`) for a new plan. That is not an error.

* **Preview before you buy.** Call Preview plan charge before any subscribe, change or renew call, and show the user the total.

* **Confirm before any write.** Subscribe, upgrade, extra units, renew, retry payment, auto-recharge and spending limit all move money. Ask first, with amount and plan.

* **Mask internal ids and hosts** (company ids, widget ids, the `stagesubscription` host in paging links) before showing them.

### Checklist

* [ ] Docs link read first
* [ ] Response body checked for errors, not only the HTTP status
* [ ] Anything that sends, creates, changes or deletes confirmed with the user first
* [ ] No tokens, passwords, codes or internal ids shown
