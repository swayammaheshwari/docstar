# OTP (widget): overview

Simplified OTP verification: verify users over SMS, WhatsApp, email and more through an OTP widget, with OTP templates and invisible OTP. The help center calls it SendOTP.

## At a glance

- **Owner:** Yogesh (OTP widget).
- **MCP servers:**
  - `msg91_otp_widget` (prod): https://mcp.docstar.io/connector/msg91_otp_widget
  - `msg91_otp_widget_dev` (dev): https://mcp.docstar.io/connector/msg91_otp_widget_dev
- **Dev API docs (read these first):** https://app.docstar.io/p/llms.txt?collectionId=FAqQhWKbHsnC
- **Quickstart page:** https://msg91-quickstart.docstar.io/otp-widget
- **Quickstart collection:** `msg91 quickstart` (`NPEwf_8joJVu`, org MSG91 internal); the `msg91_dev` skill links every page.
- **Quickstart rules (from the bugs, approved 10 Dec):** [QUICKSTART.md](QUICKSTART.md), also published on the quickstart page above.
- **Task log:** [TASKS.md](TASKS.md). **About:** [ABOUT.md](ABOUT.md).

## Testing so far

QA canvas findings for OTP synced on 9 Dec (batch 1).

## Still to test

- Re-test the widget endpoints against the 9 Dec QA findings.
- The OTP API itself (not the widget) has no docs link or owner: decide where it lives.

## How to test

1. Read the dev API docs link above, then the quickstart page.
2. Call read endpoints first; ask for a yes before anything that sends, creates, changes or deletes.
3. Save every call with payload and response (redacted) under this folder, log the task in `TASKS.md`, and push.
