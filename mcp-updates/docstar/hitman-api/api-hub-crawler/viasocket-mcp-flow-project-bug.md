# viaSocket MCP: flows can't be created in, or moved to, a project

**Reported by:** Swayam (DocStar API Hub crawler work), 2026-12-18
**Area:** viaSocket MCP / Automations API (`flow-api.viasocket.com`)

## Problem

An agent using the viaSocket MCP can't choose which project a flow goes into. Every flow it creates lands in the org's default project (`proj<orgId>`), and there is no call to move it afterwards.

## What happened

- We asked for the API Hub crawler flows to be created in project **Docstar APIhub** (`projnVNQplD0`, org 4255).
- `create_flow` (`POST /automations`) takes only `title` and `description`, so both flows were created in `proj4255`:
  - `scrilDJieYja`: API Hub · Enrich collection
  - `scri5qSY4hFz`: API Hub · Save enrichment
- The user then opened Docstar APIhub in the app and saw neither flow there.

## What we checked

- **Endpoints in the API reference** (`viasocket.docstar.io/automations`): List Flows, Get Flow, Create Empty Flow, Save Trigger, Save Steps, Run Action, Field Options, Sample Event, Get Last Run and Set Flow Status. None of them sets or changes a flow's project.
- **Set Flow Status** (`PUT /projects/<project_id>/scripts/<script_id>/status`): the URL holds a project id, but the docs say it is not checked. The call only pauses, resumes or deletes.
- **The guide** (`viasocket.com/docs/skill/my-automations.md`): it documents no move call.
- We did not try any undocumented route.

## Expected

One of:
1. **`project_id` on Create Empty Flow**, and so on the MCP's `create_flow`, so the flow is created inside the given project; or
2. **A "Move flow to project" endpoint and MCP tool**, for example `PUT /projects/<from>/scripts/<script_id>/move` with `{ "project_id": "<to>" }`.

## Impact

Agents building flows for a team can't keep them in the team's project, so the user has to move each flow by hand in the app.
