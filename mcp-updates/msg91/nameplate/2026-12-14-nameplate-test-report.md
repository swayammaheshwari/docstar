# Nameplate API test - 14 Dec 2026

Run by Claude for Rashi Khandelwal through the `msg9-test` connector (test.msg91.com). Every call, with payload and response: [2026-12-14-nameplate-api-calls.md](2026-12-14-nameplate-api-calls.md).

**Verdict: PASS with 5 API mismatches. No security bugs. No crashed APIs.** Sending, threading, idempotency, leases, approvals and exports all work end to end. Deletes, webhooks, domains and workspace-wide settings are still to run (each needs a yes or input).

## Runs

| Run | When (IST) | Calls | Result |
| --- | --- | --- | --- |
| 1 | 13:15 | 20 reads | Blocked: the owner had every Nameplate permission at 0, so 16 returned 403 `insufficient_scope` |
| 2 | 13:26 | 38 reads and searches | All as expected after access was granted |
| 3 | 13:45 | 46 creates, updates, sends and state changes | 41 pass, 5 mismatch (expected errors on bad input counted as pass) |

Test data: agent `testing-hedwig-np-renamed`, inboxes `testing-hedwig-np@` and `testing-hedwig-np2@nameplate.taskb.in`, label `test:hedwig-np`, group `Hedwig NP group`. 4 mails were sent between the two inboxes: send, reply, the approved draft and 1 rejected (not sent).

## Our side (DocStar docs and the msg9-test connector)

1. **AI-generated description failed on 2 modules.** In the Nameplate `llms.txt`, the `keys` and `policy` modules show a placeholder instead of a description ("Please provide the public web page content..." / "I can't generate SEO metadata..."). The SEO metadata generation never got the page content.
2. ~~The docs list modules that the API does not have.~~ **Not a bug: planned.** About 31 documented calls are not on the live server yet: all of Keys, Onboarding and OAuth, 2 Billing calls, 3 Identity calls and Lifecycle "Delete the workspace". Rashi confirmed on 14 Dec that these will go live and the server will be synced to the docs. Re-test them once they are live.
3. **The docs give the wrong auth.** The overview page says Nameplate takes an `authkey` header, not Bearer. Bearer works through the connector (`called_by: session`), and the connector's own rules say Bearer only.
4. **The quickstart link is blocked by the connector.** The `quickstart-msg91-dev` skill tells agents to read `https://msg91-quickstart.docstar.io/nameplate.md`, but `call_any_read_api_of_msg91_dev` refuses that host (not on its allowlist). Agents cannot read the rules they are told to read first.

## Their side (MSG91 Nameplate API)

1. **List messages returns the wrong `content_expires_at`.** `GET /v1/inboxes/{id}/messages` gives occurred_at + 0, 1, 2, 3 days by row position. The same message in Read a message, Thread and Query shows +30 days, which is correct. Seen in 3 inboxes. An agent would think the content already expired.
2. **Approve with a wrong `draft_hash` gives a misleading error.** It is refused (good), but the message says "The draft changed since it was reviewed" when it did not, and `details` shows the real hash as both `expected` and `current` instead of the hash that was sent.
3. **A rejected operation keeps its recipient `queued`.** After reject, the operation is `failed` (`approval_rejected`) but `recipients[0].state` still says `queued`.
4. **Preview ignores a paused inbox.** Preview on a paused inbox returns 200 with no warning, so an agent cannot tell that the send will not go out.
5. **List threads has no paging.** `limit=3` returns 3 threads with no `next_cursor` or `has_more`. The other lists and both query endpoints do return a cursor.
6. **Text runs together.** The unsubscribe footer ("this?Unsubscribe") and the quoted reply header ("Got itOn 2026-12-14...") are joined to the body with no space or newline in `text`, `extracted_new_text` and `snippet`.
7. **Smaller issues:**
   - Linking a thread into a group does not update the group's `updated_at`.
   - `/v1/subscription` shows the active free plan with a `renewal_date` that has passed (2026-12-01).
   - Deliveries of a disabled webhook stay `pending` with no next attempt.
   - `docs_url` in capabilities points to collection `M9919MZPDZaP`, not the dev collection `n0W-XtQgVwi8`.
8. **To confirm with the team:** the raw-mail and export download links are signed URLs on `nameplate.elitevysya.com`, and the domain tracking CNAMEs point to `emails.elitevysya.com`. Neither is a Nameplate or MSG91 domain, so check that this is the intended host.
9. **Fixed during the test (setup):** the owner had every Nameplate permission at 0 until an admin granted access.

## QA-reported bugs checked (run 4, 14:22 IST)

| Bug | Result |
| --- | --- |
| Phantom thread | **Confirmed.** Every new inbound conversation makes 2 threads: the real one and an empty one (`message_count` 1, `messages` []). A hidden message row leaves gaps in the sequence numbers (qa-support: 3 and 6) and inflates `message_count` (inbox 1 reply thread: 3, but holds 2). Seen in qa-support@, both of our test inboxes and agent-divyanshu@ (18 Nov). |
| Drifting expiry | **Confirmed, root cause found.** Two list calls in a row return the same values, so it does not grow per call. It grows when new mail pushes a row down. List messages sets `content_expires_at` = occurred_at + (row position) days, newest first. The top row always equals the send time, and every new mail pushes the others one day later. Same as finding 1. |
| 502 on bad name | **Not reproduced.** `local_part` "bad name!!" returns a clean 400 `validation_failed` with a clear message, and no inbox is made. Ask QA which field held the bad name. |
| Grant response format | **Confirmed.** `POST /v1/inboxes/{id}/grants` returns 200 with an empty `text/html` body, not the JSON envelope. It is also missing from the server's OpenAPI. |
| Auth docs | **Confirmed.** This is our side; see "Our side" item 3. |
| Plan renewal date | **Confirmed.** Still 2026-12-01 on an active plan. Credits are now 4992. |

Also seen: after a revise, the thread keeps the old subject. A mail that is not a reply shows `in_reply_to: "0"` instead of null.

## What works well

Clear 403, 404 and 409 errors with `code`, `retryable` and `next_action`. The idempotency key returns the same operation. Lease fencing refuses work without the token. A superseded approval is refused. Policy `null` inherits the default. The export was ready in 10 s. Webhook reads never return the secret.

## Still to run

- **Deletes:** label, group, a test message, the alias, and archiving both test inboxes.
- **Webhooks:** need a target URL.
- **Workspace-wide settings:** `PUT /v1/policy` and `/v1/workspace/retention`.
- **Domains:** need a real domain.
- **Attachments:** no test mail has one.
