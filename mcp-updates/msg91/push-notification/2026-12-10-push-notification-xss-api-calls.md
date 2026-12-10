# Push Notification: XSS reproduction - API calls (10 Dec 2026)

Goal: reproduce the 9 Dec triage note ("Popup push template accepts script/onerror content, template 1179; Message type rejects it with a 400") and confirm whether the Custom type has the same gap.

Base URL: `https://test.msg91.com`. Auth: `Authorization: Bearer <token>` (MSG91 dev connector, token filled by the connector).

Payload used in all three calls (before base64): `<html><body><img src=x onerror=alert(document.cookie)><script>alert(1)</script></body></html>`

### 1. Confirm the known finding: re-read template 1179

`GET /api/v5/pushNotifications/client-panel-template/?template_name=qa_push_1208_xsspop`

Response: **200**
```json
{
  "status": "success",
  "hasError": false,
  "data": {
    "template_data": [{
      "template_id": 1179,
      "name": "qa_push_1208_xsspop",
      "message_type": "Popup",
      "active_version_content": "<img src=x onerror=alert(1)><script>alert(2)</script>"
    }]
  }
}
```
Verdict: confirmed. The stored content is the raw, unescaped payload - it round-trips through GET unchanged.

### 2. Create a new Popup template with the same class of payload

`POST /api/v5/pushNotifications/client-panel-template/`
```json
{
  "template_name": "qa_xss_popup_1210",
  "content": "<base64 of the payload above>",
  "message_type": "Popup",
  "variables": []
}
```
Response: **200**
```json
{ "status": "success", "hasError": false, "data": "Template created successfully.", "errors": null }
```
Verdict: fail (confirms the gap). Created as `template_id: 1205`.

### 3. Create a new Custom template with the same payload

`POST /api/v5/pushNotifications/client-panel-template/`
```json
{
  "template_name": "qa_xss_custom_1210",
  "content": "<same base64>",
  "message_type": "Custom",
  "variables": []
}
```
Response: **200**
```json
{ "status": "success", "hasError": false, "data": "Template created successfully.", "errors": null }
```
Verdict: fail. Created as `template_id: 1206`. This was not in the 9 Dec note - Custom has the same gap as Popup.

### 4. Same payload with `message_type: Message` (control)

`POST /api/v5/pushNotifications/client-panel-template/`
```json
{
  "template_name": "qa_xss_msg_1210",
  "content": "<same base64>",
  "message_type": "Message",
  "variables": []
}
```
Response: **400**
```json
{ "status": "fail", "hasError": true, "data": null, "errors": "For message type notification script is not allowed." }
```
Verdict: pass for Message - this is the filter that Popup and Custom are missing.

### 5. Read back template 1205 (Popup) to confirm the stored content is unescaped

`GET /api/v5/pushNotifications/client-panel-template/?keyword=qa_xss_popup_1210`

Response: **200**, `active_version_content` is the literal `<img src=x onerror=alert(document.cookie)><script>alert(1)</script></body></html>` string - not HTML-entity-encoded.

Verdict: fail. The same un-sanitized string that was rejected for `Message` is stored and served back as-is for `Popup`/`Custom`.

## Not run

- Sending/delivering an actual push with these templates - would require a live device/browser subscription and fires a real notification; not run without explicit confirmation.
- Testing other payload shapes (`<svg onload=...>`, `javascript:` URLs, event handlers without `<script>`) to map exactly which substrings the Message-type filter blocks - would help scope a fix but wasn't necessary to confirm the gap.

## Templates left behind (no delete endpoint exists for templates)

- `1179` - `qa_push_1208_xsspop` (Popup) - from the original 9 Dec triage, pre-existing.
- `1205` - `qa_xss_popup_1210` (Popup) - created today.
- `1206` - `qa_xss_custom_1210` (Custom) - created today.

These should be removed by someone with panel/DB access when the fix ships; there is no API to delete a template or template version.
