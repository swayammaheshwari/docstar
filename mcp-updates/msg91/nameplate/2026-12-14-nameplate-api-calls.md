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
