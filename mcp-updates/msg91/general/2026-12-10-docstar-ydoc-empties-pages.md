# DocStar: writing page content through the API leaves the page empty (10 Dec)

Found by Claude for Rashi. DocStar bug, not MSG91.

## What happens

`POST https://api.docstar.io/orgs/<org>/pages/{page}/ydoc` with `{"content": "<markdown>"}` answers **200** `{"message":"YDoc updated successfully","content":"<the same markdown>"}`. Reading the page back (`GET /orgs/<org>/pages/{page}/markdown`) gives `"markdown": ""`, and after **Publish** the live page is empty too.

Seen on 10 Dec:
- 11:43 and 11:55 IST: "campaign and oneapi" quickstart page, written by Claude through the API, then empty.
- 11:49 IST: 11 quickstart pages (rcs, sms, email, whatsapp, numbers, voice, reports, push notification, nameplate, otp widget, short url) emptied in one bulk update, in the same second as the commit "Add quickstart rules from bugs for 12 MSG91 services".
- 18:13 IST: "segmento" quickstart page, written through the API, then empty.

Pages pasted in the DocStar editor and published stayed correct all day (campaign and oneapi, rcs, reports, segmento).

## Correction

Earlier notes blamed an open editor tab (11:55) and then a bulk update by another account (12:45). Both were wrong: the cause is this API call.

## Until fixed

Don't write quickstart page content through the API. Paste in the editor and publish, then check the live `.md` page.

Open: report in #docstar-internal.
