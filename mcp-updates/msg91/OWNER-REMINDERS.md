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

**Update 18 Dec 2026:** the follow-up is moving to Rashi's account as a Claude scheduled task ([prompt and setup](follow-up-task-prompt.md)). The viaSocket flow and Swayam's Claude task are paused, so only one runs at a time. Earlier setup: runs as a **viaSocket flow** ("MSG91 CLI/MCP and service-bug follow-up", in the docStar workspace) **every day at 11:45 IST**, live since 16 Dec 2026 (first post 17 Dec). It posts through viaSocket's Slack bot, so no laptop has to be on. The flow reads the data files from this repo through the GitHub API (changes can take a minute or two to show). The older Claude scheduled task of the same name is paused. It is the follow-up automation asked for in Slack #mcp-cli-dependent: anything that depends on the live CLI and MCP is listed there, with the responsible people tagged, until it is solved.

Each run posts **one formal message** (A) once a day; B below is off:

**A. #mcp-cli-dependent** (`C0CN7TWSYEA`), the open dependencies from [`mcp-updates/data/cli-mcp-dependencies.json`](../data/cli-mcp-dependencies.json): what is waiting, who it is waiting on (tagged), days open and any ETA. The post tags **@channel only**; the people an item is waiting on are named in plain text, no one is @-mentioned.

**C. A separate message in #mcp-cli-dependent, "Live MCPs and CLI"**, from `liveMcps` in the same JSON: which MCPs and CLIs are live (name, URL, note), asking everyone to use them and share feedback in the thread. Tags @channel only.

**B (switched off on 16 Dec 2026: all service bugs are done, nothing is posted to #mcp-integration-msg91-docstar).** Was: **B. #mcp-integration-msg91-docstar** (`C0CT44WH15W`), the service bugs. The real owners are members of this channel, not of #mcp-cli-dependent. Each service with open issues (counts from `mcp-updates/data/service-owners.json`) tags its real owners (`owner.slack`) and its follower (the person who lists it in `mcp-updates/data/owners.json`: Rashi, Yogesh or Swayam).

In both, everyone replies **in the thread**: "solved" when done, otherwise the ETA. Before posting, the task reads the channel and the threads. **An item or service whose owner already replied "solved" (or done, fixed, live, completed) is left out.** In A, a channel ask tagged to someone, with no reply and older than a day, is included as a new item (and flagged in the run summary so it can be added to the JSON).

### Message formats

A (#mcp-cli-dependent):
```
Hi @channel,

Daily follow-up on items dependent on live CLI and MCP. Please reply in the thread of this message: "solved" if it is done, otherwise the ETA.

Open dependencies
1. <title>. Waiting on Name. Open since <date> (<n> days).
```

B (#mcp-integration-msg91-docstar):
```
Hi team,

Daily follow-up on service bugs. Just to take confirmation: are all the bugs mentioned in the artifact solved? Artifact: <link>

- Short URL (P1 3, P2 0, P3 0): @Siddharth Sharma @Rupesh (follower: @Yogesh Patel)

If solved, please send the "solved" message in the thread of this message. If not, please share the ETA in the thread.
```

### Keeping it current

- New dependency: add an item to `cli-mcp-dependencies.json` (`waitingOn`, `since`, `threadTs`). Finished: set `status` to `done`.
- ETAs for a service: fill `eta` in `service-owners.json`. New issues report: update the counts and the table above.
- Real owners are tagged from `owner.slack` in `service-owners.json`. Itachi is matched to Prashant Patidar's Slack user (display name Itachi-like) and Nameplate has no owner yet; fix those two when confirmed.
- Owner changes: edit the data file, then the tables here and in [`ABOUT.md`](ABOUT.md).
