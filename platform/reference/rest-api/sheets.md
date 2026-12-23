---
sidebar_position: 17
sidebar_label: Egret Sheets
description: REST endpoints in the sheets group.
---

# Egret Sheets API

Egret Sheets: workbooks, data and sheet tabs, formulas, windows, summaries and version history; pivot and chart tabs.

This page lists 27 endpoints (OpenAPI tag `sheets`). It is generated from `openapi.json`; see the [REST API overview](../rest-api) for authentication, CSRF and error conventions.

| Method | Path | Operation id | Notes |
|---|---|---|---|
| GET | `/api/v1/ws/{ws}/sheets` | `list_workbooks` | List workbooks |
| POST | `/api/v1/ws/{ws}/sheets` | `create_workbook` | Create a workbook |
| GET | `/api/v1/ws/{ws}/sheets/functions` | `list_functions` | List the published formula functions |
| GET | `/api/v1/ws/{ws}/sheets/settings` | `get_settings` | Read the workspace's Egret Sheets limits |
| PUT | `/api/v1/ws/{ws}/sheets/settings` | `put_settings` | Change the workspace's Egret Sheets limits |
| GET | `/api/v1/ws/{ws}/sheets/{id}` | `get_workbook` | Get a workbook |
| PUT | `/api/v1/ws/{ws}/sheets/{id}` | `update_workbook` | Update a workbook |
| DELETE | `/api/v1/ws/{ws}/sheets/{id}` | `delete_workbook` | Delete a workbook permanently |
| GET | `/api/v1/ws/{ws}/sheets/{id}/dashboards` | `list_workbook_dashboards` | Dashboards that show this workbook's charts |
| POST | `/api/v1/ws/{ws}/sheets/{id}/duplicate` | `duplicate_workbook` | Duplicate a workbook |
| POST | `/api/v1/ws/{ws}/sheets/{id}/formula/check` | `check_formula` | Check a formula without running it |
| POST | `/api/v1/ws/{ws}/sheets/{id}/restore` | `restore_workbook` | Restore a workbook from trash |
| POST | `/api/v1/ws/{ws}/sheets/{id}/tabs/{tab}/cells` | `apply_ops` | Apply edit ops to a sheet tab |
| POST | `/api/v1/ws/{ws}/sheets/{id}/tabs/{tab}/cells/read` | `read_cells` | Read computed cells of a sheet tab by range |
| POST | `/api/v1/ws/{ws}/sheets/{id}/tabs/{tab}/count` | `count_rows` | Count rows in a tab |
| POST | `/api/v1/ws/{ws}/sheets/{id}/tabs/{tab}/edge` | `find_edge` | Find the next edge row in a column |
| POST | `/api/v1/ws/{ws}/sheets/{id}/tabs/{tab}/open` | `open_tab` | Open a workbook tab |
| POST | `/api/v1/ws/{ws}/sheets/{id}/tabs/{tab}/refresh` | `refresh_tab` | Refresh a workbook data tab |
| POST | `/api/v1/ws/{ws}/sheets/{id}/tabs/{tab}/summary` | `summarize_column` | Summarize a column selection |
| POST | `/api/v1/ws/{ws}/sheets/{id}/tabs/{tab}/viz/drill` | `drill_viz` | Drill through a pivot cell |
| POST | `/api/v1/ws/{ws}/sheets/{id}/tabs/{tab}/viz/run` | `run_viz` | Run a pivot or chart tab |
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

## GET `/api/v1/ws/{ws}/sheets/functions`

Operation id: `list_functions`. Auth: Session cookie. Forbidden (403): No `sheet:read` permission.

List the published formula functions

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |

**Response 200 (application/json)**: `FunctionList`

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | FunctionDoc[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | Every published function with its syntax and the paths it runs on |
| 401 | Not authenticated |
| 403 | No `sheet:read` permission |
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
| `max_cells` | integer (int64) | yes | Filled cells one workbook may hold across its sheet tabs (1–200,000, default 200,000). |
| `max_calc_columns` | integer (int32) | yes | Calculated columns one data tab may hold (1–50, default 50). |
| `max_sheet_rows` | integer (int32) | yes | Rows a sheet tab may use (1–100,000, default 100,000). |
| `viz_max_rows` | integer (int32) | yes | Result rows of one pivot or chart run (100–10,000, default 10,000); a larger result is cut and flagged `too_many_rows`. |
| `paste_from_data` | PasteFromDataMode | yes | Whether data-tab values may be pasted into sheet tabs (default `allow`). Applies to pastes the client declares with `from_data_tab`; an advisory control. |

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
| `max_cells` | integer (int64) | no | Filled cells per workbook (1–200,000). Omit to keep; `null` is refused. |
| `max_calc_columns` | integer (int32) | no | Calculated columns per data tab (1–50). Omit to keep; `null` is refused. |
| `max_sheet_rows` | integer (int32) | no | Rows per sheet tab (1–100,000). Omit to keep; `null` is refused. |
| `viz_max_rows` | integer (int32) | no | Result rows of one pivot or chart run (100–10,000). Omit to keep; `null` is refused. |
| `paste_from_data` | PasteFromDataMode | no | `allow` or `block` (advisory: applies to pastes the client declares with `from_data_tab`). Omit to keep; `null` is refused. |

**Response 200 (application/json)**: `SheetsSettingsResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `max_tabs` | integer (int32) | yes | Tabs one workbook may hold (1–20, default 20). |
| `window_max_rows` | integer (int32) | yes | Largest `limit` of one window request (1–500, default 500). |
| `copy_max_cells` | integer (int32) | yes | Cells one clipboard copy may carry (1–1,000,000, default 100,000). |
| `max_cells` | integer (int64) | yes | Filled cells one workbook may hold across its sheet tabs (1–200,000, default 200,000). |
| `max_calc_columns` | integer (int32) | yes | Calculated columns one data tab may hold (1–50, default 50). |
| `max_sheet_rows` | integer (int32) | yes | Rows a sheet tab may use (1–100,000, default 100,000). |
| `viz_max_rows` | integer (int32) | yes | Result rows of one pivot or chart run (100–10,000, default 10,000); a larger result is cut and flagged `too_many_rows`. |
| `paste_from_data` | PasteFromDataMode | yes | Whether data-tab values may be pasted into sheet tabs (default `allow`). Applies to pastes the client declares with `from_data_tab`; an advisory control. |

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
| 400 | Invalid name or workbook document. Over a lowered `sheets.max_calc_columns`, a data tab may keep its calculated columns (same count and formulas, e.g. a rename) or reduce them; adding one or changing a formula is refused as... |
| 401 | Not authenticated |
| 403 | No write access to this workbook |
| 404 | No such workbook in this workspace |
| 409 | Stale version (`version_conflict`) |
| 413 | Request body over the sheets body limit (`payload_too_large`); the sheet tabs would hold more filled cells than the workbook limit (`sheet_too_large`, `details.kind: filled`, `limit`, `would`); over a lowered `sheets.max_cells`, a save that... |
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

## GET `/api/v1/ws/{ws}/sheets/{id}/dashboards`

Operation id: `list_workbook_dashboards`. Auth: Session cookie. Forbidden (403): No read access to the workbook.

Dashboards that show this workbook's charts

Only dashboards the caller may read. Used by the trash and tab-delete warnings.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |

**Response 200 (application/json)**: `WorkbookDashboards`

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | WorkbookDashboard[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | Dashboards with this workbook's chart tabs |
| 401 | Not authenticated |
| 403 | No read access to the workbook |
| 404 | No such workbook |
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
| 400 | Invalid name; `invalid_input`: the source document is over a workspace limit lowered since it was saved; `details.field` names it (`tabs`, `tabs[i].calculated` for `sheets.max_calc_columns`, `tabs[i].content` for a sheet tab using a row... |
| 401 | Not authenticated |
| 403 | No read access to this workbook, or missing sheet:write |
| 404 | No such workbook in this workspace |
| 413 | `sheet_too_large` (`details.kind: filled`, `limit`, `would`): the sheet tabs would hold more filled cells than the workspace's `sheets.max_cells` |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## POST `/api/v1/ws/{ws}/sheets/{id}/formula/check`

Operation id: `check_formula`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): No read access to the workbook.

Check a formula without running it

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |

**Request body (application/json)**: `FormulaCheckRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `tab` | string | yes | Tab key the formula belongs to. |
| `formula` | string | yes |  |
| `at` | CellAddr | yes |  |

**Response 200 (application/json)**: `FormulaCheckResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `ok` | boolean | yes |  |
| `kind` | FormulaKind | yes |  |
| `type` | ColumnType | yes |  |
| `refs` | FormulaRef[] | yes |  |
| `error` | FormulaError | yes |  |

| Status | Meaning |
|---|---|
| 200 | Whether the formula is valid, its kind and type, its references or the error span |
| 400 | Invalid request (`invalid_input`) |
| 401 | Not authenticated |
| 403 | No read access to the workbook |
| 404 | No such workbook or tab |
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

## POST `/api/v1/ws/{ws}/sheets/{id}/tabs/{tab}/cells`

Operation id: `apply_ops`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): No write access to the workbook; `session_forbidden` (the session belongs to another user); `paste_blocked` (op `details.index` is a `set_range` with `from_data_tab` and the workspace has `sheets.paste_from_data = block`; nothing is written. Advisory: `from_data_tab` is declared by the client, the server does not detect where pasted values came from).

Apply edit ops to a sheet tab

Applies the ops in order and saves (coalescing like PUT). `changed` lists every cell whose input, style, value or format changed, on any sheet tab; a cell on another tab than the path's carries `tab`. Over 20,000 changed cells the list is empty and `reload` is true. `copy`, `move`, `fill` and the insert/delete ops shift relative refs; `move` and insert/delete rewrite formulas on every sheet tab that point at the cells; a ref pushed off the sheet or deleted becomes `#REF!`.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |
| `tab` | path | string | yes | Tab key |
| `If-Match` | header | string | yes | The workbook rev from the last ETag, quoted or bare |

**Request body (application/json)**: `ApplyOpsRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `session` | string, nullable | no |  |
| `ops` | CellOp[] | yes |  |

**Response 200 (application/json)**: `ApplyOpsResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `rev` | integer (int64) | yes | New workbook rev (the next `If-Match`). |
| `version` | integer (int64) | yes | History version the edit landed in. |
| `changed` | SheetCell[] | yes | Cells whose value or format changed, across sheet tabs; empty when `reload`. |
| `styles` | CellStyle[] | yes | Styles referenced by `changed` that the client may not have yet. |
| `inverse` | CellOp[] | yes | Ops that restore the previous state exactly (undo). |
| `rows` | integer (int32) | yes |  |
| `cols` | integer (int32) | yes |  |
| `reload` | boolean | yes | More than 20,000 cells changed: re-open the tab instead of patching. |

| Status | Meaning |
|---|---|
| 200 | New rev and version, changed cells and the inverse ops |
| 400 | `invalid_input` (malformed body, more than 500 ops, unknown op named as `ops[i].op`); `invalid_op` (op `index` cannot apply: `reason`, including a row past the workspace's `sheets.max_sheet_rows`, or a new cell past it on a tab already over... |
| 401 | Not authenticated |
| 403 | No write access to the workbook; `session_forbidden` (the session belongs to another user); `paste_blocked` (op `details.index` is a `set_range` with `from_data_tab` and the workspace has `sheets.paste_from_data = block`; nothing is... |
| 404 | No such workbook or tab |
| 409 | `version_conflict`: the workbook changed since it was read |
| 410 | Session expired (`session_expired`); open the tab again |
| 413 | `sheet_too_large` with `details.kind`, `limit` and `would`: `kind: filled` (over the workbook's filled-cell limit `sheets.max_cells`) or `kind: touched` (over 100,000 cells touched by one request); `payload_too_large` (body over the limit) |
| 428 | `precondition_required`: If-Match is missing |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`); calculation took too long (`sheet_eval_timeout`) |

| Status | Response header | Description |
|---|---|---|
| 200 | `ETag` | Quoted new workbook rev |

## POST `/api/v1/ws/{ws}/sheets/{id}/tabs/{tab}/cells/read`

Operation id: `read_cells`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): No read access to the workbook; `session_forbidden` (the session belongs to another user).

Read computed cells of a sheet tab by range

Cells in the range that hold an input or a style, computed for the viewer. At most 100,000 cells per range.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |
| `tab` | path | string | yes | Tab key |

**Request body (application/json)**: `ReadCellsRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `session` | string, nullable | no |  |
| `range` | CellRange | yes | Zero-based inclusive cell range. |

**Response 200 (application/json)**: `ReadCellsResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `cells` | SheetCell[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | Cells in the range, computed for the viewer |
| 400 | Invalid range (`invalid_input`), a data tab (`invalid_input`) or an invalid session (`invalid_session`) |
| 401 | Not authenticated |
| 403 | No read access to the workbook; `session_forbidden` (the session belongs to another user) |
| 404 | No such workbook or tab |
| 410 | Session expired (`session_expired`); open the tab again |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`); calculation took too long (`sheet_eval_timeout`) |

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

Open a workbook tab

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |
| `tab` | path | string | yes | Tab key |

**Response 200 (application/json)**: `OpenTabResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `kind` | TabKind | yes | Which kind of tab was opened; a sheet tab has no columns and carries `sheet`. |
| `session` | string, nullable | no | Opaque HMAC-signed session token; null for live (unpinned) views and SQL sources. |
| `columns` | SheetColumnMeta[] | yes |  |
| `data_as_of` | string (date-time) | yes |  |
| `pinned` | boolean | yes | Whether the tab's Iceberg tables are pinned to the session's snapshot ids. |
| `sheet` | SheetSnapshot | no |  |
| `viz_source` | VizSource | no |  |

| Status | Meaning |
|---|---|
| 200 | Data tab: session pin, column metadata and data timestamp. Sheet tab: session and the computed grid (`sheet`, first 50,000 cells by row) |
| 400 | A pivot or chart tab whose source tab was deleted (`viz_source_missing`) |
| 401 | Not authenticated |
| 403 | No read access to the workbook or source (`source_forbidden`) |
| 404 | No such workbook or tab |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`); a sheet tab took too long to calculate (`sheet_eval_timeout`) |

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
| `kind` | TabKind | yes | Which kind of tab was opened; a sheet tab has no columns and carries `sheet`. |
| `session` | string, nullable | no | Opaque HMAC-signed session token; null for live (unpinned) views and SQL sources. |
| `columns` | SheetColumnMeta[] | yes |  |
| `data_as_of` | string (date-time) | yes |  |
| `pinned` | boolean | yes | Whether the tab's Iceberg tables are pinned to the session's snapshot ids. |
| `sheet` | SheetSnapshot | no |  |
| `viz_source` | VizSource | no |  |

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

## POST `/api/v1/ws/{ws}/sheets/{id}/tabs/{tab}/viz/drill`

Operation id: `drill_viz`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): No read access to the workbook or its source (`source_forbidden`).

Drill through a pivot cell

Returns a new, unsaved data tab holding the rows behind the cell: the pivot's filters plus one filter per key (`eq`, `is_null` for a blank key, a date range for a date-grouped key). The client saves it with the workbook PUT.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |
| `tab` | path | string | yes | Key of a pivot tab |

**Request body (application/json)**: `VizDrillRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `session` | string | yes |  |
| `cell` | object | yes |  |

**Response 200 (application/json)**: `VizDrillResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `tab` | SheetTab | yes |  |

| Status | Meaning |
|---|---|
| 200 | The drill-through data tab, not saved |
| 400 | `viz_field_missing`, `viz_source_missing`, `invalid_session` or `invalid_input` (a key that is not a row or column field) |
| 401 | Not authenticated |
| 403 | No read access to the workbook or its source (`source_forbidden`) |
| 404 | No such workbook or tab |
| 410 | The session expired (`session_expired`) |
| 500 | Internal error |
| 501 | Not built yet (`not_implemented`) |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## POST `/api/v1/ws/{ws}/sheets/{id}/tabs/{tab}/viz/run`

Operation id: `run_viz`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): No read access to the workbook or its source (`source_forbidden`), or the session belongs to another user (`session_forbidden`).

Run a pivot or chart tab

Runs the tab's saved `viz`, or `draft` (an unsaved edit, validated the same way), on the engine as the viewer with the source tab's session pins. Nothing evaluated is stored.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |
| `tab` | path | string | yes | Key of a pivot or chart tab |

**Request body (application/json)**: `VizRunRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `session` | string | yes | The session of the source tab, from `open`. |
| `draft` | SheetViz | no |  |

**Response 200 (application/json)**: `VizRunResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `columns` | VizColumn[] | yes |  |
| `rows` | object[][] | yes | Row-major cells as Explore returns them; DECIMAL values arrive as strings. |
| `truncated` | boolean | yes |  |
| `warnings` | VizWarning[] | yes |  |
| `masked_fields` | string[] | yes | Fields whose values are masked for the viewer. |
| `data_as_of` | string (date-time) | yes |  |

| Status | Meaning |
|---|---|
| 200 | Result rows; warnings `too_many_rows`, `calc_errors`, `masked` |
| 400 | `viz_field_missing` (with `fields`), `viz_aggregate_not_allowed`, `viz_source_missing`, `unsupported_engine` (not a Trino connection), `invalid_session` or `invalid_input` |
| 401 | Not authenticated |
| 403 | No read access to the workbook or its source (`source_forbidden`), or the session belongs to another user (`session_forbidden`) |
| 404 | No such workbook or tab |
| 410 | The session expired (`session_expired`); open the tab again |
| 422 | The engine refused the run for a resource limit: memory, CPU, scanned bytes or time (`viz_too_heavy`); remove a count distinct or add a filter |
| 429 | Too many pivots are calculating at once for this viewer (`too_many_runs`) |
| 500 | Internal error |
| 501 | Not built yet (`not_implemented`) |
| 503 | The engine took more than 60 seconds (`viz_timeout`), or sheets are not enabled for this workspace (`sheets_not_enabled`) |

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
| 400 | `invalid_input`: the restored document is over a workspace limit lowered since it was saved; `details.field` names it (`tabs`, `tabs[i].calculated` for `sheets.max_calc_columns`, `tabs[i].content` for a sheet tab using a row past... |
| 401 | Not authenticated |
| 403 | No write access to this workbook |
| 404 | No such workbook or version |
| 413 | `sheet_too_large` (`details.kind: filled`, `limit`, `would`): the sheet tabs would hold more filled cells than the workspace's `sheets.max_cells` |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

| Status | Response header | Description |
|---|---|---|
| 200 | `ETag` | Quoted new workbook rev |

