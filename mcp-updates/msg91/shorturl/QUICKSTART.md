## Short URL Quickstart

Rules for using the Short URL API through the MSG91 connector. Read this before calling any Short URL endpoint.

Docs: https://app.docstar.io/p/llms.txt?collectionId=kbWdLroPMD5i

### Rules

* **Create needs `request_id` and `phone`** (422 without them) and returns only an id, not a full URL. Campaign names reject hyphens.

* **Don't create links for URLs that contain credentials**, and never put `<script>` or HTML in a campaign name: both were accepted and stored.

* **Not possible:** custom alias, custom domain, destination edit, delete, and click or per-recipient reports. Use the panel.

* **`m.9m.io` links** sent by email, RCS and WhatsApp may not open: warn the user before relying on them.

### Checklist

* [ ] Docs link read first
* [ ] Response body checked for errors, not only the HTTP status
* [ ] Anything that sends, creates, changes or deletes confirmed with the user first
* [ ] No tokens, passwords, codes or internal ids shown
