# WhatsApp: number count in Claude vs the panel, API calls, 14 Dec 2026

Environment: dev (`https://test.msg91.com`), msg9-test connector, signed-in user token (not copied). Read-only. Run by Claude for Rashi at about 11:31 IST. Task log: [TASKS.md](TASKS.md). Numbers, ids, webhook URLs and settings left out (public repo).

**Bug:** QA: the panel shows 5 to 6 business numbers, but when sending a message or creating a template through Claude only 3 to 4 are offered.

**Result: the API returns all of them; Claude picks a partial list (our side).** The account has 6 numbers: 5 active and 1 inactive. `whatsapp-status` returns several lists with different purposes, and only one of them is "numbers you can send templates from":

| List (`GET /whatsapp-status/`) | Count | What it is |
| --- | --- | --- |
| `integrated_numbers_with_templates` | 5 | active numbers that can send templates: the right list for sending and template creation |
| `integrated_haptik_numbers` | 6 | every number of that vendor type, including the inactive one |
| `hello_inbound_allowed` | 4 | numbers whose inbound messages go to the Hello inbox |
| `mm_lite_enabled` | 2 | numbers with MM Lite on |

An agent that reads `hello_inbound_allowed` (4) or `mm_lite_enabled` (2) shows 3 to 4 or fewer numbers, which matches the report. The panel shows 5 active, or 6 including the inactive one.

**Security issue:** the List WhatsApp numbers response returns a payment gateway client secret in plain text in a number's settings. Security issue reported (details kept in Slack); value not copied here.

## Crashed APIs

None.

## Calls

### 1. List WhatsApp numbers
`GET https://test.msg91.com/api/v5/whatsapp/whatsapp-client-panel/number/`
Response: **200**, 6 numbers: 5 `status: active`, 1 `status: inactive`. Each row has its settings, webhooks, quality and limit. One row has `cashfree_client_secret` filled: secret value present (not copied).
Verdict: pass for the count; **fail (security)** for the secret in the response.

### 2. WhatsApp integration status
`GET https://test.msg91.com/api/v5/whatsapp/whatsapp-status/?name_required=true`
Response: **200**, list sizes as in the table above.
Verdict: pass. The data is right; the lists are easy to mix up.
