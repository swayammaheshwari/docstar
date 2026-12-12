# Pending: General

Owner: none, by design. General is a common area, not a service, so nobody owns it. Folder: [general](../../../mcp-updates/msg91/general/OVERVIEW.md). Updated 2026-12-10.

Remaining work for this service. Tick an item and move it to the module's `TASKS.md` as a Done bullet when it is finished.

## Open

- [ ] Test `msg91_internal` (MSG91 Dashboard APIs) end to end.
- [ ] Add pages for Hello, OTP and Subaccount to the quickstart collection once their docs links exist.
- [ ] Report the `create_page` timeout ("connector's server isn't responding") in Slack #docstar-internal, per the compulsory memory rule.
- [ ] Ask each owner to review their quickstart rules and re-test the bugs they came from (Rashi: Reports, Campaign, RCS, One API; Yogesh: Email, WhatsApp, OTP, Push, Short URL; Swayam: SMS, Voice, Numbers, Nameplate).
- [ ] Rewrite the 4 quickstart pages that are still empty on the published site: `email`, `file-hosting`, `otp-widget`, `push-notification` (Yogesh's). Done 10 Dec for `voice`, `numbers`, `sms`, `nameplate` and `user` with `PUT /orgs/83451/pages/{id}` + `PATCH .../state` (the old `ydoc` write never persisted; reported in #docstar-internal).
- [ ] Check how the quickstart pages render on https://msg91-quickstart.docstar.io: the editor stored bold-plus-code text with `&#x20;` escapes; confirm they look right.
