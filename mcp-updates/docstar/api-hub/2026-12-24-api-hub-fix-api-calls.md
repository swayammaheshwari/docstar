# API Hub review fixes: API calls tested (2026-12-24)

docStarWebsite#97, run against a local production build with a throwaway database. Passwords, secrets, tokens and emails are redacted.

### 1. Team sign-in
`POST http://localhost:3111/api/admin/login`

Request:
```json
{"email":"<redacted>","password":"<redacted>"}
```
Response: **200**
```json
{"email":"<redacted>","name":"Tester"}
```
Verdict: pass.

### 2. Register a project
`POST http://localhost:3111/api/admin/hub/projects`
Headers: cookie: <session>

Request:
```json
{"name":"Fix Test","username":"fix-test"}
```
Response: **201**
```json
{"project":{"id":14,"username":"fix-test","name":"Fix Test","status":"active","webhookUrl":null,"allCollections":false,"collections":[],"lastLoginAt":null,"createdAt":"2026-12-24T09:57:27.218Z"},"password":"<redacted>"}
```
Verdict: pass.

### 3. Project sign-in
`POST http://localhost:3111/api/project/login`

Request:
```json
{"username":"fix-test","password":"<redacted>"}
```
Response: **200**
```json
{"id":14,"username":"fix-test","name":"Fix Test","status":"active","webhookUrl":null,"allCollections":false,"collections":[],"lastLoginAt":"2026-12-24T09:57:27.224Z","createdAt":"2026-12-24T09:57:27.218Z","signingSecret":"<redacted>"}
```
Verdict: pass.

### 4. Webhook on localhost with a trailing dot (bad input)
`PATCH http://localhost:3111/api/project/me`
Headers: cookie: <session>

Request:
```json
{"webhookUrl":"https://localhost./h"}
```
Response: **400**
```json
{"message":"webhookUrl: Use a public https:// address"}
```
Verdict: pass.

### 5. Webhook on an internal name with a trailing dot (bad input)
`PATCH http://localhost:3111/api/project/me`
Headers: cookie: <session>

Request:
```json
{"webhookUrl":"https://api.internal./h"}
```
Response: **400**
```json
{"message":"webhookUrl: Use a public https:// address"}
```
Verdict: pass.

### 6. Save a public webhook
`PATCH http://localhost:3111/api/project/me`
Headers: cookie: <session>

Request:
```json
{"webhookUrl":"https://example.com/hook","allCollections":true}
```
Response: **200**
```json
{"id":14,"username":"fix-test","name":"Fix Test","status":"active","webhookUrl":"https://example.com/hook","allCollections":true,"collections":[],"lastLoginAt":"2026-12-24T09:57:27.224Z","createdAt":"2026-12-24T09:57:27.218Z","signingSecret":"<redacted>"}
```
Verdict: pass.

### 7. Rotate the signing secret
`POST http://localhost:3111/api/project/secret`
Headers: cookie: <session>

Request:
```json
null
```
Response: **200**
```json
{"id":14,"username":"fix-test","name":"Fix Test","status":"active","webhookUrl":"https://example.com/hook","allCollections":true,"collections":[],"lastLoginAt":"2026-12-24T09:57:27.224Z","createdAt":"2026-12-24T09:57:27.218Z","signingSecret":"<redacted>"}
```
Verdict: pass.

### 8. Settings survive the rotation
`GET http://localhost:3111/api/project/me`
Headers: cookie: <session>

Request:
```json
null
```
Response: **200**
```json
{"id":14,"username":"fix-test","name":"Fix Test","status":"active","webhookUrl":"https://example.com/hook","allCollections":true,"collections":[],"lastLoginAt":"2026-12-24T09:57:27.224Z","createdAt":"2026-12-24T09:57:27.218Z","signingSecret":"<redacted>"}
```
Verdict: pass.

### 9. Team disables the project
`PATCH http://localhost:3111/api/admin/hub/projects/14`
Headers: cookie: <session>

Request:
```json
{"status":"disabled"}
```
Response: **200**
```json
{"id":14,"username":"fix-test","name":"Fix Test","status":"disabled","webhookUrl":"https://example.com/hook","allCollections":true,"collections":[],"lastLoginAt":"2026-12-24T09:57:27.224Z","createdAt":"2026-12-24T09:57:27.218Z"}
```
Verdict: pass.

### 10. Disabled project's session ends
`GET http://localhost:3111/api/project/me`
Headers: cookie: <session>

Request:
```json
null
```
Response: **401**
```json
{"message":"Sign in to continue."}
```
Verdict: pass.

### 11. Disabled project cannot sign in
`POST http://localhost:3111/api/project/login`

Request:
```json
{"username":"fix-test","password":"<redacted>"}
```
Response: **401**
```json
{"message":"Wrong username or password."}
```
Verdict: pass.

### 12. Team enables it again
`PATCH http://localhost:3111/api/admin/hub/projects/14`
Headers: cookie: <session>

Request:
```json
{"status":"active"}
```
Response: **200**
```json
{"id":14,"username":"fix-test","name":"Fix Test","status":"active","webhookUrl":"https://example.com/hook","allCollections":true,"collections":[],"lastLoginAt":"2026-12-24T09:57:27.224Z","createdAt":"2026-12-24T09:57:27.218Z"}
```
Verdict: pass.

### 13. Team resets the password
`POST http://localhost:3111/api/admin/hub/projects/14/password`
Headers: cookie: <session>

Request:
```json
null
```
Response: **200**
```json
{"password":"<redacted>"}
```
Verdict: pass.

### 14. Old password is refused
`POST http://localhost:3111/api/project/login`

Request:
```json
{"username":"fix-test","password":"<redacted>"}
```
Response: **401**
```json
{"message":"Wrong username or password."}
```
Verdict: pass.

### 15. New password works
`POST http://localhost:3111/api/project/login`

Request:
```json
{"username":"fix-test","password":"<redacted>"}
```
Response: **200**
```json
{"id":14,"username":"fix-test","name":"Fix Test","status":"active","webhookUrl":"https://example.com/hook","allCollections":true,"collections":[],"lastLoginAt":"2026-12-24T09:57:27.270Z","createdAt":"2026-12-24T09:57:27.218Z","signingSecret":"<redacted>"}
```
Verdict: pass.

### 16. Delivery log hides rows older than 90 days
`GET http://localhost:3111/api/admin/hub/deliveries`
Headers: cookie: <session>

Request:
```json
null
```
Response: **200**
```json
{"deliveries":[{"id":"6","ts":"2026-12-24T09:57:27.272Z","projectId":14,"project":"Fix Test","eventId":"evt-new","event":"collection.updated","collectionId":null,"collectionSlug":null,"status":"delivered","httpStatus":null,"attempts":1,"durationMs":null,"error":null,"payload":null}]}
```
Verdict: pass.

### 17. Cron without the secret
`POST http://localhost:3111/api/cron/autopilot`

Request:
```json
null
```
Response: **401**
```json
{"message":"Unauthorized"}
```
Verdict: pass.

### 18. Daily cron with the autopilot paused
`POST http://localhost:3111/api/cron/autopilot`
Headers: authorization: <redacted>

Request:
```json
null
```
Response: **200**
```json
{"ran":false,"reason":"paused"}
```
Verdict: pass.
