# Shopify MCP: research

Owner: Swayam. Started 2026-12-15.

Goal: work out whether and how DocStar should offer a Shopify MCP (Shopify APIs documented in a DocStar collection, published as an MCP URL + CLI), and what it would take.

Status: **research not started**. Nothing below is verified yet; items marked _(to verify)_ are starting assumptions.

## Questions to answer

1. **What Shopify already ships for MCP** _(to verify)_
   - Shopify's own MCP servers (dev docs MCP, Storefront / Catalog / Checkout MCP for agentic commerce): what each does, who it is for, auth model.
   - Community Shopify MCP servers (GitHub, Product Hunt, MCP registries): coverage, popularity, gaps.
2. **Which Shopify APIs matter**
   - Admin API (GraphQL; REST is legacy): products, orders, customers, inventory, fulfillment, discounts, metafields.
   - Storefront API, Customer Account API, Partner API, webhooks.
   - Versioning (quarterly API versions) and how that affects a docs collection.
3. **Auth**
   - Custom app access tokens vs OAuth public app install vs per-store tokens.
   - What a DocStar MCP user would have to paste or sign in with; how it maps to DocStar's token handling.
4. **Fit with DocStar**
   - Can a GraphQL-first API be modelled as DocStar endpoints well enough for agents (one endpoint per operation? per resource?).
   - Rate limits (cost-based GraphQL throttling) and how tool calls should surface them.
5. **Positioning**
   - Who would use it (merchants, agencies, app developers) and what they would ask an AI to do.
   - What we offer that Shopify's own MCPs don't.

## Output of the research

- `findings.md`: answers to the questions above, with sources.
- `recommendation.md`: build / don't build, scope of a first version, open risks.

## Log

See [TASKS.md](TASKS.md).
