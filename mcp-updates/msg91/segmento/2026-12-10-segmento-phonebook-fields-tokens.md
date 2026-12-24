# Segmento: create phonebook, new endpoints, tokens and plan name (10 Dec, evening)

Done by Claude for Rashi. Read-only calls through the msg9-test connector; every call sent `Authorization: Bearer <token>`. Redacted: company ids, phonebook ids other than the default.

## 1. Create a phonebook goes through Subscription

Rashi found in the panel (browser network tab) that creating a phonebook calls `POST /api/v5/subscriptions/plans/subscribe`. The Subscription docs already cover it: **Subscribe to a plan** with `phonebook_data.name` (new phonebook) or `phonebook_id` (existing one); the new id comes back in `data.meta`. It charges the wallet. The panel also sends `?assigned_dialplan=false&company_id=...`, which the docs don't list (not tested).

So "no API to create a phonebook" is not a MSG91 bug. The Segmento quickstart said there was none, so the AI never looked in Subscription.

## 2. Segmento quickstart updated

New version saved here as [QUICKSTART.md](QUICKSTART.md): create phonebook via Subscription (paid, preview and yes first); `isObjectId=1` not `true`; no paging on List event types; `Contact_id` not masked; pinning via Update a segment.

- 18:13: written through the DocStar API (`POST /orgs/<org>/pages/cUkmaHuSr32m/ydoc`), answer "YDoc updated successfully" with the full text, then published. The live page and the draft were both **empty** afterwards. See [../general/2026-12-10-docstar-ydoc-empties-pages.md](../general/2026-12-10-docstar-ydoc-empties-pages.md).
- 18:18: Rashi pasted the same text in the editor and published; checked live, complete.

## 3. Rashi's 5 points

| # | Point | Result |
|---|---|---|
| 1 | Column masking | Covered: **Update a phonebook field** (`PATCH /api/phonebooks/{pb}/fields/{field}`), `is_secured` (needs Secure Data Add/Update permission) |
| 2 | Column visibility | Covered: same endpoint, `is_visible` (with a user token it is saved as that user's own column preference) |
| 3 | Token generation | Not in the Segmento docs |
| 4 | Create, delete, list tokens | Not in the Segmento docs |
| 5 | Plan name of a phonebook | Not in Segmento (**Get plan features** has features only). Available via Subscription **List your subscribed plans** with `ms_id=2&search=<phonebook>`: plan `Cruiser`, monthly, `meta.phonebook_name` |

Note (12 Dec): the msg9-test connector's own instructions now say Segmento and OTP Widget tokens are in **OTP Widget > OTP tokens** (no delete; disable instead). Points 3 and 4 need a re-check there.

## 4. New endpoints in the Segmento collection

About 50 endpoints marked "(legacy `/api`)" were synced into collection `wFhTVN_AtgL4` on 10 Dec at 17:57 IST, including create/update/archive/restore/reorder a phonebook field, export phonebook contacts, export a segment's contacts, get/update/archive/restore a phonebook, CSV import and import logs, repeaters and triggers, halt a launch, and reference lists. This closes "no API to create a field" and "no API to start an export".

Open: the live quickstart section 8 still says there is no API for a field or an export. Replacement text was given to Rashi in chat; not published yet at the time of this note.

## Calls

1. `GET /api/v5/segmentoStage/api/v1/phonebooks/<default>/getSubscriptionDetails` → **200** `{"features":["automations","import_contacts","export_contacts","campaigns","segmentation","user_activity","contact_directory","10"],"subscription":true}`. No plan name; `"10"` is the key of a "segmento Unlimited" feature.
2. `GET /api/v5/subscriptions/companyPlans?ms_id=2&search=<default>&per_page=2` → **200**, 3 plans for the phonebook; active one `plan_amount.plan.name` "Cruiser", monthly, `meta.phonebook_name` set.
3. `GET /api/v5/segmentoStage/api/v1/phonebooks/<default>/fields` → **200**, 151 fields (id, name, short name, type). No secure or visibility flags.
4. `GET /api/v5/segmentoStage/api/phonebooks/<default>/fields` (legacy) → **200**, 151 fields with `is_secured`, `is_visible`, `column_size`, `operators` (152 KB).
5. Docs read: Subscription "Subscribe to a plan" and "List your subscribed plans"; Segmento "Get plan features", "List phonebook fields (compact)", "Update a phonebook field (legacy)"; collection page list of `wFhTVN_AtgL4`.
