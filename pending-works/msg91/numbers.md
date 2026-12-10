# Pending: Numbers

Owner: Swayam Maheshwari. Folder: [numbers](../../../mcp-updates/msg91/numbers/OVERVIEW.md). Updated 2026-12-10.

Remaining work for this service. Tick an item and move it to the module's `TASKS.md` as a Done bullet when it is finished.

## Open

- [ ] Re-test the QA findings: setting HELLO inbound without a balance check (NUM-UPD-13), a keyword added with a reused webhook URL (NUM-LLM-03), unmasked callback headers, a callback deleted without confirmation (NUM-DEL-01), the rename response with an empty callbacks list, and the search total mismatch (2 vs 3).
- [x] Test the read endpoints (list, search, available, pricing) and save the calls: done 10 Dec, [report](../../../mcp-updates/msg91/numbers/2026-12-10-numbers-read-test.md).
- [ ] Test the write endpoints (integrate, update, delete callbacks), each after a yes.
- [ ] Verify dial plan pricing with a real plan or subscription id.
- [ ] Report the 6 read-test findings to the Numbers backend team.
- [ ] Note the gap: no release of integrated numbers.
