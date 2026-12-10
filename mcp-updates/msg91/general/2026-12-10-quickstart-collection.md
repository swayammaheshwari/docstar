# MSG91 quickstart collection: service pages (2026-12-10)

Collection `NPEwf_8joJVu` ("msg91 quickstart", org MSG91 internal, 83451). Done by Claude for Swayam Maheshwari. Reference: the Segmento page already in the collection and the `msg91_dev` quickstart (`quickstart-dummy-msg91`).

## What was done
- Added one top-level page per service from the `msg91_dev` quickstart table, each with a single line linking that service's dev API docs (no other content, as asked).
- Published all pages, including the existing Segmento page.

| Page | Docs link in the page |
| --- | --- |
| rcs | collection AmfKlOsEZ0A7 |
| otp widget | collection FAqQhWKbHsnC |
| nameplate | collection n0W-XtQgVwi8 |
| whatsapp | collection LTWP2myFqoZU |
| email | collection xRtfXs6uRjU7 |
| campaign and oneapi | collection _U1dv6azr_Di (OneAPI is a module of it) |
| push notification | collection us_kVoaNIi9I |
| numbers | collection 6WdEzKH_x2Bx |
| short url | collection kbWdLroPMD5i |
| user | collection nTKmnYIBX6F1 |
| subscription | collection uAjlFa0UcIGl |
| file hosting | collection b2K7-bn_CZK4 |
| reports | https://msg91-reports-dev.docstar.io/llms.txt |
| sms | https://msg91-sms-dashboard.docstar.io/llms.txt |
| voice | https://msg91-voice-dev.docstar.io/llms.txt |

All links are `https://app.docstar.io/p/llms.txt?collectionId=<id>` unless a full URL is shown.

## API calls made (DocStar API, no secrets in any of them)
1. `GET /api/organizations`: find the org id (MSG91 internal = 83451).
2. `GET /orgs/83451/collection/NPEwf_8joJVu/pages`: list pages (root + Segmento).
3. `GET /orgs/83451/pages/{segmento}/markdown`: read the Segmento page for the format.
4. `POST /orgs/83451/pages/{rootParentId}` x16: create the page (name, urlName). Result: 200 for 15; the `sms` call timed out (connector not responding), a list showed it was not created, retry returned 200.
5. `POST /orgs/83451/pages/{pageId}/ydoc` x15, body `{ "content": "<one line>" }`: write the line. Result: 200 "YDoc updated successfully" for all.
6. `PATCH /orgs/83451/collections/NPEwf_8joJVu/bulkPublish`, body `{ rootParentId, pageIds[16] }`: publish. Result: 200.

## Notes
- Not added: Hello, OTP and Subaccount (the quickstart gives no docs link for them); File Hosting has no module folder in this repo, so it is logged here only.
- Problem seen in the DocStar MCP: `create_page` timed out once with "connector's server isn't responding" and the page was not created. Not reported in Slack yet.

## Part 2: link the quickstart from the msg91_dev skill
- `GET /orgs/83451/collections/Pfd0Jo-OuiWj/mcp/skill`: read the current skill (`quickstart-dummy-msg91`, customized).
- `GET https://msg91-quickstart.docstar.io/segmento` and `/llms.txt`: confirmed the published quickstart site serves the pages and the index.
- `PUT /orgs/83451/collections/Pfd0Jo-OuiWj/mcp/skill`, body `{ content }`: added a "Quickstart for each product" section after "Dev APIs by product" (table of 16 `https://msg91-quickstart.docstar.io/<page>` links, the `/llms.txt` index, and the instruction to read a product's quickstart before calling its endpoints). Nothing else in the skill changed. Result: 200, `customized: true`.

## Part 3: overview pages
- Added `OVERVIEW.md` to every service folder (17 existing plus the new `file-hosting` folder): what the service is, owner, MCP servers, dev docs link, quickstart page, testing so far, and what is left to test. `ABOUT.md` of each folder and the parent table were updated. No API calls were made; the content comes from the existing `ABOUT.md` files, the registry, the 9 Dec QA sync and the task logs.
