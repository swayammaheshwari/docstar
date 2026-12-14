# Nameplate API test - 14 Dec 2026

Run by Claude for Rashi Khandelwal through the `msg9-test` connector (test.msg91.com). Every call: [2026-12-14-nameplate-api-calls.md](2026-12-14-nameplate-api-calls.md).

**Verdict: read APIs PASS with 1 mismatch. No security bugs found. The 67 write APIs are still to be tested** (each needs a yes).

## Runs

| Run | When (IST) | Result |
| --- | --- | --- |
| 1 | 13:15 | Blocked: the owner had every Nameplate permission at 0, so 16 of 20 reads returned 403 `insufficient_scope`. |
| 2 | 13:26 | Permissions granted. 38 of 38 calls ran with the expected result: 22 reads that need an ID, 14 reads that need none, 2 search POSTs, and a 404 check. One field mismatch (finding 1). |

The OpenAPI file (`/v1/openapi`) lists 89 endpoints. Read coverage: every GET except the attachment download, because no test message has an attachment.

## Findings

1. **Mismatch: List messages shows the wrong `content_expires_at`.** For the same message, `GET /v1/inboxes/{id}/messages` returns `content_expires_at` equal to `occurred_at` (outbound) or +1/+2 days (inbound). Read a message, Thread and Query all return +30 days, which matches the 30-day retention. An agent that trusts the list would treat content as already expired.
2. **List threads cannot page.** `limit=3` returned 3 threads with no `next_cursor` or `has_more`. List messages and both query endpoints do return a cursor.
3. **Body text has the unsubscribe footer merged in.** `text`, `extracted_new_text` and `snippet` end in `...got this?Unsubscribe`, with no space or newline. An agent reading the text sees the footer as part of the message.
4. **Subscription renewal date is in the past.** `/v1/subscription` shows the FreeNamePlate plan as active with `renewal_date` 2026-12-01.
5. **Webhook deliveries stay `pending` after the webhook is disabled.** Deliveries show `status: pending` with `next_attempt_at: null`, but the webhook is disabled, so nothing will retry them.
6. **Docs: auth.** The collection overview says Nameplate takes an `authkey` header, not Bearer. Bearer works through the connector (`called_by: session`).
7. **Docs: wrong collection.** `docs_url` in capabilities points to collection `M9919MZPDZaP`, but the quickstart uses `n0W-XtQgVwi8`.
8. **Good:** the 403 and 404 errors carry `code`, `retryable` and a useful `next_action`. The webhook reads never return the signing secret.

## Still to test (needs a yes per call)

Agents (create, update, pause, resume), keys, inboxes (create, grant, aliases, archive), sending (preview, send, reply, reconcile), labels, read state, leases and processing, conversation groups, policy and controls, approvals, webhooks (create, test, pause, resume, replay, disable), domains (add, verify, remove), exports, retention, and the delete endpoints.
