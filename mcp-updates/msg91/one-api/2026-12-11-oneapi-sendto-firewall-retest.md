# OneAPI: re-test of object `sendTo` (OA-ERR-08) and the SQL-looking value block (OA-BRK-07), 2026-12-11

Re-tested by Claude for Rashi at 18:37 IST in the msg91testwhatsapp company, through the `msg9-test` connector (MSG91 dev, OneAPI base `https://test.msg91.com/api/v5/oneapi/api`). 3 runs approved by Rashi (her email and her number), plus 6 reads. Calls: [API calls](2026-12-11-oneapi-sendto-firewall-retest-api-calls.md).

## Results

| Item | Test | Result | Status |
|---|---|---|---|
| OA-LLM-08 (Hinglish run, var1 A123) | not re-run | Already confirmed delivered | **Not a bug** (as noted) |
| OA-ERR-08: object `sendTo` | `harshad-one-api` run with `sendTo` as an object, not a list | **200** "queued" with a request id, then **nothing**: no run for that request id, no run of the flow today at all, not in the refused-runs list. No SMS sent. | **Still open** (MSG91): silently dropped |
| OA-BRK-07: normal name with an apostrophe | `yestemailotp` run with name `D'Souza` | **200** "queued", run Completed, email `Submitted` | **Pass**: a normal apostrophe is not blocked |
| OA-BRK-07: SQL-looking name | `yestemailotp` run with name `x'; DROP TABLE users;--` | **403** Cloudflare "Sorry, you have been blocked" **HTML page**, saying "You are unable to access **sokt.io**" | **Still open**, but see below: the block is at the connector's host, not at MSG91 |

## The firewall block is on the connector side

The 403 page names **sokt.io**, the host the connector uses to make the call, not `test.msg91.com`. So the request was stopped by the connector host's Cloudflare before it reached MSG91. Whether MSG91's own firewall would also block it can't be seen through the connector.

This makes OA-BRK-07 a **DocStar / connector problem** first: the connector returns an HTML page (not JSON) and the agent gets no usable error. Per [memory/report-docstar-mcp-problems.md](../../../memory/report-docstar-mcp-problems.md) it should be reported in #docstar-internal.

"FIXED" on the canvas means the quickstart warns agents (section 4: "Keep values plain text. A value that looks like an SQL command can be blocked by a firewall (403 HTML page)"). The block itself is unchanged.

## Suggested fixes

- **Object `sendTo` (MSG91):** answer 412 "sendTo must be an array" instead of "queued", or at least record the dropped run in the refused-runs list.
- **Firewall (DocStar / connector):** have the connector turn a Cloudflare block page into a JSON error the agent can read (for example `{"error":"Blocked by firewall: the request contains text that looks like an attack"}`), and review the firewall rule for the connector's function host so normal API payloads are not blocked.

## Our side

- Object `sendTo`: covered by quickstart section 4 and the checklist ("`sendTo` is an array").
- SQL-looking values: covered by quickstart section 4. A normal apostrophe (`D'Souza`) goes through.

## Emails and SMS

- One email reached Rashi's inbox (the `D'Souza` run). The SQL-looking run was blocked, so no email. The object-`sendTo` run sent no SMS.
