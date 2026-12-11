# Pending: Numbers

Owner: Swayam Maheshwari. Folder: [numbers](../../../mcp-updates/msg91/numbers/OVERVIEW.md). Updated 2026-12-10.

Remaining work for this service. Tick an item and move it to the module's `TASKS.md` as a Done bullet when it is finished.

## Open

- [x] Re-test the QA findings (done 10 Dec, except NUM-LLM-03 which is caller behaviour; NUM-UPD-13, unmasked headers, rename response and search total are still present): setting HELLO inbound without a balance check (NUM-UPD-13), a keyword added with a reused webhook URL (NUM-LLM-03), unmasked callback headers, a callback deleted without confirmation (NUM-DEL-01), the rename response with an empty callbacks list, and the search total mismatch (2 vs 3).
- [x] Test the read endpoints (list, search, available, pricing) and save the calls: done 10 Dec, [report](../../../mcp-updates/msg91/numbers/2026-12-10-numbers-read-test.md).
- [x] Test the write endpoints (integrate, update, delete callbacks): done 10 Dec, [report](../../../mcp-updates/msg91/numbers/2026-12-10-numbers-write-test.md).
- [ ] Verify dial plan pricing with a real plan or subscription id.
- [x] Report the read-test (6) and write-test (5, incl. 1 crash) findings: sent to Lalit Patidar on 10 Dec, [message](../../../mcp-updates/msg91/numbers/2026-12-10-numbers-report-to-lalit.md). Waiting for his reply.
- [ ] Note the gap: no release of integrated numbers.
- [ ] Canvas "Issues faced" (QA, still open 11 Dec): the Numbers module is hard to find (asking for a numbers list returns the WhatsApp and SMS numbers); the LLM cannot assign incoming calls to an agent and makes up a voice endpoint (the real one is Voice "Change where a number's calls go", already a quickstart rule); webhooks and their events could not be read. Check them against the docs and the Numbers quickstart.
