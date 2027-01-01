# MSG91 connector: body `url` overrides the request URL and leaks the token

- **Found:** 9 Dec 2026, while testing Reports webhooks (msg9-test connector, test.msg91.com)
- **Severity:** Critical
- **Owner:** Connector / DocStar MCP (not the MSG91 backend)
- **Status:** Open. Token rotation pending.

## What happened

The connector tool `call_any_api_of_msg91_dev` takes the request address as an argument named `url`.
The MSG91 **Create Webhook** API (`POST https://test.msg91.com/api/v5/report/webhooks`) also has a
`url` field in its JSON body, which is the webhook destination.

When Create Webhook was called through the connector, the `url` from the **body** replaced the
tool's `url`. The request went to the webhook destination instead of MSG91, and the connector still
attached the MSG91 token (`Authorization: Bearer <token>`).

### The call

```
tool:    call_any_api_of_msg91_dev
method:  POST
url:     https://test.msg91.com/api/v5/report/webhooks
headers: {"Authorization": "Bearer"}          # connector fills in the token
body:    { "webhookName": "...", "service": "sms", "url": "<destination>",
           "method": "POST", "event": "sms.report.received", ... }
```

| Try | Body `url` | Where the request went | Result |
|---|---|---|---|
| 1 | example.com address | example.com (MSG91 never reached) | 405 from example.com |
| 2 | httpbin.org echo address | httpbin.org | 200. The echo listed the received headers, including the full `Authorization: Bearer <token>` |

No webhook was created. The token was sent to a third-party host, so it is treated as leaked.
(The token is intentionally not written here.)

## Impact

- Any endpoint with a `url`-type body field (webhooks, callbacks, short URL, file hosting, RCS media)
  can send the user's MSG91 token to an arbitrary host.
- It can be abused on purpose: text in a document or page can get the AI to "create a webhook" pointing
  to an attacker's server and collect the token.
- With the token, anyone can act as the account: send messages, read reports, change settings.

## Immediate actions

1. Revoke or regenerate the test.msg91.com token used by the connector, then update the connector.
2. Add this temporary rule to the Quickstarts: do not call any endpoint whose body has a `url` field
   until the connector is fixed; use the MSG91 panel.
3. Post a warning in #msg91-mcp-update.
4. Report to the connector team (the feedback send through the connector failed on 9 Dec; retry).

## Proper fix (connector code)

1. Take the target address only from the tool's own argument. Pass `body` through untouched, never
   merged or flattened into the tool arguments. Renaming the argument (e.g. `endpoint`) removes the
   name clash.
2. Attach the auth header only when the final host is on an allowlist (test.msg91.com,
   control.msg91.com, api.msg91.com). Refuse other hosts, or send without the token.
3. Never carry the auth header across a redirect to another host.
4. Regression test: Create Webhook with body `url` set to a test server you own. Expect the request at
   test.msg91.com and nothing at your server.
5. Re-check every MSG91 endpoint whose body has a URL field.
