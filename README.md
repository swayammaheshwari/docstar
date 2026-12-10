# DocStar

DocStar's internal team repo: what we are building, what we have tested, and what we publish. It is the single place for work updates, the MSG91 MCP registry and per-service test updates, requirements, marketing drafts, monthly reports, and the docs that sync to [DocStar](https://docstar.io).

- **Live hub:** https://swayammaheshwari.github.io/docstar/ ("DocStar for Developers")
- **Public repo:** write everything as if anyone can read it. Never commit keys, tokens, passwords, cookies, phone numbers, personal emails or customer IDs.
- **Agents:** read [`AGENTS.md`](AGENTS.md) and [`memory/`](memory/README.md) first.

## Repo map

| Folder | What it is for |
| --- | --- |
| [`work-updates/`](work-updates) | Daily work updates, one folder per person, one file per day |
| [`mcp-updates/`](mcp-updates) | MSG91 MCP: per-service about pages, daily Slack test updates and TASKS logs (synced hourly from Slack) |
| [`planning/`](planning) | What comes next: [`requirements/`](planning/requirements) (bugs and gaps found in DocStar products) and [`pending-works/`](planning/pending-works) (open work per service) |
| [`reports/`](reports) | Monthly work reports ([`monthly/`](reports/monthly), PDF) |
| [`marketing/`](marketing) | LinkedIn, Product Hunt and Reddit posts and drafts |
| [`docs/`](docs), [`api-docs/`](api-docs) | Markdown pages and OpenAPI specs that sync to DocStar on every push |
| [`data/`](data) | Registries the hub and automation read: MCP list, service owners, Slack channels |
| [`memory/`](memory) | Standing rules for people and agents (some are compulsory) |
| [`scripts/`](scripts), [`snapshot/`](snapshot) | Builds the hub snapshot (`python3 scripts/build_hub_snapshot.py`) and holds its output |
| [`private/`](private) | Encrypted files (age). Decrypt with the passphrase, see below |
| [`.github/`](.github), [`.claude/`](.claude) | CI workflows for the docs sync, and the repo's agent skill |

Top-level files: `index.html` (the hub, GitHub Pages home), `docs-index.html` (redirects `/docs/` to the hub), `docstar.md` (how the docs sync works), `AGENTS.md` (rules for agents).

## Working in this repo

1. Pull `main` first, then make your change.
2. Add a work update under `work-updates/<your-name>/YYYY-MM-DD.md`.
3. Commit and push to `main` straight away, over SSH.
4. Leave uncommitted files under `mcp-updates/` and `data/slack-mcp-state.json` alone; the hourly sync writes them and the daily 6:30 PM task commits them.

The full guide is [`.claude/skills/docstar-repo/SKILL.md`](.claude/skills/docstar-repo/SKILL.md).

## Private notes

Encrypted with age. Decrypt with the passphrase:

```bash
age -d private/notes-2026-12.md.age
```
