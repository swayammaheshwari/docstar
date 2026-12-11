# RCS: fresh-send re-test of Jio delivery failures (RCS-SNT-01, RCS-SNT-04, RCS-SNR-01), 2026-12-11

Re-tested by Claude for Rashi at 16:50 IST in the msg91testwhatsapp company, through the `msg9-test` connector (MSG91 dev, `https://test.msg91.com`). The `MSG91` connector refused its saved sign-in, so the dev connector was used. Ekamula was not used. This follows the log-only [re-check earlier today](2026-12-11-rcs-jio-delivery-recheck.md), which was waiting for approval to send.

Calls: [RCS calls](2026-12-11-rcs-jio-delivery-retest-api-calls.md), [Reports calls](../reports/2026-12-11-rcs-jio-delivery-retest-api-calls.md).

**Result: reproduced. All 3 cases fail exactly as reported: the send is accepted with a request ID, then every message fails in the delivery log.**

## Setup (steps 1 to 3 of the repro)

- Company confirmed as msg91testwhatsapp (the Reports API accepted its company id).
- Both agents are listed and `integrated`: `Trans_testrscfirstsanity` (project `21211212`, Jio) and `iPromo_NewChange` (project `233213wdqweq4134`).
- Template `order_update` already exists and is **approved** on `Trans_testrscfirstsanity`: "Hi {{name}}, your order {{order_id}} has shipped." Nothing had to be created.

## Sends (approved by Rashi, all to one test phone)

| Case | Agent | Request | Messages | API answer | Delivery log (about 75 s later) |
|---|---|---|---|---|---|
| RCS-SNT-01 | `Trans_testrscfirstsanity` | template `order_update`, Rahul / 4521 | 1 | 200, "in process" + request id | failed: `Unauthorized: The request requires user authentication.` |
| RCS-SNT-04 | `Trans_testrscfirstsanity` | template `order_update`, one bulk request: Rahul 101, Priya 102, Aman 103 | 3 | 200, one request id | all 3 failed: `Unauthorized: The request requires user authentication.` |
| RCS-SNR-01 | `iPromo_NewChange` | `text_message` "Hello from QA, reply YES to confirm" | 1 | 200, "in process" + request id | failed: `Failed to fetch token from jio parent.` |

The log shows the template variables filled in correctly for every message, so the request and the template are fine. The failure comes after, on the Jio call.

## Step 8: logs and analytics after the sends

- Today's RCS logs: 6 rows, all failed (the 5 above plus a `Promo_promo` rich card at 12:41 IST, `Unreachable number`, not related).
- 7-day analytics (5 to 11 Dec): 62 submitted, 12 delivered, 50 failed. 11 Dec: 6 submitted, 0 delivered.
- Last 7 days per agent (before today's sends): `Trans_testrscfirstsanity` 23 sends, 0 delivered (21 `Unauthorized`, 2 `Message type not supported.`); `iPromo_NewChange` 2 sends, 0 delivered (both `Failed to fetch token from jio parent.`). Both reasons already appear on 8 Dec.

## Where to look

Unchanged from the bug report: the Jio side. Check the stored Jio credentials of project `21211212` and the Jio parent token of project `233213wdqweq4134`. Both agents still show `integrated`, so nothing in the panel warns that they cannot deliver.

## Notes

- The quickstart links `https://msg91-quickstart.docstar.io/rcs.md` and `https://msg91-quickstart.docstar.io/reports.md`, given by the `msg91_dev` skill, returned 404 "Collection not found". The product docs (`msg91-rcs-dev.docstar.io`, `msg91-reports-dev.docstar.io`) worked.
- The DocStar daily log (org 577) could not be written: the DocStar connector answered 403 "Invalid organization".
