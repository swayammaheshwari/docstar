## Segmento Quickstart

Rules for using the Segmento API through the MSG91 connector. Read this before calling any Segmento endpoint.

### 1. Base URL and auth

* Base: `https://test.msg91.com/api/v5/segmentoStage/api/`

* Send `Authorization: Bearer` (the token is filled in for you). Never print or repeat a token.

* Most routes are under `/v1/phonebooks/{phonebook}/...`. The one exception is List phonebooks: `GET /phonebooks` (no `/v1/`).

### 2. Start with the phonebook

* Every contact, segment, field, event and launch call needs a phonebook id.

* If the user didn't name a phonebook, call **List phonebooks** and use the one with `is_default_phonebook: 1`.

* List phonebooks is **not paged** and returns every phonebook (hundreds). **Never print the whole list.** Show only the default phonebook and any the user named. If they ask "what phonebooks do I have", show the total and the first 10 names, then offer to search by name.

### 3. Errors come back as HTTP 200

* Check `hasError` in every response, not the status code. `hasError: true` with `errors` (for example "Contact not Found.") is a failure, even with HTTP 200.

* **402** means the phonebook's plan doesn't include the feature, or there are no contact credits left. Tell the user which feature is missing. Don't retry.

### 4. Contacts: always page, never pull everything

* Use **Filter contacts** (`POST /v1/phonebooks/{phonebook}/contacts/filters`) with `pageNo` and `itemsPerPage`.

* Default `itemsPerPage: 25`. Go up to 100 only if the user asks. Never use the 2000 maximum unless the user explicitly asks for a full export.

* Show the first page and the total (`totalEntityCount`), then ask before fetching the next page.

* Use `columns` to fetch only the fields you need.

* To read a contact by its objectId, send `isObjectId=1`. `isObjectId=true` is rejected ("The is object id field must be true or false.").

### 5. Counts: never fetch contacts to count them

* Contacts in a phonebook: Filter contacts with `itemsPerPage: 1` and `get_count: true`, then read `total_count`.

* Contacts matching a filter: read `totalEntityCount` from the same call.

* Contacts per segment: **Get contact counts per segment** (`GET /v1/phonebooks/{phonebook}/analytics`).

  * AI segments come back with `contactsCount: null`. Say "not counted (AI segment)", not 0.

  * Segments whose filter can't be evaluated are left out, so the list can be shorter than `totalEntityCount`. Say how many were left out.

* **List event types** (`GET /v1/eventTypes/{phonebook}`): don't send `pageNo` or `itemsPerPage`; they break the call ("invalid argument to $limit").

### 6. Delete and restore: confirm first

* Delete calls move contacts to the trash. Before deleting, show what will be deleted (count, plus names for 10 or fewer) and ask for a yes.

* **Delete every contact of a phonebook** is permanent. Only use it if the user asks for exactly that, and confirm the phonebook name and the contact count first.

* Before **Restore contacts deleted on a day**:

  1. Call **Deleted-contacts log (last 7 days)** and show how many contacts were deleted on that day, and whether the day can be restored.

  2. Warn the user that restore brings back **every** contact deleted that day (IST calendar day), not just the ones they mean, and that it uses contact credits.

  3. Restore only after the user says yes.

### 7. Secure fields are masked

* Fields marked as secure come back masked (for example `91********02`) unless the caller has the Secure data view permission.

* Show masked values as they are. Never guess or rebuild the hidden part.

* `Contact_id` is not masked even when it holds an email or phone number. Don't show it when the user only asked for names or counts.

### 8. Creating a phonebook, and what the API can't do

* **Create a phonebook** goes through the Subscription API: **Subscribe to a plan** (`POST /api/v5/subscriptions/plans/subscribe`) with a Segmento plan and `phonebook_data.name` (optional `phonebook_data.meta` for contact expiry). The new phonebook id comes back in `data.meta`.

  * **It charges the wallet.** First call **Preview plan charge** and show the user the plan, duration and amount. Create only after a clear yes. Follow the Subscription quickstart.

* There is no API to:

  * create a field

  * start a contact export (only **List export history** exists)

  Tell the user to do these in the MSG91 panel. Don't try other routes.

* Segments can be pinned with **Update a segment** (`is_pin`). Send the current `is_pin` on every update: leaving it out unpins the segment.

### 9. Sends need a yes

Launches (to a phonebook or a segment), triggers/automations and **Send user events** send real messages or change data. Show the phonebook or segment, the channel, the template and the contact count, then ask for a yes before calling.

### 10. Checklist

* [ ] Phonebook id known (default from List phonebooks, never print the full list)
* [ ] `hasError` checked on every response
* [ ] Contacts paged (25 by default), totals from `totalEntityCount` / `total_count`
* [ ] Counts never done by fetching every contact
* [ ] Restore: day's count shown, "every contact from that day" and credits warning given, yes received
* [ ] Deletes, sends and new phonebooks (paid) confirmed first
