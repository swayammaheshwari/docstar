# Campaign: inconsistent campaign counts (4,717 / 4,148 / 4,147), 2026-12-11

Checked by Claude for Rashi at 17:15 IST in the msg91testwhatsapp company, through the `msg9-test` connector (MSG91 dev, `https://test.msg91.com`). Read-only, 13 calls. Calls: [API calls](2026-12-11-campaign-count-check-api-calls.md).

Original report: Slack canvas "Report - BUGS of MCP", Batch 5 (Campaign part), Low: "the same account returned 4,717, 4,148 and 4,147 campaigns in different chats." See [2026-12-10.md](2026-12-10.md).

**Result: not an API bug. The numbers come from two different filters of `GET /campaigns`, plus normal day-to-day change. The fault is in how the answer was given: the chats did not say which campaigns they were counting.**

## Counts today (`totalEntityCount` of `GET /api/v5/campaign/api/campaigns`)

| Query | What it counts | Total |
|---|---|---|
| no filter (default) | complete **and** active only | **4,149** |
| `is_active=false` | complete but inactive | 18 |
| `getAll=true&is_complete=true` | all complete | 4,167 (= 4,149 + 18) |
| `getAll=true&is_complete=false` | incomplete (drafts) | 554 |
| `getAll=true` | every campaign | **4,721** (= 4,167 + 554) |
| `getArchived=true` | archived in the last 30 days (not in the totals above) | 12 |

The parts add up exactly, so the API is consistent.

## What explains the three numbers

- **4,717** matches `getAll=true` (every campaign, drafts included). It was 4,720 on 10 Dec and is 4,721 today.
- **4,148 and 4,147** match the default list (complete and active only), which is 4,149 today. The default leaves out the 554 drafts and the 18 inactive campaigns, a gap of 572.
- The 1-campaign difference between 4,148 and 4,147 is normal change between chats: the account gains a few campaigns a day (9 on 8 Dec, 3 on 9 Dec in the active list) and QA archives test campaigns (12 archived in the last 30 days).

## Stability and paging

- Repeating the default and `getAll=true` calls a few seconds later gave the same totals (4,149 and 4,721).
- Paging the whole default list at 1,000 per page (5 pages) returned 4,149 rows, 4,149 unique ids, no repeats and no gaps, all complete and active. Counting page by page gives the same number as `totalEntityCount` (LST-09 still not reproduced).

## Fix

- Docs: already correct. The List campaigns page says the default lists only complete and active campaigns.
- Quickstart rule to add (Campaign): for "how many campaigns", call `GET /campaigns?getAll=true&itemsPerPage=1`, report `totalEntityCount`, and say what it includes (drafts and inactive yes, archived no). If the user wants live campaigns only, use the default list and say "complete and active".

## Also seen

- The archived campaign "QA Retest Bogus 10 Dec" still shows `is_active: true` in the archived list (LST-03, still open).
- Every response came back as `content-type: text/html; charset=UTF-8` with a JSON body (CON-04, still open).

## Re-test after the rule was published (17:24 IST)

- Rashi published the rule on the Campaign collection's "Overview and quickstart" page. An agent reaches it: the collection index says to read that page first.
- Following the rule gives **4,721 campaigns (drafts and inactive included, archived not)**, with 12 archived counted separately: the same as at 17:15.
- **Problem:** the publish replaced the whole page. It now holds only the new rule; the base URL, auth, flow checks, "queued is not sent", "sends need a yes" and the checklist are gone. The page has to be restored with the rule added as its own section.
- The `msg91-quickstart.docstar.io` pages (`campaign-and-oneapi.md`, `llms.txt`) return 404, so the quickstart links in the `msg91_dev` skill do not work.
- A real fresh-chat check still has to be done in a new chat (this chat already knew the answer).

## Page restored (17:27 IST)

- Rashi restored the "Overview and quickstart" page and published it (11:57 UTC). The saved and the published copies match: sections 1 to 7 are back, the count rule is section 8 with the full URL, and the checklist has a "Campaign counts say what they include" item.
- Left to fix: the page description was regenerated from the rule alone ("Learn how campaign counts are determined via the API ..."), and that is what the collection `llms.txt` shows next to the page. Small things: the page title is plain text, not a heading, and the section headings are now level 4.
