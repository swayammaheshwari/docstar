# Log every finished task under its module

## Rule
**Compulsory.** Whenever any task is done, record it in the task log of the module it belongs to: `mcp-updates/<provider>/<service>/TASKS.md` (for example `mcp-updates/msg91/sms/TASKS.md`). Do it before you report the task as done, and commit it together with the work.

## Why
This repo is the team's memory and log. Anyone (or any agent) should be able to open one module folder and see what was done, when, by whom, and where the evidence is, without reading chat history.

## How to apply
Hierarchy: `provider > service (module) > date > task`. The log file sits in the module folder and the detail files sit next to it.

- One `TASKS.md` per module, newest date first. Create it (from the SMS example) if the module has none.
- Each date is a `##` heading (`## 2026-12-09`). Each task is one bullet: `- **<Task name>** (<status>, <who>): one sentence on the result. Files: [name](file.md), ...`
- Status is one of: Done, Partly done, Blocked, Open follow-up.
- Link the detail files (test report, API calls, bug index, fix plans). Link by relative path.
- Put follow-ups that came out of a task under it as a sub-bullet marked `Open:`; when one is finished, move it to its own Done bullet.
- Work that spans services gets one bullet in each service log it touched.
- Repo-wide work that belongs to no service (hub, registry, memory, schedules) goes to `reports/work-updates/` as usual.
- Same redaction rules as everywhere: no tokens, phone numbers, emails or internal ids.
- Keep the module's `ABOUT.md` "In this folder" list correct (it should mention `TASKS.md`).
- The daily work update (`reports/work-updates/<name>/YYYY-MM-DD.md`) includes a "Done in the docstar repo (task logs)" section built from today's `TASKS.md` entries, so keep them accurate.
