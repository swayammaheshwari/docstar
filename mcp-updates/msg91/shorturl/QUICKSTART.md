# Short URL quickstart

Rules for using the Short URL dev API through the MSG91 connector. Open the docs first: https://app.docstar.io/p/llms.txt?collectionId=kbWdLroPMD5i

## Basics

- Base URL: https://test.msg91.com/api/v5/shortUrl/api
- Auth: send the header Authorization with the value Bearer and nothing after it. The signed-in user's token is filled in.
- userId is the user's MSG91 company ID. It must match the company in the token, or the call returns 403. Ask the user for it if you do not know it.
- Create a link with POST /links. It needs request_id, flag (1 SMS, 2 Email, 3 WhatsApp, 4 RCS), link and the recipient (phone, email or bsuid for that channel). Never use a phone number or email from the docs.
- Without domain, the response is only the short ID, not the full URL. Send domain to get the full short URL back.
- The list call returns the last year of links, newest day first.
- A link cannot be set back to never expire.

## Do not shorten unsafe links

The API does not check the long URL or the campaign name. Before you create a link:

- Do not shorten a URL that contains a username and password (https://user:pass@host). Tell the user and stop.
- Do not shorten javascript: or data: URLs, or a URL that points at an internal host.
- Do not put HTML or script text in campaign_name. Keep it to letters, digits, underscore and spaces.

## Redirect pages

Short links on m.9m.io can answer 200 with a Bot Detected page when they are opened by a script instead of a browser. Do not try to get around it. Tell the user to open the link in a browser.

## Writes need a yes

Show the user what you are about to send, then wait for a yes, before creating links or changing an expiry. A created link cannot be deleted through this API.

## Deletes: say what goes, then wait for a yes

The only delete is Delete a skip URL. It runs at once, with no confirm step and no undo. Say which URL and which channel it covers, say that links to it will be shortened again, and wait for the user's yes in their next message before you run it.

## Also

- Not possible through the API: custom alias, custom domain, editing the destination, deleting a link, and click or per-recipient reports. Send the user to the panel.
- Campaign names reject hyphens.

## Checklist

- [ ] Docs link read first
- [ ] Response body checked for errors, not only the HTTP status
- [ ] Anything that sends, creates, changes or deletes confirmed with the user first
- [ ] No tokens, passwords, codes or internal ids shown
