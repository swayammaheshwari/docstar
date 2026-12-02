# Slug subdomain: open a collection's public docs at `<slug>.docstar.io`

## Problem
A collection without a custom domain is only reachable at `app.docstar.io/p?collectionId=<id>`. `msg91.docstar.io` shows nothing, even though the slug is globally unique and could be the address.

## Goal
`<slug>.docstar.io` (e.g. `msg91.docstar.io`) opens that collection's public docs, with no `collectionId` in the URL. Dashboard links, sitemaps, feeds and redirects show the slug host.

## Decisions
- Slug stays permanent and read-only. No slug editing and no availability check for now (MCP URL, CLI and tool names are built from it).
- A collection's own custom domain always wins over the slug host.
- `-` in the host is `_` in the slug (DNS labels can't hold `_`); slugs never contain `-`, so the mapping is reversible.
- Our own hostnames are never read as a slug: `app`, `dev-app`, `mcp`, `dev-mcp`, `www`, `api`, `dev-api`, `techdoc`, `dev-techdoc`, `docs`, `admin`. `createCollection` rejects these as chosen slugs. Prod was checked: no collection has one.
- Only public, non-deleted collections resolve.

## Done
- hitman-api PR: https://github.com/Walkover-Web-Solution/hitman-api/pull/1100
  - `getCollectionByUrl` and the other `custom_domain` lookups fall back to the slug (`hostWhere`); `hostToSlug` / `publicDomainOf` in `utils/slug.js`.
  - Sitemap, feed and redirect URLs use the slug host.
  - Unit tests: `test/unit/slugHost.test.ts`.
- hitman-ui PR: https://github.com/Walkover-Web-Solution/hitman-ui/pull/3211
  - `getSlugHost` in `src/utils/urlUtils.js`; Publish, FAQ and Changelog tab links show the slug host.
  - `NEXT_PUBLIC_SLUG_DOMAIN=docstar.io` in `.env.prod` only.

## Still open
- **Infra (prod):** wildcard DNS and wildcard certificate for `*.docstar.io` pointing at the same origin as custom domains; confirm the Cloudflare worker passes the host through (`techdoc-x-url-host`).
- **Env (prod):** `PUBLIC_SLUG_DOMAIN=docstar.io` for hitman-api. Without it nothing resolves.
- **Dev/test:** does not work yet. Needs its own wildcard host (e.g. `*.dev.docstar.io`) and both `PUBLIC_SLUG_DOMAIN` (API) and `NEXT_PUBLIC_SLUG_DOMAIN` (UI, `.env.test`) set to it. Do not reuse `docstar.io` on dev.
- **Public-side links:** the llms.txt link inside a docs page on a slug host still uses `/p/llms.txt?collectionId=`. Works, but changing the payload `domain` field would make `app.docstar.io/p` pages treat themselves as custom-domain pages; needs a separate flag.
- **Not verified:** nothing has run against a live server or in a browser (password-protected collections, nested pages, `/sitemap.xml`, `/llms.txt`, `app.docstar.io` still loading the dashboard).
- **Optional:** 301 old `app.docstar.io/p?collectionId=` links to the slug host once stable; show "Public URL" next to the slug field in collection settings.
- **Later, if slug editing is turned on:** re-run the reserved-hostname check on rename, sync the MCP server slug and tool names, and warn that the old MCP URL and CLI slug stop working.
