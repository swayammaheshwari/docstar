# Nameplate API calls - 14 Dec 2026

Connector: `msg9-test` (MSG91 dev MCP), base `https://test.msg91.com/api/v5/namePlate`, header `Authorization: Bearer <token>` on every call. Run by Claude for Rashi Khandelwal.

## Crashed APIs

None.

### 1. Health check
`GET https://test.msg91.com/api/v5/namePlate/v1/health`
Headers: `Authorization: Bearer <token>`, `accept: application/json`

Response: **200**
```json
{"status":"success","data":{"status":"ok","version":"1.0.0","checks":{"postgres":"ok","redis":"ok"}},"hasError":false}
```
Verdict: pass

### 2. Capabilities (read first)
`GET https://test.msg91.com/api/v5/namePlate/v1/capabilities`
Headers: `Authorization: Bearer <token>`, `accept: application/json`

Response: **200**
```json
{"status":"success","data":{"product":{"name":"Nameplate","api_version":"2026-11-10"},"channels":["email"],"house_domains":["nameplate.taskb.in"],"features":{"agent_self_registration":false,"custom_domains":true,"oauth2":false,"webhooks":true,"long_poll":true,"query":true,"labels":true,"approvals":true,"attachment_text_extraction":false},"limits":{"page_size_max":100,"recipients_max_per_send":50,"attachment_max_bytes":26214400}, "...":"retention, transport, encodings trimmed"},"hasError":false}
```
Verdict: pass

### 3. Who am I
`GET https://test.msg91.com/api/v5/namePlate/v1/me`
Headers: `Authorization: Bearer <token>`, `accept: application/json`

Response: **200**
```json
{"status":"success","data":{"principal":{"type":"user","user_id":"<uuid>","email":"<email>","role":"owner","via":"panel"},"workspace":{"id":"<uuid>","status":"active","msg91_company_id":"<company_id>"},"msg91_permissions":{"called_by":"session","enforced":true,"values":{"agents":0,"inboxes":0,"conversations":0,"outbound_mails":0,"approvals":0,"rules":0,"domains":0,"webhooks":0,"activity_logs":0,"usage_plan":0,"settings":0},"access":{"level":"none","can":[]}}},"hasError":false}
```
Verdict: pass (call works) - but shows role owner with every MSG91 Nameplate permission at 0, see finding 1

### 4. Event types
`GET https://test.msg91.com/api/v5/namePlate/v1/event-types`
Headers: `Authorization: Bearer <token>`, `accept: application/json`

Response: **200**
```json
{"status":"success","data":{"items":[{"type":"message.received","description":"A mail arrived in an inbox","webhook":true}, "... 42 more items left out"]},"hasError":false}
```
Verdict: pass, 43 event types

### 5. List agents
`GET https://test.msg91.com/api/v5/namePlate/v1/agents`
Headers: `Authorization: Bearer <token>`, `accept: application/json`

Response: **403**
```json
{"status":"fail","message":"You do not have permission to view agents","hasError":true,"code":"insufficient_scope","retryable":false,"next_action":"Ask a company admin to give you view access to Nameplate › agents in MSG91 roles & permissions","details":{"permission":"agents","required":1,"granted":0}}
```
Verdict: fail (403 insufficient_scope, permission `agents` = 0)

### 6. List inboxes
`GET https://test.msg91.com/api/v5/namePlate/v1/inboxes`
Headers: `Authorization: Bearer <token>`, `accept: application/json`

Response: **403**
```json
{"status":"fail","message":"You do not have permission to view inboxes","hasError":true,"code":"insufficient_scope","retryable":false,"next_action":"Ask a company admin to give you view access to Nameplate › inboxes in MSG91 roles & permissions","details":{"permission":"inboxes","required":1,"granted":0}}
```
Verdict: fail (403 insufficient_scope, permission `inboxes` = 0)

### 7. Audit entries
`GET https://test.msg91.com/api/v5/namePlate/v1/audit?limit=5`
Headers: `Authorization: Bearer <token>`, `accept: application/json`

Response: **403**
```json
{"status":"fail","message":"You do not have permission to view activity logs","hasError":true,"code":"insufficient_scope","retryable":false,"next_action":"Ask a company admin to give you view access to Nameplate › activity_logs in MSG91 roles & permissions","details":{"permission":"activity_logs","required":1,"granted":0}}
```
Verdict: fail (403 insufficient_scope, permission `activity_logs` = 0)

### 8. Usage this month
`GET https://test.msg91.com/api/v5/namePlate/v1/usage`
Headers: `Authorization: Bearer <token>`, `accept: application/json`

Response: **403**
```json
{"status":"fail","message":"You do not have permission to view usage plan","hasError":true,"code":"insufficient_scope","retryable":false,"next_action":"Ask a company admin to give you view access to Nameplate › usage_plan in MSG91 roles & permissions","details":{"permission":"usage_plan","required":1,"granted":0}}
```
Verdict: fail (403 insufficient_scope, permission `usage_plan` = 0)

### 9. Retention
`GET https://test.msg91.com/api/v5/namePlate/v1/workspace/retention`
Headers: `Authorization: Bearer <token>`, `accept: application/json`

Response: **403**
```json
{"status":"fail","message":"You do not have permission to view settings","hasError":true,"code":"insufficient_scope","retryable":false,"next_action":"Ask a company admin to give you view access to Nameplate › settings in MSG91 roles & permissions","details":{"permission":"settings","required":1,"granted":0}}
```
Verdict: fail (403 insufficient_scope, permission `settings` = 0)

### 10. List webhooks
`GET https://test.msg91.com/api/v5/namePlate/v1/webhooks`
Headers: `Authorization: Bearer <token>`, `accept: application/json`

Response: **403**
```json
{"status":"fail","message":"You do not have permission to view webhooks","hasError":true,"code":"insufficient_scope","retryable":false,"next_action":"Ask a company admin to give you view access to Nameplate › webhooks in MSG91 roles & permissions","details":{"permission":"webhooks","required":1,"granted":0}}
```
Verdict: fail (403 insufficient_scope, permission `webhooks` = 0)

### 11. Labels
`GET https://test.msg91.com/api/v5/namePlate/v1/labels`
Headers: `Authorization: Bearer <token>`, `accept: application/json`

Response: **403**
```json
{"status":"fail","message":"You do not have permission to view conversations","hasError":true,"code":"insufficient_scope","retryable":false,"next_action":"Ask a company admin to give you view access to Nameplate › conversations in MSG91 roles & permissions","details":{"permission":"conversations","required":1,"granted":0}}
```
Verdict: fail (403 insufficient_scope, permission `conversations` = 0)

### 12. Workspace policy
`GET https://test.msg91.com/api/v5/namePlate/v1/policy`
Headers: `Authorization: Bearer <token>`, `accept: application/json`

Response: **403**
```json
{"status":"fail","message":"You do not have permission to view rules","hasError":true,"code":"insufficient_scope","retryable":false,"next_action":"Ask a company admin to give you view access to Nameplate › rules in MSG91 roles & permissions","details":{"permission":"rules","required":1,"granted":0}}
```
Verdict: fail (403 insufficient_scope, permission `rules` = 0)

### 13. Approvals
`GET https://test.msg91.com/api/v5/namePlate/v1/approvals`
Headers: `Authorization: Bearer <token>`, `accept: application/json`

Response: **403**
```json
{"status":"fail","message":"You do not have permission to view approvals","hasError":true,"code":"insufficient_scope","retryable":false,"next_action":"Ask a company admin to give you view access to Nameplate › approvals in MSG91 roles & permissions","details":{"permission":"approvals","required":1,"granted":0}}
```
Verdict: fail (403 insufficient_scope, permission `approvals` = 0)

### 14. Suppressions
`GET https://test.msg91.com/api/v5/namePlate/v1/suppressions`
Headers: `Authorization: Bearer <token>`, `accept: application/json`

Response: **403**
```json
{"status":"fail","message":"You do not have permission to view rules","hasError":true,"code":"insufficient_scope","retryable":false,"next_action":"Ask a company admin to give you view access to Nameplate › rules in MSG91 roles & permissions","details":{"permission":"rules","required":1,"granted":0}}
```
Verdict: fail (403 insufficient_scope, permission `rules` = 0)

### 15. Opt-outs
`GET https://test.msg91.com/api/v5/namePlate/v1/opt-outs`
Headers: `Authorization: Bearer <token>`, `accept: application/json`

Response: **403**
```json
{"status":"fail","message":"You do not have permission to view rules","hasError":true,"code":"insufficient_scope","retryable":false,"next_action":"Ask a company admin to give you view access to Nameplate › rules in MSG91 roles & permissions","details":{"permission":"rules","required":1,"granted":0}}
```
Verdict: fail (403 insufficient_scope, permission `rules` = 0)

### 16. Domains
`GET https://test.msg91.com/api/v5/namePlate/v1/domains`
Headers: `Authorization: Bearer <token>`, `accept: application/json`

Response: **403**
```json
{"status":"fail","message":"You do not have permission to view domains","hasError":true,"code":"insufficient_scope","retryable":false,"next_action":"Ask a company admin to give you view access to Nameplate › domains in MSG91 roles & permissions","details":{"permission":"domains","required":1,"granted":0}}
```
Verdict: fail (403 insufficient_scope, permission `domains` = 0)

### 17. Selectable domains
`GET https://test.msg91.com/api/v5/namePlate/v1/domains/selectable`
Headers: `Authorization: Bearer <token>`, `accept: application/json`

Response: **403**
```json
{"status":"fail","message":"You do not have permission to view domains","hasError":true,"code":"insufficient_scope","retryable":false,"next_action":"Ask a company admin to give you view access to Nameplate › domains in MSG91 roles & permissions","details":{"permission":"domains","required":1,"granted":0}}
```
Verdict: fail (403 insufficient_scope, permission `domains` = 0)

### 18. Credits
`GET https://test.msg91.com/api/v5/namePlate/v1/credits`
Headers: `Authorization: Bearer <token>`, `accept: application/json`

Response: **403**
```json
{"status":"fail","message":"You do not have permission to view usage plan","hasError":true,"code":"insufficient_scope","retryable":false,"next_action":"Ask a company admin to give you view access to Nameplate › usage_plan in MSG91 roles & permissions","details":{"permission":"usage_plan","required":1,"granted":0}}
```
Verdict: fail (403 insufficient_scope, permission `usage_plan` = 0)

### 19. Subscription
`GET https://test.msg91.com/api/v5/namePlate/v1/subscription`
Headers: `Authorization: Bearer <token>`, `accept: application/json`

Response: **403**
```json
{"status":"fail","message":"You do not have permission to view usage plan","hasError":true,"code":"insufficient_scope","retryable":false,"next_action":"Ask a company admin to give you view access to Nameplate › usage_plan in MSG91 roles & permissions","details":{"permission":"usage_plan","required":1,"granted":0}}
```
Verdict: fail (403 insufficient_scope, permission `usage_plan` = 0)

### 20. Events feed
`GET https://test.msg91.com/api/v5/namePlate/v1/events?limit=5`
Headers: `Authorization: Bearer <token>`, `accept: application/json`

Response: **403**
```json
{"status":"fail","message":"You do not have permission to view conversations","hasError":true,"code":"insufficient_scope","retryable":false,"next_action":"Ask a company admin to give you view access to Nameplate › conversations in MSG91 roles & permissions","details":{"permission":"conversations","required":1,"granted":0}}
```
Verdict: fail (403 insufficient_scope, permission `conversations` = 0)

## Not run (run 1)

- All 69 POST/PUT/PATCH/DELETE endpoints (agents, keys, inboxes, sending, webhooks, labels, state, conversations, policy, approvals, domains, aliases, exports, retention, billing): they create, change, send or delete, need the user's yes per call, and the account has no Nameplate permission, so they would return 403.
- Remaining GETs that need an ID (`/v1/agents/{id}`, `/v1/inboxes/{id}/...`, `/v1/messages/{id}`, `/v1/threads/{id}`, `/v1/webhooks/{id}`, `/v1/domains/{id}`, `/v1/approvals/{id}`, `/v1/exports/{id}`, `/v1/operations/{id}`, `/v1/conversation-groups/{id}`): no IDs, because the list calls returned 403.

---

# Run 2 - after Nameplate permissions were granted (13:26 IST)

Same connector and headers. `<inbox_id>` is the active inbox agent-divyanshu@nameplate.taskb.in (a house-domain test inbox).

### 21. Who am I (re-check)
`GET https://test.msg91.com/api/v5/namePlate/v1/me`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
{"data":{"principal":{"type":"user","role":"owner","email":"<email>"},"msg91_permissions":{"values":{"agents":2,"inboxes":2,"conversations":2,"outbound_mails":2,"approvals":2,"rules":2,"domains":2,"webhooks":2,"activity_logs":1,"usage_plan":2,"settings":2},"access":{"level":"limited","cannot":[]}}},"hasError":false}
```
Verdict: pass, permissions now granted (operate on all, view on activity logs)

### 22. List agents
`GET https://test.msg91.com/api/v5/namePlate/v1/agents`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
{"data":{"items":[{"id":"<uuid>","name":"kartik","status":"active","metadata":{}}, "... 14 more left out (6 active, 9 paused)"]}}
```
Verdict: pass, 15 agents

### 23. List inboxes
`GET https://test.msg91.com/api/v5/namePlate/v1/inboxes`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
{"data":{"items":[{"id":"<uuid>","address":"testing-hedwig-r@nameplate.taskb.in","status":"archived","sending_enabled":false}, "... 20 more left out"]}}
```
Verdict: pass, 21 inboxes (8 active)

### 24. Audit entries
`GET https://test.msg91.com/api/v5/namePlate/v1/audit?limit=3`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
{"data":{"items":[{"actor":"user:<uuid>","action":"auth.msg91_jwt_register","details":{"company_id":"<company_id>","workspace_created":false},"at":"2026-12-14T07:54:58.440Z"}, "... 2 more left out"]}}
```
Verdict: pass

### 25. Usage this month
`GET https://test.msg91.com/api/v5/namePlate/v1/usage`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
{"data":{"since":"2026-12-01T00:00:00.000Z","meters":[{"meter":"email_inbound_accepted","quantity":1}]}}
```
Verdict: pass

### 26. Retention
`GET https://test.msg91.com/api/v5/namePlate/v1/workspace/retention`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
{"data":{"effective_days":30,"plan_days":30,"override_days":null,"min_days":7}}
```
Verdict: pass

### 27. List webhooks
`GET https://test.msg91.com/api/v5/namePlate/v1/webhooks`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
{"data":{"items":[{"id":"<uuid>","url":"https://1.1.1.1/np-hook-...","event_types":["message.received"],"status":"disabled"}, "... 3 more left out"]}}
```
Verdict: pass, 4 webhooks, all disabled; secrets not returned

### 28. Labels
`GET https://test.msg91.com/api/v5/namePlate/v1/labels`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
{"data":{"items":[{"name":"category:primary"},{"name":"category:promotions"}]}}
```
Verdict: pass

### 29. Workspace policy
`GET https://test.msg91.com/api/v5/namePlate/v1/policy`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
{"data":{"scope":"workspace","effective":{"send_mode":"auto","thread_outbound_limit":10,"loop_window_minutes":60,"approval_expiry_minutes":1440,"max_urls":10,"blocked_attachment_extensions":["exe","bat","cmd","com","scr","js","jar","msi","ps1","vbs"],"reply_to_auto_submitted":"block","inbound_opt_out":"block"}}}
```
Verdict: pass

### 30. Approvals
`GET https://test.msg91.com/api/v5/namePlate/v1/approvals`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
{"data":{"items":[{"id":"<uuid>","status":"approved","reasons":["send_mode_approval"],"revision":1}, "... 11 more left out"]}}
```
Verdict: pass, 12 approvals

### 31. Suppressions
`GET https://test.msg91.com/api/v5/namePlate/v1/suppressions`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
{"data":{"items":[]}}
```
Verdict: pass, empty

### 32. Opt-outs
`GET https://test.msg91.com/api/v5/namePlate/v1/opt-outs`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
{"data":{"items":[]}}
```
Verdict: pass, empty

### 33. Domains
`GET https://test.msg91.com/api/v5/namePlate/v1/domains`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
{"data":{"items":[{"name":"itachie.taskb.in","kind":"custom","mode":"byo","operational":true,"inbox_count":5}, {"name":"testing.taskb.in","...":"tracking CNAME pending"}, {"name":"nameplate.taskb.in","kind":"house","inbox_count":36}]}}
```
Verdict: pass, 3 domains

### 34. Selectable domains
`GET https://test.msg91.com/api/v5/namePlate/v1/domains/selectable`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
{"data":{"items":[{"name":"itachie.taskb.in","source":"custom","usable":true}, "... 56 more left out (MSG91 Email domains, many usable:false with a fix_action)"]}}
```
Verdict: pass

### 35. Credits
`GET https://test.msg91.com/api/v5/namePlate/v1/credits`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
{"data":{"mode":"subscription","remaining":5000,"service":"Emails Nameplate"}}
```
Verdict: pass

### 36. Subscription
`GET https://test.msg91.com/api/v5/namePlate/v1/subscription`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
{"data":{"subscribed":true,"plan":{"name":"FreeNamePlate","active":true,"amount":0,"period":"Monthly","renewal_date":"2026-12-01 00:00:00"},"credits_remaining":5000}}
```
Verdict: pass; renewal_date is in the past, see finding

### 37. Events feed
`GET https://test.msg91.com/api/v5/namePlate/v1/events?limit=3`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
{"data":{"items":[{"sequence":54,"type":"domain.created"},{"sequence":55,"type":"inbox.created"},{"sequence":56,"type":"send.queued"}],"next_cursor":"56","has_more":true}}
```
Verdict: pass

### 38. Get an agent
`GET https://test.msg91.com/api/v5/namePlate/v1/agents/<agent_id>`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
{"data":{"id":"<uuid>","name":"agent-divyanshu","status":"active","metadata":{"purpose":"read, send and reply to email; sign up on platforms"}}}
```
Verdict: pass

### 39. Get an agent, unknown ID (bad input)
`GET https://test.msg91.com/api/v5/namePlate/v1/agents/00000000-0000-0000-0000-000000000000`
Headers: `Authorization: Bearer <token>`

Response: **404**
```json
{"status":"fail","message":"Agent not found","hasError":true,"code":"not_found","retryable":false,"next_action":"It may have been deleted: reload the list and try again"}
```
Verdict: pass, clean 404

### 40. Get an inbox
`GET https://test.msg91.com/api/v5/namePlate/v1/inboxes/<inbox_id>`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
{"data":{"address":"agent-divyanshu@nameplate.taskb.in","status":"active","sending_enabled":true,"receiving_enabled":true,"last_sequence":5}}
```
Verdict: pass

### 41. List messages
`GET https://test.msg91.com/api/v5/namePlate/v1/inboxes/<inbox_id>/messages?limit=3`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
{"data":{"items":[{"sequence":5,"direction":"outbound","state":"delivered","subject":"Re: Question mwm441xh","occurred_at":"2026-11-18T12:44:03.167Z","content_expires_at":"2026-11-18T12:44:03.167Z"},{"sequence":4,"direction":"inbound","occurred_at":"2026-11-18T12:43:59.000Z","content_expires_at":"2026-11-19T12:43:59.000Z"}, "... 1 more left out"],"next_cursor":"2","has_more":true}}
```
Verdict: **mismatch**: content_expires_at differs from the same message in Read a message, Thread and Query (all +30 days), see finding

### 42. List threads
`GET https://test.msg91.com/api/v5/namePlate/v1/inboxes/<inbox_id>/threads?limit=3`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
{"data":{"items":[{"subject":"Question mwm441xh","message_count":2,"version":2}, "... 2 more left out"]}}
```
Verdict: pass; limit=3 returned 3 items but no next_cursor/has_more, so paging cannot continue

### 43. Inbox policy
`GET https://test.msg91.com/api/v5/namePlate/v1/inboxes/<inbox_id>/policy`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
{"data":{"scope":"inbox","effective":{"send_mode":"auto","...":"same as workspace defaults"}}}
```
Verdict: pass

### 44. Inbox aliases
`GET https://test.msg91.com/api/v5/namePlate/v1/inboxes/<inbox_id>/aliases`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
{"data":{"items":[{"address":"agent-divyanshu@nameplate.taskb.in","kind":"primary"}]}}
```
Verdict: pass

### 45. Inbox exports
`GET https://test.msg91.com/api/v5/namePlate/v1/inboxes/<inbox_id>/exports`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
{"data":{"items":[]}}
```
Verdict: pass, empty

### 46. Conversation groups
`GET https://test.msg91.com/api/v5/namePlate/v1/inboxes/<inbox_id>/conversation-groups`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
{"data":{"items":[]}}
```
Verdict: pass, empty

### 47. Delta sync
`GET https://test.msg91.com/api/v5/namePlate/v1/inboxes/<inbox_id>/messages/changes`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
{"data":{"created":["<uuid>","<uuid>","<uuid>","<uuid>"],"updated":[],"deleted":[],"next_state":"388","has_more":false}}
```
Verdict: pass

### 48. Get a webhook
`GET https://test.msg91.com/api/v5/namePlate/v1/webhooks/<webhook_id>`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
{"data":{"url":"https://1.1.1.1/hook","event_types":["message.received"],"status":"disabled"}}
```
Verdict: pass, no secret returned

### 49. Webhook deliveries
`GET https://test.msg91.com/api/v5/namePlate/v1/webhooks/<webhook_id>/deliveries`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
{"data":{"items":[{"attempt":1,"status":"pending","response_status":405,"error":"http: HTTP 405"}, "... 1 more left out"]}}
```
Verdict: pass; deliveries of a disabled webhook still show status pending with next_attempt_at null

### 50. Get a domain
`GET https://test.msg91.com/api/v5/namePlate/v1/domains/<domain_id>`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
{"data":{"name":"testing.taskb.in","operational":true,"records":["6 records, tracking CNAME pending: No CNAME Records set"]}}
```
Verdict: pass

### 51. Get an approval
`GET https://test.msg91.com/api/v5/namePlate/v1/approvals/<approval_id>`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
{"data":{"approval":{"status":"approved","revision":1},"draft":{"subject":"Approve me mwm1q80t","text":"Hello from the test suite"},"operation":{"state":"delivered","recipients":[{"state":"delivered","smtp_code":"250"}]}}}
```
Verdict: pass

### 52. Reconcile an operation
`GET https://test.msg91.com/api/v5/namePlate/v1/operations/<operation_id>`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
{"data":{"kind":"send","message_type":"follow_up","state":"delivered","recipients":[{"address":"<email>","state":"delivered","smtp_code":"250"}],"next_action":"Done"}}
```
Verdict: pass

### 53. Read a message
`GET https://test.msg91.com/api/v5/namePlate/v1/messages/<message_id>`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
{"data":{"direction":"inbound","subject":"Question mwm441xh","content_expires_at":"2026-12-18T12:43:59.000Z","text":"Hi agent, can you confirm you got this?Unsubscribe","headers":{"...":"received, dkim-signature, list-unsubscribe"},"authentication_results":{"is_spam":false,"provider":"msg91"}}}
```
Verdict: pass; the MSG91 unsubscribe footer is merged into the body text ("this?Unsubscribe") with no space, see finding

### 54. Raw RFC 5322
`GET https://test.msg91.com/api/v5/namePlate/v1/messages/<message_id>/raw`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
"X-Nameplate-Reconstructed: true\r\nFrom: Test sender <...>\r\nSubject: Question mwm441xh\r\n... multipart/alternative, text and html parts"
```
Verdict: pass (content-type message/rfc822, rebuilt copy)

### 55. Thread with messages
`GET https://test.msg91.com/api/v5/namePlate/v1/threads/<thread_id>`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
{"data":{"thread":{"message_count":2,"version":2},"messages":["2 messages with labels, read state, sent_by"],"has_more":false,"truncated":false}}
```
Verdict: pass

### 56. Thread participants
`GET https://test.msg91.com/api/v5/namePlate/v1/threads/<thread_id>/participants`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
{"data":{"items":[{"address":"agent-divyanshu@nameplate.taskb.in","roles":["to","from"],"message_count":2,"is_inbox":true}, "... 1 more"]}}
```
Verdict: pass

### 57. Query messages (search, changes nothing)
`POST https://test.msg91.com/api/v5/namePlate/v1/inboxes/<inbox_id>/messages/query`
Headers: `Authorization: Bearer <token>`

Request:
```json
{"page_size": 2}
```
Response: **200**
```json
{"data":{"items":["2 messages"],"next_cursor":"<cursor>","indexed_through":{"sequence":5}}}
```
Verdict: pass

### 58. Query threads (search, changes nothing)
`POST https://test.msg91.com/api/v5/namePlate/v1/inboxes/<inbox_id>/threads/query`
Headers: `Authorization: Bearer <token>`

Request:
```json
{"page_size": 2}
```
Response: **200**
```json
{"data":{"items":[{"subject":"Question mwm441xh","matching_message_ids":["<uuid>","<uuid>"],"unread_count":2}, "... 1 more"],"next_cursor":"<cursor>"}}
```
Verdict: pass

## Not run in run 2

- 67 endpoints that create, change, send or delete (agents, keys, inboxes, sending, webhooks, labels, read state, leases, conversations, policy, approvals, domains, aliases, exports, retention, opt-outs, suppressions). Each needs the user's yes first.
- Attachment download and link: no message in the test inbox has an attachment.

---

# Run 3 - create, update, send and state calls (13:45 IST, user said go)

Two new test inboxes on the house domain; all mail went only between them. Placeholders: `<agent_np>`, `<inbox_np>` (testing-hedwig-np@), `<inbox_np2>` (testing-hedwig-np2@), `<msg_in>` = the mail inbox 2 received.

### 59. Create an agent
`POST https://test.msg91.com/api/v5/namePlate/v1/agents`
Headers: `Authorization: Bearer <token>`

Request:
```json
{"name":"testing-hedwig-np","metadata":{"purpose":"API test 14 Dec"}}
```
Response: **201**
```json
{"data":{"id":"<agent_np>","name":"testing-hedwig-np","status":"active"}}
```
Verdict: pass

### 60. Create inbox 1
`POST https://test.msg91.com/api/v5/namePlate/v1/inboxes`
Headers: `Authorization: Bearer <token>`

Request:
```json
{"agent_id":"<agent_np>","local_part":"testing-hedwig-np","domain":"nameplate.taskb.in","display_name":"Testing Hedwig NP"}
```
Response: **201**
```json
{"data":{"id":"<inbox_np>","address":"testing-hedwig-np@nameplate.taskb.in","status":"active","agent_ids":["<agent_np>"]}}
```
Verdict: pass

### 61. Update an agent
`PATCH https://test.msg91.com/api/v5/namePlate/v1/agents/<agent_np>`
Headers: `Authorization: Bearer <token>`

Request:
```json
{"name":"testing-hedwig-np-renamed","metadata":{"purpose":"API test 14 Dec","patched":true}}
```
Response: **200**
```json
{"data":{"name":"testing-hedwig-np-renamed","metadata":{"patched":true,"purpose":"API test 14 Dec"}}}
```
Verdict: pass

### 62. Create inbox 2
`POST https://test.msg91.com/api/v5/namePlate/v1/inboxes`
Headers: `Authorization: Bearer <token>`

Request:
```json
{"agent_id":"<agent_np>","local_part":"testing-hedwig-np2","domain":"nameplate.taskb.in","display_name":"Testing Hedwig NP2"}
```
Response: **201**
```json
{"data":{"id":"<inbox_np2>","address":"testing-hedwig-np2@nameplate.taskb.in","status":"active"}}
```
Verdict: pass

### 63. Add an alias
`POST https://test.msg91.com/api/v5/namePlate/v1/inboxes/<inbox_np>/aliases`
Headers: `Authorization: Bearer <token>`

Request:
```json
{"local_part":"testing-hedwig-np-alias","domain":"nameplate.taskb.in"}
```
Response: **201**
```json
{"data":{"id":"<alias_id>","address":"testing-hedwig-np-alias@nameplate.taskb.in","kind":"alias"}}
```
Verdict: pass

### 64. Create a label
`POST https://test.msg91.com/api/v5/namePlate/v1/labels`
Headers: `Authorization: Bearer <token>`

Request:
```json
{"name":"test:hedwig-np"}
```
Response: **201**
```json
{"data":{"id":"<label_id>","name":"test:hedwig-np","color":null}}
```
Verdict: pass

### 65. Pause an agent
`POST https://test.msg91.com/api/v5/namePlate/v1/agents/<agent_np>/pause`
Headers: `Authorization: Bearer <token>`

Request:
```json
{}
```
Response: **200**
```json
{"data":{"status":"paused"}}
```
Verdict: pass

### 66. Set inbox policy
`PUT https://test.msg91.com/api/v5/namePlate/v1/inboxes/<inbox_np>/policy`
Headers: `Authorization: Bearer <token>`

Request:
```json
{"thread_outbound_limit":5}
```
Response: **200**
```json
{"data":{"effective":{"thread_outbound_limit":5,"sources":{"thread_outbound_limit":"inbox"}}}}
```
Verdict: pass

### 67. Pause inbox (controls)
`POST https://test.msg91.com/api/v5/namePlate/v1/inboxes/<inbox_np>/controls`
Headers: `Authorization: Bearer <token>`

Request:
```json
{"status":"paused"}
```
Response: **200**
```json
{"data":{"status":"paused","sending_enabled":true,"receiving_enabled":true}}
```
Verdict: pass

### 68. Preview a send while the inbox is paused
`POST https://test.msg91.com/api/v5/namePlate/v1/inboxes/<inbox_np>/messages/preview`
Headers: `Authorization: Bearer <token>`

Request:
```json
{"kind":"send","message_type":"follow_up","to":[{"address":"testing-hedwig-np2@nameplate.taskb.in"}],"subject":"Hedwig NP test","text":"Test mail from the API test, 14 Dec"}
```
Response: **200**
```json
{"data":{"from":{"address":"testing-hedwig-np@nameplate.taskb.in"},"to":[{"address":"testing-hedwig-np2@nameplate.taskb.in"}],"subject":"Hedwig NP test","thread_id":null}}
```
Verdict: **mismatch**: preview says nothing about the inbox being paused or the agent being paused

### 69. Resume an agent
`POST https://test.msg91.com/api/v5/namePlate/v1/agents/<agent_np>/resume`
Headers: `Authorization: Bearer <token>`

Request:
```json
{}
```
Response: **200**
```json
{"data":{"status":"active"}}
```
Verdict: pass

### 70. Resume inbox (controls)
`POST https://test.msg91.com/api/v5/namePlate/v1/inboxes/<inbox_np>/controls`
Headers: `Authorization: Bearer <token>`

Request:
```json
{"status":"active"}
```
Response: **200**
```json
{"data":{"status":"active"}}
```
Verdict: pass

### 71. Clear inbox policy field
`PUT https://test.msg91.com/api/v5/namePlate/v1/inboxes/<inbox_np>/policy`
Headers: `Authorization: Bearer <token>`

Request:
```json
{"thread_outbound_limit":null}
```
Response: **200**
```json
{"data":{"effective":{"thread_outbound_limit":10,"sources":{"thread_outbound_limit":"default"}}}}
```
Verdict: pass, null inherits the default

### 72. Send a mail inbox 1 -> inbox 2
`POST https://test.msg91.com/api/v5/namePlate/v1/inboxes/<inbox_np>/messages`
Headers: `Authorization: Bearer <token>`

Request:
```json
{"kind":"send","message_type":"follow_up","idempotency_key":"hedwig-np-send-1412-a","to":[{"address":"testing-hedwig-np2@nameplate.taskb.in"}],"subject":"Hedwig NP test","text":"Test mail from the API test, 14 Dec"}
```
Response: **202**
```json
{"data":{"id":"<op_1>","state":"queued","next_action":"Poll GET /v1/operations/{id}; dispatch is in progress"}}
```
Verdict: pass

### 73. Send again with the same idempotency key (duplicate check)
`POST https://test.msg91.com/api/v5/namePlate/v1/inboxes/<inbox_np>/messages`
Headers: `Authorization: Bearer <token>`

Request:
```json
(same body as above)
```
Response: **202**
```json
{"data":{"id":"<op_1>","state":"submitted"}}
```
Verdict: pass, same operation returned, no second mail

### 74. Reconcile the send
`GET https://test.msg91.com/api/v5/namePlate/v1/operations/<op_1>`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
{"data":{"state":"submitted","next_action":"Accepted by MSG91; wait for delivered/bounced events"}} -> later {"state":"delivered","recipients":[{"state":"delivered","smtp_code":"250"}]}
```
Verdict: pass, delivered in about 1 minute

### 75. Inbox 2 receives the mail
`GET https://test.msg91.com/api/v5/namePlate/v1/inboxes/<inbox_np2>/messages`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
{"data":{"items":[{"direction":"inbound","subject":"Hedwig NP test","occurred_at":"2026-12-14T08:16:20.000Z","content_expires_at":"2026-12-14T08:16:20.000Z"}]}}
```
Verdict: **mismatch**: delivered (good), but content_expires_at is wrong again (finding 1)

### 76. Reply from inbox 2
`POST https://test.msg91.com/api/v5/namePlate/v1/inboxes/<inbox_np2>/messages`
Headers: `Authorization: Bearer <token>`

Request:
```json
{"kind":"reply","message_type":"follow_up","idempotency_key":"hedwig-np-reply-1412-a","reply_to_message_id":"<msg_in>","text":"Got it"}
```
Response: **202**
```json
{"data":{"id":"<op_2>","kind":"reply","state":"queued","policy":{"thread_outbound_in_window":0}}}
```
Verdict: pass, reply arrived in inbox 1 in the same thread

### 77. Add a label to a message
`POST https://test.msg91.com/api/v5/namePlate/v1/messages/<msg_in>/labels`
Headers: `Authorization: Bearer <token>`

Request:
```json
{"add":["test:hedwig-np"]}
```
Response: **200**
```json
{"data":{"labels":[{"name":"category:primary"},{"name":"test:hedwig-np"}]}}
```
Verdict: pass

### 78. Mark a message read
`POST https://test.msg91.com/api/v5/namePlate/v1/messages/<msg_in>/read`
Headers: `Authorization: Bearer <token>`

Request:
```json
{}
```
Response: **200**
```json
{"data":{"updated":1}}
```
Verdict: pass

### 79. Acquire a lease
`POST https://test.msg91.com/api/v5/namePlate/v1/messages/<msg_in>/lease`
Headers: `Authorization: Bearer <token>`

Request:
```json
{"ttl_seconds":120}
```
Response: **200**
```json
{"data":{"lease_token":"<lease_token>","fence":1,"expires_at":"2026-12-14T08:19:16.316Z"}}
```
Verdict: pass

### 80. Create a conversation group
`POST https://test.msg91.com/api/v5/namePlate/v1/inboxes/<inbox_np2>/conversation-groups`
Headers: `Authorization: Bearer <token>`

Request:
```json
{"name":"Hedwig NP group","thread_ids":["<thread>"]}
```
Response: **201**
```json
{"data":{"id":"<group_id>","name":"Hedwig NP group","thread_ids":["<thread>"]}}
```
Verdict: pass

### 81. Mint a raw link
`POST https://test.msg91.com/api/v5/namePlate/v1/messages/<msg_in>/raw/link`
Headers: `Authorization: Bearer <token>`

Request:
```json
{}
```
Response: **201**
```json
{"data":{"url":"https://nameplate.elitevysya.com/api/v1/files/<signed-token>","expires_in":900}}
```
Verdict: pass; the link host is nameplate.elitevysya.com, not a Nameplate or MSG91 domain (finding)

### 82. Request an inbox export
`POST https://test.msg91.com/api/v5/namePlate/v1/inboxes/<inbox_np>/exports`
Headers: `Authorization: Bearer <token>`

Request:
```json
{}
```
Response: **202**
```json
{"data":{"id":"<export_id>","status":"queued","next_action":"Poll GET /v1/exports/{id} until status is ready (usually under a minute)"}}
```
Verdict: pass

### 83. Record processing without the lease token (bad input)
`POST https://test.msg91.com/api/v5/namePlate/v1/messages/<msg_in>/processing`
Headers: `Authorization: Bearer <token>`

Request:
```json
{"status":"processing","note":"API test"}
```
Response: **409**
```json
{"message":"A live lease exists; pass its token","code":"lease_invalid","next_action":"Stop working on this message; acquire a new lease if you must continue"}
```
Verdict: pass, fencing works

### 84. Mark a message unread
`POST https://test.msg91.com/api/v5/namePlate/v1/messages/<msg_in>/unread`
Headers: `Authorization: Bearer <token>`

Request:
```json
{}
```
Response: **200**
```json
{"data":{"updated":1}}
```
Verdict: pass

### 85. Mark a thread read
`POST https://test.msg91.com/api/v5/namePlate/v1/threads/<thread>/read`
Headers: `Authorization: Bearer <token>`

Request:
```json
{}
```
Response: **200**
```json
{"data":{"updated":2}}
```
Verdict: pass

### 86. Unlink a thread from the group
`DELETE https://test.msg91.com/api/v5/namePlate/v1/conversation-groups/<group_id>/threads/<thread>`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
{"data":{"thread_ids":[]}}
```
Verdict: pass

### 87. Record processing done with the lease token
`POST https://test.msg91.com/api/v5/namePlate/v1/messages/<msg_in>/processing`
Headers: `Authorization: Bearer <token>`

Request:
```json
{"status":"done","lease_token":"<lease_token>","note":"API test"}
```
Response: **200**
```json
{"data":{"status":"done","lease_expires_at":null,"fence":1}}
```
Verdict: pass, also ends the lease

### 88. Mark a thread unread
`POST https://test.msg91.com/api/v5/namePlate/v1/threads/<thread>/unread`
Headers: `Authorization: Bearer <token>`

Request:
```json
{}
```
Response: **200**
```json
{"data":{"updated":2}}
```
Verdict: pass

### 89. Link a thread into the group
`POST https://test.msg91.com/api/v5/namePlate/v1/conversation-groups/<group_id>/threads`
Headers: `Authorization: Bearer <token>`

Request:
```json
{"thread_id":"<thread>"}
```
Response: **200**
```json
{"data":{"thread_ids":["<thread>"],"updated_at":"2026-12-14T08:17:33.660Z"}}
```
Verdict: pass; updated_at did not change on link (still the unlink time)

### 90. Remove a label from a message
`POST https://test.msg91.com/api/v5/namePlate/v1/messages/<msg_in>/labels`
Headers: `Authorization: Bearer <token>`

Request:
```json
{"remove":["test:hedwig-np"]}
```
Response: **200**
```json
{"data":{"labels":[{"name":"category:primary"}],"processing":{"status":"done"}}}
```
Verdict: pass

### 91. Export status
`GET https://test.msg91.com/api/v5/namePlate/v1/exports/<export_id>`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
{"data":{"status":"ready","message_count":2,"size":4421,"download_url":"https://nameplate.elitevysya.com/api/v1/files/<signed-token>","expires_at":"2026-12-21T08:17:30.232Z"}}
```
Verdict: pass, ready in 10 s

### 92. Acquire a lease again
`POST https://test.msg91.com/api/v5/namePlate/v1/messages/<msg_in>/lease`
Headers: `Authorization: Bearer <token>`

Request:
```json
{"ttl_seconds":60}
```
Response: **200**
```json
{"data":{"lease_token":"<lease_token_2>","fence":2}}
```
Verdict: pass, fence went up

### 93. Set inbox send_mode to approval
`PUT https://test.msg91.com/api/v5/namePlate/v1/inboxes/<inbox_np>/policy`
Headers: `Authorization: Bearer <token>`

Request:
```json
{"send_mode":"approval"}
```
Response: **200**
```json
{"data":{"effective":{"send_mode":"approval","sources":{"send_mode":"inbox"}}}}
```
Verdict: pass

### 94. Release a lease
`DELETE https://test.msg91.com/api/v5/namePlate/v1/messages/<msg_in>/lease`
Headers: `Authorization: Bearer <token>`

Request:
```json
{"lease_token":"<lease_token_2>"}
```
Response: **200**
```json
{"data":{"ok":true}}
```
Verdict: pass

### 95. Send while approval is required
`POST https://test.msg91.com/api/v5/namePlate/v1/inboxes/<inbox_np>/messages`
Headers: `Authorization: Bearer <token>`

Request:
```json
{"kind":"send","message_type":"follow_up","idempotency_key":"hedwig-np-approval-1412-a","to":[{"address":"testing-hedwig-np2@nameplate.taskb.in"}],"subject":"Hedwig NP approval test","text":"Draft for approval, API test 14 Dec"}
```
Response: **202**
```json
{"data":{"id":"<op_3>","state":"awaiting_approval","approval_id":"<approval_r1>","revision":1}}
```
Verdict: pass, held

### 96. Revise the held draft
`POST https://test.msg91.com/api/v5/namePlate/v1/operations/<op_3>/revise`
Headers: `Authorization: Bearer <token>`

Request:
```json
{"subject":"Hedwig NP approval test (revised)","text":"Revised draft for approval, API test 14 Dec"}
```
Response: **200**
```json
{"data":{"state":"awaiting_approval","approval_id":"<approval_r2>","revision":2}}
```
Verdict: pass

### 97. Get the new approval
`GET https://test.msg91.com/api/v5/namePlate/v1/approvals/<approval_r2>`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
{"data":{"approval":{"status":"pending","revision":2,"draft_hash":"<hash>"},"draft":{"subject":"Hedwig NP approval test (revised)"}}}
```
Verdict: pass

### 98. Approve the superseded revision (bad input)
`POST https://test.msg91.com/api/v5/namePlate/v1/approvals/<approval_r1>/approve`
Headers: `Authorization: Bearer <token>`

Request:
```json
{"reason":"approving superseded revision (should fail)"}
```
Response: **409**
```json
{"message":"Approval is already superseded","code":"conflict","details":{"status":"superseded"}}
```
Verdict: pass

### 99. Approve with a wrong draft_hash (bad input)
`POST https://test.msg91.com/api/v5/namePlate/v1/approvals/<approval_r2>/approve`
Headers: `Authorization: Bearer <token>`

Request:
```json
{"draft_hash":"0000...0000","reason":"wrong hash (should fail)"}
```
Response: **409**
```json
{"message":"The draft changed since it was reviewed","code":"draft_changed","details":{"expected":"<hash>","current":"<hash>"}}
```
Verdict: **mismatch**: refused (good), but the message says the draft changed when it did not, and details shows the real hash as both expected and current instead of the hash that was sent

### 100. Approve with the correct draft_hash
`POST https://test.msg91.com/api/v5/namePlate/v1/approvals/<approval_r2>/approve`
Headers: `Authorization: Bearer <token>`

Request:
```json
{"draft_hash":"<hash>","reason":"API test approve"}
```
Response: **200**
```json
{"data":{"state":"authorized","next_action":"Approved; dispatch is in progress"}}
```
Verdict: pass; later state submitted

### 101. Send a second held draft
`POST https://test.msg91.com/api/v5/namePlate/v1/inboxes/<inbox_np>/messages`
Headers: `Authorization: Bearer <token>`

Request:
```json
{"kind":"send","message_type":"follow_up","idempotency_key":"hedwig-np-reject-1412-a","to":[{"address":"testing-hedwig-np2@nameplate.taskb.in"}],"subject":"Hedwig NP reject test","text":"Draft to be rejected, API test 14 Dec"}
```
Response: **202**
```json
{"data":{"id":"<op_4>","state":"awaiting_approval"}}
```
Verdict: pass

### 102. Reject the draft
`POST https://test.msg91.com/api/v5/namePlate/v1/approvals/<approval_4>/reject`
Headers: `Authorization: Bearer <token>`

Request:
```json
{"reason":"API test reject"}
```
Response: **200**
```json
{"data":{"state":"failed","recipients":[{"state":"queued"}],"error":{"code":"approval_rejected","message":"API test reject"}}}
```
Verdict: **mismatch**: operation is failed but the recipient still says queued

### 103. Reset send_mode
`PUT https://test.msg91.com/api/v5/namePlate/v1/inboxes/<inbox_np>/policy`
Headers: `Authorization: Bearer <token>`

Request:
```json
{"send_mode":null}
```
Response: **200**
```json
{"data":{"effective":{"send_mode":"auto","sources":{"send_mode":"default"}}}}
```
Verdict: pass

### 104. List inbox 1 messages after the flow
`GET https://test.msg91.com/api/v5/namePlate/v1/inboxes/<inbox_np>/messages`
Headers: `Authorization: Bearer <token>`

Response: **200**
```json
{"data":{"items":[{"sequence":5,"state":"rejected","occurred_at":"2026-12-14T08:18:28.642Z","content_expires_at":"2026-12-14T08:18:28.642Z"},{"sequence":4,"state":"submitted","content_expires_at":"+1 day"},{"sequence":2,"direction":"inbound","snippet":"Got itOn 2026-12-14T08:16:20.000Z, testing-hedwig-np@nameplate.taskb.in wrote:> Test mail...","content_expires_at":"+2 days"},{"sequence":1,"state":"delivered","content_expires_at":"+3 days"}]}}
```
Verdict: **mismatch**: content_expires_at = occurred_at + (row position) days; reply text runs into the quoted line

## Not run yet (run 3)

- Deletes and cleanup: delete label, delete conversation group, soft-delete a message, remove alias, archive both test inboxes. Need a yes per item.
- Webhooks (create, test, pause, resume, replay, disable): need a target URL from the user.
- Workspace-wide: `PUT /v1/policy`, `PUT /v1/workspace/retention`. Change every inbox; need a yes.
- Domains (add, verify, remove): need a real domain from the user.
- Suppressions and opt-outs delete: both lists are empty.
- Attachment download and link: no test mail has an attachment.

---

# Run 4 - checks of bugs reported by QA (14:22 IST)

All read-only. `<qa_support>` is the qa-support@nameplate.taskb.in inbox (created by another QA session at 13:53).

### 105. Threads of qa-support (phantom thread check)
`GET https://test.msg91.com/api/v5/namePlate/v1/inboxes/<qa_support>/threads`
Response: **200**
```json
{"data":{"items":[{"subject":"QA attachment","id":"<t_a1>","message_count":1},{"subject":"QA attachment","id":"<t_a2>","message_count":1},{"subject":"QA invoice 1","id":"<t_i1>","message_count":2},{"subject":"QA invoice 1","id":"<t_i2>","message_count":1}, "... 3 more left out"]}}
```
Verdict: **fail (confirmed)**: each of the 2 inbound mails has 2 threads with the same subject and time.

### 106. Messages of qa-support
`GET https://test.msg91.com/api/v5/namePlate/v1/inboxes/<qa_support>/messages`
Response: **200**: 6 messages with sequences 1, 2, 4, 5, 7, 8. Sequences 3 and 6 are missing.
Verdict: **fail (confirmed)**: a hidden message row is made for each inbound mail.

### 107-108. Open the 2 extra threads
`GET https://test.msg91.com/api/v5/namePlate/v1/threads/<t_i2>` and `.../threads/<t_a2>`
Response: **200**
```json
{"data":{"thread":{"subject":"QA invoice 1","message_count":1,"version":1},"messages":[],"has_more":false}}
```
Verdict: **fail (confirmed)**: message_count 1 but no messages.

### 109. Delta sync of qa-support
`GET https://test.msg91.com/api/v5/namePlate/v1/inboxes/<qa_support>/messages/changes`
Response: **200**: 6 created ids, the same 6 as the list; the hidden rows do not appear.
Verdict: info.

### 110-111. Same check on our test inboxes
`GET .../inboxes/<inbox_np2>/threads`, `GET .../inboxes/<inbox_np>/threads`
Response: **200**. Inbox 2 has 2 threads for "Hedwig NP test" (one with 2 messages, one empty with count 1) and 2 for "Hedwig NP approval test (revised)". In inbox 1, the reply thread "Hedwig NP test" says message_count 3 but holds 2 messages. The thread of the approved draft keeps the old subject "Hedwig NP approval test" after the revise.
Verdict: **fail (confirmed)**: every new inbound conversation makes an extra empty thread. The extra row also inflates message_count. Also seen on 18 Nov in agent-divyanshu@ (thread "Please verify your email").

### 112. List messages of inbox 1 again (drifting expiry check)
`GET https://test.msg91.com/api/v5/namePlate/v1/inboxes/<inbox_np>/messages`
Response: **200**. content_expires_at by row (newest first): +0, +1, +2, +3, +4, +5, +6 days. The first send (sequence 1) showed +3 days at 13:49 and now shows +6 days, after 3 more mails arrived.
Verdict: **fail (confirmed)**: content_expires_at = occurred_at + (row position) days, so it moves every time a new mail arrives. The top row always equals the send time.

### 113. Subscription (renewal date check)
`GET https://test.msg91.com/api/v5/namePlate/v1/subscription`
Response: **200**
```json
{"data":{"plan":{"name":"FreeNamePlate","active":true,"renewal_date":"2026-12-01 00:00:00"},"credits_remaining":4992}}
```
Verdict: **fail (confirmed)**: active plan with a past renewal date. Credits went from 5000 to 4992 today.

### 114. Create an inbox named "bad name!!" (502 check, user said yes)
`POST https://test.msg91.com/api/v5/namePlate/v1/inboxes`
Request:
```json
{"local_part":"bad name!!","domain":"nameplate.taskb.in","display_name":"Bad name test"}
```
Response: **400**
```json
{"status":"fail","message":"local_part must be 1-64 chars of a-z 0-9 . _ - and start/end alphanumeric","hasError":true,"code":"validation_failed","retryable":false,"next_action":"Fix the listed fields and retry","details":{"local_part":"bad name!!"}}
```
Verdict: pass. **The 502 did not reproduce** with the bad name as `local_part`: the error is clear, and no inbox was made. QA may have put the bad name in another field (display_name, or an agent name) or hit a short gateway error.

### 115. Grant an agent access to an inbox (response format check, user said yes)
`POST https://test.msg91.com/api/v5/namePlate/v1/inboxes/<inbox_np2>/grants`
Request:
```json
{"agent_id":"<agent_np>"}
```
Response: **200**, `content-type: text/html; charset=UTF-8`, body empty (`""`).
Verdict: **fail (confirmed)**: no JSON envelope (`status`, `data`, `hasError`) as every other endpoint returns, so a client cannot tell what happened. The endpoint is also missing from the server's OpenAPI.

### 116-117. List inbox 2 messages twice in a row (does expiry change per call?)
`GET https://test.msg91.com/api/v5/namePlate/v1/inboxes/<inbox_np2>/messages` at 09:03:48 and at 09:03:52 UTC, with no new mail in between.
Response: **200** both times, with identical values. Rows, newest first: sequence 4 = occurred_at +0 days, sequence 3 = +1 day, sequence 1 = +2 days.
Verdict: the value does **not** change from calling again. It changes only when new mail moves rows down the list. At 08:16 UTC, sequence 1 was the only row and showed +0 days (equal to its time). Now it is the 3rd row and shows +2 days.

### 118. Read the same message
`GET https://test.msg91.com/api/v5/namePlate/v1/messages/<msg_in>`
Response: **200**, `content_expires_at` 2027-01-13T08:16:20Z (+30 days, correct). Also `"in_reply_to": "0"` on a mail that is not a reply; it should be null.
Verdict: the list value is wrong and the single read is right. **New:** `in_reply_to` is the string "0" instead of null.
