# BUGS canvas review: what is remaining (14 Dec 2026)

Canvas F0CQQEND2AH "Report - BUGS of MCP" (Suhani Jhawar), read on 14 Dec. In this canvas **strikethrough or italic text means done or fixed**; plain text is still open. Only plain lines are counted below. Names are Slack mentions as written in the canvas.

## Swayam's modules (Voice, User, SMS, Numbers, Subscription)

### SMS
- **Export a template:** no endpoint. Yogesh's side says fixed, Swayam's check says not fixed. Open.
- **Delete a webhook:** no endpoint. Same: marked fixed by the dev side, not fixed per Swayam. Open.
- **Edit the scopes of blacklisted numbers:** no endpoint. Same disagreement. Open.
- **CSV upload and bulk SMS:** no endpoint. Open with MSG91 (marked "dependent, bulk SMS working").
- **Wallet deduction to buy a plan:** question whether this should be allowed and whether it is safe, asked of the tagged MSG91 person (is it discussed and authorized?). No answer yet.
- **Batch 2 items:** SMS-CON-03 `/api/v5/flows` rejects the Bearer token (reported). Reject reason contradicts DLT status and log timestamp order (tagged to the MSG91 dev). Open.
- **Our own test findings (not in the canvas yet):** the 4 P2 bugs and the 19-bug list in [mcp-updates/msg91/sms/2026-12-09-sms-bugs-index.md](sms/2026-12-09-sms-bugs-index.md). No SMS bug channel is saved.

### Numbers
- **Numbers module hard to find:** it is missing from the connector's top-level docs list, so a numbers question lands on WhatsApp or SMS numbers. The quickstart skill was updated on 14 Dec (new "Numbers questions" section in msg91_dev). Suhani to re-test in a new chat.
- **Reported to Lalit on 10 Dec, still open:** callback header values not masked, empty callbacks list after rename, search total mismatch (2 numbers vs total 3), NUM-UPD-13 (HELLO accepted with no balance check).
- **Release of an integrated number:** re-test shows the connector still cannot release it (no endpoint). Reported to Lalit, "added endpoint" noted in the canvas, but the re-test says it is not there. Open.

### Voice
- **Possible IDOR, `GET /api/v5/voice/public/sip-credentials/`** (VOI-CRD-01): needs a dev check. Swayam was asked to check all the voice points. Open.
- **No teams endpoint:** Tanishka said teams are handled by Hello Team. Suhani asked for "a proper reason". Reason (Swayam, 14 Dec): discussed with the Hello team, they will add it after their deployment. Waiting on the Hello deployment, then re-check.
- **Timezone** (REP-LOG-15, SMS and OTP logs 5h30 off): with the MSG91 dev. Open (see the SMS bug SMS-B10).

### User and Subscription
- **Change the role of a member:** Yogesh's side says not fixed; Suhani says she tested it and it works and asks for a re-test in a new chat. Needs a re-test.
- **Auth Key page: no endpoint sends the verification OTP** (so `getAllAuthenticationKeys` cannot be unlocked). Open (the struck duplicate in Re-testing is closed, the titled one is not).
- **Subscription issue:** Suhani's DM ("ye dkha tha ?") was passed to Rashi. Open.

## Other modules (not Swayam's)

- **Email:** P1 reports mismatch (EM-RPT-02, `reports-event-wise` returns zeros); `email-logs` Bad Gateway. To be reported to the Email dev. Re-test: the send-test gave a 422 first and worked on retry (MSG91 backend).
- **OTP:** the three failures (verify, resend, voice resend) need a re-check; the retest shows the resend route returns 404 for GET and POST and the docs name the wrong method. Widget "Invisible OTP key" and default country are marked italic (done), not confirmed.
- **Push notification:** template XSS (Popup template accepts script/onerror), to be reported to the push dev. The "recheck this" list is open (old SMTP password printed, JWT-style token, activate without asking, send without a separate yes).
- **RCS:** sends accepted but never delivered (Jio agent token), tagged to Rashi and Yogesh.
- **File hosting:** folder names accept special symbols through MCP, to be reported to the File Hosting dev.
- **URL shortener:** API still accepts a URL with username and password and a `<script>` campaign name (fixed for the AI only); SMS endpoints need an authkey (name the endpoint and report); `m.9m.io` links don't open; custom alias, custom domain, edit and delete are missing; create call needs `request_id` and phone and returns only an id. All with the Short URL team.
- **WhatsApp (reported by another tester):** the UI shows 5 to 6 numbers but Claude shows 3 to 4; unclear which numbers Claude lists; templates not tied to the selected number are shown. Also the 743 total vs 2,225 submitted mismatch.
- **OneAPI:** validation gaps (null mobiles and email, 100 MB attachment, 418 instead of 405, 412 instead of 400), no per-run cost view, the object-sendTo log part.
- **Campaign:** 6 High and 6 Medium items still plain (fake template accepted, loop guard, unverified sender domain, unapproved language, unconnected step, empty A/B split, 0-delay wait, Java stack traces), plus Low: content type, error shape, naming message, no template API, `need_validation`, script-environment review.
- **Segmento:** CSV import through the connector (it only sends JSON, so it cannot attach a file); the connector gap is with MSG91.
- **Nameplate:** phantom thread, drifting `content_expires_at`, empty `text/html` grant response, plan renewal date already past (all plain).

## Suggested next steps for Swayam
1. Re-test "change member role" in a new chat and reply to the Yogesh/Suhani thread.
2. Give Suhani the proper reason for the Voice teams item (Hello Team owns teams, per Tanishka).
3. Decide the Voice sip-credentials IDOR check (dev check or a safe test).
4. Check SMS export template, delete webhook and edit blacklist scopes on the real endpoints and update the canvas (the dev says fixed).
5. Update the Numbers quickstart skill, then answer Suhani's "is this done".
6. Get the SMS bug channel (still no saved channel) and post the SMS bug list.
