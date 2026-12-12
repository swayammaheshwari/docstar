# DocStar

DocStar's internal team repo: what we are building, what we have tested, and what we publish. It is the single place for work updates, the MSG91 MCP registry and per-service test updates, requirements, marketing drafts, monthly reports, and the docs that sync to [DocStar](https://docstar.io).

- **Live hub:** https://swayammaheshwari.github.io/docstar/ ("DocStar for Developers")
- **Public repo:** write everything as if anyone can read it. Never commit keys, tokens, passwords, cookies, phone numbers, personal emails or customer IDs.
- **Agents:** read [`AGENTS.md`](AGENTS.md) and [`memory/`](memory/README.md) first.

## Repo map

| Folder | What it is for |
| --- | --- |
| [`mcp-updates/`](mcp-updates) | MSG91 MCP: per-service about pages, daily Slack test updates and TASKS logs (synced hourly from Slack), plus the registries in [`data/`](mcp-updates/data) (MCP list, service owners, Slack channels) |
| [`planning/`](planning) | What comes next: [`requirements/`](planning/requirements) (bugs and gaps found in DocStar products) and [`pending-works/`](planning/pending-works) (open work per service) |
| [`reports/`](reports) | What was done: [`work-updates/`](reports/work-updates) (daily, one folder per person) and [`monthly/`](reports/monthly) (monthly PDF reports) |
| [`marketing/`](marketing) | LinkedIn, Product Hunt and Reddit posts and drafts |
| [`docs/`](docs) | Markdown pages that sync to DocStar on every push |
| [`hub/`](hub) | The hub's build: [`scripts/`](hub/scripts) makes the self-contained snapshot in [`snapshot/`](hub/snapshot) (`python3 hub/scripts/build_hub_snapshot.py`) |
| [`memory/`](memory) | Standing rules for people and agents (some are compulsory) |
| [`private/`](private) | Encrypted files (age). Decrypt with the passphrase, see below |
| [`.github/`](.github), [`.claude/`](.claude) | CI workflow for the docs sync, and the repo's agent skill |

Top-level files: `index.html` (the hub, GitHub Pages home), `docs-index.html` (redirects `/docs/` to the hub), `docstar.md` (how the docs sync works), `AGENTS.md` (rules for agents).

## Working in this repo

1. Pull `main` first, then make your change.
2. Add a work update under `reports/work-updates/<your-name>/YYYY-MM-DD.md`.
3. Commit and push to `main` straight away, over SSH.
4. Leave uncommitted files under `mcp-updates/` alone; the hourly sync writes them and the daily 6:30 PM task commits them.

The full guide is [`.claude/skills/docstar-repo/SKILL.md`](.claude/skills/docstar-repo/SKILL.md).

## Private notes

Encrypted with age. Decrypt with the passphrase:

```bash
age -d private/notes-2026-12.md.age
```
