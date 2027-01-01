# OneAPI: push step fails with "No data Found!" (10 Dec)

Re-test of the canvas "Issues faced" item: "In-app push via OneAPI fails with "No data Found!" when the recipient has no registered device". Run by Claude for Rashi through the msg9-test connector, with her yes. Base `https://test.msg91.com/api/v5/oneapi/api`. Every call sent `Authorization: Bearer <token>`. Redacted: phone number, request ids.

## Crashed APIs

None.

## Result

Reproduced on a push step (`notification_type` "push-notification", not in-app). The run shows **Completed** with `message: null`; only the step request shows **Failed** with `{"message":"No data Found!","hasError":true}`. The recipient has no registered push device.

- MSG91: the run should not show Completed; the message should say "no registered device".
- Docs (ours, blocked on MSG91): the docs don't say which field identifies a push recipient (same as OneAPI canvas line 17).
- AI side: the OneAPI quickstart already says to check `failed_ref_ids_count` and the step requests of a Completed run, which is how the failure was found.

## Calls

### 1. Get the flow
`GET /campaigns/hedwig-push-test` → **200**: on, one Push Notification step, template `hedwig_import_test`, variables `name`, `code`, `notification_type: push-notification`.

### 2. Run the flow
`POST /flow/hedwig-push-test/run`
```json
{"data":{"sendTo":[{"to":[{"mobiles":"<phone>","name":"Rashi","variables":{"name":{"type":"text","value":"Rashi"},"code":{"type":"text","value":"T123"}}}]}]}}
```
→ **200** "Your request has been queued successfully." with a request id.

### 3. Check the result
`GET /hedwig-push-test/campaignLogs?requestId=<request-id>` → **200**: run `Completed`, 1 contact, `failed_ref_ids_count: [{"failedRequests":1}]`, `message: null`.

### 4. Steps of the run
`GET /hedwig-push-test/campaignLogs/<run-id>` → **200**: Push_Notification_1 `Completed`, `report_status: "pending"`, `response: null`, `no_of_records: 0`.

### 5. Requests of the step
`GET /campaigns/hedwig-push-test/actionLogs/<step-id>` → **200**: one request `Failed`, `response: {"message":"No data Found!","hasError":true}`.
