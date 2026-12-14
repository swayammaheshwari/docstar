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

## Not run

- All 69 POST/PUT/PATCH/DELETE endpoints (agents, keys, inboxes, sending, webhooks, labels, state, conversations, policy, approvals, domains, aliases, exports, retention, billing): they create, change, send or delete, need the user's yes per call, and the account has no Nameplate permission, so they would return 403.
- Remaining GETs that need an ID (`/v1/agents/{id}`, `/v1/inboxes/{id}/...`, `/v1/messages/{id}`, `/v1/threads/{id}`, `/v1/webhooks/{id}`, `/v1/domains/{id}`, `/v1/approvals/{id}`, `/v1/exports/{id}`, `/v1/operations/{id}`, `/v1/conversation-groups/{id}`): no IDs, because the list calls returned 403.
