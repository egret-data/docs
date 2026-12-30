---
sidebar_position: 17
sidebar_label: Egret Sheets
description: REST endpoints in the sheets group.
---

# Egret Sheets API

Egret Sheets: workbooks, data and sheet tabs, formulas, windows, summaries and version history; pivot and chart tabs; refresh points and schedules, exports and imports; one editor at a time, live changes, comments and mentions.

This page lists 70 endpoints (OpenAPI tag `sheets`). It is generated from `openapi.json`; see the [REST API overview](../rest-api) for authentication, CSRF and error conventions.

Refresh tab reason codes (`RefreshStatus.tabs[i].code`): `source_forbidden`, `source_missing`, `engine_timeout`, `engine_error`, `owner_inactive` (owner removed or deactivated) and `owner_no_access` (owner lost write access; the schedule pauses and `sheet.refresh_paused` is audited).

A version list entry (`VersionSummary`) keeps `author` as the first author's id and adds `authors`: everyone who wrote in the version, `author` first, each with `id` and `display_name`. `display_name` is `"Unnamed user"` for a live member with no usable name and `"Deleted user"` when they are gone or outside the workspace; it is never an email or a part of one.

| Method | Path | Operation id | Notes |
|---|---|---|---|
| GET | `/api/v1/ws/{ws}/sheets` | `list_workbooks` | List workbooks |
| POST | `/api/v1/ws/{ws}/sheets` | `create_workbook` | Create a workbook |
| GET | `/api/v1/ws/{ws}/sheets/functions` | `list_functions` | List the published formula functions |
| GET | `/api/v1/ws/{ws}/sheets/mentions` | `list_mentions` | My mentions |
| POST | `/api/v1/ws/{ws}/sheets/mentions/read` | `mark_mentions_read` | Mark mentions read |
| GET | `/api/v1/ws/{ws}/sheets/schedules` | `list_schedules` | List the workspace's workbook schedules |
| GET | `/api/v1/ws/{ws}/sheets/settings` | `get_settings` | Read the workspace's Egret Sheets limits |
| PUT | `/api/v1/ws/{ws}/sheets/settings` | `put_settings` | Change the workspace's Egret Sheets limits |
| GET | `/api/v1/ws/{ws}/sheets/{id}` | `get_workbook` | Get a workbook |
| PUT | `/api/v1/ws/{ws}/sheets/{id}` | `update_workbook` | Update a workbook |
| DELETE | `/api/v1/ws/{ws}/sheets/{id}` | `delete_workbook` | Delete a workbook permanently |
| POST | `/api/v1/ws/{ws}/sheets/{id}/bookmark` | `bookmark_add` | Bookmark a workbook |
| DELETE | `/api/v1/ws/{ws}/sheets/{id}/bookmark` | `bookmark_remove` | Remove a workbook bookmark |
| GET | `/api/v1/ws/{ws}/sheets/{id}/comments` | `list_comments` | List comment threads |
| POST | `/api/v1/ws/{ws}/sheets/{id}/comments` | `create_comment_thread` | Start a comment thread |
| GET | `/api/v1/ws/{ws}/sheets/{id}/comments/rows` | `list_row_comments` | Comment threads on rows of a connected table |
| GET | `/api/v1/ws/{ws}/sheets/{id}/comments/{thread}` | `get_comment_thread` | Read a comment thread |
| POST | `/api/v1/ws/{ws}/sheets/{id}/comments/{thread}/replies` | `reply_comment` | Reply to a thread |
| PUT | `/api/v1/ws/{ws}/sheets/{id}/comments/{thread}/replies/{comment}` | `edit_comment` | Edit a comment |
| DELETE | `/api/v1/ws/{ws}/sheets/{id}/comments/{thread}/replies/{comment}` | `delete_comment` | Delete a comment |
| PUT | `/api/v1/ws/{ws}/sheets/{id}/comments/{thread}/resolved` | `resolve_comment_thread` | Resolve or reopen a thread |
| GET | `/api/v1/ws/{ws}/sheets/{id}/dashboards` | `list_workbook_dashboards` | Dashboards that show this workbook's charts |
| POST | `/api/v1/ws/{ws}/sheets/{id}/duplicate` | `duplicate_workbook` | Duplicate a workbook |
| GET | `/api/v1/ws/{ws}/sheets/{id}/edit` | `get_edit` | Who is editing |
| POST | `/api/v1/ws/{ws}/sheets/{id}/edit/move-here` | `move_edit_here` | Edit in this tab |
| POST | `/api/v1/ws/{ws}/sheets/{id}/edit/release` | `release_edit` | Stop editing |
| POST | `/api/v1/ws/{ws}/sheets/{id}/edit/renew` | `renew_edit` | Keep control |
| POST | `/api/v1/ws/{ws}/sheets/{id}/edit/requests` | `create_edit_request` | Ask to edit |
| DELETE | `/api/v1/ws/{ws}/sheets/{id}/edit/requests/{request}` | `delete_edit_request` | Withdraw a request to edit |
| POST | `/api/v1/ws/{ws}/sheets/{id}/edit/requests/{request}/answer` | `answer_edit_request` | Answer a request to edit |
| POST | `/api/v1/ws/{ws}/sheets/{id}/edit/start` | `start_edit` | Start editing |
| POST | `/api/v1/ws/{ws}/sheets/{id}/edit/take-over` | `take_over_edit` | Take over editing |
| GET | `/api/v1/ws/{ws}/sheets/{id}/exports/{job}` | `get_export` | Read an export job |
| DELETE | `/api/v1/ws/{ws}/sheets/{id}/exports/{job}` | `cancel_export` | Cancel an export |
| GET | `/api/v1/ws/{ws}/sheets/{id}/exports/{job}/file` | `download_export` | Download an export's file |
| PATCH | `/api/v1/ws/{ws}/sheets/{id}/folder` | `set_folder` | Move a workbook to a folder |
| POST | `/api/v1/ws/{ws}/sheets/{id}/formula/check` | `check_formula` | Check a formula without running it |
| POST | `/api/v1/ws/{ws}/sheets/{id}/imports` | `upload_import` | Upload a file to import |
| GET | `/api/v1/ws/{ws}/sheets/{id}/imports/{import}` | `get_import` | Preview an upload again |
| DELETE | `/api/v1/ws/{ws}/sheets/{id}/imports/{import}` | `delete_import` | Drop an upload |
| POST | `/api/v1/ws/{ws}/sheets/{id}/imports/{import}/commit` | `commit_import` | Turn an upload into a new sheet tab |
| GET | `/api/v1/ws/{ws}/sheets/{id}/mention-candidates` | `list_mention_candidates` | People who can be mentioned |
| POST | `/api/v1/ws/{ws}/sheets/{id}/mention-candidates` | `list_row_mention_candidates` | People who can be mentioned on a row |
| POST | `/api/v1/ws/{ws}/sheets/{id}/presence` | `send_presence` | Say where you are in a workbook |
| GET | `/api/v1/ws/{ws}/sheets/{id}/refresh` | `get_refresh` | Get a workbook's refresh policy |
| PUT | `/api/v1/ws/{ws}/sheets/{id}/refresh` | `put_refresh` | Change a workbook's refresh mode or schedule |
| POST | `/api/v1/ws/{ws}/sheets/{id}/refresh/run` | `run_refresh` | Update the workbook's data for everyone |
| POST | `/api/v1/ws/{ws}/sheets/{id}/restore` | `restore_workbook` | Restore a workbook from trash |
| GET | `/api/v1/ws/{ws}/sheets/{id}/stream` | `open_stream` | Live changes of a workbook |
| GET | `/api/v1/ws/{ws}/sheets/{id}/tables/{object}/row-key` | `get_row_key` | Row key of a connected table |
| PUT | `/api/v1/ws/{ws}/sheets/{id}/tables/{object}/row-key` | `put_row_key` | Choose the row key of a connected table |
| POST | `/api/v1/ws/{ws}/sheets/{id}/tabs/{tab}/cells` | `apply_ops` | Apply edit ops to a sheet tab |
| POST | `/api/v1/ws/{ws}/sheets/{id}/tabs/{tab}/cells/format-view` | `format_view` | Colours of a sheet tab's rules for the visible cells |
| POST | `/api/v1/ws/{ws}/sheets/{id}/tabs/{tab}/cells/read` | `read_cells` | Read computed cells of a sheet tab by range |
| POST | `/api/v1/ws/{ws}/sheets/{id}/tabs/{tab}/count` | `count_rows` | Count rows in a tab |
| POST | `/api/v1/ws/{ws}/sheets/{id}/tabs/{tab}/edge` | `find_edge` | Find the next edge row in a column |
| POST | `/api/v1/ws/{ws}/sheets/{id}/tabs/{tab}/export` | `start_export` | Export a tab as CSV or XLSX |
| POST | `/api/v1/ws/{ws}/sheets/{id}/tabs/{tab}/extract/preview` | `preview_extract` | Preview an extract |
| POST | `/api/v1/ws/{ws}/sheets/{id}/tabs/{tab}/open` | `open_tab` | Open a workbook tab |
| POST | `/api/v1/ws/{ws}/sheets/{id}/tabs/{tab}/pivots/run` | `run_pivots` | Compute the pivots of a sheet |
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

Operation id: `create_workbook`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing sheet:write; `source_forbidden` (the document names a source the caller may not read; nothing is stored and no column name or count is sent), or SQL without `query:run`; a folder the caller may not write to: `code: folder_write_required`.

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
| `refresh_status` | RefreshStatus | yes |  |
| `layout_rev` | integer (int64) | no | the last `rev` that moved rows or columns, changed the ordered tab keys, changed a name a formula can refer to (a tab name, a data tab's calculated column id or name, a data column label) or restored a version. Ops made at a `rev`... |
| `doc_rev` | integer (int64) | no | the last `rev` made by a document PUT or a version restore, or by cell ops that changed a table, pivot or chart where it stands, conditional formatting rules or alternating colours: open the tab again. |

| Status | Meaning |
|---|---|
| 201 | Workbook created |
| 400 | Invalid name or workbook document |
| 401 | Not authenticated |
| 403 | Missing sheet:write; `source_forbidden` (the document names a source the caller may not read; nothing is stored and no column name or count is sent), or SQL without `query:run`; a folder the caller may not write to: `code:... |
| 404 | Folder not in this workspace |
| 409 | `doc_schema`: a schema-2 document while the server keeps documents at schema 1 |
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

## GET `/api/v1/ws/{ws}/sheets/mentions`

Operation id: `list_mentions`. Auth: Session cookie.

My mentions

The caller's own mentions, in workbooks they can still read. Signed in is enough.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `unread` | query | boolean | no | Only unread mentions. |
| `cursor` | query | string | no | `next` of the previous page. |

**Response 200 (application/json)**: `MentionPage`

| Field | Type | Required | Description |
|---|---|---|---|
| `mentions` | Mention[] | yes |  |
| `next` | string, nullable | yes |  |
| `unread_count` | integer (int64) | yes |  |

| Status | Meaning |
|---|---|
| 200 | A page of mentions |
| 400 | `invalid_input` |
| 401 | Not authenticated |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## POST `/api/v1/ws/{ws}/sheets/mentions/read`

Operation id: `mark_mentions_read`. Auth: Session cookie and `X-Egret-CSRF` header.

Mark mentions read

These comments' mentions of the caller, or all when `comments` is empty. All leaves out mentions on rows of connected tables that the caller does not see now, or that could not be checked in time: they stay unread.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |

**Request body (application/json)**: `MarkMentionsRead`

| Field | Type | Required | Description |
|---|---|---|---|
| `comments` | string (uuid)[] | yes |  |

| Status | Meaning |
|---|---|
| 204 | Marked |
| 400 | `invalid_input` |
| 401 | Not authenticated |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## GET `/api/v1/ws/{ws}/sheets/schedules`

Operation id: `list_schedules`. Auth: Session cookie. Forbidden (403): Missing `sheet:manage`.

List the workspace's workbook schedules

For workspace admins (`sheet:manage`): every scheduled workbook with its owner, next run and last status, including paused ones.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |

**Response 200 (application/json)**: `SheetSchedules`

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | SheetSchedule[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | Scheduled workbooks |
| 401 | Not authenticated |
| 403 | Missing `sheet:manage` |
| 500 | Internal error |
| 501 | Not built yet (`not_implemented`) |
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
| `import_max_mb` | integer (int32) | yes | Largest import file in MB (1–100, default 100). S4; absent in a pre-S4 body → default. |
| `export_max_rows` | integer (int32) | yes | Rows one export may write (1–1,000,000, default 1,000,000); more rows are cut and the job is flagged `truncated`. S4; absent in a pre-S4 body → default. |
| `refresh_schedules` | RefreshSchedulesMode | yes | Whether new refresh schedules may be set (default `allow`); `block` refuses them with `403 schedules_blocked` and pauses none. S4; absent in a pre-S4 body → default. |
| `coedit` | CoeditSetting | no | Whether up to 20 people edit a workbook at the same time. Absent when `off`, the default. |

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
| `import_max_mb` | integer (int32) | no | Largest import file in MB (1–100). Omit to keep; `null` is refused. |
| `export_max_rows` | integer (int32) | no | Rows one export may write (1–1,000,000). Omit to keep; `null` is refused. |
| `refresh_schedules` | RefreshSchedulesMode | no | `allow` or `block` new refresh schedules. Omit to keep; `null` is refused. |
| `coedit` | CoeditSetting | no | `off` or `on`. `on` is refused with 400 on `coedit` while the server cannot do it yet, or keeps documents at schema 1. Omit to keep; `null` is refused. |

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
| `import_max_mb` | integer (int32) | yes | Largest import file in MB (1–100, default 100). S4; absent in a pre-S4 body → default. |
| `export_max_rows` | integer (int32) | yes | Rows one export may write (1–1,000,000, default 1,000,000); more rows are cut and the job is flagged `truncated`. S4; absent in a pre-S4 body → default. |
| `refresh_schedules` | RefreshSchedulesMode | yes | Whether new refresh schedules may be set (default `allow`); `block` refuses them with `403 schedules_blocked` and pauses none. S4; absent in a pre-S4 body → default. |
| `coedit` | CoeditSetting | no | Whether up to 20 people edit a workbook at the same time. Absent when `off`, the default. |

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
| `refresh_status` | RefreshStatus | yes |  |
| `layout_rev` | integer (int64) | no | the last `rev` that moved rows or columns, changed the ordered tab keys, changed a name a formula can refer to (a tab name, a data tab's calculated column id or name, a data column label) or restored a version. Ops made at a `rev`... |
| `doc_rev` | integer (int64) | no | the last `rev` made by a document PUT or a version restore, or by cell ops that changed a table, pivot or chart where it stands, conditional formatting rules or alternating colours: open the tab again. |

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
| `X-Egret-Sheet-Lease` | header | string (uuid) | no | the `lease_id` of this tab's edit lease, when it holds one. Malformed: `400 invalid_input` |
| `X-Egret-Sheet-Write` | header | string (uuid) | no | an id the client makes up per write, to tell a repeated write from a new one. Malformed: `400 invalid_input` |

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
| `refresh_status` | RefreshStatus | yes |  |
| `layout_rev` | integer (int64) | no | the last `rev` that moved rows or columns, changed the ordered tab keys, changed a name a formula can refer to (a tab name, a data tab's calculated column id or name, a data column label) or restored a version. Ops made at a `rev`... |
| `doc_rev` | integer (int64) | no | the last `rev` made by a document PUT or a version restore, or by cell ops that changed a table, pivot or chart where it stands, conditional formatting rules or alternating colours: open the tab again. |

| Status | Meaning |
|---|---|
| 200 | Saved as a new version |
| 400 | Invalid name or workbook document. Over a lowered `sheets.max_calc_columns`, a data tab may keep its calculated columns (same count and formulas, e.g. a rename) or reduce them; adding one or changing a formula is refused as... |
| 401 | Not authenticated |
| 403 | No write access to this workbook |
| 404 | No such workbook in this workspace |
| 409 | Stale version (`version_conflict` (`details.current_version`; `details.applied`: true when this request's `X-Egret-Sheet-Write` was the last accepted write and it was yours, so a retry can stop)); `object_overlap` (one body for every cause:... |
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

## POST `/api/v1/ws/{ws}/sheets/{id}/bookmark`

Operation id: `bookmark_add`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): No read access to this workbook.

Bookmark a workbook

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |

**Response 200 (application/json)**: `Ack`

| Field | Type | Required | Description |
|---|---|---|---|
| `ok` | boolean | yes |  |

| Status | Meaning |
|---|---|
| 200 | Workbook bookmarked for the caller |
| 401 | Not authenticated |
| 403 | No read access to this workbook |
| 404 | No such workbook in this workspace |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## DELETE `/api/v1/ws/{ws}/sheets/{id}/bookmark`

Operation id: `bookmark_remove`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): No read access to this workbook.

Remove a workbook bookmark

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |

**Response 200 (application/json)**: `Ack`

| Field | Type | Required | Description |
|---|---|---|---|
| `ok` | boolean | yes |  |

| Status | Meaning |
|---|---|
| 200 | Workbook bookmark removed for the caller |
| 401 | Not authenticated |
| 403 | No read access to this workbook |
| 404 | No such workbook in this workspace |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## GET `/api/v1/ws/{ws}/sheets/{id}/comments`

Operation id: `list_comments`. Auth: Session cookie.

List comment threads

Threads on cells and rows of sheet tabs, newest activity first; `table_row` threads are not listed. Needs read.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |
| `status` | query | "open" / "resolved" / "all" | no | `open` (default), `resolved` or `all`. |
| `tab` | query | string | no | Only threads on this tab. |
| `cursor` | query | string | no | `next` of the previous page. |

**Response 200 (application/json)**: `CommentPage`

| Field | Type | Required | Description |
|---|---|---|---|
| `threads` | CommentThread[] | yes |  |
| `next` | string, nullable | yes |  |
| `open_count` | integer (int64) | yes |  |
| `unavailable` | boolean | no | Only on `…/comments/rows`: the rows could not be looked up now, so `threads` is empty whether or not there are any. Omitted when false. |

| Status | Meaning |
|---|---|
| 200 | A page of threads |
| 400 | `invalid_input` |
| 401 | Not authenticated |
| 404 | No such workbook, or you cannot read it |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## POST `/api/v1/ws/{ws}/sheets/{id}/comments`

Operation id: `create_comment_thread`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): `comment_forbidden`: you cannot comment in this workbook; `source_forbidden`; `session_forbidden`.

Start a comment thread

Needs `sheet:comment`. Mentioned people must be able to open the workbook.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |

**Request body (application/json)**: `CreateThread`

| Field | Type | Required | Description |
|---|---|---|---|
| `rev` | integer (int64) | yes | The `rev` the client saw when the place was picked. |
| `anchor` | CommentAnchor | yes | Where a new comment thread goes; tagged by `kind`. `r` and `c` are 0-based, as in `CellOp`. |
| `body` | string | yes |  |
| `mentions` | string (uuid)[] | yes |  |

**Response 201 (application/json)**: `CommentThread`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `anchor` | ThreadPlace | yes | Where a thread sits now; a detached place is the last one it had. |
| `resolved` | CommentResolved | yes |  |
| `comments` | Comment[] | yes |  |
| `can` | ThreadCan | yes | What the receiver may do with a thread. |
| `created_at` | string (date-time) | yes |  |
| `last_at` | string (date-time) | yes |  |

| Status | Meaning |
|---|---|
| 201 | The new thread |
| 400 | `invalid_input`; `invalid_session`; `mention_no_access`: someone you mentioned cannot open this workbook |
| 401 | Not authenticated |
| 403 | `comment_forbidden`: you cannot comment in this workbook; `source_forbidden`; `session_forbidden` |
| 404 | `row_not_found`: this row was not found; no such workbook |
| 409 | `place_moved` (`details.layout_rev`): the sheet changed while you were writing; `comment_limit` (`details.limit`); `row_key_missing`: choose the row key of this table first; `row_key_not_unique`: several rows have this key |
| 410 | `session_expired`: open the table again |
| 429 | `comment_rate`: too many comments in a short time |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## GET `/api/v1/ws/{ws}/sheets/{id}/comments/rows`

Operation id: `list_row_comments`. Auth: Session cookie. Forbidden (403): `source_forbidden`; `session_forbidden`.

Comment threads on rows of a connected table

Threads of one connected table, open and resolved, newest activity first. A thread on a row the caller cannot see is left out and never counted: not in `open_count`, not by `next`. `unavailable`: the rows could not be looked up now; it says nothing of whether there are threads. `anchor.key` finds the row among loaded rows; `anchor.row` is its place in the session's window order, null for an unsorted and unfiltered table and when it is not known. Needs read.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |
| `object` | query | string | yes | The connected table: its data tab key or object id. |
| `session` | query | string | yes | The open table's session; empty for a table that opened without one. It gives `row`. |
| `cursor` | query | string | no | `next` of the previous page. |

**Response 200 (application/json)**: `CommentPage`

| Field | Type | Required | Description |
|---|---|---|---|
| `threads` | CommentThread[] | yes |  |
| `next` | string, nullable | yes |  |
| `open_count` | integer (int64) | yes |  |
| `unavailable` | boolean | no | Only on `…/comments/rows`: the rows could not be looked up now, so `threads` is empty whether or not there are any. Omitted when false. |

| Status | Meaning |
|---|---|
| 200 | A page of `table_row` threads |
| 400 | `invalid_input`; `invalid_session`; `unsupported_engine` |
| 401 | Not authenticated |
| 403 | `source_forbidden`; `session_forbidden` |
| 404 | No such workbook or table, or you cannot read it |
| 409 | `row_key_missing`: the table has no row key |
| 410 | `session_expired`: open the table again |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## GET `/api/v1/ws/{ws}/sheets/{id}/comments/{thread}`

Operation id: `get_comment_thread`. Auth: Session cookie.

Read a comment thread

Needs read.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |
| `thread` | path | string (uuid) | yes | Thread id |

**Response 200 (application/json)**: `CommentThread`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `anchor` | ThreadPlace | yes | Where a thread sits now; a detached place is the last one it had. |
| `resolved` | CommentResolved | yes |  |
| `comments` | Comment[] | yes |  |
| `can` | ThreadCan | yes | What the receiver may do with a thread. |
| `created_at` | string (date-time) | yes |  |
| `last_at` | string (date-time) | yes |  |

| Status | Meaning |
|---|---|
| 200 | The thread |
| 401 | Not authenticated |
| 404 | `comment_gone`: deleted, or you cannot see its row; no such workbook |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## POST `/api/v1/ws/{ws}/sheets/{id}/comments/{thread}/replies`

Operation id: `reply_comment`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): `comment_forbidden`.

Reply to a thread

Needs `sheet:comment`.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |
| `thread` | path | string (uuid) | yes | Thread id |

**Request body (application/json)**: `CommentText`

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | string | yes |  |
| `mentions` | string (uuid)[] | yes |  |

**Response 201 (application/json)**: `Comment`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `author` | Person | yes | A person as others see them; `name` is `"Former user"` when the account is gone. |
| `body` | string | yes |  |
| `mentions` | Person[] | yes |  |
| `created_at` | string (date-time) | yes |  |
| `edited_at` | string (date-time), nullable | yes |  |
| `deleted` | boolean | yes |  |
| `can` | CommentCan | yes | What the receiver may do with a comment. |

| Status | Meaning |
|---|---|
| 201 | The new comment |
| 400 | `invalid_input`; `mention_no_access` |
| 401 | Not authenticated |
| 403 | `comment_forbidden` |
| 404 | `comment_gone`; no such workbook |
| 409 | `comment_limit` (`details.limit`): this thread is full |
| 429 | `comment_rate` |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## PUT `/api/v1/ws/{ws}/sheets/{id}/comments/{thread}/replies/{comment}`

Operation id: `edit_comment`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Not the author.

Edit a comment

Only its author may edit it.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |
| `thread` | path | string (uuid) | yes | Thread id |
| `comment` | path | string (uuid) | yes | Comment id |

**Request body (application/json)**: `CommentText`

| Field | Type | Required | Description |
|---|---|---|---|
| `body` | string | yes |  |
| `mentions` | string (uuid)[] | yes |  |

**Response 200 (application/json)**: `Comment`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `author` | Person | yes | A person as others see them; `name` is `"Former user"` when the account is gone. |
| `body` | string | yes |  |
| `mentions` | Person[] | yes |  |
| `created_at` | string (date-time) | yes |  |
| `edited_at` | string (date-time), nullable | yes |  |
| `deleted` | boolean | yes |  |
| `can` | CommentCan | yes | What the receiver may do with a comment. |

| Status | Meaning |
|---|---|
| 200 | The comment |
| 400 | `invalid_input`; `mention_no_access` |
| 401 | Not authenticated |
| 403 | Not the author |
| 404 | `comment_gone`; no such workbook |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## DELETE `/api/v1/ws/{ws}/sheets/{id}/comments/{thread}/replies/{comment}`

Operation id: `delete_comment`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Not the author, owner or a manager.

Delete a comment

Its author, the owner or `sheet:manage`.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |
| `thread` | path | string (uuid) | yes | Thread id |
| `comment` | path | string (uuid) | yes | Comment id |

| Status | Meaning |
|---|---|
| 204 | Deleted |
| 401 | Not authenticated |
| 403 | Not the author, owner or a manager |
| 404 | `comment_gone`; no such workbook |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## PUT `/api/v1/ws/{ws}/sheets/{id}/comments/{thread}/resolved`

Operation id: `resolve_comment_thread`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): `comment_forbidden`.

Resolve or reopen a thread

The author of the thread, anyone who may edit the workbook, and the person who created the workbook can resolve or reopen a thread.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |
| `thread` | path | string (uuid) | yes | Thread id |

**Request body (application/json)**: `ThreadResolved`

| Field | Type | Required | Description |
|---|---|---|---|
| `resolved` | boolean | yes |  |

**Response 200 (application/json)**: `CommentThread`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `anchor` | ThreadPlace | yes | Where a thread sits now; a detached place is the last one it had. |
| `resolved` | CommentResolved | yes |  |
| `comments` | Comment[] | yes |  |
| `can` | ThreadCan | yes | What the receiver may do with a thread. |
| `created_at` | string (date-time) | yes |  |
| `last_at` | string (date-time) | yes |  |

| Status | Meaning |
|---|---|
| 200 | The thread |
| 400 | `invalid_input` |
| 401 | Not authenticated |
| 403 | `comment_forbidden` |
| 404 | `comment_gone`; no such workbook |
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
| `refresh_status` | RefreshStatus | yes |  |
| `layout_rev` | integer (int64) | no | the last `rev` that moved rows or columns, changed the ordered tab keys, changed a name a formula can refer to (a tab name, a data tab's calculated column id or name, a data column label) or restored a version. Ops made at a `rev`... |
| `doc_rev` | integer (int64) | no | the last `rev` made by a document PUT or a version restore, or by cell ops that changed a table, pivot or chart where it stands, conditional formatting rules or alternating colours: open the tab again. |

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

## GET `/api/v1/ws/{ws}/sheets/{id}/edit`

Operation id: `get_edit`. Auth: Session cookie.

Who is editing

The lease as the caller sees it. Needs read. `lease_id` is never in it.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |
| `client` | query | string (uuid) | yes | The tab's client id. |

**Response 200 (application/json)**: `EditState`

| Field | Type | Required | Description |
|---|---|---|---|
| `mode` | EditMode | no | Absent when `lease`. In `coedit` the lease is not used: `status` is `free`, `holder`, `idle_ms` and `handover` are null, `requests` is empty and `can.take_over` false. |
| `status` | EditStatus | yes | Who holds the lease, as this receiver sees it. |
| `holder` | EditHolder | yes |  |
| `remaining_ms` | integer (int64), nullable | yes | Until takeable; `0` = takeable now. |
| `idle_ms` | integer (int64), nullable | yes | Set for the holder and their open askers only, else `null`. |
| `handover` | EditHandover | yes |  |
| `requests` | EditRequest[] | yes | Holder: all; asker: own; others: empty. |
| `can` | EditCan | yes | What the receiver may do now. |
| `rev` | integer (int64) | yes |  |
| `version` | integer (int64) | yes |  |
| `layout_rev` | integer (int64) | yes |  |
| `doc_rev` | integer (int64) | yes |  |
| `refresh_point_at` | string (date-time), nullable | yes |  |
| `refresh_min_ms` | integer (int64) | yes |  |

| Status | Meaning |
|---|---|
| 200 | The lease and document counters for this receiver |
| 400 | `invalid_input`: `client` is missing or not a UUID |
| 401 | Not authenticated |
| 404 | No such workbook, or you cannot read it |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## POST `/api/v1/ws/{ws}/sheets/{id}/edit/move-here`

Operation id: `move_edit_here`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): No write access to this workbook.

Edit in this tab

Moves the caller's own lease to this tab. Needs write; the holder must be the caller.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |

**Request body (application/json)**: `EditClient`

| Field | Type | Required | Description |
|---|---|---|---|
| `client` | string (uuid) | yes |  |

**Response 200 (application/json)**: `EditState`

| Field | Type | Required | Description |
|---|---|---|---|
| `mode` | EditMode | no | Absent when `lease`. In `coedit` the lease is not used: `status` is `free`, `holder`, `idle_ms` and `handover` are null, `requests` is empty and `can.take_over` false. |
| `status` | EditStatus | yes | Who holds the lease, as this receiver sees it. |
| `holder` | EditHolder | yes |  |
| `remaining_ms` | integer (int64), nullable | yes | Until takeable; `0` = takeable now. |
| `idle_ms` | integer (int64), nullable | yes | Set for the holder and their open askers only, else `null`. |
| `handover` | EditHandover | yes |  |
| `requests` | EditRequest[] | yes | Holder: all; asker: own; others: empty. |
| `can` | EditCan | yes | What the receiver may do now. |
| `rev` | integer (int64) | yes |  |
| `version` | integer (int64) | yes |  |
| `layout_rev` | integer (int64) | yes |  |
| `doc_rev` | integer (int64) | yes |  |
| `refresh_point_at` | string (date-time), nullable | yes |  |
| `refresh_min_ms` | integer (int64) | yes |  |

| Status | Meaning |
|---|---|
| 200 | The lease with `handover` set |
| 400 | `invalid_input` |
| 401 | Not authenticated |
| 403 | No write access to this workbook |
| 404 | No such workbook, or you cannot read it |
| 409 | `edit_locked`: someone else holds the lease; `details.state` is the `EditState` |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## POST `/api/v1/ws/{ws}/sheets/{id}/edit/release`

Operation id: `release_edit`. Auth: Session cookie and `X-Egret-CSRF` header.

Stop editing

Ends the lease of this tab. Signed in is enough; `204` also when the lease is already gone.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |

**Request body (application/json)**: `EditHold`

| Field | Type | Required | Description |
|---|---|---|---|
| `client` | string (uuid) | yes |  |
| `lease_id` | string (uuid) | yes |  |

| Status | Meaning |
|---|---|
| 204 | Released, or already gone |
| 400 | `invalid_input` |
| 401 | Not authenticated |
| 404 | No such workbook, or you cannot read it |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## POST `/api/v1/ws/{ws}/sheets/{id}/edit/renew`

Operation id: `renew_edit`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): No write access to this workbook.

Keep control

Renews the lease of this tab. Needs write.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |

**Request body (application/json)**: `EditHold`

| Field | Type | Required | Description |
|---|---|---|---|
| `client` | string (uuid) | yes |  |
| `lease_id` | string (uuid) | yes |  |

**Response 200 (application/json)**: `EditState`

| Field | Type | Required | Description |
|---|---|---|---|
| `mode` | EditMode | no | Absent when `lease`. In `coedit` the lease is not used: `status` is `free`, `holder`, `idle_ms` and `handover` are null, `requests` is empty and `can.take_over` false. |
| `status` | EditStatus | yes | Who holds the lease, as this receiver sees it. |
| `holder` | EditHolder | yes |  |
| `remaining_ms` | integer (int64), nullable | yes | Until takeable; `0` = takeable now. |
| `idle_ms` | integer (int64), nullable | yes | Set for the holder and their open askers only, else `null`. |
| `handover` | EditHandover | yes |  |
| `requests` | EditRequest[] | yes | Holder: all; asker: own; others: empty. |
| `can` | EditCan | yes | What the receiver may do now. |
| `rev` | integer (int64) | yes |  |
| `version` | integer (int64) | yes |  |
| `layout_rev` | integer (int64) | yes |  |
| `doc_rev` | integer (int64) | yes |  |
| `refresh_point_at` | string (date-time), nullable | yes |  |
| `refresh_min_ms` | integer (int64) | yes |  |

| Status | Meaning |
|---|---|
| 200 | The lease as the holder sees it |
| 400 | `invalid_input` |
| 401 | Not authenticated |
| 403 | No write access to this workbook |
| 404 | No such workbook, or you cannot read it |
| 409 | `edit_lost`: this tab no longer holds the lease; `details.state` is the `EditState` |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## POST `/api/v1/ws/{ws}/sheets/{id}/edit/requests`

Operation id: `create_edit_request`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): No write access to this workbook.

Ask to edit

Asks the holder for control. Needs write.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |

**Request body (application/json)**: `EditClient`

| Field | Type | Required | Description |
|---|---|---|---|
| `client` | string (uuid) | yes |  |

**Response 201 (application/json)**: `EditRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `user` | Person | yes | A person as others see them; `name` is `"Former user"` when the account is gone. |
| `expires_in_ms` | integer (int64) | yes |  |
| `can_start` | boolean | yes |  |

| Status | Meaning |
|---|---|
| 201 | The open request |
| 400 | `invalid_input` |
| 401 | Not authenticated |
| 403 | No write access to this workbook |
| 404 | No such workbook, or you cannot read it |
| 409 | `too_many_requests`: too many people are asking to edit |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## DELETE `/api/v1/ws/{ws}/sheets/{id}/edit/requests/{request}`

Operation id: `delete_edit_request`. Auth: Session cookie and `X-Egret-CSRF` header.

Withdraw a request to edit

Only the asker may withdraw it.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |
| `request` | path | string (uuid) | yes | Request id |

| Status | Meaning |
|---|---|
| 204 | Withdrawn |
| 401 | Not authenticated |
| 404 | No such workbook or request of yours |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## POST `/api/v1/ws/{ws}/sheets/{id}/edit/requests/{request}/answer`

Operation id: `answer_edit_request`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Not the holder of the lease.

Answer a request to edit

The holder gives control to the asker or declines.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |
| `request` | path | string (uuid) | yes | Request id |

**Request body (application/json)**: `EditAnswer`

| Field | Type | Required | Description |
|---|---|---|---|
| `client` | string (uuid) | yes |  |
| `lease_id` | string (uuid) | yes |  |
| `give` | boolean | yes |  |

**Response 200 (application/json)**: `EditState`

| Field | Type | Required | Description |
|---|---|---|---|
| `mode` | EditMode | no | Absent when `lease`. In `coedit` the lease is not used: `status` is `free`, `holder`, `idle_ms` and `handover` are null, `requests` is empty and `can.take_over` false. |
| `status` | EditStatus | yes | Who holds the lease, as this receiver sees it. |
| `holder` | EditHolder | yes |  |
| `remaining_ms` | integer (int64), nullable | yes | Until takeable; `0` = takeable now. |
| `idle_ms` | integer (int64), nullable | yes | Set for the holder and their open askers only, else `null`. |
| `handover` | EditHandover | yes |  |
| `requests` | EditRequest[] | yes | Holder: all; asker: own; others: empty. |
| `can` | EditCan | yes | What the receiver may do now. |
| `rev` | integer (int64) | yes |  |
| `version` | integer (int64) | yes |  |
| `layout_rev` | integer (int64) | yes |  |
| `doc_rev` | integer (int64) | yes |  |
| `refresh_point_at` | string (date-time), nullable | yes |  |
| `refresh_min_ms` | integer (int64) | yes |  |

| Status | Meaning |
|---|---|
| 200 | The lease after the answer |
| 400 | `invalid_input` |
| 401 | Not authenticated |
| 403 | Not the holder of the lease |
| 404 | `request_closed`: this request is no longer open; no such workbook |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## POST `/api/v1/ws/{ws}/sheets/{id}/edit/start`

Operation id: `start_edit`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): No write access to this workbook.

Start editing

Takes the lease for this tab when it is free, expired, or handed to the caller. Needs write.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |

**Request body (application/json)**: `EditClient`

| Field | Type | Required | Description |
|---|---|---|---|
| `client` | string (uuid) | yes |  |

**Response 200 (application/json)**: `EditGrant`

| Field | Type | Required | Description |
|---|---|---|---|
| `lease_id` | string (uuid) | yes |  |
| `renew_every_ms` | integer (int64) | yes |  |
| `state` | EditState | yes | The lease and the document counters, built per receiver. Never carries `lease_id`. |

| Status | Meaning |
|---|---|
| 200 | Control: the lease id goes only to this tab |
| 400 | `invalid_input` |
| 401 | Not authenticated |
| 403 | No write access to this workbook |
| 404 | No such workbook, or you cannot read it |
| 409 | `edit_locked`: someone else is editing, or you are in another tab; `details.state` is the `EditState` |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## POST `/api/v1/ws/{ws}/sheets/{id}/edit/take-over`

Operation id: `take_over_edit`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): `take_over_forbidden`: only the workbook owner or an admin can take over; no write access.

Take over editing

Moves control to the caller after the grace time. Needs write and owner or `sheet:manage`.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |

**Request body (application/json)**: `EditClient`

| Field | Type | Required | Description |
|---|---|---|---|
| `client` | string (uuid) | yes |  |

**Response 200 (application/json)**: `EditState`

| Field | Type | Required | Description |
|---|---|---|---|
| `mode` | EditMode | no | Absent when `lease`. In `coedit` the lease is not used: `status` is `free`, `holder`, `idle_ms` and `handover` are null, `requests` is empty and `can.take_over` false. |
| `status` | EditStatus | yes | Who holds the lease, as this receiver sees it. |
| `holder` | EditHolder | yes |  |
| `remaining_ms` | integer (int64), nullable | yes | Until takeable; `0` = takeable now. |
| `idle_ms` | integer (int64), nullable | yes | Set for the holder and their open askers only, else `null`. |
| `handover` | EditHandover | yes |  |
| `requests` | EditRequest[] | yes | Holder: all; asker: own; others: empty. |
| `can` | EditCan | yes | What the receiver may do now. |
| `rev` | integer (int64) | yes |  |
| `version` | integer (int64) | yes |  |
| `layout_rev` | integer (int64) | yes |  |
| `doc_rev` | integer (int64) | yes |  |
| `refresh_point_at` | string (date-time), nullable | yes |  |
| `refresh_min_ms` | integer (int64) | yes |  |

| Status | Meaning |
|---|---|
| 200 | The lease with `handover` set |
| 400 | `invalid_input` |
| 401 | Not authenticated |
| 403 | `take_over_forbidden`: only the workbook owner or an admin can take over; no write access |
| 404 | No such workbook, or you cannot read it |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## GET `/api/v1/ws/{ws}/sheets/{id}/exports/{job}`

Operation id: `get_export`. Auth: Session cookie.

Read an export job

Only the job's creator sees it; anyone else gets 404, a workspace admin included.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |
| `job` | path | string (uuid) | yes | Export job id |

**Response 200 (application/json)**: `ExportJob`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `state` | ExportState | yes |  |
| `format` | ExportFormat | yes |  |
| `rows_written` | integer (int64) | yes |  |
| `truncated` | boolean | yes | The workspace row cap stopped the export early. |
| `file_name` | string | yes | Sanitised download name, e.g. `Sales - Orders.xlsx`. |
| `bytes` | integer (int64), nullable | yes | File size once `done`; `null` before. |
| `error` | ExportJobError | yes |  |
| `warnings` | ExportWarning[] | no | What the file holds differently from the tab, once `done`; absent when nothing. |
| `created_at` | string (date-time) | yes |  |
| `expires_at` | string (date-time) | yes | When the file is deleted if never downloaded. |

| Status | Meaning |
|---|---|
| 200 | The job's state and progress; `export_timeout` arrives as the job's `error` |
| 401 | Not authenticated |
| 404 | No such job for you |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## DELETE `/api/v1/ws/{ws}/sheets/{id}/exports/{job}`

Operation id: `cancel_export`. Auth: Session cookie and `X-Egret-CSRF` header.

Cancel an export

Stops a running job (and its engine query) or deletes a finished job's file. Only the job's creator may cancel it.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |
| `job` | path | string (uuid) | yes | Export job id |

| Status | Meaning |
|---|---|
| 204 | Cancelled |
| 401 | Not authenticated |
| 404 | No such job for you |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## GET `/api/v1/ws/{ws}/sheets/{id}/exports/{job}/file`

Operation id: `download_export`. Auth: Session cookie.

Download an export's file

Streams the file once, then deletes it. Only the job's creator may download it.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |
| `job` | path | string (uuid) | yes | Export job id |

**Response 200 (text/csv)**: `string`

| Status | Meaning |
|---|---|
| 200 | The file, with a `Content-Disposition: attachment` header naming it |
| 401 | Not authenticated |
| 404 | No such job for you |
| 409 | The job is not `done` yet |
| 410 | `export_gone`: this download has expired or was already used |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## PATCH `/api/v1/ws/{ws}/sheets/{id}/folder`

Operation id: `set_folder`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Not the owner, or missing sheet:manage; a folder the caller may not write to: `code: folder_write_required`.

Move a workbook to a folder

Moves the workbook into a sheet folder of this workspace, or back to Uncategorized with `folder_id: null`. Changes no document, history version, rev or edit lease.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |

**Request body (application/json)**: `WorkbookSetFolder`

| Field | Type | Required | Description |
|---|---|---|---|
| `folder_id` | string (uuid), nullable | no |  |

**Response 200 (application/json)**: `Ack`

| Field | Type | Required | Description |
|---|---|---|---|
| `ok` | boolean | yes |  |

| Status | Meaning |
|---|---|
| 200 | Workbook moved to folder |
| 400 | `invalid_input`: `folder_id` is not a UUID |
| 401 | Not authenticated |
| 403 | Not the owner, or missing sheet:manage; a folder the caller may not write to: `code: folder_write_required` |
| 404 | No such workbook, or the folder is not a sheet folder of this workspace |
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

## POST `/api/v1/ws/{ws}/sheets/{id}/imports`

Operation id: `upload_import`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): No write access to the workbook.

Upload a file to import

Needs write on the workbook and `sheet:write`. The file is recognised by its content, not its name. Formulas arrive as their last values and text starting with `=` stays text. An XLSX file keeps its formats unless the commit says otherwise; `warnings` names what does not come across. Nothing is added to the workbook until the commit.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |

**Request body (multipart/form-data)**: `ImportUpload`

| Field | Type | Required | Description |
|---|---|---|---|
| `file` | string (binary) | yes | The `.xlsx`, `.csv` or `.tsv` file. |

**Response 201 (application/json)**: `ImportPreview`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `format` | ImportFormat | yes |  |
| `bytes` | integer (int64) | yes |  |
| `sheets` | ImportSheetInfo[] | yes | Worksheets of an XLSX file; empty for CSV/TSV. |
| `sheet` | string, nullable | yes | The worksheet previewed; `null` for CSV/TSV. |
| `encoding` | string, nullable | yes | Text encoding of a CSV/TSV file; `null` for XLSX. |
| `delimiter` | string, nullable | yes | Field delimiter of a CSV/TSV file; `null` for XLSX. |
| `header` | boolean | yes | Whether the first row is read as column names. |
| `date_order` | ImportDateOrder | yes |  |
| `decimal_sep` | ImportDecimalSep | yes |  |
| `columns` | ImportColumn[] | yes |  |
| `rows` | Cell[][] | yes | The first rows as cells. |
| `total_rows` | integer (int64) | yes |  |
| `cells` | integer (int64) | yes |  |
| `formats` | ImportFormats | no |  |
| `warnings` | ImportWarning[] | yes | Notices of an import that keeps the formats. |
| `expires_at` | string (date-time) | yes | When the upload is deleted if not committed. |

| Status | Meaning |
|---|---|
| 201 | The upload, parsed, with a preview of its first rows and detected column types |
| 400 | `invalid_input`: no `file` part |
| 401 | Not authenticated |
| 403 | No write access to the workbook |
| 404 | No such workbook |
| 413 | `import_too_large`: the file is over the workspace's `import_max_mb` |
| 415 | `import_format`: not an XLSX, CSV or TSV file |
| 429 | `too_many_imports`: you or others are importing other files; try again after `Retry-After` seconds |
| 500 | Internal error |
| 503 | `sheets_not_enabled`; `import_timeout`: reading the file took more than 120 seconds; `import_unavailable`: imports are not set up on this server |

## GET `/api/v1/ws/{ws}/sheets/{id}/imports/{import}`

Operation id: `get_import`. Auth: Session cookie.

Preview an upload again

Re-reads the upload with another worksheet, encoding or delimiter. Only the uploader sees it.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |
| `import` | path | string (uuid) | yes | Upload id |
| `sheet` | query | string | no |  |
| `encoding` | query | string | no |  |
| `delimiter` | query | string | no |  |

**Response 200 (application/json)**: `ImportPreview`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `format` | ImportFormat | yes |  |
| `bytes` | integer (int64) | yes |  |
| `sheets` | ImportSheetInfo[] | yes | Worksheets of an XLSX file; empty for CSV/TSV. |
| `sheet` | string, nullable | yes | The worksheet previewed; `null` for CSV/TSV. |
| `encoding` | string, nullable | yes | Text encoding of a CSV/TSV file; `null` for XLSX. |
| `delimiter` | string, nullable | yes | Field delimiter of a CSV/TSV file; `null` for XLSX. |
| `header` | boolean | yes | Whether the first row is read as column names. |
| `date_order` | ImportDateOrder | yes |  |
| `decimal_sep` | ImportDecimalSep | yes |  |
| `columns` | ImportColumn[] | yes |  |
| `rows` | Cell[][] | yes | The first rows as cells. |
| `total_rows` | integer (int64) | yes |  |
| `cells` | integer (int64) | yes |  |
| `formats` | ImportFormats | no |  |
| `warnings` | ImportWarning[] | yes | Notices of an import that keeps the formats. |
| `expires_at` | string (date-time) | yes | When the upload is deleted if not committed. |

| Status | Meaning |
|---|---|
| 200 | The preview |
| 400 | `invalid_input`: no such worksheet, encoding or delimiter |
| 401 | Not authenticated |
| 404 | No such upload for you |
| 410 | `import_expired`: this upload has expired |
| 429 | `too_many_imports`: you or others are importing other files; try again after `Retry-After` seconds |
| 500 | Internal error |
| 503 | `sheets_not_enabled`; `import_timeout`: reading the file took more than 120 seconds; `import_unavailable`: imports are not set up on this server |

## DELETE `/api/v1/ws/{ws}/sheets/{id}/imports/{import}`

Operation id: `delete_import`. Auth: Session cookie and `X-Egret-CSRF` header.

Drop an upload

Deletes the uploaded file. Only the uploader may drop it.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |
| `import` | path | string (uuid) | yes | Upload id |

| Status | Meaning |
|---|---|
| 204 | Dropped |
| 401 | Not authenticated |
| 404 | No such upload for you |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## POST `/api/v1/ws/{ws}/sheets/{id}/imports/{import}/commit`

Operation id: `commit_import`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): No write access to the workbook.

Turn an upload into a new sheet tab

Converts the upload with the confirmed column types and returns the new sheet tab. Not saved: the client adds it with the workbook PUT. Needs write on the workbook; only the uploader may commit.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |
| `import` | path | string (uuid) | yes | Upload id |
| `X-Egret-Sheet-Lease` | header | string (uuid) | no | the `lease_id` of this tab's edit lease, when it holds one. Malformed: `400 invalid_input` |
| `X-Egret-Sheet-Write` | header | string (uuid) | no | an id the client makes up per write, to tell a repeated write from a new one. Malformed: `400 invalid_input` |

**Request body (application/json)**: `ImportCommit`

| Field | Type | Required | Description |
|---|---|---|---|
| `sheet` | string, nullable | yes |  |
| `header` | boolean | yes |  |
| `columns` | ImportCommitColumn[] | yes |  |
| `date_order` | ImportDateOrder | yes |  |
| `decimal_sep` | ImportDecimalSep | yes |  |
| `tab_name` | string | yes |  |
| `keep_formats` | boolean | no | XLSX: keep number formats, fonts, colours, borders, alignment, merged cells, column widths, row heights and frozen panes. `false`: values only. Ignored for CSV/TSV. |

**Response 200 (application/json)**: `ImportResult`

| Field | Type | Required | Description |
|---|---|---|---|
| `tab` | SheetTab | yes |  |
| `rows` | integer (int64) | yes |  |
| `cols` | integer (int32) | yes |  |
| `cells` | integer (int64) | yes |  |
| `warnings` | ImportWarning[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | The new sheet tab and what was converted |
| 400 | `invalid_input`, or `import_too_many_cells`: the sheet would be over the workbook's cell limit |
| 401 | Not authenticated |
| 403 | No write access to the workbook |
| 404 | No such upload for you |
| 409 | refused early, nothing stored: `edit_locked`: someone else is editing this workbook (`details.state`); `edit_lost`: this tab no longer holds the lease (`details.state`) |
| 410 | `import_expired`: this upload has expired |
| 429 | `too_many_imports`: you or others are importing other files; try again after `Retry-After` seconds |
| 500 | Internal error |
| 503 | `sheets_not_enabled`; `import_timeout`: reading the file took more than 120 seconds; `import_unavailable`: imports are not set up on this server |

## GET `/api/v1/ws/{ws}/sheets/{id}/mention-candidates`

Operation id: `list_mention_candidates`. Auth: Session cookie. Forbidden (403): `comment_forbidden`.

People who can be mentioned

People who can open this workbook, matching `q`. Needs `sheet:comment`.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |
| `q` | query | string | no | What the person typed after `@`. |

**Response 200 (application/json)**: `MentionCandidates`

| Field | Type | Required | Description |
|---|---|---|---|
| `people` | MentionCandidate[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | Matching people |
| 401 | Not authenticated |
| 403 | `comment_forbidden` |
| 404 | No such workbook, or you cannot read it |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## POST `/api/v1/ws/{ws}/sheets/{id}/mention-candidates`

Operation id: `list_row_mention_candidates`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): `comment_forbidden`; `source_forbidden`; `session_forbidden`.

People who can be mentioned on a row

As the GET, for a comment on a row of a connected table: only people who see that row. Give the `anchor` of a new comment or the `thread` of a reply; without either, or on a sheet tab, the answer is the GET's. At most 40 people are asked about per call, in name order. Reads only; a body, because key values must not be in a URL. Needs `sheet:comment`.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |

**Request body (application/json)**: `MentionCandidatesRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `q` | string, nullable | no | What the person typed after `@`. |
| `anchor` | CommentAnchor | no |  |
| `thread` | string (uuid), nullable | no |  |

**Response 200 (application/json)**: `MentionCandidates`

| Field | Type | Required | Description |
|---|---|---|---|
| `people` | MentionCandidate[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | Matching people |
| 400 | `invalid_input`; `invalid_session` |
| 401 | Not authenticated |
| 403 | `comment_forbidden`; `source_forbidden`; `session_forbidden` |
| 404 | `row_not_found`; `comment_gone`; no such workbook |
| 409 | `row_key_missing`; `row_key_not_unique` |
| 410 | `session_expired` |
| 429 | Too many of these calls in a short time: 30 per minute and person |
| 500 | Internal error, or the table could not be read |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## POST `/api/v1/ws/{ws}/sheets/{id}/presence`

Operation id: `send_presence`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): No read access to the workbook.

Say where you are in a workbook

Only where the workbook is edited together (`EditState.mode` is `coedit`). The others get it as the stream event `presence`; it is not stored. A tab that sends nothing for 30 seconds is gone. Never retry it: the next one replaces it. Needs read.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |

**Request body (application/json)**: `PresenceRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `client` | string (uuid) | yes | The browser tab, as in `GET …/stream`. |
| `tab` | string | yes |  |
| `sel` | CellRange | yes |  |
| `editing` | boolean | yes |  |

| Status | Meaning |
|---|---|
| 204 | Taken |
| 400 | `invalid_input`: `details.field` names it, such as a `tab` that is not there or a `sel` outside the sheet |
| 401 | Not authenticated |
| 403 | No read access to the workbook |
| 404 | No such workbook |
| 409 | `coedit_off`: one person edits at a time here |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## GET `/api/v1/ws/{ws}/sheets/{id}/refresh`

Operation id: `get_refresh`. Auth: Session cookie. Forbidden (403): No read access to the workbook.

Get a workbook's refresh policy

The refresh mode, schedule, current refresh point and last run. Readers see it too, for the status bar and the failure banner.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |

**Response 200 (application/json)**: `RefreshPolicy`

| Field | Type | Required | Description |
|---|---|---|---|
| `mode` | RefreshMode | yes | How a workbook's data tabs get their data. One mode per workbook. |
| `schedule` | RefreshSchedule | yes |  |
| `enabled` | boolean | yes | `false` = the schedule is paused. |
| `owner_id` | string (uuid) | yes |  |
| `point_at` | string (date-time), nullable | yes | When the current refresh point was taken; `null` without one. |
| `next_run_at` | string (date-time), nullable | yes |  |
| `status` | RefreshStatus | yes |  |
| `can_edit_schedule` | boolean | yes | Whether the caller may change the schedule (only the owner may). |

| Status | Meaning |
|---|---|
| 200 | The refresh policy |
| 401 | Not authenticated |
| 403 | No read access to the workbook |
| 404 | No such workbook |
| 500 | Internal error |
| 501 | Not built yet (`not_implemented`) |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## PUT `/api/v1/ws/{ws}/sheets/{id}/refresh`

Operation id: `put_refresh`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): No write access; `not_owner`: only the owner of this workbook can change its schedule; `schedules_blocked`: a workspace admin has turned off refresh schedules.

Change a workbook's refresh mode or schedule

Needs write on the workbook. Only the owner sets or changes a schedule; a workspace admin may only pause it (`enabled: false`). Switching to `scheduled` or `manual` takes a refresh point at once; switching to `on_open` removes the point and the schedule.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |

**Request body (application/json)**: `RefreshPolicyUpdate`

| Field | Type | Required | Description |
|---|---|---|---|
| `mode` | RefreshMode | yes | How a workbook's data tabs get their data. One mode per workbook. |
| `schedule` | RefreshSchedule | yes |  |
| `enabled` | boolean | yes |  |

**Response 200 (application/json)**: `RefreshPolicy`

| Field | Type | Required | Description |
|---|---|---|---|
| `mode` | RefreshMode | yes | How a workbook's data tabs get their data. One mode per workbook. |
| `schedule` | RefreshSchedule | yes |  |
| `enabled` | boolean | yes | `false` = the schedule is paused. |
| `owner_id` | string (uuid) | yes |  |
| `point_at` | string (date-time), nullable | yes | When the current refresh point was taken; `null` without one. |
| `next_run_at` | string (date-time), nullable | yes |  |
| `status` | RefreshStatus | yes |  |
| `can_edit_schedule` | boolean | yes | Whether the caller may change the schedule (only the owner may). |

| Status | Meaning |
|---|---|
| 200 | The refresh policy as stored |
| 400 | `invalid_input`: a schedule that does not fit its cadence, an unknown time zone, or `scheduled` without a schedule |
| 401 | Not authenticated |
| 403 | No write access; `not_owner`: only the owner of this workbook can change its schedule; `schedules_blocked`: a workspace admin has turned off refresh schedules |
| 404 | No such workbook |
| 500 | Internal error |
| 501 | Not built yet (`not_implemented`) |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## POST `/api/v1/ws/{ws}/sheets/{id}/refresh/run`

Operation id: `run_refresh`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): No write access to the workbook.

Update the workbook's data for everyone

Needs write on the workbook. Validates every data tab as the caller (the owner's run is `run_now`, anyone else's `update`) and, when all pass, moves the shared refresh point. Runs inline, at most 60 seconds per tab.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |

**Response 200 (application/json)**: `RefreshStatus`

| Field | Type | Required | Description |
|---|---|---|---|
| `state` | RefreshState | yes |  |
| `at` | string (date-time) | yes |  |
| `via` | RefreshVia | yes | What moved a workbook's refresh point: the schedule (as the owner), a writer's "Update for everyone", or the owner's "Run now". Wire spelling as spec §7.2 `via`. |
| `tabs` | RefreshTabStatus[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | The run's result; a failed run keeps the old point and lists each failed tab's reason |
| 401 | Not authenticated |
| 403 | No write access to the workbook |
| 404 | No such workbook |
| 409 | `refresh_running`: a refresh of this workbook is already running |
| 500 | Internal error |
| 501 | Not built yet (`not_implemented`) |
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

## GET `/api/v1/ws/{ws}/sheets/{id}/stream`

Operation id: `open_stream`. Auth: Session cookie.

Live changes of a workbook

Server-sent events: `hello`, `state`, `rev`, `refresh`, `comments`, `trashed`, `revoked`, `bye`; where the workbook is edited together also `edits` (an `EditsEvent`), `presence` (a `PresenceEvent`) and `resync` (a `ResyncEvent`). With `from`, the `edits` after that rev are sent first. They say what kind of thing changed, never a value; read through the usual routes. A client ignores unknown events. Needs read.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |
| `client` | query | string (uuid) | yes | The tab's client id. |
| `from` | query | integer (int64) | no | Edited together: send the `edits` after this rev first, to go on after a lost connection. Ignored with one editor at a time, where `hello` says everything. |

**Response 200 (text/event-stream)**: `string`

| Status | Meaning |
|---|---|
| 200 | An event stream; `hello` carries the `EditState`, `rev` a `StreamRev`, `refresh` a `StreamRefresh`, `bye` a `StreamBye` |
| 400 | `invalid_input`: `client` is missing or not a UUID |
| 401 | Not authenticated |
| 404 | No such workbook, or you cannot read it |
| 429 | `too_many_streams`: this server serves its `max_streams`; poll instead |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`); `stream_not_ready`: the server could not start the stream in time, poll instead |

## GET `/api/v1/ws/{ws}/sheets/{id}/tables/{object}/row-key`

Operation id: `get_row_key`. Auth: Session cookie.

Row key of a connected table

The columns that name one row, for comments on rows. `columns` empty: not chosen. Needs read.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |
| `object` | path | string | yes | The connected table: its data tab key or object id |

**Response 200 (application/json)**: `RowKey`

| Field | Type | Required | Description |
|---|---|---|---|
| `columns` | string[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | The row key |
| 401 | Not authenticated |
| 404 | No such workbook or table, or you cannot read it |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## PUT `/api/v1/ws/{ws}/sheets/{id}/tables/{object}/row-key`

Operation id: `put_row_key`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): No write access to this workbook; `source_forbidden`.

Choose the row key of a connected table

1 to 4 integer, text, date or uuid columns that name one row of the whole table. Comments made before keep the key they were made with. Needs write.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |
| `object` | path | string | yes | The connected table: its data tab key or object id |

**Request body (application/json)**: `RowKey`

| Field | Type | Required | Description |
|---|---|---|---|
| `columns` | string[] | yes |  |

**Response 200 (application/json)**: `RowKey`

| Field | Type | Required | Description |
|---|---|---|---|
| `columns` | string[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | The row key |
| 400 | `invalid_input`: 1 to 4 columns, unknown column, a type that cannot be a key, a column you see masked or for which Egret cannot tell; `unsupported_engine` |
| 401 | Not authenticated |
| 403 | No write access to this workbook; `source_forbidden` |
| 404 | No such workbook or table, or you cannot read it |
| 409 | `row_key_not_unique`: several rows have the same key |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## POST `/api/v1/ws/{ws}/sheets/{id}/tabs/{tab}/cells`

Operation id: `apply_ops`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): No write access to the workbook; `source_forbidden` (an inserted or updated table reads a source the caller may not read, or SQL without `query:run`; nothing is stored and no column name or count is sent; or an extract of a table the caller may not read); `extract_forbidden` (an extract op without `sheet:export`); `extract_blocked` (an extract op while `sheets.paste_from_data = block`); `session_forbidden` (the session belongs to another user); `paste_blocked` (op `details.index` is a `set_range` with `from_data_tab` and the workspace has `sheets.paste_from_data = block`, or a `copy` of cells of a pivot, whose values are data too; nothing is written. Advisory for `set_range`: `from_data_tab` is declared by the client, the server does not detect where pasted values came from).

Apply edit ops to a sheet tab

Applies the ops in order and saves (coalescing like PUT). `changed` lists every cell whose input, style, value or format changed, on any sheet tab; a cell on another tab than the path's carries `tab`. Over 20,000 changed cells the list is empty and `reload` is true. An `object_update` that renames a table rewrites `Name[Col]` in every sheet and calculated formula in the same save and answers `reload: true` when it rewrote anything. `copy`, `move`, `fill` and the insert/delete ops shift relative refs; `move` and insert/delete rewrite formulas on every sheet tab that point at the cells; a ref pushed off the sheet or deleted becomes `#REF!`. The `cond_*` ops edit conditional formatting rules...

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |
| `tab` | path | string | yes | Tab key |
| `If-Match` | header | string | no | The workbook rev from the last ETag, quoted or bare. Required unless the body has `base_rev` |
| `X-Egret-Sheet-Lease` | header | string (uuid) | no | the `lease_id` of this tab's edit lease, when it holds one. Malformed: `400 invalid_input` |
| `X-Egret-Sheet-Write` | header | string (uuid) | no | an id the client makes up per write, to tell a repeated write from a new one. Required with `base_rev`. Malformed: `400 invalid_input` |

**Request body (application/json)**: `ApplyOpsRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `session` | string, nullable | no |  |
| `ops` | CellOp[] | yes |  |
| `base_rev` | integer (int64) | no | The rev the ops were made on, instead of `If-Match`, where the workbook is edited together (`EditState.mode` is `coedit`): the server moves them past every later change. Needs `client` and `X-Egret-Sheet-Write`. |
| `client` | string (uuid) | no | The browser tab, as in `GET …/stream`; required with `base_rev`. |
| `undo` | boolean | no | The ops take back an own write, whose rev is `base_rev`: cells that others changed since are left as they are and listed in `dropped`. Needs `base_rev`. |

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
| `reload` | boolean | yes | More than 20,000 cells changed, or an `object_update` renamed a table and the server rewrote `Name[Col]` formulas on other sheets: re-open the workbook instead of patching. |
| `merges` | TabMerges[] | no | The full merge list of every tab whose merges changed; absent when none did. |
| `objects` | TabObjects[] | no | The full object list of every sheet whose objects changed; absent when none did. |
| `cond_formats` | TabCondFormats[] | no | The full rule list of every sheet whose rules changed, by an op on them or by moved rows, columns or cells; absent when none did. A table's rules are in `objects`. |
| `banding` | TabBanding[] | no | The same for alternating colours. |
| `headers` | ObjectHeader[] | no | The object headers of the path's sheet as `open` returns them, when that sheet shows or reads a pivot: an edit can block one or make room for it. Absent otherwise. |
| `pivots_pending` | boolean | no | A pivot this sheet shows, or one on another sheet its formulas read, is not calculated yet for this viewer: call `pivots/run` with `pivots: []`. Until then those formulas are `#N/A`. Absent when false. |
| `extract` | ExtractReport | no |  |
| `extracts` | LinkedBlock[] | no | Every extract link of the path's sheet after the ops; absent when it has none. |
| `dropped` | Dropped[] | no | What was left out because of others' changes since `base_rev`; absent when nothing was. |
| `rebased` | boolean | no | The ops were moved, so `changed` is not where they were sent to. Absent when false. |

| Status | Meaning |
|---|---|
| 200 | New rev and version, changed cells and the inverse ops |
| 400 | `invalid_input` (malformed body, more than 500 ops, unknown op named as `ops[i].op`; a rule or alternating colours that break a limit or name a colour, number, range or formula that is not allowed, with the field such as... |
| 401 | Not authenticated |
| 403 | No write access to the workbook; `source_forbidden` (an inserted or updated table reads a source the caller may not read, or SQL without `query:run`; nothing is stored and no column name or count is sent; or an extract of a table the caller... |
| 404 | No such workbook or tab |
| 408 | `body_timeout`: a body over about 1 MB took more than 2 minutes to arrive |
| 409 | `extract_review_changed`: what the extract's preview showed is no longer true; `extract_target_not_empty` (`details.range`); `extract_source_gone`: the linked table is no longer in the workbook. `version_conflict`: the workbook changed... |
| 410 | Session expired (`session_expired`); open the tab again |
| 413 | `extract_too_large` (`details \{cells, limit\}`, or `details \{max_bytes\}` when its texts are over 16 MB together); `sheet_too_large` with `details.kind`, `limit` and `would`: `kind: filled` (over the workbook's filled-cell limit... |
| 428 | `precondition_required`: If-Match is missing, and so is `base_rev` |
| 429 | `too_many_large_edits`: a body over about 1 MB while the caller's last one is not finished, or while the server has 2 going. It is read only after the permission, the lease and the rev are checked |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`); calculation took too long (`sheet_eval_timeout`) |

| Status | Response header | Description |
|---|---|---|
| 200 | `ETag` | Quoted new workbook rev |

## POST `/api/v1/ws/{ws}/sheets/{id}/tabs/{tab}/cells/format-view`

Operation id: `format_view`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): No read access to the workbook; `session_forbidden` (the session belongs to another user).

Colours of a sheet tab's rules for the visible cells

What the conditional formatting rules set on the cells of the range, worked out from the caller's own values, so two people may see different colours. Ask only when the sheet has rules, and again after an edit. A rule that cannot run for the caller is in `skipped` and colours nothing; the values are never affected.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |
| `tab` | path | string | yes | Tab key |

**Request body (application/json)**: `FormatViewRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `session` | string, nullable | no |  |
| `range` | CellRange | yes | At most 5,000 cells. |

**Response 200 (application/json)**: `FormatViewResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `rev` | integer (int64) | yes | The workbook rev the colours belong to; drop the answer when it is not the one shown. |
| `styles` | CondStyle[] | yes |  |
| `cells` | integer (int32)[][] | yes | `[row, column, index in styles]`, matched cells only. |
| `skipped` | CondSkip[] | yes | Rules that did not run for this viewer. |

| Status | Meaning |
|---|---|
| 200 | Matched cells and what the rules set on them |
| 400 | Invalid range or more than 5,000 cells (`invalid_input`), a data tab (`invalid_input`) or an invalid session (`invalid_session`) |
| 401 | Not authenticated |
| 403 | No read access to the workbook; `session_forbidden` (the session belongs to another user) |
| 404 | No such workbook or tab |
| 410 | Session expired (`session_expired`); open the tab again |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`); calculation took too long (`sheet_eval_timeout`) |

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
| `layout` | boolean | no | Also send `rev` and `layout`, to follow a change that moved or restyled more than cells. |

**Response 200 (application/json)**: `ReadCellsResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `cells` | SheetCell[] | yes |  |
| `rev` | integer (int64) | no | The rev the cells are from; only when `layout` was asked for. |
| `layout` | SheetSnapshot | no | The sheet as `open` gives it, without its cells (`cells` is `[]`, `truncated` false); only when it was asked for. |

| Status | Meaning |
|---|---|
| 200 | Cells in the range, computed for the viewer; with `layout`, also `rev` and the sheet's layout |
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

## POST `/api/v1/ws/{ws}/sheets/{id}/tabs/{tab}/export`

Operation id: `start_export`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): No read access to the workbook or its source (`source_forbidden`), or `export_forbidden`: you can open this workbook but not download its data.

Export a tab as CSV or XLSX

Starts a job that writes the tab as the caller sees it (filters, sort, visible columns, masks), at the session's snapshot. Needs read on the workbook and `sheet:export`. An XLSX of a sheet tab keeps its formats, merged cells, sizes and conditional formatting rules (alternating colours as fills), and every cell stays at its own address, in a selection too; a CSV holds values only. A pivot in the sheet is written as the caller sees it; one without a result leaves its error in the file and a `pivot_without_result` warning on the job. A connected table on the sheet is read as the caller, at the data the sheet's formulas use. An XLSX shows it in its place, and one that is longer or wider than its...

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |
| `tab` | path | string | yes | Tab key |

**Request body (application/json)**: `ExportRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `format` | ExportFormat | yes |  |
| `scope` | ExportScope | yes |  |
| `selection` | CellRange | no |  |
| `session` | string, nullable | no | The data tab's open session, so the export reads the snapshot on screen. |

**Response 202 (application/json)**: `ExportJob`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `state` | ExportState | yes |  |
| `format` | ExportFormat | yes |  |
| `rows_written` | integer (int64) | yes |  |
| `truncated` | boolean | yes | The workspace row cap stopped the export early. |
| `file_name` | string | yes | Sanitised download name, e.g. `Sales - Orders.xlsx`. |
| `bytes` | integer (int64), nullable | yes | File size once `done`; `null` before. |
| `error` | ExportJobError | yes |  |
| `warnings` | ExportWarning[] | no | What the file holds differently from the tab, once `done`; absent when nothing. |
| `created_at` | string (date-time) | yes |  |
| `expires_at` | string (date-time) | yes | When the file is deleted if never downloaded. |

| Status | Meaning |
|---|---|
| 202 | The job, queued |
| 400 | `invalid_input` (a selection on a pivot or chart tab, a range outside the tab) or `invalid_session` |
| 401 | Not authenticated |
| 403 | No read access to the workbook or its source (`source_forbidden`), or `export_forbidden`: you can open this workbook but not download its data |
| 404 | No such workbook or tab |
| 410 | The session expired (`session_expired`); open the tab again |
| 429 | `too_many_exports`: 2 downloads are already in progress for you |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

## POST `/api/v1/ws/{ws}/sheets/{id}/tabs/{tab}/extract/preview`

Operation id: `preview_extract`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): No write access to the workbook; `extract_forbidden` (no `sheet:export`); `extract_blocked` (`sheets.paste_from_data = block`); `source_forbidden`; `session_forbidden` (the session belongs to another user).

Preview an extract

What copying a table's rows into cells of this sheet would write, read as the caller with the checks of the write: size, target, masked columns, and what is in the way. Writes nothing and is not audited. The extract op sends `review` back.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |
| `tab` | path | string | yes | Key of the sheet the cells go to |

**Request body (application/json)**: `ExtractPreviewRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `object` | string | yes | The table to read; ignored for `update`, which reads the link's. |
| `source_session` | string, nullable | yes | The table's session from `open`; null when it opened without one (`pinned: false`). |
| `mode` | ExtractMode | yes |  |
| `at` | CellAddr | yes |  |
| `header` | boolean | yes | Ignored for `update`, which keeps the link's. |
| `extract_id` | string, nullable | yes | The link to update; required for `update`, ignored otherwise. |

**Response 200 (application/json)**: `ExtractPreview`

| Field | Type | Required | Description |
|---|---|---|---|
| `review` | string | yes | Send it back in the op. It stands for the target (sheet, cell, header), the snapshot, the table's settings, its columns, their masks and the number of rows, and grants nothing: the op checks every permission again. |
| `rows` | integer (int64) | yes |  |
| `columns` | integer (int32) | yes | Visible columns without the masked ones. |
| `cells` | integer (int64) | yes | Including the header row. |
| `max_cells` | integer (int64) | yes |  |
| `range` | CellRange | yes |  |
| `masked` | string[] | yes | Ids of the columns masked for the caller, which must be skipped. |
| `unknown` | string[] | yes | Ids of the columns Egret cannot tell about; each is skipped or accepted. |
| `blank` | string[] | yes | `update` only: ids of the block's columns that stay empty, because they are masked for the caller or the table no longer shows them. The others keep their places. |
| `blocked_by` | ExtractBlock | yes |  |
| `used_by` | string[] | yes | `explode` only, at most 20: the cells and objects that read the table. |

| Status | Meaning |
|---|---|
| 200 | What would be written; over the limit `cells` is more than `max_cells` |
| 400 | `invalid_input`; `invalid_op` (not a sheet tab, the object is not a table of this sheet, or no such link on it); `invalid_session`; `unsupported_engine` (not a Trino connection) |
| 401 | Not authenticated |
| 403 | No write access to the workbook; `extract_forbidden` (no `sheet:export`); `extract_blocked` (`sheets.paste_from_data = block`); `source_forbidden`; `session_forbidden` (the session belongs to another user) |
| 404 | No such workbook, tab or table |
| 409 | `extract_source_gone`: the linked table is no longer in the workbook |
| 410 | `session_expired`: open the table again |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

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
| `stale` | StaleRef[] | yes | References the server skipped on this read because their column is gone. Always sent: `[]` when there are none. |
| `warnings` | TabWarning[] | yes | Notes about the data shown (`point_partial`, `point_expired`, `stale_refs`, `live_source`). Always sent: `[]` when there are none. |
| `refresh_mode` | RefreshMode | yes | The workbook's refresh mode. |
| `point_at` | string (date-time), nullable | yes | When the refresh point this read is pinned to was taken; `null` when the tab read the latest data. Always sent. |
| `objects` | ObjectHeader[] | no | The objects of a sheet tab; absent when there are none or on other tabs. |
| `pivots_pending` | boolean | no | A pivot this sheet shows, or one on another sheet its formulas read, is not calculated yet for this viewer: call `pivots/run` with `pivots: []`. Until then those formulas are `#N/A`. Absent when false. |

| Status | Meaning |
|---|---|
| 200 | Data tab: session pin, column metadata and data timestamp. Sheet tab: session and the computed grid (`sheet`, first 50,000 cells by row) |
| 400 | A pivot or chart tab whose source tab was deleted (`viz_source_missing`) |
| 401 | Not authenticated |
| 403 | No read access to the workbook or source (`source_forbidden`) |
| 404 | No such workbook or tab |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`); a sheet tab took too long to calculate (`sheet_eval_timeout`) |

## POST `/api/v1/ws/{ws}/sheets/{id}/tabs/{tab}/pivots/run`

Operation id: `run_pivots`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): No read access to the workbook, or the session belongs to another user (`session_forbidden`).

Compute the pivots of a sheet

Runs the pivots the sheet needs on the engine as the viewer, so masks and row filters apply, places their output and recalculates the sheet. Each pivot's outcome is the `pivot` of its object header; one that fails never fails the call. Nothing evaluated is stored. A pivot over 50,000 cells, headers included, or with a cut result is not shown: `Too many cells; add a filter`. One that does not fit is `blocked` and overwrites nothing: `This pivot needs A1:F40, but B12 is not empty. Clear those cells or move the pivot.`, `This pivot needs A1:F40, which overlaps the table "Orders" (D1:H17). Move one of them.` `This pivot needs 812 columns; a sheet has 702. Add a filter or move a field to Rows.`...

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |
| `tab` | path | string | yes | Key of a sheet tab: the sheet, not the pivot, because placing one pivot recalculates the whole sheet and can make room for another |

**Request body (application/json)**: `PivotsRunRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `session` | string | yes | The sheet's session, from `open`. |
| `pivots` | string[] | no | Ids of pivots on the sheet; `[]` is every pending pivot the sheet needs, those on other sheets its formulas read included. |

**Response 200 (application/json)**: `PivotsRunResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `sheet` | SheetSnapshot | yes | The whole grid again (at most 50,000 cells, as `open`). |
| `objects` | ObjectHeader[] | yes |  |
| `pivots_pending` | boolean | no | As in `open`: true when the time was up before every pivot was calculated. |

| Status | Meaning |
|---|---|
| 200 | The sheet and its object headers after the run |
| 400 | `invalid_input` (`tab` is not a sheet, or an id in `pivots` is not a pivot on it) or `invalid_session` |
| 401 | Not authenticated |
| 403 | No read access to the workbook, or the session belongs to another user (`session_forbidden`) |
| 404 | No such workbook or tab |
| 410 | The session expired (`session_expired`); open the tab again |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`); calculation took too long (`sheet_eval_timeout`) |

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
| `stale` | StaleRef[] | yes | References the server skipped on this read because their column is gone. Always sent: `[]` when there are none. |
| `warnings` | TabWarning[] | yes | Notes about the data shown (`point_partial`, `point_expired`, `stale_refs`, `live_source`). Always sent: `[]` when there are none. |
| `refresh_mode` | RefreshMode | yes | The workbook's refresh mode. |
| `point_at` | string (date-time), nullable | yes | When the refresh point this read is pinned to was taken; `null` when the tab read the latest data. Always sent. |
| `objects` | ObjectHeader[] | no | The objects of a sheet tab; absent when there are none or on other tabs. |
| `pivots_pending` | boolean | no | A pivot this sheet shows, or one on another sheet its formulas read, is not calculated yet for this viewer: call `pivots/run` with `pivots: []`. Until then those formulas are `#N/A`. Absent when false. |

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

The cell is given by its keys (`cell`) or by its place in the pivot's output (`at`): exactly one of them. `session` is one of the tab that shows the cell: the source table's with `cell`, the sheet's with `at`. Returns a new, unsaved data tab holding the rows behind the cell: the pivot's filters plus one filter per key (`eq`, `is_null` for a blank key, a date range for a date-grouped key). The client saves it with the workbook PUT.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |
| `tab` | path | string | yes | Key of a pivot tab |

**Request body (application/json)**: `VizDrillRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `session` | string | yes | Of the pivot's source table with `cell`; of the sheet the pivot stands on with `at`. |
| `cell` | object, nullable | no | Row and column keys of the cell (a total leaves out the rolled-up fields); `null` is the blank key. |
| `at` | Anchor | no |  |
| `rev` | integer (int64), nullable | no | With `at`: the workbook rev of the cells on the screen. Another one is 409 `version_conflict`, because the place may hold another group by now. Without it the place is looked up in the pivot as it is now. |

**Response 200 (application/json)**: `VizDrillResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `tab` | SheetTab | yes |  |

| Status | Meaning |
|---|---|
| 200 | The drill-through data tab, not saved. On a schema-2 document it is a `sheet` tab holding one filled table object instead of a `data` tab |
| 400 | `viz_field_missing`, `viz_source_missing`, `invalid_session` or `invalid_input` (a key that is not a row or column field; both or neither of `cell` and `at`, or an `at` that is a heading, a label or outside the pivot, on the field `at`) |
| 401 | Not authenticated |
| 403 | No read access to the workbook or its source (`source_forbidden`) |
| 404 | No such workbook or tab |
| 409 | With `at`: `version_conflict` (`details.current_version`), the workbook is no longer at `rev`: read the cells again; or the pivot is pending, blocked, failed or without a result (`pivot_unavailable`); the message is the pivot's own,... |
| 410 | The session expired (`session_expired`) |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`); with `at`, calculation took too long (`sheet_eval_timeout`) |

## POST `/api/v1/ws/{ws}/sheets/{id}/tabs/{tab}/viz/run`

Operation id: `run_viz`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): No read access to the workbook or its source, or to the source of a pivot in a chart's range (`source_forbidden`), or the session belongs to another user (`session_forbidden`).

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
| 403 | No read access to the workbook or its source, or to the source of a pivot in a chart's range (`source_forbidden`), or the session belongs to another user (`session_forbidden`) |
| 404 | No such workbook or tab |
| 409 | The range of a chart holds a pivot that is pending, blocked, failed or without a result (`pivot_unavailable`); the message is the pivot's own, `details.pivot` its `id`, `state` and `code` |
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
| `cond` | WindowCond | no |  |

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

Operation id: `restore_version`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): No write access to this workbook, or `forbidden`: the version holds a SQL source the current document does not, and you lack `query:run`.

Restore a workbook version

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `ws` | path | string | yes | Workspace id or slug |
| `id` | path | string (uuid) | yes | Workbook id |
| `v` | path | integer (int64) | yes | Version to restore as a new version |
| `If-Match` | header | string | no | the workbook rev from the last ETag; optional, always sent by the Egret frontend |
| `X-Egret-Sheet-Lease` | header | string (uuid) | no | the `lease_id` of this tab's edit lease, when it holds one. Malformed: `400 invalid_input` |
| `X-Egret-Sheet-Write` | header | string (uuid) | no | an id the client makes up per write, to tell a repeated write from a new one. Malformed: `400 invalid_input` |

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
| `refresh_status` | RefreshStatus | yes |  |
| `layout_rev` | integer (int64) | no | the last `rev` that moved rows or columns, changed the ordered tab keys, changed a name a formula can refer to (a tab name, a data tab's calculated column id or name, a data column label) or restored a version. Ops made at a `rev`... |
| `doc_rev` | integer (int64) | no | the last `rev` made by a document PUT or a version restore, or by cell ops that changed a table, pivot or chart where it stands, conditional formatting rules or alternating colours: open the tab again. |

| Status | Meaning |
|---|---|
| 200 | Restored as a new version labelled "Restored from v\{v\}" |
| 400 | `invalid_input`: the restored document is over a workspace limit lowered since it was saved; `details.field` names it (`tabs`, `tabs[i].calculated` for `sheets.max_calc_columns`, `tabs[i].content` for a sheet tab using a row past... |
| 401 | Not authenticated |
| 403 | No write access to this workbook, or `forbidden`: the version holds a SQL source the current document does not, and you lack `query:run` |
| 404 | No such workbook or version |
| 409 | `edit_locked`: someone else is editing this workbook (`details.state`); `edit_lost`: this tab no longer holds the lease (`details.state`); `version_conflict` when `If-Match` is stale, or when the workbook was saved while the restore was... |
| 413 | `sheet_too_large` (`details.kind: filled`, `limit`, `would`): the sheet tabs would hold more filled cells than the workspace's `sheets.max_cells` |
| 500 | Internal error |
| 503 | Sheets are not enabled for this workspace (`sheets_not_enabled`) |

| Status | Response header | Description |
|---|---|---|
| 200 | `ETag` | Quoted new workbook rev |

