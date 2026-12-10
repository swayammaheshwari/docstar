# General: task log

Provider: MSG91. Owner: Swayam Maheshwari. Newest date first. Rules: [memory/log-every-task-under-its-module.md](../../../memory/log-every-task-under-its-module.md).

## 2026-12-10

- **Post the owners list in Slack #docstar-internal** (Done, Claude for Swayam): who owns which MSG91 module (Rashi 5, Yogesh 6, Swayam 6, Hello and General unassigned), from `data/owners.json`, with a pointer to the pending-works folder and a request that owners re-test the bugs behind their quickstart rules.
- **Rebuild the hub snapshot** (Done, Claude for Swayam): ran `scripts/build_hub_snapshot.py` after the restructure; `snapshot/index.html` now reads LinkedIn posts from `marketing/` (15 post and log paths embedded, script passes `node --check`). Republished to the Claude artifact "DocStar for Developers" the same day (new version `1796884510-3a08`).
- **Review and push Swayam's restructure** (Done, Claude for Swayam): `pending/` moved to `pending-works/msg91/`, and `linkedin-posts/`, `producthunt/` and `reddit-posts/` moved under `marketing/` (pure renames). Fixed the paths that still pointed at the old folders: the hub `index.html`, `scripts/build_hub_snapshot.py`, the `docstar-repo` skill, the pending-works links and the MSG91 `ABOUT.md`.
  - The daily LinkedIn publish task was deleted by Swayam on 10 Dec, so there is nothing to update for it.
- **Add the pending folder** (Done, Claude for Swayam): `pending-works/msg91/` with one file per service listing what is still open, plus a README index. Files: [pending index](../../../pending-works/msg91/README.md)
- **Write quickstart rules from the bugs for 12 services** (Done, Claude for Swayam): approved by Swayam; saved as `QUICKSTART.md` in each folder and published on the quickstart collection pages (sms, voice, reports, numbers, email, otp widget, push notification, rcs, short url, whatsapp, campaign and oneapi, nameplate). Files: [pending index](../../../pending-works/msg91/README.md)
- **Add overview pages for every service** (Done, Claude for Swayam): `OVERVIEW.md` in all 18 service folders (new `file-hosting` folder included) with servers, docs links, quickstart page, test status and what is left to test; parent table updated. Files: [quickstart collection log](2026-12-10-quickstart-collection.md)
- **Add the General overview page** (Done, Claude for Swayam): [OVERVIEW.md](OVERVIEW.md) with the servers, docs links, quickstart page, test status and what is left to test.
- **Add the quickstart links to the msg91_dev skill** (Done, Claude for Swayam): the `quickstart-dummy-msg91` skill of collection `Pfd0Jo-OuiWj` (msg91_dev) got a "Quickstart for each product" section listing `https://msg91-quickstart.docstar.io/<page>` for all 16 products (e.g. `/segmento`) plus the `/llms.txt` index, and says to read it before calling a product's endpoints. Files: [quickstart collection log](2026-12-10-quickstart-collection.md)
  - Open: only Segmento has real rules; the other 15 pages are one-line links, so fill them in as each service is tested.
- **Add service pages to the msg91 quickstart collection** (Done, Claude for Swayam): 15 one-line pages (rcs, otp widget, nameplate, whatsapp, email, campaign and oneapi, push notification, numbers, short url, user, subscription, file hosting, reports, sms, voice) added and all 16 pages published in `NPEwf_8joJVu`. Files: [quickstart collection log](2026-12-10-quickstart-collection.md)
  - Open: Hello, OTP and Subaccount pages (no docs link in the quickstart); report the one `create_page` timeout in Slack #docstar-internal.
- 2026-12-10: Subscription quickstart rules live on the collection page and in the msg91_dev skill (see `subscription/TASKS.md`).
- 2026-12-10: Reviewed Suhani's "MSG91 MCP Test Suite" sheet (14 module tabs, 9 Dec re-run). Open items per module noted in chat; Subscription, User and Nameplate are not in the sheet. Nothing changed in the repo.
