---
sidebar_position: 36
sidebar_label: Signing keys
description: REST endpoints in the control-plane-signing-keys group.
---

# Signing keys API

Token signing keys (platform control plane). See [Token signing keys](../../deploy-operate/signing-keys) for how rotation works.

This page lists 2 endpoints (OpenAPI tag `control-plane-signing-keys`). It is generated from `openapi.json`; see the [REST API overview](../rest-api) for authentication, CSRF and error conventions.

| Method | Path | Operation id | Notes |
|---|---|---|---|
| GET | `/api/control-plane/signing-keys` | `list` | List token signing keys |
| POST | `/api/control-plane/signing-keys/rotate` | `rotate` | Rotate the token signing key |

## GET `/api/control-plane/signing-keys`

Operation id: `list`. Auth: Session cookie. Forbidden (403): Requires platform_admin.

List token signing keys

**Response 200 (application/json)**: `SigningKeyList`

| Field | Type | Required | Description |
|---|---|---|---|
| `keys` | SigningKeyDto[] | yes | Newest first. |

| Status | Meaning |
|---|---|
| 200 | Every signing key, newest first, without key material |
| 401 | Not authenticated |
| 403 | Requires platform_admin |
| 500 | Internal error |

## POST `/api/control-plane/signing-keys/rotate`

Operation id: `rotate`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Requires platform_admin.

Rotate the token signing key

**Request body (application/json)**: `RotateSigningKey`

| Field | Type | Required | Description |
|---|---|---|---|
| `immediate` | boolean | no | Sign with the new key at once and retire every other key. Tokens already issued stop verifying, and an engine rejects new ones until it has read the key set again. |

**Response 200 (application/json)**: `SigningKeyList`

| Field | Type | Required | Description |
|---|---|---|---|
| `keys` | SigningKeyDto[] | yes | Newest first. |

| Status | Meaning |
|---|---|
| 200 | A new key is published; the keys after the rotation |
| 401 | Not authenticated |
| 403 | Requires platform_admin |
| 409 | A new key is already waiting to sign |
| 500 | Internal error |

