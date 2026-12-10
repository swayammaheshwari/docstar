# Campaign and OneAPI: read-only test report, 2026-12-10

Run by Claude for Swayam through the msg9-test connector (MSG91 dev, `mcp.docstar.io/connector/msg91_dev`), base `https://test.msg91.com/api/v5/campaign/api` (OneAPI: `/api/v5/oneapi/api`), Bearer auth filled in by the connector. Only GET calls; nothing was created, changed or sent.

API calls with payloads and responses: [Campaign](2026-12-10-campaign-api-calls.md), [OneAPI](../one-api/2026-12-10-one-api-read-round-api-calls.md).

## Result

**PASS with 2 API failures.** 36 calls: 34 pass, 2 fail, 0 crashed. Both failures are in the connector, not the Campaign API.

| Module | Calls | Pass | Fail |
|---|---|---|---|
| Reference data | 8 | 8 | 0 |
| Campaigns | 15 | 13 | 2 |
| Logs and reports | 10 | 10 | 0 |
| OneAPI | 3 | 3 | 0 |

The Campaign gateway accepts the connector's `Authorization: Bearer` sign-in.

## Bugs and issues

MSG91 Campaign backend:
1. **A failed send is reported as Completed.** Run 999733 of `sms-test` is `Completed` at run level and its SMS node log is `Completed` with `no_of_records` 0 and an empty `ref_id`, but the node's only request is `Failed` with "No Mobile Found!". The Segmento contact had `mobiles: null` and the run was accepted without validation. The node's `processed_data` also says 0 failed, while channel analytics say 1 failed. (calls 11, 23, 25, 27, 28, 29)
2. **Wrong status codes.** An unknown slug returns 401 on six campaign endpoints (docs) but 404 on "Get a campaign" (call 22); an invalid snippet `version` returns 401; reversed dates return 403 (call 26). Expected 404 for not found and 400/422 for bad input.
3. **Launch API sample `endpoint` is a bare path** (`sms-test/run`), not a callable URL. (call 18)
4. **JSON sent as `text/html`.** Every response has `content-type: text/html; charset=UTF-8`.
5. **Country list errors** in List conditions: Dominican Republic and Puerto Rico twice, "Qata" for Qatar, British Virgin Islands coded VI and US Virgin Islands coded VQ, trailing spaces in many names. (call 9)
6. **Run sources named by number** ("1100", "300"); docs describe word codes, the API returns numbers. (call 8)
7. **OneAPI run list order** is not newest first as documented; the `status` filter now works although the docs say it is ignored. Error runs show no reason in the list. (OneAPI calls 2, 3)

Needs confirming with MSG91:
8. **Two company ids for one sign-in.** Campaign run logs and OneAPI run logs carry different `company_id` values (redacted). The sign-in also sees 4,720 campaigns made by many staff users, including system campaigns such as `subscription_insufficient_balance`. (call 1, call 31, OneAPI call 2)

DocStar connector (msg9-test):
9. **Upstream 401 bodies are hidden.** When the API answers 401, the connector returns a generic "refused as unauthorized" tool error instead of the status and body. This API uses 401 for "unknown slug" and "invalid version", so those documented cases can't be checked through the connector. (calls 19, 21)

## Not tested

All write and send endpoints (create, update, archive, restore, copy; flow actions; run, test run, re-run; pause, play, stop, retry; OneAPI run and flow changes), `fields?sync=true` (a GET that writes), and List nodes behind each A/B branch (no A/B node in the test campaigns). Full list in the calls files.
