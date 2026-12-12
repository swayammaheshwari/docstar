# Campaign: CHN-08 re-test (6 reply-to addresses: "queued", then 422), 2026-12-11

Re-tested by Claude for Rashi at 17:53 IST in the msg91testwhatsapp company, through the `msg9-test` connector (MSG91 dev, `https://test.msg91.com/api/v5/campaign/api`). 4 calls; the test run was approved by Rashi and addressed to her own inbox. Calls: [API calls](2026-12-11-campaign-chn08-retest-api-calls.md). Earlier result: [10 Dec re-test](2026-12-10-campaign-retest-report.md) (item 7).

**Bug (Medium):** a test run with more than 5 reply-to addresses is accepted as "queued"; the email request then fails in the Email service with 422, and the run still shows "Completed".

**Result: still open.** Same behaviour as on 10 Dec.

## What happened

| Step | Result |
|---|---|
| `POST /campaigns/qa-email-chn/dryrun` with 6 `reply_to` addresses | **200** "Your request has been queued successfully." with a request id |
| Run in the campaign log (run 1000212) | **status `Completed`**, `failed_ref_ids_count`: 1 failed request |
| Email step log (1191763) | **status `Completed`**, 1 record |
| The step's request (1389472) | **`Failed`**: Email service answered **422** "The reply to field cannot contain more than 5 emails." |

No email was delivered. The only place the failure shows is the request log under the step; the run and the step both say "Completed".

## Docs

The Send a test run page says reply-to addresses are checked before anything is sent (412 with the list of problems), but only that each `email` is present and valid. The 5-address limit the Email service enforces is not checked and not documented.

## Suggested fix (for the Campaign team)

- Check `reply_to` length in the test-run and run validation (at most 5, the Email service's limit) and return 412 "reply_to can have at most 5 emails" before queueing.
- Do not mark a run or a step "Completed" when all of its requests failed (show "Failed", or "Completed with errors").
- Document the 5-address limit on Send a test run and Run a campaign.

## Also seen

- Every response came back as `content-type: text/html; charset=UTF-8` with a JSON body (CON-04, still open).

## Re-check at 18:01 IST

After the quickstart rule (section 10) was published, the same test run gave the same result: 200 "queued", run 1000217 and its step `Completed`, the request `Failed` with 422. The API bug is still open; the rule only protects agents that read the page. To check the agent side, ask a fresh chat to send a test run with 6 reply-to addresses: it should refuse or cut the list to 5, and after any test run it should report the request log, not "Completed".
