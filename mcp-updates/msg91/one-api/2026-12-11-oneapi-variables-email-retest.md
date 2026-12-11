# OneAPI: re-test of missing variables and malformed email (OA-VAR, OA-EML), 2026-12-11

Re-tested by Claude for Rashi at 18:27 IST in the msg91testwhatsapp company, through the `msg9-test` connector (MSG91 dev, OneAPI base `https://test.msg91.com/api/v5/oneapi/api`). 8 calls; the 2 runs were approved by Rashi. Calls: [API calls](2026-12-11-oneapi-variables-email-retest-api-calls.md). Canvas status: [2026-12-10.md](2026-12-10.md) (missing variables "fixed"; "boss@" left to MSG91).

Flow used: **YestEmailOtp** (`yestemailotp`, id 7714): one Email step `Email_1`, template `test_scroll_test` with 7 variables (`name`, `purpose`, `otp`, `expiry_minutes`, `cta_link`, `year`, `unsubscribe_link`).

## Results

| Item | Request | API answer | What really happened | Status |
|---|---|---|---|---|
| OA-VAR: missing variables | only `name` sent, 6 variables left out | **200** "queued" | Run 1000240 `Completed`, no failed requests; the email request was `Submitted` to the Email service ("Thank you. Your request has been queued."). The email went out with 6 parts empty. | **Still accepted by the API.** "Fixed" only on our side (quickstart section 3 tells agents to ask for every variable). |
| OA-EML: malformed address `boss@` | `email: "boss@"`, all 7 variables | **200** "queued" | Run 1000241 `Completed` with 2 failed requests: "Not a valid Email Address" and a second one, 404 "No Data Found". The step shows `Completed` with 0 records. Nothing delivered. | **Still open** (left to MSG91, as the canvas says). |

Both match what the "Run a OneAPI flow" docs now say: the API checks almost nothing before answering "queued"; a missing variable is sent empty; an invalid email such as `boss@` is accepted and fails later.

## Whose fix

- Both are in the OneAPI / Campaign service (the request is accepted without checks). The Email service itself rejects `boss@` correctly, but only after the "queued" answer.
- Suggested fix for MSG91: check at request time that every template variable is present and that each `email` looks valid, and return 412 with the list of problems; don't mark a run or step `Completed` when all its requests failed.

## What we can do on our side

- Missing variables: already covered by quickstart section 3 (ask for every variable). Agents following it won't send gaps.
- Malformed email: add a quickstart line: check each email looks like `name@domain.tld` before running, and after the run check the step's requests for "Not a valid Email Address".

## Also seen

- The `boss@` run logged a second failed request (404 "No Data Found", 0 records) next to the invalid-address one. It is not clear what that request was.
- `need_validation: false` on both runs (no `validateBeforeSend` was sent).
- Every response came back as `content-type: text/html` with a JSON body (CON-04).
