---
sidebar_position: 16.5
sidebar_label: Egret Sheets
description: REST endpoints in the sheets group.
---

# Egret Sheets API

Egret Sheets: workbooks, data tabs, windows, summaries and version history.

This page lists 20 endpoints (OpenAPI tag `sheets`). It is generated from `openapi.json`; see the [REST API overview](../rest-api) for authentication, CSRF and error conventions.

| Method | Path | Operation id | Notes |
|---|---|---|---|
| GET | `/api/v1/ws/{ws}/sheets` | `list_workbooks` | List workbooks |
| POST | `/api/v1/ws/{ws}/sheets` | `create_workbook` | Create a workbook |
| GET | `/api/v1/ws/{ws}/sheets/settings` | `get_settings` | Read the workspace's Egret Sheets limits |
| PUT | `/api/v1/ws/{ws}/sheets/settings` | `put_settings` | Change the workspace's Egret Sheets limits |
| GET | `/api/v1/ws/{ws}/sheets/{id}` | `get_workbook` | Get a workbook |
| PUT | `/api/v1/ws/{ws}/sheets/{id}` | `update_workbook` | Update a workbook |
| DELETE | `/api/v1/ws/{ws}/sheets/{id}` | `delete_workbook` | Delete a workbook permanently |
| POST | `/api/v1/ws/{ws}/sheets/{id}/duplicate` | `duplicate_workbook` | Duplicate a workbook |
| POST | `/api/v1/ws/{ws}/sheets/{id}/restore` | `restore_workbook` | Restore a workbook from trash |
| POST | `/api/v1/ws/{ws}/sheets/{id}/tabs/{tab}/count` | `count_rows` | Count rows in a tab |
| POST | `/api/v1/ws/{ws}/sheets/{id}/tabs/{tab}/edge` | `find_edge` | Find the next edge row in a column |
| POST | `/api/v1/ws/{ws}/sheets/{id}/tabs/{tab}/open` | `open_tab` | Open a workbook data tab |
| POST | `/api/v1/ws/{ws}/sheets/{id}/tabs/{tab}/refresh` | `refresh_tab` | Refresh a workbook data tab |
| POST | `/api/v1/ws/{ws}/sheets/{id}/tabs/{tab}/summary` | `summarize_column` | Summarize a column selection |
| POST | `/api/v1/ws/{ws}/sheets/{id}/tabs/{tab}/window` | `read_window` | Read a window of rows |
| DELETE | `/api/v1/ws/{ws}/sheets/{id}/tabs/{tab}/window-build` | `cancel_window_build` | Cancel a window build |
| POST | `/api/v1/ws/{ws}/sheets/{id}/trash` | `trash_workbook` | Move a workbook to trash |
| GET | `/api/v1/ws/{ws}/sheets/{id}/versions` | `list_versions` | List workbook versions |
| GET | `/api/v1/ws/{ws}/sheets/{id}/versions/{v}` | `get_version` | Get a workbook version |
| POST | `/api/v1/ws/{ws}/sheets/{id}/versions/{v}/restore` | `restore_version` | Restore a workbook version |

## GET `/api/v1/ws/{ws}/sheets`

Operation id: `list_workbooks`. Auth: Session cookie. Forbidden (403): Missing sheet:read.

List workbooks

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `q` | query | string | no | Name search |
| `folder_id` | query | string (uuid) | no | Restrict to a folder |
| `trash` | query | boolean | no | List the trash bin instead of live workbooks when true; the bin holds only workbooks the caller created or has `sheet:manage` on |

**Response 200 (application/json)**: `WorkbookList`

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | WorkbookSummary[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | Workbooks the caller can read |
| 401 | Not authenticated |
| 403 | Missing sheet:read |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## POST `/api/v1/ws/{ws}/sheets`

Operation id: `create_workbook`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing sheet:write.

Create a workbook

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |

**Request body (application/json)**: `WorkbookCreate`

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | yes |  |
| `folder_id` | string (uuid), nullable | no |  |
| `doc` | WorkbookDoc | yes |  |

**Response 201 (application/json)**: `Workbook`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `name` | string | yes |  |
| `folder_id` | string (uuid), nullable | no |  |
| `created_by` | string (uuid) | yes |  |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |
| `version` | integer (int64) | yes |  |
| `deleted_at` | string (date-time), nullable | no |  |
| `doc` | WorkbookDoc | yes |  |

| Status | Meaning |
|---|---|
| 201 | Workbook created |
| 400 | Invalid name or workbook document |
| 401 | Not authenticated |
| 403 | Missing sheet:write |
| 404 | Folder not in this workspace |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## GET `/api/v1/ws/{ws}/sheets/settings`

Operation id: `get_settings`. Auth: Session cookie. Forbidden (403): Missing sheet:read.

Read the workspace's Egret Sheets limits

The effective limits (defaults where the workspace set none). The grid reads `copy_max_cells` here.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |

**Response 200 (application/json)**: `SheetsSettingsResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `max_tabs` | integer (int32) | yes | Tabs one workbook may hold (1–20, default 20). |
| `window_max_rows` | integer (int32) | yes | Largest `limit` of one window request (1–500, default 500). |
| `copy_max_cells` | integer (int32) | yes | Cells one clipboard copy may carry (1–1,000,000, default 100,000). |

| Status | Meaning |
|---|---|
| 200 | Effective limits |
| 401 | Not authenticated |
| 403 | Missing sheet:read |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## PUT `/api/v1/ws/{ws}/sheets/settings`

Operation id: `put_settings`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Not a workspace admin.

Change the workspace's Egret Sheets limits

Workspace admin only. Absent fields are unchanged; one invalid field refuses the whole request.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |

**Request body (application/json)**: `SheetsSettingsUpdate`

| Field | Type | Required | Description |
|---|---|---|---|
| `max_tabs` | integer (int32) | no | Tabs one workbook may hold (1–20). Omit to keep; `null` is refused. |
| `window_max_rows` | integer (int32) | no | Largest `limit` of one window request (1–500). Omit to keep; `null` is refused. |
| `copy_max_cells` | integer (int32) | no | Cells one clipboard copy may carry (1–1,000,000). Omit to keep; `null` is refused. |

**Response 200 (application/json)**: `SheetsSettingsResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `max_tabs` | integer (int32) | yes | Tabs one workbook may hold (1–20, default 20). |
| `window_max_rows` | integer (int32) | yes | Largest `limit` of one window request (1–500, default 500). |
| `copy_max_cells` | integer (int32) | yes | Cells one clipboard copy may carry (1–1,000,000, default 100,000). |

| Status | Meaning |
|---|---|
| 200 | Effective limits after the change |
| 400 | Unknown field or value out of range; `details.field` names it |
| 401 | Not authenticated |
| 403 | Not a workspace admin |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## GET `/api/v1/ws/{ws}/sheets/{id}`

Operation id: `get_workbook`. Auth: Session cookie. Forbidden (403): No read access to this workbook.

Get a workbook

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |

**Response 200 (application/json)**: `Workbook`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `name` | string | yes |  |
| `folder_id` | string (uuid), nullable | no |  |
| `created_by` | string (uuid) | yes |  |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |
| `version` | integer (int64) | yes |  |
| `deleted_at` | string (date-time), nullable | no |  |
| `doc` | WorkbookDoc | yes |  |

| Status | Meaning |
|---|---|
| 200 | Workbook with its current document and version |
| 401 | Not authenticated |
| 403 | No read access to this workbook |
| 404 | No such workbook in this workspace |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

| Status | Response header | Description |
|---|---|---|
| 200 | `ETag` | Quoted workbook rev (concurrency token, not the history version), e.g. "3" |

## PUT `/api/v1/ws/{ws}/sheets/{id}`

Operation id: `update_workbook`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): No write access to this workbook.

Update a workbook

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |
| `If-Match` | header | string | yes | The workbook rev from the last ETag, quoted or bare |

**Request body (application/json)**: `WorkbookUpdate`

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string, nullable | no |  |
| `doc` | WorkbookDoc | yes |  |

**Response 200 (application/json)**: `Workbook`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `name` | string | yes |  |
| `folder_id` | string (uuid), nullable | no |  |
| `created_by` | string (uuid) | yes |  |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |
| `version` | integer (int64) | yes |  |
| `deleted_at` | string (date-time), nullable | no |  |
| `doc` | WorkbookDoc | yes |  |

| Status | Meaning |
|---|---|
| 200 | Saved as a new version |
| 400 | Invalid name or workbook document |
| 401 | Not authenticated |
| 403 | No write access to this workbook |
| 404 | No such workbook in this workspace |
| 409 | Stale version (`version_conflict`) |
| 413 | Request body over the sheets body limit (`payload_too_large`) |
| 428 | If-Match is missing |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

| Status | Response header | Description |
|---|---|---|
| 200 | `ETag` | Quoted new workbook rev |

## DELETE `/api/v1/ws/{ws}/sheets/{id}`

Operation id: `delete_workbook`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Not the owner, or missing sheet:manage.

Delete a workbook permanently

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |

| Status | Meaning |
|---|---|
| 204 | Workbook permanently deleted |
| 401 | Not authenticated |
| 403 | Not the owner, or missing sheet:manage |
| 404 | No such workbook in this workspace |
| 409 | Workbook is not in the trash |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## POST `/api/v1/ws/{ws}/sheets/{id}/duplicate`

Operation id: `duplicate_workbook`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): No read access to this workbook, or missing sheet:write.

Duplicate a workbook

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook to copy |

**Request body (application/json)**: `WorkbookDuplicate`

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | yes |  |

**Response 201 (application/json)**: `Workbook`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `name` | string | yes |  |
| `folder_id` | string (uuid), nullable | no |  |
| `created_by` | string (uuid) | yes |  |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |
| `version` | integer (int64) | yes |  |
| `deleted_at` | string (date-time), nullable | no |  |
| `doc` | WorkbookDoc | yes |  |

| Status | Meaning |
|---|---|
| 201 | Copy owned by the caller; shares are not copied |
| 400 | Invalid name |
| 401 | Not authenticated |
| 403 | No read access to this workbook, or missing sheet:write |
| 404 | No such workbook in this workspace |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## POST `/api/v1/ws/{ws}/sheets/{id}/restore`

Operation id: `restore_workbook`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Not the owner, or missing sheet:manage.

Restore a workbook from trash

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |

| Status | Meaning |
|---|---|
| 204 | Workbook restored from the trash |
| 401 | Not authenticated |
| 403 | Not the owner, or missing sheet:manage |
| 404 | No such workbook in this workspace |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## POST `/api/v1/ws/{ws}/sheets/{id}/tabs/{tab}/count`

Operation id: `count_rows`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): No read access to the workbook or source.

Count rows in a tab

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |
| `tab` | path | string | yes | Tab key |

**Request body (application/json)**: `CountRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `session` | string, nullable | no |  |

**Response 200 (application/json)**: `CountResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `total` | integer (int64) | yes |  |
| `exact` | boolean | yes |  |

| Status | Meaning |
|---|---|
| 200 | Row count under the tab's filters |
| 400 | Invalid request or session |
| 401 | Not authenticated |
| 403 | No read access to the workbook or source |
| 404 | No such workbook or tab |
| 410 | Session expired (`session_expired`) |
| 500 | Internal error |
| 503 | `sheets_not_enabled` (Sheets are off for this workspace). Count never builds the row index, so it has no `window_build_*` errors |

## POST `/api/v1/ws/{ws}/sheets/{id}/tabs/{tab}/edge`

Operation id: `find_edge`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): No read access to the workbook or source.

Find the next edge row in a column

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |
| `tab` | path | string | yes | Tab key |

**Request body (application/json)**: `EdgeRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `session` | string, nullable | no |  |
| `column` | string | yes |  |
| `from_row` | integer (int64) | yes |  |
| `dir` | EdgeDir | yes |  |

**Response 200 (application/json)**: `EdgeResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `row` | integer (int64) | yes |  |

| Status | Meaning |
|---|---|
| 200 | Row index of the next non-empty/empty boundary |
| 202 | Index is being built; retry after Retry-After |
| 400 | Invalid request or session |
| 401 | Not authenticated |
| 403 | No read access to the workbook or source |
| 404 | No such workbook or tab |
| 410 | Session expired (`session_expired`) |
| 500 | Internal error |
| 503 | `sheets_not_enabled` (Sheets are off for this workspace); `window_build_too_large` (the engine cannot index this sort/filter); `window_build_unavailable` (the row index could not be built; retry) |

| Status | Response header | Description |
|---|---|---|
| 202 | `Retry-After` | Seconds until the next poll |

## POST `/api/v1/ws/{ws}/sheets/{id}/tabs/{tab}/open`

Operation id: `open_tab`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): No read access to the workbook or source (`source_forbidden`).

Open a workbook data tab

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |
| `tab` | path | string | yes | Tab key |

**Response 200 (application/json)**: `OpenTabResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `session` | string, nullable | no | Opaque HMAC-signed session token; null for live (unpinned) views and SQL sources. |
| `columns` | SheetColumnMeta[] | yes |  |
| `data_as_of` | string (date-time) | yes |  |
| `pinned` | boolean | yes | Whether the tab's Iceberg tables are pinned to the session's snapshot ids. |

| Status | Meaning |
|---|---|
| 200 | Session pin, column metadata and data timestamp |
| 401 | Not authenticated |
| 403 | No read access to the workbook or source (`source_forbidden`) |
| 404 | No such workbook or tab |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## POST `/api/v1/ws/{ws}/sheets/{id}/tabs/{tab}/refresh`

Operation id: `refresh_tab`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): No read access to the workbook or source (`source_forbidden`).

Refresh a workbook data tab

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |
| `tab` | path | string | yes | Tab key |

**Response 200 (application/json)**: `OpenTabResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `session` | string, nullable | no | Opaque HMAC-signed session token; null for live (unpinned) views and SQL sources. |
| `columns` | SheetColumnMeta[] | yes |  |
| `data_as_of` | string (date-time) | yes |  |
| `pinned` | boolean | yes | Whether the tab's Iceberg tables are pinned to the session's snapshot ids. |

| Status | Meaning |
|---|---|
| 200 | A new session pin and column metadata |
| 401 | Not authenticated |
| 403 | No read access to the workbook or source (`source_forbidden`) |
| 404 | No such workbook or tab |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## POST `/api/v1/ws/{ws}/sheets/{id}/tabs/{tab}/summary`

Operation id: `summarize_column`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): No read access to the workbook or source.

Summarize a column selection

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |
| `tab` | path | string | yes | Tab key |

**Request body (application/json)**: `SummaryRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `session` | string, nullable | no |  |
| `column` | string | yes |  |
| `rows` | SummaryRows | yes | Either a half-open row range `\{from, to\}` or the literal string `"all"`. |

**Response 200 (application/json)**: `SummaryResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `count` | integer (int64) | yes |  |
| `sum` | string, nullable | no |  |
| `avg` | string, nullable | no |  |
| `min` | string, nullable | no |  |
| `max` | string, nullable | no |  |

| Status | Meaning |
|---|---|
| 200 | Aggregates as decimal strings; null for non-numeric values |
| 202 | Index is being built; retry after Retry-After |
| 400 | Invalid request or session |
| 401 | Not authenticated |
| 403 | No read access to the workbook or source |
| 404 | No such workbook or tab |
| 410 | Session expired (`session_expired`) |
| 500 | Internal error |
| 503 | `sheets_not_enabled` (Sheets are off for this workspace); `window_build_too_large` (the engine cannot index this sort/filter); `window_build_unavailable` (the row index could not be built; retry) |

| Status | Response header | Description |
|---|---|---|
| 202 | `Retry-After` | Seconds until the next poll |

## POST `/api/v1/ws/{ws}/sheets/{id}/tabs/{tab}/window`

Operation id: `read_window`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): No read access to the workbook or source.

Read a window of rows

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |
| `tab` | path | string | yes | Tab key |

**Request body (application/json)**: `WindowRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `offset` | integer (int64) | yes |  |
| `limit` | integer (int32) | yes |  |
| `session` | string, nullable | no |  |

**Response 200 (application/json)**: `WindowResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `offset` | integer (int64) | yes |  |
| `rows` | Cell[][] | yes |  |
| `total` | integer (int64), nullable | no | Null while the total is still being counted. |
| `total_exact` | boolean | yes |  |
| `session` | string, nullable | no |  |
| `data_as_of` | string (date-time) | yes |  |

| Status | Meaning |
|---|---|
| 200 | Rows in the requested window |
| 202 | Index is being built; retry after Retry-After |
| 400 | Invalid window request or session |
| 401 | Not authenticated |
| 403 | No read access to the workbook or source |
| 404 | No such workbook or tab |
| 410 | Session expired (`session_expired`); open the tab again |
| 500 | Internal error |
| 503 | `sheets_not_enabled` (Sheets are off for this workspace); `window_build_too_large` (the engine cannot index this sort/filter); `window_build_unavailable` (the row index could not be built; retry) |

| Status | Response header | Description |
|---|---|---|
| 202 | `Retry-After` | Seconds until the next poll |

## DELETE `/api/v1/ws/{ws}/sheets/{id}/tabs/{tab}/window-build`

Operation id: `cancel_window_build`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): No read access to this workbook.

Cancel a window build

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |
| `tab` | path | string | yes | Tab key |

| Status | Meaning |
|---|---|
| 204 | Window build cancelled |
| 401 | Not authenticated |
| 403 | No read access to this workbook |
| 404 | No such workbook or tab |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## POST `/api/v1/ws/{ws}/sheets/{id}/trash`

Operation id: `trash_workbook`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Not the owner, or missing sheet:manage.

Move a workbook to trash

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |

| Status | Meaning |
|---|---|
| 204 | Workbook moved to the trash |
| 401 | Not authenticated |
| 403 | Not the owner, or missing sheet:manage |
| 404 | No such workbook in this workspace |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## GET `/api/v1/ws/{ws}/sheets/{id}/versions`

Operation id: `list_versions`. Auth: Session cookie. Forbidden (403): No read access to this workbook.

List workbook versions

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |

**Response 200 (application/json)**: `VersionsResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | VersionSummary[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | Saved versions, newest first |
| 401 | Not authenticated |
| 403 | No read access to this workbook |
| 404 | No such workbook in this workspace |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## GET `/api/v1/ws/{ws}/sheets/{id}/versions/{v}`

Operation id: `get_version`. Auth: Session cookie. Forbidden (403): No read access to this workbook.

Get a workbook version

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |
| `v` | path | integer (int64) | yes | Version number |

**Response 200 (application/json)**: `VersionDetail`

| Field | Type | Required | Description |
|---|---|---|---|
| `version` | integer (int64) | yes |  |
| `doc` | WorkbookDoc | yes |  |

| Status | Meaning |
|---|---|
| 200 | The version with its document |
| 401 | Not authenticated |
| 403 | No read access to this workbook |
| 404 | No such workbook or version |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## POST `/api/v1/ws/{ws}/sheets/{id}/versions/{v}/restore`

Operation id: `restore_version`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): No write access to this workbook.

Restore a workbook version

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |
| `v` | path | integer (int64) | yes | Version to restore as a new version |

**Response 200 (application/json)**: `Workbook`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `name` | string | yes |  |
| `folder_id` | string (uuid), nullable | no |  |
| `created_by` | string (uuid) | yes |  |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |
| `version` | integer (int64) | yes |  |
| `deleted_at` | string (date-time), nullable | no |  |
| `doc` | WorkbookDoc | yes |  |

| Status | Meaning |
|---|---|
| 200 | Restored as a new version labelled "Restored from v\{v\}" |
| 401 | Not authenticated |
| 403 | No write access to this workbook |
| 404 | No such workbook or version |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

| Status | Response header | Description |
|---|---|---|
| 200 | `ETag` | Quoted new workbook rev |

