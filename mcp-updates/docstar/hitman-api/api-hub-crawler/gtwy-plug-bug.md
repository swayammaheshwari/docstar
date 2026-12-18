# Gtwy plug on viaSocket: actions reject a valid key

**Date:** 2026-12-18 · **Reported to viaSocket:** request `rowsx8to5x0n`, follow-up `rowlyw6x7bwf`

## Summary
The Gtwy plug's connection saves and verifies, but every action that uses it is refused by gtwy. The same gtwy `pauthkey`, sent directly to gtwy's API from a flow step, works. So the key is valid and the plug's actions send it in a way gtwy does not accept.

## Where
| | |
|---|---|
| viaSocket org | 4255 (docStar) |
| Plug | Gtwy, `rowthudz5puo` |
| Action | Call AI Agent Instantly, `row4v92455i4` |
| Connection | `basic7wN7Iqf_rowthudz5puo` (label: Organization "Techdoc", gtwy org 5982) |
| gtwy agent | Docstar Crawler `6b23cb5298dde029eb7033ce` |

## Steps and results
1. Connect Gtwy with the org's `pauthkey`. The connection test passes (gtwy's `/api/internal/info` accepts it; the label shows the org "Techdoc").
2. Open the **AI Agent** dropdown of Call AI Agent Instantly → **498 `invalid token`**.
3. Run the action with the agent id typed in and a short query → **404 `unauthorized user`**.
4. Same key, sent as the `pauthkey` header to `POST https://api.gtwy.ai/api/v2/model/chat/completion` from a viaSocket flow step → **accepted** ("Your response will be sent through configured means"), the agent runs.

## Also seen
- The 3 older Gtwy connections in org 4255 (label "Viasocket") fail the same way.
- Reconnecting with the working key did not help (tested 3 times).

## Expected
The dropdown lists the org's agents and the action returns the agent's reply, as the direct API call does.

## Likely cause
The connection test and the actions send the credential differently (header name or format), or the actions call a gtwy endpoint that does not take a `pauthkey`.

## Impact and workaround
Blocks the DocStar API Hub crawler from using the plug. For now the flow **API Hub · Enrich collection** (`scrilDJieYja`) calls gtwy's API directly with the key in the step code; it will move back to the plug once fixed and that key will be deleted.
