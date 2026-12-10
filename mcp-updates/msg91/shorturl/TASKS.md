# Short URL: task log

Provider: MSG91. Owner: Yogesh. Newest date first. Rules: [memory/log-every-task-under-its-module.md](../../../memory/log-every-task-under-its-module.md).

## 2026-12-10

- **Re-test the Short URL bugs (batch 4)** (Done, Claude for Yogesh): credentials in the long URL (`user:pass@host`) are accepted and stored (reproduced); `<script>` in `campaign_name` is accepted unchanged (stored XSS not confirmed, the list doesn't return the name); create without `domain` returns only the 7-character id. `m.9m.io` and `t.9m.io` answer every non-browser client with a 200 "Bot Detected" page; in a real browser the `m.9m.io` email link gives a 404 (likely cause: `m.9m.io` points at the production redirect service while the link exists only in test).
  - Open: Short URL team to validate URLs (reject `user:pass@`, `javascript:`, `data:`), return a 4xx instead of a 200 bot page, and always return the full short URL.
  - Open: test links left behind with no delete API: `nf30vhf`, `nfrlqy0`, `nf11vc7`, `nfpbo12`, `nf9by58`.
- **Write the Short URL quickstart page** (Done, Claude for Yogesh): `msg91-quickstart.docstar.io/short-url.md` written and published.
  - [QUICKSTART.md](QUICKSTART.md) now holds the live page plus the earlier rules it dropped ("Also" and "Checklist" sections).
  - Open: republish [QUICKSTART.md](QUICKSTART.md) to `msg91-quickstart.docstar.io/short-url.md` so the live page gets those rules back.
- **Write the quickstart rules from the bugs** (Done, Claude for Swayam): rules drafted from the tests and the 9 Dec QA canvas, approved by Swayam, saved as [QUICKSTART.md](QUICKSTART.md) and published on the quickstart page. Open: owner to re-test whether each bug is still present and trim rules that are fixed.
- **Add the Short URL overview page** (Done, Claude for Swayam): [OVERVIEW.md](OVERVIEW.md) with the servers, docs links, quickstart page, test status and what is left to test.
- **Add the Short URL page to the msg91 quickstart collection** (Done, Claude for Swayam): one-line page linking the dev API docs, published in collection `NPEwf_8joJVu` (org 83451). Files: [quickstart collection log](../general/2026-12-10-quickstart-collection.md)
