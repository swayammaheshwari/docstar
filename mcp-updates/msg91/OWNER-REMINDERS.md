# Service owners and the owner-reminder task

Open service-side issues per MSG91 service, the real owner of each service, and the scheduled task that sends every owner a Slack message about their services. Data: [`mcp-updates/data/service-owners.json`](../data/service-owners.json). Who tests and fixes MCP modules: [`mcp-updates/data/owners.json`](../data/owners.json).

## Issues by service

| Service | P1 | P2 | P3 | Owner | ETA |
| --- | --- | --- | --- | --- | --- |
| Short URL | 3 | - | - | Siddharth / Rupesh | not set |
| Push Notifications | 1 | - | - | Siddharth Sharma | not set |
| Email | 1 | - | - | Itachi | not set |
| SMS | 1 | - | 1 | Lalit Patidar | not set |
| Campaign | - | 3 | 5 | Raj | not set |
| Reports | - | 3 | - | Vikas Ekka | not set |
| RCS | - | 1 | - | Siddharth | not set |
| OneAPI | - | 3 | 2 | Itachi | not set |
| Numbers | 1 | 3 | 1 | Lalit Patidar | not set |
| Nameplate | - | 2 | 2 | Nameplate team (to confirm) | not set |

Counts are the open service-side issues in the report.

## The scheduled task: `msg91-owner-reminders`

Runs on the maintainer's computer (the app must be open and awake), **every day at 11:45 IST** (first run tomorrow, 16 Dec 2026; nothing is sent on 15 Dec). Each run:

1. Reads `mcp-updates/data/service-owners.json` and `mcp-updates/data/owners.json`.
2. Works out the recipients of each service. **For now the real owners above are not messaged. Rashi, Yogesh and Swayam are the followers of every service** and the whole team gets the same list (General is a common area and is not listed).
3. Sends **each of the three team members one Slack DM** (Slack IDs in `mcp-updates/data/owners.json`) with **all services**: name, open P1/P2/P3 counts, **ETA** and the real owner to chase. The services that person follows are marked. No secrets, no links to private data.
4. Skips a person's message if one was already sent that day.

### Bug details

Every message links the Claude artifact [MSG91 backend bugs for developers](https://claude.ai/artifact/Xxjiwh8oYDpxmy8bQaG9Fw), which lists the bugs behind these counts.

### ETA

Each service has an `eta` in the data file. It is empty until the owner gives a date; the message then says "ETA not set" so the gap is visible.

### Going live with the real owners

1. Add each real owner's Slack ID to `mcp-updates/data/service-owners.json` (`owner.slack`, one per name).
2. Set `notifyRealOwners` to `true`. The task then sends each real owner a DM for their services, with Rashi, Yogesh and Swayam kept as followers.
3. Fill in `eta` per service as owners give it (null shows as "ETA not set").
4. Update the counts when a new issues report comes in.

If an owner is wrong or a service changes hands, change the data file, then the tables here and in [`ABOUT.md`](ABOUT.md).
