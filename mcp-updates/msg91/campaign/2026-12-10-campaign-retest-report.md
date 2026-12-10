# Campaign: bug re-test, 2026-12-10

Re-test of the 26 Campaign bugs and the security note from the 7-9 Dec run (MSG91 MCP Test Suite sheet, Campaign tab), through the msg9-test connector on test.msg91.com. Run by Claude for Rashi. Real sends went only to Rashi's own number and email, with her approval. Test campaigns made for this round were archived at the end.

API calls with payloads and responses: [2026-12-10-campaign-retest-api-calls.md](2026-12-10-campaign-retest-api-calls.md) (65 calls, 3 crashed).

## Result

| | Count | Items |
|---|---|---|
| Fixed or not reproduced | 4 | LST-09, DOC-05, CHN-03, template 9046 (part of CHN-08) |
| Partly fixed | 2 | FLW-06, FLW-11 |
| Still open | 18 | SCC-11, SCC-08, FLW-09, CHN-09, CHN-05, CHN-08 (reply-to), FLW-10, FLW-05/08, FLW-04, FLW-16, LST-05, LST-01, SCC-01, DOC-01, FLW-01, CON-04/CRT-02, CRT-03, CHN-10 |
| Gaps still open | 3 | CRT-09, FLW-19, LST-03 |
| Security note | still open | more detail found (below) |

## Item by item

High
1. **SCC-11** still open: `PUT /{slug}/flowActions/{id}` with `channel_id: 3` turns an SMS step into WhatsApp with SMS settings and no number; the campaign stays complete and active. The single-channel `PUT /channelCampaign/{slug}` now ignores `channel_id`.
2. **SCC-08** still open: template `bogus123` accepted, campaign complete and active.
3. **LST-09** not reproduced: 26 campaigns at 10 per page gave 26 different ones, no repeats or gaps.
4. **FLW-09** still open: SMS → WhatsApp → SMS loop saved with 200; campaign complete; no warning.
5. **CHN-09** still open: run with `from_email` on an unverified domain submitted and queued by Email with no error. Inbox not checked.
6. **CHN-05** still open: WhatsApp test run with the Hindi language (template approved in English) accepted, "in process". Final delivery not checked.

Medium

7. **CHN-08 (reply-to)** still open: test run with 6 reply-to addresses returns 200 "queued", then the request fails with 422 "The reply to field cannot contain more than 5 emails."; the run still shows Completed.
8. **CHN-08 to CHN-10 (template 9046)** not reproduced: 9046 now returns 404; the template the campaign uses (`testing_hedwig_welcome`) shows Approved and active.
9. **FLW-10** still open: unconnected RCS and Script steps not flagged; campaign complete.
10. **FLW-05, FLW-08** still open: empty A/B split and empty event-filter step count as completed; campaign complete.
11. **FLW-04** still open: new wait with 0 delay is `is_completed: true`.
12. **FLW-06** partly fixed: saving 60/60 on update now returns 412 "The sum of all funnels must have a total 100"; adding a step with 60/60 still saves 50/50 silently (now described in the docs).
13. **FLW-11** partly fixed: after deleting a step, the parent's `op_goto` is cleared but `op_goto_type` stays; the next read worked (no "System Error").
14. **FLW-16** still open: script errors return Java stack traces with internal class names; `fields: ["name"]` gives an inner 500 under HTTP 200. New: `hasError` is `false` when the script fails.
15. **LST-05** still open: name search without `getAll=true` misses drafts (documented behaviour).
16. **LST-01** still open: empty drafts have `is_active: true`.
17. **SCC-01** still open: short `sms_type` form gives 412 "sms_type field is required".
18. **DOC-01** still open (docs search knows nothing about campaigns). **DOC-05** fixed: the quickstart names the real tools.
19. **FLW-01** still open: WhatsApp language, number and type, and the RCS project, are saved as null on the template.

Low or gaps

20. **CON-04, CRT-02** still open: JSON sent as `text/html`; `errors` is a list on 412 and a string on 404.
21. **CRT-03** still open: "The name format is invalid." does not say what is allowed.
22. **CRT-09** gap: no template-gallery API.
23. **FLW-19** gap: no visual diagram, only the flow as links.
24. **LST-03** gap: archived list has no archive date or archived-by; archived campaigns still show `is_active: true`.
25. **CHN-03** fixed: the undocumented `sender` field is no longer stored (still accepted without a warning).
26. **CHN-10** still open: run shows `need_validation: false` with `validateBeforeSend: true`.

Security (dev team review)
- Still open, with more detail: a script error message includes the full server-side wrapper source that runs user scripts, naming a host service object with an API-call method and fields the script can overwrite. The same text is stored on the step and returned to anyone who can read the campaign. Whether Java/Graal internals are reachable was not confirmed (names-only check, nothing used). Details are kept out of this public repo.

## New issues found in this round

- **Late write after 502:** `POST /channelCampaign` returned Bad Gateway, but the campaign was created about 40 s later; a retry then failed with "name has already been taken".
- **`+` removed from script code:** code saved through the API has every `+` turned into a space before it runs (looks like URL decoding), so scripts that use `+` break. An array literal also did not survive.
- **Script dry run `hasError: false` on failure** (docs say `true`).
- **Run status:** a run whose only request failed still shows Completed (also seen on 10 Dec read-only round, run 999733).
- **Email templates list** shows an internal staging host name in its pagination links.
