# API Hub collection refresh: approach and status (26 Dec 2026)

## Goal

Every collection in the global API Hub is checked against its provider's docs once in 14 days, about 135 a day. A collection is rewritten only when the provider's docs have changed, and every change publishes automatically (no review step). Subscribers then get a webhook with the collection slug.

The old `name_batch` flows are deprecated and are not part of this.

## The flows (viaSocket)

| Flow | What it does | Code |
| --- | --- | --- |
| API Hub · Sync collections | Adds missing hub collections to the `collection_findings` table. Never edits or deletes a row. | [sync-collections](refresh-flows/sync-collections/) |
| API Hub · Check collection | Finds the provider's docs once, fingerprints them and queues a changed collection for writing. | [check-collection](refresh-flows/check-collection/) |
| API Hub · Submit batch | Sends queued rows to GTWY as one batch job. | [submit-batch](refresh-flows/submit-batch/) |
| API Hub · Collect batch | Saves the answers and ticks each saved row `approved`. | [collect-batch](refresh-flows/collect-batch/) |
| API Hub · Daily check | Runs each night: picks the collections due, checks them, then sends the changed ones to the writing batch. | [daily-check](refresh-flows/daily-check/) |
| API Hub · Publish approved | Publishes a ticked row, keeping the old text on the row. | [publish-flow](../hitman-api/api-hub-crawler/publish-flow/) |
| API Hub · Notify and Deliver | Send webhooks to subscribers. | see [TASKS.md](TASKS.md) |

The code here is a copy. Webhook addresses and agent ids are replaced with placeholders.

## Rules for reading docs

- **Official sources only:** the provider's own domain or its own GitHub account.
- **One kind of source per collection:** a Swagger or OpenAPI file when there is one, docs pages only when there is not. From GitHub only Swagger or OpenAPI files are read, never code.

"Official" is judged from the web address. No person has confirmed each source.

## Where things stand

- All 1,889 hub collections have a row in `collection_findings`. On 24 Dec: 1,867 pending, 22 already enriched and published, 3 old error rows that are not in the hub.
- Columns added: `endpoint_hashes`, `batch_status`, `batch_input`, `batch_id`, `old_request_fields`.
- Check, on 5 collections: $0.023 model cost and 13 web search credits. A second run minutes later found all five unchanged with no AI call.
- Batch, on 10 collections: all answers came back about 15½ hours later, all 96 endpoints matched, writing cost $0.0058.
- Estimate for all 1,889, once: about $9 (finding sources) plus about $1.10 (writing), plus about 4,900 search credits. Small samples; search credit price and viaSocket run credits not included.
- First publish: 3Scribe on 26 Dec (collection description and 2 endpoint descriptions). Other saved rows are not published.

## Not done or not verified

- Update 28 Dec: the first real webhook arrived for a republished 3Scribe endpoint (see [TASKS.md](TASKS.md)).
- Update 28 Dec: the daily check is on at 20 a day (see [TASKS.md](TASKS.md)); not yet raised to 135.
- Update 29 Dec: a day's share is now the hub total divided by 14 (137 today); the daily check runs every 5 minutes, 1 to 5 AM IST.
- The path from a batch answer to publishing has not run by itself; the publish test ticked the row by hand.
- No real publish has changed a parameter or body yet (worked out without writing on 100hires and 0codekit).
- Only JSON specs are read for parameters and bodies.
- A collection whose batch never answers stays `submitted`; nothing retries it.
- Sync collections is called once a night by Daily check.
- 36Blocks has no docs that describe it, so no text was kept.
- Queueing provider endpoints the hub does not have yet still sits in the Enrich flow only.
- Published endpoint pages can keep internal viaSocket notes in header descriptions.
- The public collection description is cached for up to 3 days.
