# RCS: re-check of Jio delivery failures (RCS-SNT-01, RCS-SNT-04, RCS-SNR-01), 2026-12-11

Re-checked by Claude for Rashi through the `msg9-test` connector (MSG91 dev). Calls: [RCS calls](2026-12-11-rcs-jio-delivery-recheck-api-calls.md), [Reports calls](../reports/2026-12-11-rcs-jio-delivery-recheck-api-calls.md). Original report: Slack canvas "Report - BUGS of MCP", Batch 2 (9 Dec), see [2026-12-09.md](2026-12-09.md).

**Result: still failing (from the logs). No send was made today yet, so there is no 11 Dec data point.**

## What the logs show (9 to 11 Dec)

| Agent (project_id) | Status in agent list | Sends | Delivered | Failure reason |
|---|---|---|---|---|
| `Trans_testrscfirstsanity` (`21211212`) | integrated | 9 | 0 | `Unauthorized: The request requires user authentication.` (all 9) |
| `iPromo_NewChange` (`233213wdqweq4134`) | integrated | 1 | 0 | `Failed to fetch token from jio parent.` |
| `Promo_promo` (`90ef7ac8-…`) | integrated | 11 | 9 (read) | 2 `Unreachable number` |

- The last failing send on `Trans_testrscfirstsanity` was 10 Dec 14:52 IST; every send since 9 Dec failed the same way, across templates (`order_update`, `new_arrivals`, `testing_hedwig_r_*`) and a rich card.
- `Promo_promo` delivered and was read 9 times on 10 Dec 15:27 IST, so the RCS pipeline itself works. The failures are tied to the two agents' credentials (agent auth on `Trans_testrscfirstsanity`, the Jio parent token on `iPromo_NewChange`).
- Both broken agents still show `integrated` in `check-rcs-integration`, so nothing in the agent list warns that they cannot deliver.

## 7-day analytics (5 to 11 Dec)

56 submitted, 12 delivered (all read), 44 failed. The canvas figure "3 of 218" was from an earlier window; the delivered share is still low, and the 9 delivered on 10 Dec all came from `Promo_promo`.

## Re-check at 16:31 IST

No new sends on either agent since 10 Dec. The only send today was a `Promo_promo` rich card (failed: unreachable number). Both agents still `integrated`. Status unchanged: still failing on the last data; a fresh send is needed to confirm today.

## Next step

A fresh text send on each of the two agents, then a log read, to get a current result. Waiting for approval (sends a real RCS message).

**Done at 16:50 IST:** the fresh sends reproduced the bug on both agents. See [2026-12-11-rcs-jio-delivery-retest.md](2026-12-11-rcs-jio-delivery-retest.md).
