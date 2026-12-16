# API Hub: which copy should Google rank? (canonical decision)

**Date:** 2026-12-16 · **Raised by:** Swayam · **Status:** open, both versions run for now

## Background
The API Hub (docstar.io/api-hub) lists the public collections of the global org (85919, about 1,900 APIs). Every endpoint and guide page now also renders on docstar.io, for example:

- docstar.io/api-hub/msg91/sms/send-sms
- docs.msg91.com/sms/send-sms (the collection's own docs)

Same content, two addresses. Search engines usually rank one and treat the other as a copy. Each page names its main version with a canonical tag. **Today the hub pages say docstar.io is the main version.**

## Options
| Option | Hub endpoint/guide pages point to | Good | Risk |
|---|---|---|---|
| A. Keep docstar.io (current) | themselves | docstar.io can win search traffic for every API | competes with the customer's own docs; Google may push one or both down as duplicates |
| B. Original docs | the collection's own host (custom domain, else `<slug>.docstar.io`) | customer's ranking safe, nothing competes | hub inner pages get little search traffic |
| C. Mixed (recommended) | original docs for copied endpoint/guide pages; docstar.io for `/api-hub` and each `/api-hub/<slug>` home | hub list and API homes are unique pages that can rank; no competition with customers | none significant |

Note: for collections with no other public home (only `<slug>.docstar.io`), A and B are both on DocStar domains, so docstar.io as main is fine.

## Ask
Make a card to decide A / B / C and, once decided, apply it in docStarWebsite (`hubMetadata` in `src/lib/seo.ts`, used by `src/app/(site)/api-hub/[slug]/[...path]/page.tsx`).
