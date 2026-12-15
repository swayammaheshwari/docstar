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
2. Works out the recipients of each service. **For now the real owners above are not messaged: the follower is whoever lists the service in `mcp-updates/data/owners.json`** (Rashi, Yogesh or Swayam; a service nobody lists goes to all three; General is a common area and is skipped).
3. Sends **one formal Slack DM per service** to its follower (Slack IDs in `mcp-updates/data/owners.json`), asking them to confirm that the bugs for that service in the artifact are solved, and to reply "solved" in the thread if so. No secrets.
4. **Before sending, reads the DM and the thread of the earlier message for that service. If the owner already replied "solved" (or done, fixed, resolved), nothing is sent for that service, today or later.** Services with only an ETA reply, or no reply, get the message again the next day (with "Last ETA shared: ..." if they gave one).
5. Skips a service if its message was already sent that day.

### Message format

```
Hi <First name>,

Just to take confirmation: are all the bugs mentioned in the artifact for <Service> solved?
Open count in the report: P1 <n>, P2 <n>, P3 <n>. Artifact: <link>

If solved, please send the "solved" message in this thread. If not, please share the ETA in this thread.
```

Thread replies are the status record: "solved" closes the service, an ETA is noted for the next report.

### Bug details

Every message links the Claude artifact [MSG91 backend bugs for developers](https://claude.ai/artifact/Xxjiwh8oYDpxmy8bQaG9Fw), which lists the bugs behind these counts.

### ETA

If `eta` is set for a service in the data file, the message adds "Current ETA: <eta>" and asks to confirm it. Otherwise the follower is asked to share one in the thread.

### Going live with the real owners

1. Add each real owner's Slack ID to `mcp-updates/data/service-owners.json` (`owner.slack`, one per name).
2. Set `notifyRealOwners` to `true`. The task then sends each real owner a DM for their services, with Rashi, Yogesh and Swayam kept as followers.
3. Fill in `eta` per service as owners give it.
4. Update the counts when a new issues report comes in.

If an owner is wrong or a service changes hands, change the data file, then the tables here and in [`ABOUT.md`](ABOUT.md).
