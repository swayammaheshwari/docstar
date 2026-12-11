# Memory

Standing instructions for anyone (a person or an AI agent) working in this repo. Each file is one rule. **Rules marked "compulsory" must be followed every time**, with no need to be asked.

Agents: read this folder at the start of any task, after `AGENTS.md`. Keep each file short: the rule, why it exists, and how to apply it.

## Index

| File | Rule | Level |
| --- | --- | --- |
| [save-api-calls-when-testing.md](save-api-calls-when-testing.md) | Whenever you test a module, save every API you called, with its payload and response, to the repo. | Compulsory |
| [report-docstar-mcp-problems.md](report-docstar-mcp-problems.md) | If you see a problem in the DocStar MCP itself, report it in Slack #docstar-internal. | Compulsory |
| [report-links-use-github-pages.md](report-links-use-github-pages.md) | Link reports with the GitHub Pages URL (swayammaheshwari.github.io/docstar/...), never github.com. | Compulsory |
| [swayam-test-phone-number.md](swayam-test-phone-number.md) | Swayam's phone number, the recipient for real-send test calls and messages (still ask before each send). | Reference |
| [log-every-task-under-its-module.md](log-every-task-under-its-module.md) | Whenever a task is done, log it in that module's `TASKS.md` (provider > service > date > task). | Compulsory |

## Adding a memory

1. Create `memory/<short-name>.md` with the sections: **Rule**, **Why**, **How to apply**.
2. Add a row to the index above.
3. If it is compulsory, make sure `AGENTS.md` and `.claude/skills/docstar-repo/SKILL.md` still point here.
4. Never put secret values in a memory (the repo is public).
