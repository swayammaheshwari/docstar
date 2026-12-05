# AGENTS.md

Guidance for agents working in this repo (DocStar write-ups: LinkedIn posts, monthly reports, requirements, work updates).

## Work updates (`work-updates/`)

Work updates are organised **per person, then per day**:

```
work-updates/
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

## Monthly reports (`monthly-reports/`)

One PDF per month named `DocStar-<Month>-<Year>-Work.pdf`: page 1 highlights (stat tiles plus themed cards), pages 2-3 per-repo details. Use the previous month as the template.
