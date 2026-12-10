# WhatsApp quickstart

Rules for using the WhatsApp dev API through the MSG91 connector. Open the docs first: https://app.docstar.io/p/llms.txt?collectionId=LTWP2myFqoZU

## Basics

- Base URL: https://test.msg91.com/api/v5/whatsapp
- Auth: send the header Authorization with the value Bearer and nothing after it. The signed-in user's token is filled in. Never send authkey, even where the docs show it.
- Sender numbers are written with the country code and no plus sign. List the user's numbers with the numbers list call before you use one. Never use a number from the docs.
- A 200 from a send call means accepted, not delivered. Check delivery in the Reports collection.
- Messages outside the 24-hour customer service window must use an approved template. Meta rejects free-form messages there (error 131047). Meta can also decline marketing templates to a user (error 131049).

## Writes need a yes

Show the user what you are about to send, then wait for a yes, before any call that creates, changes or sends. Never send a message to a number the user did not give you, and never to a purchased or unconsented list.

## Deletes: say what goes, then wait for a yes

Every WhatsApp delete runs the moment it is called. There is no confirm step and no undo. Before any delete:

1. Say exactly what will be removed and what goes with it.
2. Wait for the user's yes in their next message. Do not ask and delete in the same turn.
3. Delete only what they confirmed.

What each delete does:

- Delete a template without template_id removes it in every language, and from Meta. List the languages first, then ask: "This deletes order_update in all languages (en, hi). To remove only one language, give its template_id. Confirm?"
- Delete a WhatsApp number ends its plan and removes its Hello inbox and all its templates. Name the number and ask the user to confirm that number.
- Delete a group removes the group. Delete a saved reply or a flow page succeeds even when nothing matches, so check the ID first. A deleted flow page's URL stops working, including in templates that already use it.
- Delete an opt-in or opt-out rule with all_numbers set to true changes the rules of every number. Say which numbers are affected.
- Disconnect a Meta ad account removes that login's ad data from Ad Insights.

A target that probably does not exist (a fake number, an unknown ID) needs the same confirmation. A real match would be deleted at once.

## Also

- Never repeat an OTP code in chat.
- Analytics totals can disagree (743 total against 2,225 submitted for one day). Show both numbers and say so.

## Checklist

- [ ] Docs link read first
- [ ] Response body checked for errors, not only the HTTP status
- [ ] Anything that sends, creates, changes or deletes confirmed with the user first
- [ ] No tokens, passwords, codes or internal ids shown
