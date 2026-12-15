# MSG91

MSG91 is a cloud communication platform with APIs for WhatsApp, SMS, RCS, email, voice and authentication (OTP). Its website says 30,000+ businesses use it. DocStar hosts MCP servers for MSG91's APIs so AI assistants can call them.

This folder tracks those MCP servers and their test updates, with **one subfolder per service**. Each subfolder has an `ABOUT.md` that says what the service is and an `OVERVIEW.md` with its servers, docs links, test status and what is left to test.

- Website: https://msg91.com/
- Help center: https://msg91.com/help
- MCP registry: [`mcp-updates/data/mcps.json`](../data/mcps.json) (each server has a `service` field that matches a folder here)

- Pending work: [`planning/pending-works/msg91/`](../../planning/pending-works/msg91/README.md) lists what is still open for each service.

## Services

| Folder | Owner | What it is | MCP servers |
| --- | --- | --- | --- |
| [Hello](hello/ABOUT.md) | Swayam | Customer support and contact-center software: a multichannel inbox for tickets and chat, chatbots (including a voice bot), a knowledge base, and inbox, agent and team settings. | - |
| [One API](one-api/ABOUT.md) | Rashi | Dynamic multi-channel messaging: switch channels, update templates and set fallback logic from the dashboard in real time, without code changes or redeploying. | - |
| [Campaign](campaign/ABOUT.md) | Rashi | Event-based marketing automation: build campaign flows, launch them and read campaign reports. | `msg91_campaign` (prod), `msg91_campaign_testing` (testing) |
| [Segmento](segmento/ABOUT.md) | Rashi | Customer segmentation: filter the phonebook by demographics, behaviour and events to target campaigns. | `msg91_segmento` (prod), `msg91_segmento_testing` (testing) |
| [OTP](otp/ABOUT.md) | Yogesh | Simplified OTP verification: verify users over SMS, WhatsApp, email and more through an OTP widget, with OTP templates and invisible OTP. | `msg91_otp_widget` (prod), `msg91_otp_widget_dev` (dev) |
| [SMS](sms/ABOUT.md) | Swayam | Bulk transactional and promotional SMS through APIs and the dashboard. | `msg91_sms_dashboard` (prod) |
| [RCS](rcs/ABOUT.md) | Rashi | RCS Business Messaging: branded, rich-media and interactive messages delivered in the user's SMS inbox. | `msg91_rcs` (prod), `msg91_rcs_dev` (dev) |
| [Email](email/ABOUT.md) | Yogesh | Transactional and campaign email over API or SMTP, with templates, domain verification, statistics, validation and webhooks. | `msg91_email` (prod), `msg91_email_dev` (dev) |
| [WhatsApp](whatsapp/ABOUT.md) | Yogesh | WhatsApp Business API: number onboarding, message templates, two-way conversations, analytics and message logs. | `msg91_whatsapp` (prod), `msg91_whatsapp_dev` (dev) |
| [Voice](voice/ABOUT.md) | Swayam | Voice API: calls, click-to-call and call masking, IVR flows, call monitoring, bulk voice messages and browser calling. | `msg91_voice_dev` (dev) |
| [Numbers](numbers/ABOUT.md) | Swayam | Virtual numbers and long codes: receive and reply to SMS, missed-call services, keyword messaging, surveys and auto-responses. | `msg91_numbers` (prod), `msg91_numbers_dev` (dev) |
| [Push notification](push-notification/ABOUT.md) | Yogesh | Web and mobile push notifications: send alerts, automate campaigns, recover carts and track performance. | `msg91_push_notification` (prod), `msg91_push_notification_dev` (dev) |
| [Short URL](shorturl/ABOUT.md) | Yogesh | URL shortener: turn long links into short, trackable, branded links and follow clicks. | `msg91_shorturl` (prod), `msg91_shorturl_dev` (dev) |
| [Reports](reports/ABOUT.md) | Rashi | Unified analytics for SMS, WhatsApp, email, voice, OTP, RCS, push and short URL performance in one dashboard. | `msg91_reports` (prod), `msg91_reports_dev` (dev) |
| [Subscription](subscription/ABOUT.md) | Swayam | The account's plans, credits and payments: plan purchase, auto-renewal, auto-recharge and payment logs, as exercised in the 7 Dec MCP test. | `msg91_subscription_dev` (dev) |
| [User](user/ABOUT.md) | Swayam | Account, company and user settings, including IP security and login tokens, as exercised in the 7 Dec MCP test. | `msg91_user_dev` (dev) |
| [Nameplate](nameplate/ABOUT.md) | Swayam | Details to be added: no public page was found for this service. | `msg91_nameplate_dev` (dev) |
| [File Hosting](file-hosting/ABOUT.md) | Yogesh | Folders, file uploads and public file URLs, for hosting the files other services send. | `msg91_file_hosting_dev` (dev) |
| [General](general/ABOUT.md) | common (no owner) | Updates that cover several services at once, plus the core `msg91_dev` server and the MSG91 Dashboard APIs server (`msg91_internal`). | `msg91_internal` (prod), `msg91_dev` (dev) |

## Owners

Source: [`mcp-updates/data/owners.json`](../data/owners.json).

| Owner | Services |
| --- | --- |
| Rashi | Reports, Segmento, Campaign, RCS, One API |
| Yogesh | Email, WhatsApp, OTP widget, Push notification, Short URL, File Hosting |
| Swayam | Voice, User, SMS dashboard, Numbers, Subscription, Nameplate, Hello |

**Common, not assigned:** General (core `msg91_dev` and `msg91_internal`, cross-service updates) is a common area, not a service, so it never gets an owner. Hello was assigned to Swayam on 10 Dec. One API, File Hosting and Nameplate were assigned on 10 Dec (Rashi, Yogesh, Swayam). The SMS API itself and the OTP API (as opposed to the SMS dashboard and OTP widget) have no named owner.

## Service owners and issues

The real owner of each service and its open P1/P2/P3 issue counts are in [OWNER-REMINDERS.md](OWNER-REMINDERS.md), along with the daily Slack reminder task. Until the real owners are on Slack, Rashi, Yogesh and Swayam follow every service and receive those messages.

## Adding to this folder

- Daily Slack test updates go in `<service>/YYYY-MM-DD.md` (the hourly sync writes them). Anything that spans several services goes in `general/`.
- A hand-written update page goes in the service folder as `YYYY-MM-DD-<name>.html` or `.md`.
- A new service needs a new folder with an `ABOUT.md`. Take the facts from https://msg91.com/ or https://msg91.com/help and keep it short.
