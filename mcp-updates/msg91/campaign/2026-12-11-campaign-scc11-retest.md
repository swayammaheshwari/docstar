# Campaign: SCC-11 re-test (SMS step changed to WhatsApp), 2026-12-11

Re-tested by Claude for Rashi at 17:35 IST in the msg91testwhatsapp company, through the `msg9-test` connector (MSG91 dev, `https://test.msg91.com/api/v5/campaign/api`). 8 calls, 3 of them writes approved by Rashi. Nothing was sent. Calls: [API calls](2026-12-11-campaign-scc11-retest-api-calls.md). Earlier result: [10 Dec re-test](2026-12-10-campaign-retest-report.md) (item 1).

**Bug (High):** `PUT /{slug}/flowActions/{id}` with `channel_id: 3` turns an SMS step into a WhatsApp step with no integrated number, and the campaign stays complete and active.

**Result: still open.**

## Steps

1. Created a clean single-channel SMS campaign, `QA SCC11 Retest 11 Dec` (id 11566), with a real approved SMS template. It came back complete and active, with SMS step 29028.
2. Sent `PUT /qa-scc11-retest-11-dec/flowActions/29028` with body `{"channel_id": 3}`. Answer **200**, no warning.
3. Read the campaign, its list entry and its launch fields.
4. Archived the test campaign.

## What the API did

| Check | Before | After `channel_id: 3` |
|---|---|---|
| Step's channel | SMS (2) | **WhatsApp (3)** |
| Step's settings | `sms_type`, `short_url`, SMS template | the same SMS settings; **no `integrated_number`**, no language |
| Step `is_completed` | 1 | **1** |
| Campaign `is_complete` / `is_active` | true / true | **true / true** |
| List entry `channels` | SMS | WhatsApp |
| Campaign start type (`module_data.op_start_type`) | SMS | **still SMS** (the step is now filed under `Whatsapp`) |
| Launch form (`GET /campaigns/{slug}/fields?source=launchCampaign`) | - | asks only for `mobiles` and `var1`, offers "WhatsApp prices"; no sign that the step cannot send |

So the campaign looks ready to launch as a WhatsApp campaign, but its only step has no WhatsApp number, language or WhatsApp template.

## Docs

The Update a node page now says `channel_id` is "accepted, but do not change a node's type; create a new node instead." That tells agents not to do it, but the API still accepts it. The fix belongs in the API.

## Suggested fix (for the Campaign team)

- Reject a `channel_id` that differs from the node's current channel (412, "A node's channel cannot be changed; create a new node"), or ignore it, as `PUT /channelCampaign/{slug}` already does.
- If channel changes stay allowed: validate the new channel's required fields (WhatsApp `integrated_number`, template language), set `is_completed` to 0 when they are missing, recalculate the campaign's `is_complete`, and update `module_data.op_start_type`.

## Also seen

- The archived test campaign shows `is_active: true` in the archived list (LST-03, still open).
- Every response came back as `content-type: text/html; charset=UTF-8` with a JSON body (CON-04, still open).
- `POST /channelCampaign` answered 200 straight away this time (no 502).

## Test data

`QA SCC11 Retest 11 Dec` (id 11566, slug `qa-scc11-retest-11-dec`): archived at 17:36 IST. It can be restored for 30 days with `PATCH /campaigns/qa-scc11-retest-11-dec/restore`.
