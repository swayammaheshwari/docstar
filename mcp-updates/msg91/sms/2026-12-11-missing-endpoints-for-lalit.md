# Missing endpoints (SMS, Numbers, Voice) to share with Lalit, 11 Dec 2026

Checked by Claude for Swayam against the published docs collections (SMS dashboard, Reports dev, Numbers dev) and the 11 Dec connector checks ([canvas gaps check](2026-12-11-canvas-gaps-check.md)). Nothing here was sent to anyone: Swayam shares it himself.

## SMS: endpoints that do not exist (MSG91 to build)

| # | Missing | What exists today | Evidence |
| --- | --- | --- | --- |
| 1 | List archived templates | Only archive actions: `addTemplateToArchive`, `archiveDltAiTemplate`. The template list ignores archive filters (4 variants tried) and never returns archived rows | 11 Dec check |
| 2 | Upload a CSV and send bulk SMS | `Send SMS` only (recipients in the body) | not in the SMS dashboard or SMS collections |
| 3 | Add or set a fallback template | none | not in the collections |
| 4 | Duplicate a template | `addTemplate`, `addTemplateVersion` only | not in the collections |
| 5 | Export a template | none (`exportBlockedNumbers` exists, for blocked numbers only) | not in the collections |
| 6 | Send SMS without a template (manual or custom text) | `Send SMS` needs a template id | 11 Dec check |
| 7 | Add a sender id | `getSenderIds` (list) only | collection list |
| 8 | Delete a webhook (also update or edit one) | Reports webhooks: Create Webhook, List Webhooks, Dry Run Webhook, Preview Dry Run Variables, Get Config Options, List Webhook Logs | Reports dev collection |
| 9 | Edit the scopes of a blocked number | Blocked numbers: `getBlockedNumbers`, `addBlockedNumbers`, `deleteBlockedNumbers`, `exportBlockedNumbers` | SMS dashboard collection |

## SMS: canvas items that are NOT missing

- **Unblock a blocked number** (canvas SMS 14): `deleteBlockedNumbers` exists (POST). The canvas says "returns 404"; I have not re-run it because it would block then unblock a real number. Needs a yes to retest.
- **Message decoding** (canvas SMS 15): `messageDecodingStatus` and `enableDisableDoubleDecode` exist.
- **Add a sender id fixed list route**: `getSenderIds` was added 11 Dec (list only).

## SMS: bugs (not missing endpoints)

- Block number call fails with "Mobile Numbers Missing" for `mobile` and for `mobiles` (SMS-BLK-02); the docs don't say what the body needs.
- Template count: connector says 84 (85 now); panel says 182. Not reproduced on dev; needs the account.
- SMS stuck in pending, not delivered (needs a real send to reproduce).

## Numbers (reported to Lalit on 10 Dec, still open)

- Numbers is missing from the connector's top-level docs list.
- No list of webhook events (callbacks are readable from the integrated numbers list).
- No release of integrated numbers.
- Bugs: HELLO inbound set with no balance check (NUM-UPD-13), callback header values unmasked, rename returns an empty callbacks list, search total does not match rows, available long codes paged call empty.

## Voice (already reported to the Voice dev team on 11 Dec)

- No endpoint to add (buy) a number, no teams endpoint, blank IVR flow editor in the panel, sip-credentials IDOR check, SIP password issued on GET.
