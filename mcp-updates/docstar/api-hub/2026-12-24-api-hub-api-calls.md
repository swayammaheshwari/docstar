# API Hub update subscriptions: API calls tested (2026-12-24)

Website calls ran against a local server with a throwaway database. Passwords, secrets, tokens, emails and IPs are redacted.

## Website (docStarWebsite#97)

### `POST /api/admin/login` → 200

```json
{
 "payload": {
  "email": "<redacted>",
  "password": "<redacted>"
 },
 "response": {
  "email": "<redacted>",
  "name": "Tester"
 }
}
```

### `POST /api/admin/hub/projects` → 401

```json
{
 "payload": {
  "name": "X",
  "username": "xxx"
 },
 "response": {
  "message": "Sign in to continue."
 }
}
```

### `POST /api/admin/hub/projects` → 201

```json
{
 "payload": {
  "name": "Test Project",
  "username": "Test-Project"
 },
 "response": {
  "project": {
   "id": 3,
   "username": "test-project",
   "name": "Test Project",
   "status": "active",
   "webhookUrl": null,
   "allCollections": false,
   "collections": [],
   "lastLoginAt": null,
   "createdAt": "2026-12-24T07:24:05.876Z"
  },
  "password": "<redacted>"
 }
}
```

### `POST /api/admin/hub/projects` → 409

```json
{
 "payload": {
  "name": "Dup",
  "username": "test-project"
 },
 "response": {
  "message": "That username is taken."
 }
}
```

### `POST /api/project/login` → 401

```json
{
 "payload": {
  "username": "test-project",
  "password": "<redacted>"
 },
 "response": {
  "message": "Wrong username or password."
 }
}
```

### `POST /api/project/login` → 200

```json
{
 "payload": {
  "username": "test-project",
  "password": "<redacted>"
 },
 "response": {
  "id": 3,
  "username": "test-project",
  "name": "Test Project",
  "status": "active",
  "webhookUrl": null,
  "allCollections": false,
  "collections": [],
  "lastLoginAt": "2026-12-24T07:24:06.282Z",
  "createdAt": "2026-12-24T07:24:05.876Z",
  "signingSecret": "<redacted>"
 }
}
```

### `GET /api/admin/hub/projects` → 401

```json
{
 "payload": null,
 "response": {
  "message": "Sign in to continue."
 }
}
```

### `GET /api/admin/me` → 401

```json
{
 "payload": null,
 "response": {
  "message": "Sign in to continue."
 }
}
```

### `PATCH /api/project/me` → 400

```json
{
 "payload": {
  "webhookUrl": "http://example.com/h"
 },
 "response": {
  "message": "webhookUrl: Use a public https:// address"
 }
}
```

### `PATCH /api/project/me` → 400

```json
{
 "payload": {
  "webhookUrl": "https://localhost/h"
 },
 "response": {
  "message": "webhookUrl: Use a public https:// address"
 }
}
```

### `PATCH /api/project/me` → 400

```json
{
 "payload": {
  "webhookUrl": "https://<ip>/h"
 },
 "response": {
  "message": "webhookUrl: Use a public https:// address"
 }
}
```

### `PATCH /api/project/me` → 400

```json
{
 "payload": {
  "webhookUrl": "https://user:<email>/h"
 },
 "response": {
  "message": "webhookUrl: Use a public https:// address"
 }
}
```

### `PATCH /api/project/me` → 200

```json
{
 "payload": {
  "webhookUrl": "https://example.com/hook",
  "collections": [
   {
    "slug": "slack",
    "id": "colSlack",
    "name": "Slack"
   },
   {
    "slug": "clio",
    "name": "Clio"
   }
  ]
 },
 "response": {
  "id": 3,
  "username": "test-project",
  "name": "Test Project",
  "status": "active",
  "webhookUrl": "https://example.com/hook",
  "allCollections": false,
  "collections": [
   {
    "id": "colSlack",
    "name": "Slack",
    "slug": "slack"
   },
   {
    "id": null,
    "name": "Clio",
    "slug": "clio"
   }
  ],
  "lastLoginAt": "2026-12-24T07:24:06.282Z",
  "createdAt": "2026-12-24T07:24:05.876Z",
  "signingSecret": "<redacted>"
 }
}
```

### `GET /api/project/collections?page=1` → 200

```json
{
 "payload": null,
 "response": {
  "collections": [
   {
    "name": "0codekit",
    "description": "0codekit plugin (viaSocket rowoasqav3h9, org 4160). Built from 13 published items (13 actions, 0 triggers); 6 unpublished skipped. Auth: API key (Basic) version rowv8ayh97yc: auth: {api_key} header; test POST /user/retrievecredits (Connection module); no authorize, token, refresh or revoke code. Host https://prod.0codekit.com. Plugin reusable components were read: the plugin has none. Request/response schemas are only what the source code shows.",
    "slug": "0codekit",
    "icon": "https://stuff.thingsofbrand.com/0codekit.com/images/imgc_logo-3.png",
    "verified": false
   },
   {
    "name": "100Hires",
    "description": "100Hires plugin (viaSocket row6lg37b1wk, org 4160). Built from 17 published items (17 actions, 0 triggers); 5 unpublished skipped (triggers New Application, New Candidate, Updated Application, New Job and New Interview). Auth: one Basic version (row7m4b0oe2p) with an API key field; the connection supplies Authorization: Bearer {api_key}; the connection test is GET /companies/career-site-settings (Connection page). Item code generally does not set Authorization, except Send Email to Candidate, which also sets Authorization: Bearer {api_key} (or access_token). No authorize, token, refresh or rev…",
    "slug": "100hires",
    "icon": "https://stuff.thingsofbrand.com/100hires.com/images/img621f8728c0_100hires.jpg",
    "verified": false
   },
   "… 48 more"
  ],
  "page": 1,
  "total": 1889,
  "hasMore": true
 }
}
```

### `POST /api/internal/hub/targets` → 401

```json
{
 "payload": {
  "id": "evt00000001",
  "event": "collection.published",
  "occurredAt": "2026-12-24T00:00:00Z",
  "collection": {
   "id": "colSlack",
   "slug": "slack",
   "name": "slack"
  },
  "changes": [
   {
    "pageId": "p1",
    "type": "endpoint",
    "change": "published"
   }
  ]
 },
 "response": {
  "message": "Unauthorized"
 }
}
```

### `POST /api/internal/hub/targets` → 200

```json
{
 "payload": {
  "id": "evt00000001",
  "event": "collection.published",
  "occurredAt": "2026-12-24T00:00:00Z",
  "collection": {
   "id": "colSlack",
   "slug": "renamed",
   "name": "renamed"
  },
  "changes": [
   {
    "pageId": "p1",
    "type": "endpoint",
    "change": "published"
   }
  ]
 },
 "response": {
  "targets": [
   {
    "projectId": 3,
    "url": "https://example.com/hook",
    "body": "{\"id\":\"evt00000001\",\"event\":\"collection.published\",\"occurredAt\":\"2026-12-24T00:00:00Z\",\"collection\":{\"id\":\"colSlack\",\"slug\":\"renamed\",\"name\":\"renamed\"},\"changes\":[{\"pageId\":\"p1\",\"type\":\"endpoint\",\"change\":\"published\"}]}",
    "headers": {
     "content-type": "application/json",
     "x-docstar-event": "collection.published",
     "x-docstar-delivery": "evt00000001",
     "x-docstar-timestamp": "1798097047",
     "x-docstar-signature": "<redacted>"
    }
   }
  ]
 }
}
```

### `POST /api/internal/hub/targets` → 200

```json
{
 "payload": {
  "id": "evt00000009",
  "event": "collection.published",
  "occurredAt": "2026-12-24T00:00:00Z",
  "collection": {
   "id": "colSlack",
   "slug": "slack",
   "name": "slack"
  },
  "changes": [
   {
    "pageId": "p1",
    "type": "endpoint",
    "change": "published"
   }
  ],
  "projectId": 3
 },
 "response": {
  "targets": [
   {
    "projectId": 3,
    "url": "https://example.com/hook",
    "body": "{\"id\":\"evt00000009\",\"event\":\"collection.published\",\"occurredAt\":\"2026-12-24T00:00:00Z\",\"collection\":{\"id\":\"colSlack\",\"slug\":\"slack\",\"name\":\"slack\"},\"changes\":[{\"pageId\":\"p1\",\"type\":\"endpoint\",\"change\":\"published\"}]}",
    "headers": {
     "content-type": "application/json",
     "x-docstar-event": "collection.published",
     "x-docstar-delivery": "evt00000009",
     "x-docstar-timestamp": "1798097047",
     "x-docstar-signature": "<redacted>"
    }
   }
  ]
 }
}
```

### `POST /api/internal/hub/targets` → 200

```json
{
 "payload": {
  "id": "evt00000009",
  "event": "collection.published",
  "occurredAt": "2026-12-24T00:00:00Z",
  "collection": {
   "id": "colSlack",
   "slug": "slack",
   "name": "slack"
  },
  "changes": [
   {
    "pageId": "p1",
    "type": "endpoint",
    "change": "published"
   }
  ],
  "projectId": 1002
 },
 "response": {
  "targets": []
 }
}
```

### `POST /api/internal/hub/targets` → 200

```json
{
 "payload": {
  "id": "evt00000002",
  "event": "collection.published",
  "occurredAt": "2026-12-24T00:00:00Z",
  "collection": {
   "id": "colClio",
   "slug": "clio",
   "name": "clio"
  },
  "changes": [
   {
    "pageId": "p1",
    "type": "endpoint",
    "change": "published"
   }
  ]
 },
 "response": {
  "targets": [
   {
    "projectId": 3,
    "url": "https://example.com/hook",
    "body": "{\"id\":\"evt00000002\",\"event\":\"collection.published\",\"occurredAt\":\"2026-12-24T00:00:00Z\",\"collection\":{\"id\":\"colClio\",\"slug\":\"clio\",\"name\":\"clio\"},\"changes\":[{\"pageId\":\"p1\",\"type\":\"endpoint\",\"change\":\"published\"}]}",
    "headers": {
     "content-type": "application/json",
     "x-docstar-event": "collection.published",
     "x-docstar-delivery": "evt00000002",
     "x-docstar-timestamp": "1798097047",
     "x-docstar-signature": "<redacted>"
    }
   }
  ]
 }
}
```

### `POST /api/internal/hub/targets` → 200

```json
{
 "payload": {
  "id": "evt00000003",
  "event": "collection.published",
  "occurredAt": "2026-12-24T00:00:00Z",
  "collection": {
   "id": "colOther",
   "slug": "other",
   "name": "other"
  },
  "changes": [
   {
    "pageId": "p1",
    "type": "endpoint",
    "change": "published"
   }
  ]
 },
 "response": {
  "targets": []
 }
}
```

### `POST /api/internal/hub/deliveries` → 200

```json
{
 "payload": {
  "projectId": 3,
  "status": "failed",
  "httpStatus": 500,
  "attempts": 2,
  "durationMs": 120,
  "error": "HTTP 500",
  "body": "{\"id\":\"evt00000001\",\"event\":\"collection.published\",\"occurredAt\":\"2026-12-24T00:00:00Z\",\"collection\":{\"id\":\"colSlack\",\"slug\":\"renamed\",\"name\":\"renamed\"},\"changes\":[{\"pageId\":\"p1\",\"type\":\"endpoint\",\"change\":\"published\"}]}"
 },
 "response": {
  "saved": true
 }
}
```

### `POST /api/internal/hub/deliveries` → 200

```json
{
 "payload": {
  "projectId": 3,
  "status": "delivered",
  "httpStatus": 200,
  "attempts": 2,
  "durationMs": 120,
  "error": null,
  "body": "{\"id\":\"evt00000001\",\"event\":\"collection.published\",\"occurredAt\":\"2026-12-24T00:00:00Z\",\"collection\":{\"id\":\"colSlack\",\"slug\":\"renamed\",\"name\":\"renamed\"},\"changes\":[{\"pageId\":\"p1\",\"type\":\"endpoint\",\"change\":\"published\"}]}"
 },
 "response": {
  "saved": true
 }
}
```

### `GET /api/project/deliveries` → 200

```json
{
 "payload": null,
 "response": {
  "deliveries": [
   {
    "id": "3",
    "ts": "2026-12-24T07:24:07.728Z",
    "projectId": 3,
    "project": "Test Project",
    "eventId": "evt00000001",
    "event": "collection.published",
    "collectionId": "colSlack",
    "collectionSlug": "renamed",
    "status": "delivered",
    "httpStatus": 200,
    "attempts": 2,
    "durationMs": 120,
    "error": null,
    "payload": {
     "id": "evt00000001",
     "event": "collection.published",
     "changes": [
      {
       "type": "endpoint",
       "change": "published",
       "pageId": "p1"
      }
     ],
     "collection": {
      "id": "colSlack",
      "name": "renamed",
      "slug": "renamed"
     },
     "occurredAt": "2026-12-24T00:00:00Z"
    }
   }
  ]
 }
}
```

### `PATCH /api/project/me` → 200

```json
{
 "payload": {
  "allCollections": true
 },
 "response": {
  "id": 3,
  "username": "test-project",
  "name": "Test Project",
  "status": "active",
  "webhookUrl": "https://example.com/hook",
  "allCollections": true,
  "collections": [
   {
    "id": "colSlack",
    "name": "Slack",
    "slug": "slack"
   },
   {
    "id": null,
    "name": "Clio",
    "slug": "clio"
   }
  ],
  "lastLoginAt": "2026-12-24T07:24:06.282Z",
  "createdAt": "2026-12-24T07:24:05.876Z",
  "signingSecret": "<redacted>"
 }
}
```

### `POST /api/internal/hub/targets` → 200

```json
{
 "payload": {
  "id": "evt00000004",
  "event": "collection.published",
  "occurredAt": "2026-12-24T00:00:00Z",
  "collection": {
   "id": "colOther",
   "slug": "other",
   "name": "other"
  },
  "changes": [
   {
    "pageId": "p1",
    "type": "endpoint",
    "change": "published"
   }
  ]
 },
 "response": {
  "targets": [
   {
    "projectId": 3,
    "url": "https://example.com/hook",
    "body": "{\"id\":\"evt00000004\",\"event\":\"collection.published\",\"occurredAt\":\"2026-12-24T00:00:00Z\",\"collection\":{\"id\":\"colOther\",\"slug\":\"other\",\"name\":\"other\"},\"changes\":[{\"pageId\":\"p1\",\"type\":\"endpoint\",\"change\":\"published\"}]}",
    "headers": {
     "content-type": "application/json",
     "x-docstar-event": "collection.published",
     "x-docstar-delivery": "evt00000004",
     "x-docstar-timestamp": "1798097048",
     "x-docstar-signature": "<redacted>"
    }
   }
  ]
 }
}
```

### `PATCH /api/admin/hub/projects/3` → 200

```json
{
 "payload": {
  "status": "disabled"
 },
 "response": {
  "id": 3,
  "username": "test-project",
  "name": "Test Project",
  "status": "disabled",
  "webhookUrl": "https://example.com/hook",
  "allCollections": true,
  "collections": [
   {
    "id": "colSlack",
    "name": "Slack",
    "slug": "slack"
   },
   {
    "id": null,
    "name": "Clio",
    "slug": "clio"
   }
  ],
  "lastLoginAt": "2026-12-24T07:24:06.282Z",
  "createdAt": "2026-12-24T07:24:05.876Z"
 }
}
```

### `GET /api/project/me` → 401

```json
{
 "payload": null,
 "response": {
  "message": "Sign in to continue."
 }
}
```

### `POST /api/internal/hub/targets` → 200

```json
{
 "payload": {
  "id": "evt00000005",
  "event": "collection.published",
  "occurredAt": "2026-12-24T00:00:00Z",
  "collection": {
   "id": "colOther",
   "slug": "other",
   "name": "other"
  },
  "changes": [
   {
    "pageId": "p1",
    "type": "endpoint",
    "change": "published"
   }
  ]
 },
 "response": {
  "targets": []
 }
}
```

### `PATCH /api/admin/hub/projects/3` → 200

```json
{
 "payload": {
  "status": "active"
 },
 "response": {
  "id": 3,
  "username": "test-project",
  "name": "Test Project",
  "status": "active",
  "webhookUrl": "https://example.com/hook",
  "allCollections": true,
  "collections": [
   {
    "id": "colSlack",
    "name": "Slack",
    "slug": "slack"
   },
   {
    "id": null,
    "name": "Clio",
    "slug": "clio"
   }
  ],
  "lastLoginAt": "2026-12-24T07:24:06.282Z",
  "createdAt": "2026-12-24T07:24:05.876Z"
 }
}
```

### `GET /api/admin/hub/embed-token` → 200

```json
{
 "payload": null,
 "response": {
  "token": "<redacted>"
 }
}
```

## viaSocket flows (run against stand-in flows, not the website)

### `POST https://flow.sokt.io/func/<notify flow>` → 200, header `x-hub-key: <redacted>`

```json
{
 "payload": {
  "id": "test-<time>",
  "event": "collection.updated",
  "occurredAt": "2026-12-24T07:27:40.702Z",
  "collection": {
   "id": "colTest",
   "slug": "test",
   "name": "Test \"quoted\" ünïcode"
  },
  "changes": [
   {
    "pageId": "p1",
    "type": "endpoint",
    "change": "published"
   }
  ]
 },
 "response": {
  "data": {
   "success": true
  },
  "message": "Flow Queued"
 }
}
```

Effects: two Deliver runs. Subscriber 1: signature verified at the receiver, logged `delivered`, HTTP 200, 1 attempt. Subscriber 2 (a URL that 404s): logged `failed`, HTTP 404, 2 attempts.
