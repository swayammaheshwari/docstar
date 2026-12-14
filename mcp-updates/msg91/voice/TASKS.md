# Voice: task log

Provider: MSG91. Module: Voice MCP (`msg91_voice_dev`). Owner: Swayam Maheshwari. Newest date first. Rules: [memory/log-every-task-under-its-module.md](../../../memory/log-every-task-under-its-module.md).

## 2026-12-14

- **Update the BUGS canvas with the Hello team reason for Voice teams** (Done, Claude for Swayam): in canvas F0CQQEND2AH, Voice item 3 and Re-testing item 7 now say Swayam discussed it with the Hello team, who will add it after their deployment.
  - Note: Slack rewrote Segmento item 3 ("Adding contacts through CSV") with stray bold markers when both callouts were saved; its text is unchanged.
- **Record the Hello team decision on Voice teams** (Done, Claude for Swayam): Swayam discussed the "no teams endpoint in Voice" item with the Hello team; they will add it after their deployment. This is the proper reason Suhani asked for. Teams stay with Hello (the Voice quickstart rule is unchanged).
  - Open: after the Hello deployment, re-check that teams can be listed and created through the Hello module and update the canvas.
- **Review the BUGS canvas and list what is remaining** (Done, Claude for Swayam): read canvas F0CQQEND2AH; open items for this module are listed in the report. Files: [canvas review](../2026-12-14-canvas-review-whats-remaining.md)
  - Open: sip-credentials IDOR check; proper reason for the teams item; log timezone.

## 2026-12-12

- **Create IVR flow `qa_user_test_flow` with playback step `qa_user_test_play`** (Done, Claude for Rashi): through the msg9-test connector, after Rashi's yes, `POST /api/v5/voice/flow/` created flow 2141 (`module_type: flow`, time zone Asia/Kolkata), and a second `POST /api/v5/voice/flow/` with `module_type: playback` and `flow_id: 2141` added playback step 2378. A read-back with `GET /api/v5/voice/flow/2141` shows the step in the flow. Five calls, no crashes. [API calls](2026-12-12-voice-ivr-flow-create-api-calls.md)
  - Open: the step has no audio file and the flow has no start step, so both show `is_completed: 0` and the flow can't run a call yet. Needs a voice file chosen by Rashi and a yes for the `PUT /api/v5/voice/flow/` update.
  - Open: the Voice quickstart page named in the `quickstart-msg91-dev` skill (`msg91-quickstart.docstar.io/voice.md`) could not be fetched (client error); the Voice overview page was used instead.
## 2026-12-11

- **Close the Voice items on the Report canvas** (Done, Claude for Swayam): VOICE block in the issues callout now shows add number, teams and the blank IVR editor as closed with Tanishka's replies, and the +91 fix. Quickstart links use the GitHub Pages URL.
- **Add the blocked-prefix and queued-call rules to the Voice quickstart** (Done, Claude for Swayam): a call can be queued and still fail (read the call log), a blocked-prefix failure is fixed with the blocked-prefix endpoints (with a yes), and the caller id must be a real number with balance and a plan (8585478547 is invalid; use 917314848...). Live on the Voice overview page (version 5) and in [QUICKSTART.md](QUICKSTART.md).
- **Place a "Hello from MSG91" call to Swayam** (Done, Claude for Swayam): created template `msg91_hello` (id 11611) and sent it from caller id 8585478547; the API said queued but the call failed with "Outbound restricted due to blocked prefixes (91)", no charge. File: [2026-12-11-voice-hello-call-test.md](2026-12-11-voice-hello-call-test.md). Second try from 917314848010 also failed the same way. Tanishka answered: use a 917314848... DID with balance and a plan, and unblock via the API. With Swayam's yes, +91 was unblocked on number 432 and the third call completed (charged 0.1). A fourth call with template `msg91_testing_team` ("This call is from the MSG91 testing team") also completed.
- **Add the numbers and teams rule to the Voice quickstart** (Done, Claude for Swayam): Tanishka replied on 11 Dec: sip-credentials IDOR not an issue (company from the authkey, agent checked against it), SIP password on GET not an issue for now, blank IVR screen is a UI issue, number buying is the Subscription service (a subscribed number is added to Voice) and teams are Hello's. Quickstart changed: any number question goes to the Numbers module, teams to Hello, and the IDOR wording removed. Live on the Voice overview page (version 4) and in [QUICKSTART.md](QUICKSTART.md).
- **Send the blank IVR screen correction to #voice-dev** (Done, Claude for Swayam): replied in the thread under our earlier message (11 Dec) with the short finding and a link to the [detailed report](2026-12-11-voice-ivr-blank-screen-check.md). Tanishka's DM was not corrected.
- **Check the blank IVR screen in the panel** (Done, Claude for Swayam): reproduced on flows 2139 and 2135; the flow API returns full data but the editor throws `Cannot read properties of null (reading 'filter')` in `topLevelNodes`, so the canvas is empty for any flow. A panel front-end bug, not API-specific. [Report](2026-12-11-voice-ivr-blank-screen-check.md). Not yet told to the Voice team.
- **Post the Voice items in #voice-dev** (Done, Claude for Swayam): short message on 11 Dec with the IDOR check, SIP password on GET, blank IVR screen and the buy-number and teams gaps (same items as the DM to Tanishka).
- **Report the Voice items to Tanishka** (Done, Claude for Swayam): DM on 11 Dec with the possible IDOR on sip-credentials, the SIP password changing on every GET, the blank IVR screen from the QA canvas, and the missing buy-number and teams endpoints, with a link to the [re-check report](2026-12-10-voice-recheck.md). Waiting for her reply.

## 2026-12-10

- **Re-check the open Voice canvas items** (Done, Claude for Swayam): 5 calls plus docs review. The P1 "no create-flow / add-flow-step / create-voice-file / update-template" claim is out of date (docs now have them), so a quickstart rule is stale; no-buy-number and no-teams gaps still true; SIP-credentials IDOR still unproven (fake agent refused with 404). Files: [report](2026-12-10-voice-recheck.md), [API calls](2026-12-10-voice-recheck-api-calls.md)
  - Open: dev check of the IDOR, report the gaps to #voice-dev, panel check of the blank IVR screen.
- **Fix the stale Voice quickstart rule, repo and published page** (Done, Claude for Swayam): the "no create-flow / add-flow-step / create-voice-file / update-template" rule is replaced by rules for creating and updating flows, files and templates, incoming-call routing, and the real gaps (no buy-number, no teams endpoint); the SIP rule now says each call issues a new password. The published page was empty (the earlier `ydoc` write never persisted), so the whole corrected text was written with `PUT /orgs/83451/pages/v34KZopT8xEi` and published with `PATCH .../state` (version 4, live at https://msg91-quickstart.docstar.io/voice). Files: [QUICKSTART.md](QUICKSTART.md)
  - Open: the `numbers`, `sms`, `nameplate` and `user` quickstart pages have an empty body on the published site too (reported in #docstar-internal).
- **Write the quickstart rules from the bugs** (Done, Claude for Swayam): rules drafted from the tests and the 9 Dec QA canvas, approved by Swayam, saved as [QUICKSTART.md](QUICKSTART.md) and published on the quickstart page. Open: owner to re-test whether each bug is still present and trim rules that are fixed.
- **Add the Voice overview page** (Done, Claude for Swayam): [OVERVIEW.md](OVERVIEW.md) with the servers, docs links, quickstart page, test status and what is left to test.
- **Add the Voice page to the msg91 quickstart collection** (Done, Claude for Swayam): one-line page linking the dev API docs, published in collection `NPEwf_8joJVu` (org 83451). Files: [quickstart collection log](../general/2026-12-10-quickstart-collection.md)

## 2026-12-10

- **Move the /reports route findings to Reports** (Done, Claude for Swayam): report-logs and analytics calls (6 calls) and their 8 findings, including the country and timezone mismatches, now live in [reports](../reports/2026-12-09-voice-report-endpoints-test.md) and are cleared from the Voice report and API calls files. Voice keeps 17 calls and 9 findings.

## 2026-12-09

- **Save #voice-dev as the Voice bug channel** (Done, Claude for Swayam): channel `C0BGKLKKA8H` saved in `data/service-channels.json` and in the Voice `ABOUT.md`, so future Voice bugs go there. Commit `3b7d607`.
- **Send the Voice bugs to Slack** (Done, Claude for Swayam): the 14 numbered bugs and mismatches from the test were posted to #voice-dev (message ts 1796811231.268109). File: [test report](2026-12-09-voice-mcp-test.md)
- **Save the called APIs with payload and response** (Done, Claude for Swayam): the 23 calls, redacted, in the format of the compulsory memory rule. Commit `e8746bc`. File: [API calls](2026-12-09-voice-api-calls.md)
- **Test the Voice MCP, safe write paths** (Done, Claude for Swayam): 12 calls (Send Voice SMS, Execute IVR, Click to Call, Create Template with empty or invalid input, Get Call Recording with fake UUIDs); no call placed and nothing created. Commit `ee086d2`. File: [test report](2026-12-09-voice-mcp-test.md)
  - Open: real send, click-to-call, IVR and template create were not run (they place calls or create data); needs Swayam's yes. The sip-credentials IDOR flagged in the canvas needs a dev check.
- **Test the Voice MCP, read-only endpoints** (Done, Claude for Swayam): 13 calls (agents, call logs, templates, files, report logs, analytics, bad-input cases). Commit `d921958`. File: [test report](2026-12-09-voice-mcp-test.md)
- **Sync QA canvas and Slack findings for Voice** (Done, hourly sync): Suhani's QA bugs for Voice. File: [2026-12-09.md](2026-12-09.md)
- **Record the Voice owner** (Done, Claude for Swayam): Swayam set as owner in `data/owners.json` and `ABOUT.md`. Commit `e5244bd`.
