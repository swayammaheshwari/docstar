# SMS: reject reason vs DLT status (smsWithTwoVar v1.1), API calls, 14 Dec 2026

Environment: dev (`https://test.msg91.com`), msg9-test connector, signed-in user token (not copied). Read-only. Run by Claude for Rashi at about 10:59 IST. Task log: [TASKS.md](TASKS.md).

**Bug:** QA canvas, 9 Dec (SMS batch): template `smsWithTwoVar` v1.1 says `reject_reason` "Auto rejected by system" while its DLT status is verified.

**Result: still present (MSG91 side).** v1.1 is the active version, has `dlt_verified` 10 and no `dlt_reason`, but `reject_reason` is "Auto rejected by system.". The template list shows the same template with an empty `reject_reason`, so the two endpoints also disagree.

## Crashed APIs

None.

## Calls

### 1. Find the template
`GET https://test.msg91.com/api/v5/sms/getAllSmsTemplate?search=smsWithTwoVar&itemsPerPage=10&pageNo=1`

Response: **200**, 1 row (trimmed; user id left out):
```json
{"template_name":"smsWithTwoVar","sender_id":"txtapi","approved_operators":"1","is_pending":"0","status":"1","dlt_verified":"10","dlt_reason":"","reject_reason":"","archive":"0"}
```
Verdict: info. The list row shows no reject reason.

### 2. Template versions
`GET https://test.msg91.com/api/v5/sms/getTemplateVersions?template_id=<template id from call 1>`

Response: **200** (trimmed):
```json
[{"version":"v1.0","active_status":"0","status":"1","dlt_verified":"5","dlt_reason":"Template not matched on DLT","reject_reason":""},
 {"version":"v1.1","active_status":"1","status":"1","dlt_verified":"10","dlt_reason":"","reject_reason":"Auto rejected by system."}]
```
Verdict: **fail.** The active v1.1 is DLT-verified but carries "Auto rejected by system."; v1.0 is the one that failed DLT and has no reject reason. Looks like a stale or misplaced reject reason in MSG91's data.
