# Push Notification: template XSS - confirmed and scope widened (10 Dec 2026)

Follow-up to the 9 Dec triage note in [2026-12-09.md](2026-12-09.md) ("Triage, push template XSS: a Popup push template accepts script/onerror content (template 1179). The Message type rejects it with a 400.").

## Finding

`POST /api/v5/pushNotifications/client-panel-template/` has a content filter that blocks `<script>`/event-handler HTML, but it is **only applied when `message_type: "Message"`**. `Popup` and `Custom` skip the filter entirely: the same raw payload is accepted (200), stored, and returned verbatim on a later GET.

Severity: this is not cosmetic. Per the docs, `Popup` and `Custom` templates are rendered as real HTML/JS inside the receiving end-user's browser (that's what `horizontal_position`/`vertical_position`/`height`/`width` are for). Anyone who can create or edit a Popup/Custom template can inject `<script>` that executes in every recipient's browser when the push fires - stored XSS delivered at the scale of the push channel (cookie theft, credential-harvesting overlays, redirects, etc.).

## What's new since 9 Dec

- Confirmed the original finding still reproduces exactly as logged (template 1179).
- **Custom has the same gap as Popup** - not noted on 9 Dec. Verified with a fresh template (1206).
- Confirmed the stored content round-trips unescaped through GET, so this is a true stored-XSS primitive, not just an accepted-on-write quirk.
- Confirmed the control case: the identical payload against `message_type: "Message"` is rejected with `"For message type notification script is not allowed."` - proving the team already has this filter, it's just not wired up for the other two types.

Full request/response evidence: [2026-12-10-push-notification-xss-api-calls.md](2026-12-10-push-notification-xss-api-calls.md).

## Repro (minimal)

```
POST https://test.msg91.com/api/v5/pushNotifications/client-panel-template/
Authorization: Bearer <token>
Content-Type: application/json

{
  "template_name": "xss_poc_popup",
  "content": "<base64 of: <img src=x onerror=alert(document.cookie)><script>alert(1)</script>>",
  "message_type": "Popup",
  "variables": []
}
```
→ 200 "Template created successfully."; GET it back and the script tag is intact. Swap `message_type` to `"Message"` with the same payload → 400.

## Suggested fix

Apply the same content filter used for `Message` to `Popup` and `Custom` before accepting `content` on both create (`POST .../client-panel-template/`) and new-version creation.

## Status

Open. No fix applied here - this is a report only. Templates `1179`, `1205`, `1206` are left in test.msg91.com as evidence (no delete-template endpoint exists); clean up once the fix ships.

## Where to send this

No Slack bug channel is configured yet for `push-notification` in `data/service-channels.json` (only `voice` has one as of this writing). Owner on record: Yogesh (`data/owners.json`). Add a channel there when one exists, then post this per [memory/report-docstar-mcp-problems.md](../../../memory/report-docstar-mcp-problems.md) conventions (this is an MSG91-service bug, not a DocStar-MCP-itself bug, so it's a repo report, not a #docstar-internal post).
