# API Hub: duplicate collections and viaSocket slug matching (2026-12-17)

Source: the live hub list (`GET https://api.docstar.io/p/global-hub`, 1,896 collections) and the viaSocket vs DocStar slug mismatch sheet (637 apps).

## Duplicate collections in the hub

7 collections are a second copy of another one, with `_1` added to the slug and the name:

| Duplicate | Name | Original | Original name |
|---|---|---|---|
| `altoviz_1` | Altoviz_1 | `altoviz` | Altoviz |
| `bigmailer_1` | BigMailer_1 | `bigmailer` | BigMailer |
| `clicksend_sms_1` | ClickSend SMS_1 | `clicksend_sms` | ClickSend SMS |
| `confluence_cloud_1` | Confluence Cloud_1 | `confluence_cloud` | Confluence Cloud |
| `heygen_1` | HeyGen_1 | `heygen` | HeyGen |
| `nutshell_1` | Nutshell_1 | `nutshell` | Nutshell |
| `systeme_io_1` | Systeme.io_1 | `systeme_io` | Systeme.io |

Not duplicates, but worth a look: `signaturely_1` (Signaturely) has no `signaturely` collection beside it, so only its slug is odd; `office_365` is a separate app.

In the sheet, 5 of these are where the viaSocket slug points at the **original** but DocStar's sheet row names the `_1` copy (`altoviz`, `bigmailer`, `confluence-cloud`, `heygen`, `nutshell`).

## How viaSocket slugs are matched

`GET /p/global-hub/search?q=<slug>` ([hitman-api#1140](https://github.com/Walkover-Web-Solution/hitman-api/pull/1140)) ignores case and every non-alphanumeric character, then ranks: exact slug, same normalized slug, same name, slug prefix, name prefix, query starting with a slug (4+ chars), contains.

Run over the 637 mismatched apps (the endpoint's own SQL, over the live list in a temp table):

| Result | Apps |
|---|---|
| Right collection first | 595 |
| Right collection in top 5 | 602 |
| Nothing found | 26 |

## Slugs search does not resolve (42)

Typos, renames or different words; these need a fixed mapping on the viaSocket side (the regex/alias list).

| viaSocket slug | DocStar slug | Search returns first |
|---|---|---|
| `(none)` | `apiverve` | `reckon_one_1dwmuma_7obb` |
| `(none)` | `ballpark` | `reckon_one_1dwmuma_7obb` |
| `(none)` | `botbiz` | `reckon_one_1dwmuma_7obb` |
| `(none)` | `current_crm` | `reckon_one_1dwmuma_7obb` |
| `(none)` | `dock` | `reckon_one_1dwmuma_7obb` |
| `(none)` | `groundbook_ai` | `reckon_one_1dwmuma_7obb` |
| `All_imageAi` | `all_images_ai` | nothing |
| `altoviz` | `altoviz_1` | `altoviz`, `altoviz_1`, `alto` |
| `baselinker` | `base_com` | nothing |
| `bigmailer` | `bigmailer_1` | `bigmailer`, `bigmailer_1` |
| `circle` | `circle_so` | `circleci`, `circle_so` |
| `clicksend` | `clicksend_sms_1` | `clicksend_sms`, `clicksend_sms_1` |
| `confluence-cloud` | `confluence_cloud_1` | `confluence_cloud`, `confluence_cloud_1` |
| `contexualai` | `contextual_ai` | nothing |
| `ecwid-by-lightspeed` | `ecwid_jc5submrf8z8` | nothing |
| `getcody` | `cody_ai` | nothing |
| `giddh_gst` | `fetch_gst_details` | nothing |
| `heygen` | `heygen_1` | `heygen`, `heygen_1` |
| `json_converter` | `convert_to_json` | nothing |
| `liquid-planner-classic` | `portfolio_manager` | nothing |
| `lumalabsai` | `luma_ai` | nothing |
| `microsftteams` | `microsoft_teams` | `micro` |
| `newzohosprints` | `zoho_sprints` | nothing |
| `nutshell` | `nutshell_1` | `nutshell`, `nutshell_1` |
| `pdf_generator` | `convert_html_to_pdf` | nothing |
| `push_by_yechulus` | `push_by_techulus` | nothing |
| `searchtweet` | `rapid_api_twitter` | nothing |
| `sigmacompute99` | `sigma_computing` | nothing |
| `Sozuri_SMS` | `sozuri_kenya_sms` | nothing |
| `speech-to-text` | `transcribe_audio` | nothing |
| `systemedotio` | `systeme_io` | nothing |
| `systemedotio` | `systeme_io_1` | nothing |
| `tave` | `vsco_workspace` | nothing |
| `text_summarizer` | `summarize_text` | nothing |
| `text_translater` | `translate_text` | nothing |
| `time` | `timetime_in` | `timeero`, `timekit`, `timeops` |
| `trypopcornai` | `popcorn_ai` | nothing |
| `UndetectablAI` | `undetectable_ai` | nothing |
| `urlshortener` | `short_url` | nothing |
| `WebScrapingOrCrawling` | `data_extractor` | nothing |
| `zoho` | `zoho_sheet` | `zoho_fsm`, `zoho_pos`, `zoho_desk` |
| `zoho-calender` | `zoho_calendar` | nothing |
