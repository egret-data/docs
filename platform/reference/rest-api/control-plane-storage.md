---
sidebar_position: 32
sidebar_label: Storage connections
description: REST endpoints in the control-plane-storage group.
---

# Storage connections API

Global storage connections (platform control plane).

This page lists 7 endpoints (OpenAPI tag `control-plane-storage`). It is generated from `openapi.json`; see the [REST API overview](../rest-api) for authentication, CSRF and error conventions.

| Method | Path | Operation id | Notes |
|---|---|---|---|
| GET | `/api/control-plane/storage` | `list` | List storage connections |
| POST | `/api/control-plane/storage` | `create` | Create a storage connection |
| GET | `/api/control-plane/storage/{id}` | `detail` | Get a storage connection |
| PUT | `/api/control-plane/storage/{id}` | `update` | Update a storage connection |
| DELETE | `/api/control-plane/storage/{id}` | `remove` | Delete a storage connection |
| GET | `/api/control-plane/storage/{id}/download` | `download_object` | Download an object from a storage connection |
| GET | `/api/control-plane/storage/{id}/objects` | `browse_objects` | Browse objects in a storage connection |

## GET `/api/control-plane/storage`

Operation id: `list`. Auth: Session cookie. Forbidden (403): Missing storage:read permission.

List storage connections

**Response 200 (application/json)**: array of `StorageDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `name` | string | yes |  |
| `purpose` | string, nullable | no |  |
| `provider` | string | yes |  |
| `endpoint` | string, nullable | no |  |
| `region` | string | yes |  |
| `bucket` | string | yes |  |
| `key_prefix` | string, nullable | no |  |
| `access_key` | string | yes |  |
| `path_style` | boolean | yes |  |
| `secret_ref` | string (uuid), nullable | no |  |
| `created_at` | string (date-time) | yes |  |

| Status | Meaning |
|---|---|
| 200 | Global storage connections |
| 401 | Not authenticated |
| 403 | Missing storage:read permission |
| 500 | Internal error |

## POST `/api/control-plane/storage`

Operation id: `create`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing storage:create permission.

Create a storage connection

**Request body (application/json)**: `StorageInput`

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | yes |  |
| `purpose` | string, nullable | no |  |
| `provider` | string | yes |  |
| `endpoint` | string, nullable | no |  |
| `region` | string | yes |  |
| `bucket` | string | yes |  |
| `key_prefix` | string, nullable | no |  |
| `access_key` | string | yes |  |
| `secret_ref` | string (uuid), nullable | no |  |
| `path_style` | boolean | no |  |
| `new_secret` | NewSecret | no |  |

**Response 201 (application/json)**: `StorageDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `name` | string | yes |  |
| `purpose` | string, nullable | no |  |
| `provider` | string | yes |  |
| `endpoint` | string, nullable | no |  |
| `region` | string | yes |  |
| `bucket` | string | yes |  |
| `key_prefix` | string, nullable | no |  |
| `access_key` | string | yes |  |
| `path_style` | boolean | yes |  |
| `secret_ref` | string (uuid), nullable | no |  |
| `created_at` | string (date-time) | yes |  |

| Status | Meaning |
|---|---|
| 201 | Storage connection created |
| 400 | Invalid input |
| 401 | Not authenticated |
| 403 | Missing storage:create permission |
| 409 | A storage connection with this name already exists |
| 500 | Internal error |

## GET `/api/control-plane/storage/{id}`

Operation id: `detail`. Auth: Session cookie. Forbidden (403): Missing storage:read permission.

Get a storage connection

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `id` | path | string (uuid) | yes | Storage connection id |

**Response 200 (application/json)**: `StorageDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `name` | string | yes |  |
| `purpose` | string, nullable | no |  |
| `provider` | string | yes |  |
| `endpoint` | string, nullable | no |  |
| `region` | string | yes |  |
| `bucket` | string | yes |  |
| `key_prefix` | string, nullable | no |  |
| `access_key` | string | yes |  |
| `path_style` | boolean | yes |  |
| `secret_ref` | string (uuid), nullable | no |  |
| `created_at` | string (date-time) | yes |  |

| Status | Meaning |
|---|---|
| 200 | Storage connection detail |
| 401 | Not authenticated |
| 403 | Missing storage:read permission |
| 404 | No such storage connection |
| 500 | Internal error |

## PUT `/api/control-plane/storage/{id}`

Operation id: `update`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing storage:update permission.

Update a storage connection

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `id` | path | string (uuid) | yes | Storage connection id |

**Request body (application/json)**: `StorageInput`

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | yes |  |
| `purpose` | string, nullable | no |  |
| `provider` | string | yes |  |
| `endpoint` | string, nullable | no |  |
| `region` | string | yes |  |
| `bucket` | string | yes |  |
| `key_prefix` | string, nullable | no |  |
| `access_key` | string | yes |  |
| `secret_ref` | string (uuid), nullable | no |  |
| `path_style` | boolean | no |  |
| `new_secret` | NewSecret | no |  |

**Response 200 (application/json)**: `StorageDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `name` | string | yes |  |
| `purpose` | string, nullable | no |  |
| `provider` | string | yes |  |
| `endpoint` | string, nullable | no |  |
| `region` | string | yes |  |
| `bucket` | string | yes |  |
| `key_prefix` | string, nullable | no |  |
| `access_key` | string | yes |  |
| `path_style` | boolean | yes |  |
| `secret_ref` | string (uuid), nullable | no |  |
| `created_at` | string (date-time) | yes |  |

| Status | Meaning |
|---|---|
| 200 | Storage connection updated (secret rotation pushed to warehouses) |
| 400 | Invalid input |
| 401 | Not authenticated |
| 403 | Missing storage:update permission |
| 404 | No such storage connection |
| 409 | The new name clashes with an existing connection |
| 500 | Internal error |

## DELETE `/api/control-plane/storage/{id}`

Operation id: `remove`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing storage:delete permission.

Delete a storage connection

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `id` | path | string (uuid) | yes | Storage connection id |

**Response 200 (application/json)**: `Ack`

| Field | Type | Required | Description |
|---|---|---|---|
| `ok` | boolean | yes |  |

| Status | Meaning |
|---|---|
| 200 | Storage connection deleted |
| 401 | Not authenticated |
| 403 | Missing storage:delete permission |
| 404 | No such storage connection |
| 500 | Internal error |

## GET `/api/control-plane/storage/{id}/download`

Operation id: `download_object`. Auth: Session cookie. Forbidden (403): Missing storage:read permission, or the caller is not a platform admin and the key is under a prefix egret writes for its users, or under the storage of a warehouse or lakehouse catalog (a table's data or metadata file, whose raw bytes would skip its column masks and row filters).

Download an object from a storage connection

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `id` | path | string (uuid) | yes | Storage connection id |
| `key` | query | string | yes | Object key to download, relative to the connection's key prefix |

| Status | Meaning |
|---|---|
| 200 | Object bytes streamed as an attachment |
| 400 | Invalid key (a `.`/`..` or empty segment, a backslash or a control character, also once percent-decoded), or the object could not be read |
| 401 | Not authenticated |
| 403 | Missing storage:read permission, or the caller is not a platform admin and the key is under a prefix egret writes for its users, or under the storage of a warehouse or lakehouse catalog (a table's data or metadata file, whose raw bytes... |
| 404 | No such storage connection |
| 500 | Internal error |

## GET `/api/control-plane/storage/{id}/objects`

Operation id: `browse_objects`. Auth: Session cookie. Forbidden (403): Missing storage:read permission, or the prefix is one egret writes for its users and the caller is not a platform admin.

Browse objects in a storage connection

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `id` | path | string (uuid) | yes | Storage connection id |
| `prefix` | query | string | no | Folder prefix to list under, relative to the connection's key prefix |

**Response 200 (application/json)**: `ListingDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `root` | string | yes | The connection's key prefix (`""` when it has none). Every key in this listing, and every `prefix`/`key` the routes take, is relative to it. |
| `folders` | string[] | yes |  |
| `objects` | ObjectDto[] | yes |  |
| `hiddenSystemFolders` | string[] | yes | Folders at this level left out because egret writes its users' data there (stored SQL Lab results, Data App sources, workflow files) and the caller is not a platform admin. |

| Status | Meaning |
|---|---|
| 200 | Folders and objects under the prefix |
| 400 | Invalid prefix, or the bucket could not be listed |
| 401 | Not authenticated |
| 403 | Missing storage:read permission, or the prefix is one egret writes for its users and the caller is not a platform admin |
| 404 | No such storage connection |
| 500 | Internal error |

