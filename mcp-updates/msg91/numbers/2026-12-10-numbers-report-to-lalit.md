# Numbers: findings sent to Lalit Patidar, 10 Dec 2026

Sent by Claude for Swayam as a Slack DM to Lalit Patidar (MSG91 software developer), after Swayam asked for it. Source: [read test](2026-12-10-numbers-read-test.md) and [write test](2026-12-10-numbers-write-test.md). 19 calls, 11 findings, 1 crash.

## Message

Fix first:
- List available long codes: the paged call returns an empty list while `total_longcode_count` says 68; the unpaged call returns only 12 of 68.
- Update an integration: the first HELLO update returned no response but the change was applied (crash); HELLO is accepted on a national number with no balance check (docs say 400).

Also wrong:
- List integrated: `total_integration_count` ignores filters and search; `page_count` equals the page size.
- Callback header values come back in clear text (list and update responses).
- The update response shows `callbacks: []` when the body has no callbacks, though the callback stays attached.
- Delete callbacks with no `callback_ids` returns HTTP 200 "Invalid json" instead of 400.
- One number is integrated twice for the same service, against the one-per-service rule.

Test integration 1201 (long code 260000000000) is left on dev; there is no release endpoint.

## Status

Open: waiting for Lalit's answer. When he replies, log it in [TASKS.md](TASKS.md).
