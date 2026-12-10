#!/usr/bin/env python3
"""Build a self-contained snapshot of the developer hub.

The live hub (index.html) reads the repo through the GitHub API. Claude
artifacts can't make network calls, so this script embeds everything the hub
shows into one HTML file: snapshot/index.html. That file is served on GitHub
Pages at /docstar/snapshot/ and is the page published as the Claude artifact.

Run from the repo root:  python3 scripts/build_hub_snapshot.py
"""
import datetime
import json
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TEMPLATE = ROOT / "scripts" / "hub-snapshot.template.html"
OUT = ROOT / "snapshot" / "index.html"
REPO_URL = "https://github.com/swayammaheshwari/docstar"
LIVE_URL = "https://swayammaheshwari.github.io/docstar/"


def tracked_files():
    out = subprocess.run(["git", "ls-files"], cwd=ROOT, capture_output=True, text=True, check=True).stdout
    return sorted(out.split())


def read(path):
    return (ROOT / path).read_text(encoding="utf-8")


def person_name(slug, text):
    m = re.match(r"#\s+(.+?)\s+-\s+\d{4}-\d{2}-\d{2}", text)
    return m.group(1) if m else " ".join(w.capitalize() for w in slug.split("-"))


def section(text, heading):
    parts = re.split(rf"^##\s+{heading}\s*$", text, flags=re.M | re.I)
    return re.split(r"^##\s", parts[1], flags=re.M)[0] if len(parts) > 1 else ""


def main():
    files = tracked_files()

    work = []
    for p in files:
        m = re.match(r"work-updates/([^/]+)/(\d{4}-\d{2}-\d{2})\.md$", p)
        if m:
            text = read(p)
            work.append({"path": p, "person": person_name(m.group(1), text), "date": m.group(2), "text": text})
    work.sort(key=lambda w: (w["date"], w["person"]), reverse=True)
    work.sort(key=lambda w: w["date"], reverse=True)

    reqs = []
    for p in files:
        if re.match(r"planning/requirements/.+\.md$", p):
            text = read(p)
            title = re.search(r"^#\s+(.+)$", text, re.M)
            reqs.append({
                "path": p,
                "title": (title.group(1) if title else Path(p).stem).replace("`", ""),
                "open": len(re.findall(r"^\s*-\s+", section(text, "Still open"), re.M)),
                "text": text,
            })

    log = subprocess.run(["git", "log", "-8", "--format=%H%x1f%s%x1f%aI"], cwd=ROOT,
                         capture_output=True, text=True, check=True).stdout
    commits = [dict(zip(("sha", "subject", "date"), line.split("\x1f"))) for line in log.strip().splitlines()]

    data = {
        "builtAt": datetime.datetime.now(datetime.timezone.utc).isoformat(),
        "repoUrl": REPO_URL,
        "liveUrl": LIVE_URL,
        "mcps": json.loads(read("data/mcps.json")),
        "owners": json.loads(read("data/owners.json")),
        "work": work,
        "requirements": reqs,
        "commits": commits,
        "files": {
            "guides": [p for p in files if re.fullmatch(r"(AGENTS|README|docstar)\.md", p)],
            "docs": [p for p in files if re.match(r"docs/.+\.md$", p)],
            "apiDocs": [p for p in files if re.match(r"api-docs/.+\.(ya?ml|json)$", p)
                        and not re.search(r"(layout|docstar)\.json$", p)],
            "linkedin": sorted([p for p in files if re.match(r"marketing/linkedin-posts/.+\.md$", p)
                                and not p.endswith("LOG.md")], reverse=True),
            "otherMkt": [p for p in files if re.match(r"marketing/(producthunt|reddit-posts)/.+\.md$", p)],
            "mcpUpdates": sorted([p for p in files if re.match(r"mcp-updates/[^/]+/[^/]+/.+\.(html|md)$", p, re.I)
                                  and not re.search(r"/(ABOUT|README)\.md$", p, re.I)],
                                 key=lambda p: ((re.search(r"\d{4}-\d{2}-\d{2}", p) or [""])[0], p), reverse=True),
            "services": sorted(p for p in files if re.match(r"mcp-updates/[^/]+/[^/]+/ABOUT\.md$", p)),
            "reports":sorted([p for p in files if re.match(r"reports/monthly/.+\.pdf$", p, re.I)], reverse=True),
        },
    }

    payload = json.dumps(data, ensure_ascii=False).replace("</", "<\\/")
    html = TEMPLATE.read_text(encoding="utf-8").replace("/*__DATA__*/", payload)
    OUT.parent.mkdir(exist_ok=True)
    OUT.write_text(html, encoding="utf-8")
    print(f"wrote {OUT.relative_to(ROOT)} ({len(html) // 1024} KB): "
          f"{len(data['mcps'].get('mcps', []))} MCPs, {len(work)} work updates, {len(reqs)} requirements")


if __name__ == "__main__":
    main()
