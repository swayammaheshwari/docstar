# Segmento: endpoint-gap check, 2026-12-11

Tested by Claude for Rashi through the `msg9-test` connector (MSG91 dev, `https://test.msg91.com`). Every call with its payload and response: [Segmento calls](2026-12-11-segmento-api-calls.md), [Subscription calls](../subscription/2026-12-11-subscription-api-calls.md), [OTP token calls](../otp/2026-12-11-otp-tokens-api-calls.md).

Eight endpoints were reported as missing from the Segmento MCP. Each was looked up in the dev docs and run.

**Result: 6 of 8 exist and were run, 1 is partly missing, 1 cannot be called through the MCP.** Three of the "missing" ones live in other collections (Subscription and OTP Widget), which is likely why they looked absent from Segmento.

| # | Reported as missing | Verdict | Actual endpoint | Response |
|---|---|---|---|---|
| 1 | Create a phonebook | Exists (Subscription) | `POST /api/v5/subscriptions/plans/subscribe` with `phonebook_data.name` (preview: `GET /api/v5/subscriptions/getProratedAmount`) | 201, phonebook **3983 "Testing Hedwig"** created on plan freesegmento, ₹1.26 charged |
| 2 | Edit a phonebook | Exists | `PATCH /api/v5/segmentoStage/api/phonebooks/{phonebook}` | 200 "Phonebook Updated Successfully.", renamed to "Testing Hedwig L2". **Leaks the account authkey** (see bugs) |
| 3 | Add contacts by CSV | Documented, **not callable through the MCP** | `POST /api/v5/segmentoStage/api/phonebooks/{phonebook}/contacts/import` (`multipart/form-data`) | Not run: the connector's call tool only sends JSON, no file upload |
| 4 | Column masking | Exists | `PATCH /api/v5/segmentoStage/api/phonebooks/{phonebook}/fields/{field}` with `is_secured` | 200 `hasError: true` "You do not have permission to alter secure field." Needs the Secure Data Add/Update permission |
| 5 | Column visibility | Exists | Same endpoint with `is_visible` | 200 "Column updated successfully.", `is_visible: false` |
| 6 | Generate a token | Exists (OTP Widget › OTP tokens) | `POST /api/v5/otp/generateNewToken` | 200, token 834 "TestingHedwig" created, enabled |
| 7 | Create / delete / list tokens | Create and list exist; **delete does not** | Create: as #6. List: `GET /api/v5/otp/getAllTokens`. Disable (no delete): `POST /api/v5/otp/updateToken` | List 200 (91, then 92 tokens). Delete: no endpoint in the API or the panel |
| 8 | Phonebook's subscription plan name | Exists (Subscription) | `GET /api/v5/subscriptions/companyPlans?ms_id=2&search={phonebook}`, field `plan_amount.plan.name` | 200, phonebook 864 is on **Cruiser** (active). `getSubscriptionDetails` has no plan name |

## Bugs and docs mismatches

1. **Security (P1): edit-phonebook response leaks the auth key.** `PATCH /api/phonebooks/{phonebook}` returns the full company object, with `authkey` in plain text, the company email and a mobile number. Remove the `company` object from this response.
2. **Masking refused as HTTP 200.** Without the Secure Data permission, `is_secured` returns HTTP 200 with `hasError: true`. Should be 403. (Same "errors as 200" pattern as the rest of Segmento.)
3. **Plan keeps the old phonebook name.** After the rename, `companyPlans` still shows `meta.phonebook_name: "Testing Hedwig"`.
4. **`getSubscriptionDetails` lists a stray `"10"`** in `features` and gives no plan name.
5. **Subscribe returns 201**; the docs only list 200.
6. **CSV import has no MCP path.** The endpoint needs a file upload. Options: let the connector send `multipart/form-data`, or add a JSON import (for example a CSV string or a file URL).
7. **No token delete.** Confirmed as by design; the docs already say tokens can only be disabled.

## Left in the account after the test

- Phonebook **3983 "Testing Hedwig L2"** on plan freesegmento: auto-renews at ₹2 a month on 1 Jan 2027 unless auto-renewal is turned off or the phonebook is archived.
- Token **834 "TestingHedwig"**: enabled. It cannot be deleted; disable it with `updateToken` when it is no longer needed.
- The hidden Name column on 3983 is the test user's own column setting only.
