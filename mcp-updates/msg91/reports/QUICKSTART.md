## Reports Quickstart

Rules for using the Reports API through the MSG91 connector. Read this before calling any Reports endpoint.

Docs: https://msg91-reports-dev.docstar.io/llms.txt

### Rules

* **Keep report-logs ranges to 3 days.** The limit isn't enforced by the server, so don't rely on it to reject longer ranges.

* **Dates are `yyyy-MM-dd`.** A wrong format returns HTTP 200 with a misleading "Duration exceeds" message. Check the body for errors, not the status.

* **Timezones differ:** report logs show IST while Voice call-logs show UTC. Don't compare times across them directly.

* **Country can differ:** the same call can show another country in Voice call-logs. Report logs looks right; the country sets the rate, so flag a mismatch.

* **Never show internal details:** analytics `metadata` (job, dataset, table ids, query statistics), `paginationToken`, or the caller IP (`originRealIP`).

* **Don't trust zeros:** email `reports-event-wise` returned zeros while the panel showed data. Say the numbers may be wrong and point to the panel.

### Checklist

* [ ] Docs link read first
* [ ] Response body checked for errors, not only the HTTP status
* [ ] Anything that sends, creates, changes or deletes confirmed with the user first
* [ ] No tokens, passwords, codes or internal ids shown
