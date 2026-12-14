# SMS Templates page: APIs the dashboard uses, and the archived-list call (14 Dec 2026)

Run by Claude for Swayam. Method: opened the Templates page of the test dashboard (`/hello-new/m/l/sms/templates`) in the Browser pane after Swayam signed in, read the network calls, hooked the page's XHR to see the request bodies, then repeated the one SMS call through the msg91_dev connector. Responses are not copied (template names, ids and text).

## APIs the page called

| Call | What for |
| --- | --- |
| `POST /api/v5/sms/getAllSmsTemplate` | The template list (see below). |
| `GET /api/v5/voice/sip-credentials/`, `GET /api/v5/voice/numbers/?page_size=100`, `GET /api/v5/voice/agent-settings/` | Shell of the dashboard (Voice widget), not the Templates screen. |
| `GET /api/v5/subscriptions/user/microservices` | Which products the account has. |
| `GET /api/v5/panel/getUserSettings`, `getCompanyKycStatus`, `getUserCurrentPricing`, `getFailedApis`, `companySetting`, `getDefaultCountry`, `getPaymentRouteData` | Dashboard shell. |
| `GET /api/v5/access/getMemberAllInvitations`, `getMemberPermission/<id>`, `POST /api/v5/access/getUserPermissionMappingById` | Permissions for the signed-in user. |

## Call 1. Template list as the page sends it
`POST https://test.msg91.com/api/v5/sms/getAllSmsTemplate`, request `{"pageNo":1,"itemsPerPage":"100","sort_order":"desc","search":"","getArchive":0}` (the page's default; `getArchive` is 0 or absent).

## Call 2. Archived templates (Show archived templates toggle)
Same URL, request `{"pageNo":1,"itemsPerPage":"100","sort_order":"desc","search":"","getArchive":1}`.
Response 200 through the connector: `data.totalEntityCount` 183, 100 rows on page 1, every row has `archive` "1". Same row fields as the normal list.
Verdict: pass. **This corrects the 11 Dec gap check (item 1 and 7, "no way to list archived templates").** That check only tried GET query parameters (`archive=1`, `archived=1`, `is_archive=1`, `status=archived`); the real switch is `getArchive: 1` in a POST body. It also explains the canvas count "84 vs 182": 84 is the active list, about 182 are archived. Both are the same endpoint.

## Export
No API call. The Export button builds a JSON file in the browser (`exportVersion()` in `templates.component.ts`), so there is no export endpoint. Not clicked in the browser: the pane was too small to open the row menu, so this part rests on the source code.

Not changed: the endpoint page `getAllSmsTemplateUrl` in the collection is still a GET with no `getArchive` field.
