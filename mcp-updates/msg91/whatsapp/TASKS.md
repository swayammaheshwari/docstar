# WhatsApp: task log

Provider: MSG91. Owner: Yogesh. Newest date first. Rules: [memory/log-every-task-under-its-module.md](../../../memory/log-every-task-under-its-module.md).

## 2026-12-14

- **Check why Claude shows 3-4 WhatsApp numbers while the panel shows 5-6** (Done; Claude for Rashi): the account has 6 numbers (5 active, 1 inactive). `GET /whatsapp-status/` returns several lists; only `integrated_numbers_with_templates` (5) is the send/template list, while `hello_inbound_allowed` (4) and `mm_lite_enabled` (2) are subsets, so an agent reading those shows too few. Our side: quickstart rule needed. Security issue: List WhatsApp numbers returns a payment gateway client secret in plain text (reported; value not copied). [API calls](2026-12-14-whatsapp-number-count-check-api-calls.md)
  - Open: add the number-list rule to the WhatsApp quickstart; report the secret in the numbers response to the WhatsApp team (Yogesh's module).

## 2026-12-10

- **Reproduce template delete with no confirmation (WA-TPM-10)** (Done, Claude for Yogesh): created a throwaway template in two languages; deleting it by name removed both languages at once with no confirm step. Delete on a number that isn't yours is rejected with 400. The API has no confirm flag by design, so the fix is on the MCP side.
- **Add a delete-confirmation rule to the msg91 dev skill** (Done, Claude for Yogesh): new section "Deletes: say what goes, then wait for a yes" in `quickstart-dummy-msg91` (template, number, group and rule deletes). Tested with two fresh agents given the tester's delete requests: both stopped and asked, neither called DELETE.
  - Open: a backend confirm or soft delete is a product decision for the WhatsApp team.
- **Write the WhatsApp quickstart page** (Done, Claude for Yogesh): `msg91-quickstart.docstar.io/whatsapp.md` now has base URL, Bearer auth, number format, "200 means accepted, not delivered", the 24-hour window and template rules, writes-need-a-yes and the delete steps. Published and read back.
  - [QUICKSTART.md](QUICKSTART.md) now holds the live page plus the earlier rules it dropped ("Also" and "Checklist" sections).
  - Open: republish [QUICKSTART.md](QUICKSTART.md) to `msg91-quickstart.docstar.io/whatsapp.md` so the live page gets those rules back.
- **Send a test template message** (Done, Claude for Yogesh): first try failed at delivery (the auto-generated template was gone from `en_US`); a second send with `hello_rk` was accepted and stayed `submitted`, delivery not confirmed.
- **List all WhatsApp templates on the test number** (Done, Claude for Yogesh): 1,019 names, 1,286 rows by language (1,256 approved, 30 rejected). Kept as a local CSV, not committed.
- **Test a real WhatsApp template send** (Done, Claude for Swayam): sent an approved template to Swayam's own number on test.msg91.com; accepted (200), delivery not confirmed, no delivery-report endpoint found. The working `components` shape differs from the docs. Files: [test report](../sms/2026-12-10-sms-send-test.md), [API calls](../sms/2026-12-10-sms-send-test-api-calls.md)
  - Open: confirm delivery and document a delivery-report endpoint.
- **Write the quickstart rules from the bugs** (Done, Claude for Swayam): rules drafted from the tests and the 9 Dec QA canvas, approved by Swayam, saved as [QUICKSTART.md](QUICKSTART.md) and published on the quickstart page. Open: owner to re-test whether each bug is still present and trim rules that are fixed.
- **Add the WhatsApp overview page** (Done, Claude for Swayam): [OVERVIEW.md](OVERVIEW.md) with the servers, docs links, quickstart page, test status and what is left to test.
- **Add the WhatsApp page to the msg91 quickstart collection** (Done, Claude for Swayam): one-line page linking the dev API docs, published in collection `NPEwf_8joJVu` (org 83451). Files: [quickstart collection log](../general/2026-12-10-quickstart-collection.md)
