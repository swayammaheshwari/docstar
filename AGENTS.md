# AGENTS.md

Guidance for agents working in this repo (DocStar write-ups: LinkedIn posts, monthly reports, requirements, work updates, MCP registry and MCP updates, the developer hub).

**Read [`.claude/skills/docstar-repo/SKILL.md`](.claude/skills/docstar-repo/SKILL.md) first.** It is the full guide to this repo: repo map, golden rules, the Slack sync and daily schedule, the hub and its artifact snapshot. Claude Code loads it as the `docstar-repo` skill; other agents should read the file. Keep this file and that skill in step whenever a convention changes.

Short version:
- **Compulsory rules live in [`memory/`](memory/README.md).** Read it at the start of every task. One of them: whenever you test any module, save the APIs you called, with their payload and response, to the repo before you report (details in `memory/save-api-calls-when-testing.md`). If an API crashes during a test (5xx, empty body, timeout, connection reset, or an HTML error page instead of JSON), it must be in that testing file too, as its own entry marked **CRASHED**, so we know which API crashed. Another: if you see a problem in the DocStar MCP itself, report it in Slack #docstar-internal (`memory/report-docstar-mcp-problems.md`).
- **The repo is public.** Never commit secret values (keys, tokens, passwords, JWTs, cookies, phone numbers, personal emails, customer IDs).
- Push to `main` immediately after every commit, never leave a commit unpushed. Push over SSH (`git@github.com:swayammaheshwari/docstar.git`), pulling first with `--rebase --autostash`.
- Leave uncommitted files under `mcp-updates/` (including `mcp-updates/data/slack-mcp-state.json`) alone. The hourly Slack sync writes them and the 6:30 PM task commits them.
- `docs/` syncs to DocStar on every push: only put content meant for DocStar there.

## Work updates (`reports/work-updates/`)

Work updates are organised **per person, then per day**:

```
reports/work-updates/
  <person-slug>/          # lowercase, hyphenated author name, e.g. swayam-maheshwari
    YYYY-MM-DD.md         # one file per day
```

Rules:
- One folder per person. Create it on that person's first update. Never mix several people in one file.
- One file per day, named by date. Only create a file for days the person has commits or work to report.
- Use the git author name to decide the person (`git log --format=%an`); the folder slug is that name lowercased with spaces as hyphens.
- Source the entries from commits that day across the DocStar repos: hitman-ui, hitman-api, docStarWebsite, docstar-cli, docstar-editor, doc-rtc, docstar.

File format:

```markdown
# <Full Name> - YYYY-MM-DD

**<repo>** (merged to `<base-branch>`)
- <commit subject>

**<repo>** (branch `<branch>`, not yet on `<base-branch>`)
- <commit subject>

No commits in <repos with nothing>.
```

- Group by repo, one bullet per commit (use the commit subject, deduplicated).
- State whether the work is merged to the base branch (`prod` for hitman-ui and hitman-api, `main` for the others) or still on a branch.
- Leave out repos with no work except in the closing "No commits in ..." line.

## Monthly reports (`reports/monthly/`)

One PDF per month named `DocStar-<Month>-<Year>-Work.pdf`: page 1 highlights (stat tiles plus themed cards), pages 2-3 per-repo details. Use the previous month as the template.

## Developer hub (`index.html`)

`index.html` is the internal "DocStar for Developers" page served on GitHub Pages. It has no build step: it lists the repo's files through the GitHub API and reads them from `raw.githubusercontent.com`, so a new work update, requirement, LinkedIn post or report shows up as soon as it is pushed to `main`. Keep the folder names and file naming above, or the hub won't pick files up.

- `docs-index.html` only redirects `/docs/` to the hub's Docs tab. Don't put an index file inside `docs/`: everything in `docs/` syncs to DocStar.
- Requirements show an "open items" count: the bullets under a `## Still open` heading. Keep that heading name.

## MCP registry (`mcp-updates/data/mcps.json`)

Every non-embed DocStar collection has an MCP server at `https://mcp.docstar.io/connector/<slug>`. `mcp-updates/data/mcps.json` lists them for the hub's MCP servers tab.

Current scope: the **MSG91 internal** organization (org `83451`) only. The top-level `scope` field says so and the hub shows it.

To refresh it:
1. For each organization in scope, call `list_collections` with `exclude=runCollection,environment`. It is read-only. Don't use `get_mcp_server` for this: it creates a server when one is missing.
2. Keep collections where `meta.mcp.public.url` is set and `deletedAt` is null. Never copy other `meta` fields (they hold script ids and hashes).
3. Give each one a `category` (`docstar-internal`, `msg91`, `viasocket`, `walkover-products`, `customer` or `test-sandbox`), a `product` (the slug without `msg91_` and the env suffix, e.g. `whatsapp`) and an `env`: `dev` for slugs ending `_dev`, `testing` for `_testing`, otherwise `prod`. The hub's coverage card flags products missing a prod or a dev/testing MCP.
4. Write `{ generatedAt, source, scope, skippedOrgs, mcps: [...] }`, sorted by `updatedAt` newest first, and push to `main`.

The hub's status column uses the collection's `updatedAt`: Active (30 days or less), Idle (31 to 90 days), Stale (over 90 days).

## Hub snapshot and Claude artifact (`hub/`)

Claude artifacts can't make network calls, so the artifact version of the hub is a snapshot with all data embedded.

- `hub/scripts/build_hub_snapshot.py` reads the repo (work updates, requirements, `mcp-updates/data/mcps.json`, file lists, recent commits) and fills `hub/scripts/hub-snapshot.template.html` into `hub/snapshot/index.html`. Run it from the repo root: `python3 hub/scripts/build_hub_snapshot.py`.
- `hub/snapshot/index.html` is served on GitHub Pages at `/docstar/hub/snapshot/` and is published as the Claude artifact "DocStar for Developers" (https://claude.ai/artifact/UyphAPzmSeyeLb3C7XB895).
- MCP update pages go in `mcp-updates/msg91/<service>/` (see below); both hubs list them on the MCP servers tab.
- To refresh: re-run the script, commit and push, then republish `hub/snapshot/index.html` to that artifact.

## MSG91 MCP updates (`mcp-updates/msg91/<service>/`)

MSG91 is the parent and each service has its own folder (`hello`, `sms`, `voice`, `whatsapp`, `email`, `rcs`, `otp`, `campaign`, `segmento`, `numbers`, `push-notification`, `shorturl`, `reports`, `subscription`, `user`, `nameplate`, `one-api`, `file-hosting`, `general`). Every folder has an `ABOUT.md` (what the service is, in a few lines, from https://msg91.com/ and https://msg91.com/help). Inside a folder:
- `YYYY-MM-DD.md`: the day's test updates from Slack #msg91-mcp-update, written by the hourly sync.
- `YYYY-MM-DD-<name>.html` or `.md`: hand-written update pages.
- `TASKS.md`: the module's task log (what was done, by date, with links). Update it whenever a task is done.

A new service gets a new folder with an `ABOUT.md`, a row in `mcp-updates/msg91/ABOUT.md`, and a `service` value in `mcp-updates/data/mcps.json`.

Task log (compulsory): this repo is memory and logs. **Whenever any task is done, add it to `mcp-updates/<provider>/<service>/TASKS.md` for the module it belongs to**, before reporting it done. Hierarchy: provider > service > date > task, newest date first, one bullet per task with its status, who did it and links to the detail files (test report, API calls, bug index, fix plans). Example: `mcp-updates/msg91/sms/TASKS.md`. Rules: `memory/log-every-task-under-its-module.md`.

Bug channels: `mcp-updates/data/service-channels.json` maps a service to the Slack channel its bugs go to (voice: #voice-dev, `C0BGKLKKA8H`). When asked to send a bug for a service, post to that channel, and save a new channel there when the user gives one.

Owners: `mcp-updates/data/owners.json` says who owns each service (Rashi: Reports, Segmento, Campaign, RCS, One API. Yogesh: Email, WhatsApp, OTP widget, Push notification, Short URL, File Hosting. Swayam: Voice, User, SMS dashboard, Numbers, Subscription, Nameplate). Hello and General have no owner yet. Keep `owners.json`, each `ABOUT.md` Owner line and the owners table in `mcp-updates/msg91/ABOUT.md` in step, and name the owner when a bug report is filed for a service.

Real service owners and open issue counts: `mcp-updates/data/service-owners.json` (see `mcp-updates/msg91/OWNER-REMINDERS.md`). The the viaSocket flow "MSG91 CLI/MCP and service-bug follow-up" (the Claude task `msg91-owner-reminders` is paused) task (11:45 AM daily) posts the follow-up in #mcp-cli-dependent from it and `cli-mcp-dependencies.json`; edit the data file, not the task, when owners change.

## Slack sync and daily schedule (IST)

Scheduled Claude tasks keep this repo in step with Slack:
- **Every hour** (`msg91-mcp-slack-sync`): read new messages in #msg91-mcp-update since `mcp-updates/data/slack-mcp-state.json` `lastTs` and append entries to `mcp-updates/msg91/<service>/YYYY-MM-DD.md`. Never commits or pushes. No secret values, ever.
- **11:45 AM daily** (`msg91-owner-reminders`): post one formal follow-up in #mcp-cli-dependent listing open CLI/MCP dependencies (`mcp-updates/data/cli-mcp-dependencies.json`) and service bugs (`service-owners.json`), tagging the responsible people; the service-bug post is switched off; replies go in the thread. Never commits.
- **6:30 PM Mon–Sat** (`docstar-daily-work-update`): remind the team in #docstar-internal to add their work update to this repo with Claude; commit and push the day's MCP updates and post a testing summary in #msg91-mcp-update; write Swayam's update automatically (no questions asked), write `reports/work-updates/swayam-maheshwari/<date>.md` and push it.

The entry format, routing rules and skip rules are in the skill.
