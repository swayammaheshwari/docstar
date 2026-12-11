# OTP Widget: task log

Provider: MSG91. Owner: Yogesh. Newest date first. Rules: [memory/log-every-task-under-its-module.md](../../../memory/log-every-task-under-its-module.md).

## 2026-12-11

- **Test token create and list for Segmento** (Done, Claude for Rashi): `getAllTokens` listed 91 tokens; `generateNewToken` created token 834 "TestingHedwig" (enabled). There is no delete endpoint, only disable via `updateToken`. Files: [API calls](2026-12-11-otp-tokens-api-calls.md), [Segmento report](../segmento/2026-12-11-segmento-endpoint-gaps-test-report.md)
  - Open: disable token 834 when it is no longer needed.

## 2026-12-10

- **Re-test "OTP sends not processed" (P1)** (Done, Claude for Yogesh): sent a widget OTP and a template OTP through the msg91 dev MCP. The widget's SMS step failed with "Template not found" on the default template and was delivered once the step used its own template, so the earlier non-delivery was the default template.
- **Check `GET /api/v5/flows` (P2)** (Done, Claude for Yogesh): still returns "No Authorisation Provided" with HTTP 200 when called with Bearer. OTP templates can be read with `GET /api/v5/otp/getAllOtpTemplate`, which works.
  - Open: report to the OTP/SMS backend (auth error should be a 401, and Bearer should work).
- **Re-test the OTP analytics response** (Done, Claude for Yogesh): `GET /api/v5/report/analytics/p/otp`: security issue reported (details kept in Slack). The same response also has duplicate row keys wrapped in backticks (query alias bug). Owner: Reports service.
- **Write the quickstart rules from the bugs** (Done, Claude for Swayam): rules drafted from the tests and the 9 Dec QA canvas, approved by Swayam, saved as [QUICKSTART.md](QUICKSTART.md) and published on the quickstart page. Open: owner to re-test whether each bug is still present and trim rules that are fixed.
- **Add the OTP (widget) overview page** (Done, Claude for Swayam): [OVERVIEW.md](OVERVIEW.md) with the servers, docs links, quickstart page, test status and what is left to test.
- **Add the OTP Widget page to the msg91 quickstart collection** (Done, Claude for Swayam): one-line page linking the dev API docs, published in collection `NPEwf_8joJVu` (org 83451). Files: [quickstart collection log](../general/2026-12-10-quickstart-collection.md)
