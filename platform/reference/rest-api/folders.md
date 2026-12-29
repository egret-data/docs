---
sidebar_position: 17
sidebar_label: Folders
description: REST endpoints in the folders group.
---

# Folders API

Generic per-kind folders (charts / dashboards / datasets).

Folder names are trimmed, NFC-normalised, at most 255 characters, and must be unique within a workspace and kind, ignoring case and Unicode case-folding (precomposed and decomposed `é`, `Straße`/`STRASSE`, and `Đà Nẵng`/`đà nẵng` are each one name). The same rule applies to every kind that uses these folders. When you upgrade to a release with this rule, existing folders whose names differ only by case are renamed: the oldest keeps its name and the others get ` (2)`, ` (3)` and so on, skipping names already taken. Names that differ only by leading or trailing spaces are not merged.

This page lists 4 endpoints (OpenAPI tag `folders`). It is generated from `openapi.json`; see the [REST API overview](../rest-api) for authentication, CSRF and error conventions.

| Method | Path | Operation id | Notes |
|---|---|---|---|
| GET | `/api/ws/{workspace}/folders/{kind}` | `folders_list` | List folders |
| POST | `/api/ws/{workspace}/folders/{kind}` | `folders_create` | Create a folder |
| PATCH | `/api/ws/{workspace}/folders/{kind}/{id}` | `folders_rename` | Rename a folder |
| DELETE | `/api/ws/{workspace}/folders/{kind}/{id}` | `folders_delete` | Delete a folder |

## GET `/api/ws/{workspace}/folders/{kind}`

Operation id: `folders_list`. Auth: Session cookie. Forbidden (403): Missing the entity kind's read permission.

List folders

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `kind` | path | string | yes | Entity kind: charts \| dashboards \| datasets |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: array of `FolderDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes |  |
| `name` | string | yes |  |

| Status | Meaning |
|---|---|
| 200 | Folders for the entity kind in the workspace |
| 401 | Not authenticated |
| 403 | Missing the entity kind's read permission |
| 404 | Unknown entity kind |
| 500 | Internal error |

## POST `/api/ws/{workspace}/folders/{kind}`

Operation id: `folders_create`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing the entity kind's manage permission.

Create a folder

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `kind` | path | string | yes | Entity kind: charts \| dashboards \| datasets |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `CreateFolder`

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | yes |  |

**Response 200 (application/json)**: `FolderDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes |  |
| `name` | string | yes |  |

| Status | Meaning |
|---|---|
| 200 | Folder created |
| 401 | Not authenticated |
| 403 | Missing the entity kind's manage permission |
| 404 | Unknown entity kind |
| 409 | A folder with this name (ignoring case) exists in the workspace (`code: folder_name_taken`) |
| 422 | The name is blank after trimming or over 255 characters (`code: folder_name_blank` / `folder_name_too_long`) |
| 500 | Internal error |

## PATCH `/api/ws/{workspace}/folders/{kind}/{id}`

Operation id: `folders_rename`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing the entity kind's manage permission, or write access to the folder (`code: folder_write_required`).

Rename a folder

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `kind` | path | string | yes | Entity kind: charts \| dashboards \| datasets |
| `id` | path | string (uuid) | yes | Folder id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `RenameFolder`

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | yes |  |

**Response 200 (application/json)**: `FolderDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes |  |
| `name` | string | yes |  |

| Status | Meaning |
|---|---|
| 200 | Folder renamed |
| 401 | Not authenticated |
| 403 | Missing the entity kind's manage permission, or write access to the folder (`code: folder_write_required`) |
| 404 | Unknown entity kind, or no such folder in this workspace |
| 409 | Another folder with this name (ignoring case) exists in the workspace (`code: folder_name_taken`) |
| 422 | The name is blank after trimming or over 255 characters (`code: folder_name_blank` / `folder_name_too_long`) |
| 500 | Internal error |

## DELETE `/api/ws/{workspace}/folders/{kind}/{id}`

Operation id: `folders_delete`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing the entity kind's manage permission, or write access to the folder (`code: folder_write_required`).

Delete a folder

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `kind` | path | string | yes | Entity kind: charts \| dashboards \| datasets |
| `id` | path | string (uuid) | yes | Folder id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `Ack`

| Field | Type | Required | Description |
|---|---|---|---|
| `ok` | boolean | yes |  |

| Status | Meaning |
|---|---|
| 200 | Folder deleted |
| 401 | Not authenticated |
| 403 | Missing the entity kind's manage permission, or write access to the folder (`code: folder_write_required`) |
| 404 | Unknown entity kind, or no such folder in this workspace |
| 409 | The folder still has active Blocked grants (`code: folder_has_blocks`); remove them before deleting it |
| 500 | Internal error |

