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

Runs on the maintainer's computer (the app must be open and awake), **every day at 11:45 IST** (first run tomorrow, 16 Dec 2026). It is the follow-up automation asked for in Slack #mcp-cli-dependent: anything that depends on the live CLI and MCP is listed there, with the responsible people tagged, until it is solved.

Each run posts **one formal message in #mcp-cli-dependent** (`C0CN7TWSYEA`), once a day:

1. **Open dependencies**, from [`mcp-updates/data/cli-mcp-dependencies.json`](../data/cli-mcp-dependencies.json): what is waiting, who it is waiting on (tagged), how many days it has been open and any ETA. Ravan, Harsh Sahu and Rashi are always tagged.
2. **Bugs in the artifact, service-wise**: each service with open issues (counts from `mcp-updates/data/service-owners.json`) with its follower tagged (the person who lists it in `mcp-updates/data/owners.json`; the real owners are added later).
3. Everyone replies **in the thread**: "solved" when done, otherwise the ETA.

Before posting, the task reads the channel and each item's thread. **An item or service whose owner already replied "solved" (or done, fixed, live, completed) is left out.** A channel ask that is tagged to someone, has no reply and is older than a day is included as a new item (and flagged in the run summary, so it can be added to the JSON).

### Message format

```
Hi @Ravan @Harsh sahu @Rashi,

Daily follow-up on items dependent on live CLI and MCP. Please reply in the thread of this message: "solved" if it is done, otherwise the ETA.

Open dependencies
1. <title>. Waiting on @person. Open since <date> (<n> days).

Bugs in the artifact (service-wise)
Just to take confirmation: are all the bugs mentioned in the artifact solved? Artifact: <link>
- Short URL (P1 3, P2 0, P3 0): @Yogesh Patel

If solved, please send the "solved" message in the thread. If not, please share the ETA in the thread.
```

### Keeping it current

- New dependency: add an item to `cli-mcp-dependencies.json` (`waitingOn`, `since`, `threadTs`). Finished: set `status` to `done`.
- ETAs for a service: fill `eta` in `service-owners.json`. New issues report: update the counts and the table above.
- To go live with the real owners (Siddharth, Itachi, Lalit and others): add their Slack IDs in `service-owners.json` (`owner.slack`) and set `notifyRealOwners` to `true`; they are then tagged next to the follower.
- Owner changes: edit the data file, then the tables here and in [`ABOUT.md`](ABOUT.md).
