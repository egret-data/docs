---
sidebar_position: 14
sidebar_label: Datasets
description: REST endpoints in the datasets group.
---

# Datasets API

BI datasets: sources, columns, metrics, folders, trash + bookmarks.

This page lists 23 endpoints (OpenAPI tag `datasets`). It is generated from `openapi.json`; see the [REST API overview](../rest-api) for authentication, CSRF and error conventions.

| Method | Path | Operation id | Notes |
|---|---|---|---|
| GET | `/api/ws/{workspace}/datasets` | `ds_list` | List datasets |
| POST | `/api/ws/{workspace}/datasets` | `ds_create` | Create a dataset |
| GET | `/api/ws/{workspace}/datasets/{id}` | `ds_get` | Get a dataset |
| PUT | `/api/ws/{workspace}/datasets/{id}` | `ds_update` | Update a dataset |
| DELETE | `/api/ws/{workspace}/datasets/{id}` | `ds_remove` | Delete a dataset |
| POST | `/api/ws/{workspace}/datasets/{id}/bookmark` | `ds_bookmark_add` | Bookmark a dataset |
| DELETE | `/api/ws/{workspace}/datasets/{id}/bookmark` | `ds_bookmark_remove` | Remove a dataset bookmark |
| PUT | `/api/ws/{workspace}/datasets/{id}/certification` | `ds_set_certification` | Set a dataset certification |
| POST | `/api/ws/{workspace}/datasets/{id}/columns` | `ds_add_column` | Add a calculated column to a dataset |
| DELETE | `/api/ws/{workspace}/datasets/{id}/columns` | `ds_delete_column_by_query` | Delete a calculated column named in the query string |
| PUT | `/api/ws/{workspace}/datasets/{id}/columns/{column_name}` | `ds_update_column` | Update a dataset column |
| DELETE | `/api/ws/{workspace}/datasets/{id}/columns/{column_name}` | `ds_delete_column` | Delete a calculated column |
| POST | `/api/ws/{workspace}/datasets/{id}/data` | `ds_data` | Preview a dataset's data |
| POST | `/api/ws/{workspace}/datasets/{id}/duplicate` | `ds_duplicate` | Duplicate a dataset |
| PATCH | `/api/ws/{workspace}/datasets/{id}/folder` | `ds_set_folder` | Move a dataset to a folder |
| POST | `/api/ws/{workspace}/datasets/{id}/metrics` | `ds_add_metric` | Add a metric to a dataset |
| PUT | `/api/ws/{workspace}/datasets/{id}/metrics/{metric_id}` | `ds_update_metric` | Update a dataset metric |
| DELETE | `/api/ws/{workspace}/datasets/{id}/metrics/{metric_id}` | `ds_delete_metric` | Delete a dataset metric |
| PUT | `/api/ws/{workspace}/datasets/{id}/metrics/{metric_id}/certification` | `ds_set_metric_certification` | Set a metric's certification |
| POST | `/api/ws/{workspace}/datasets/{id}/refresh` | `ds_refresh` | Refresh a dataset's columns from its source |
| POST | `/api/ws/{workspace}/datasets/{id}/restore` | `ds_restore` | Restore a dataset from the trash |
| POST | `/api/ws/{workspace}/datasets/{id}/trash` | `ds_trash` | Move a dataset to the trash |
| GET | `/api/ws/{workspace}/datasets/{id}/usage` | `ds_usage` | List the charts and dashboards that use a dataset |

## GET `/api/ws/{workspace}/datasets`

Operation id: `ds_list`. Auth: Session cookie. Forbidden (403): Missing dataset:read permission, or dataset:manage when `?trashed=true`.

List datasets

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `trashed` | query | boolean | no | List only trashed datasets when true |

**Response 200 (application/json)**: array of `DatasetSummaryDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes |  |
| `name` | string | yes |  |
| `description` | string | yes |  |
| `database_id` | string | yes |  |
| `kind` | string | yes |  |
| `catalog` | string, nullable | no |  |
| `schema` | string, nullable | no |  |
| `table` | string, nullable | no |  |
| `column_count` | integer (int64) | yes |  |
| `folder_id` | string, nullable | no |  |
| `updated_at` | string (date-time) | yes |  |
| `deleted_at` | string (date-time), nullable | no |  |
| `bookmarked` | boolean | yes |  |
| `certified` | boolean | yes | Certified as a trusted/official dataset (for a list badge). |

| Status | Meaning |
|---|---|
| 200 | Datasets in the workspace |
| 401 | Not authenticated |
| 403 | Missing dataset:read permission, or dataset:manage when `?trashed=true` |
| 500 | Internal error |

## POST `/api/ws/{workspace}/datasets`

Operation id: `ds_create`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dataset:manage permission (or the database is not granted).

Create a dataset

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |

**Request body (application/json)**: `CreateDataset`

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | yes |  |
| `database_id` | string (uuid) | yes |  |
| `description` | string | no |  |
| `source` | CreateSource | yes |  |

**Response 200 (application/json)**: `DatasetDetailDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes |  |
| `name` | string | yes |  |
| `description` | string | yes |  |
| `database_id` | string | yes |  |
| `kind` | string | yes |  |
| `catalog` | string, nullable | no |  |
| `schema` | string, nullable | no |  |
| `table` | string, nullable | no |  |
| `sql` | string, nullable | no |  |
| `updated_at` | string (date-time) | yes |  |
| `columns` | DatasetColumnDto[] | yes |  |
| `metrics` | MetricDto[] | yes |  |
| `certified` | boolean | yes | Certified as a trusted/official dataset. |
| `certified_by` | string | yes |  |
| `certification_details` | string | yes |  |
| `deleted_at` | string (date-time), nullable | no | When the dataset was moved to the trash; null while it is live. Its charts keep running until it is deleted, and say so. |

| Status | Meaning |
|---|---|
| 200 | Dataset created (columns introspected from the source) |
| 400 | Invalid source or introspection failed |
| 401 | Not authenticated |
| 403 | Missing dataset:manage permission (or the database is not granted) |
| 422 | The name is blank or over 255 characters (`dataset_name_blank` / `dataset_name_too_long`), the source table does not exist (`source_table_missing`, with `table`), or a Trino physical source names no catalog and the connection has no default... |
| 500 | Internal error |

## GET `/api/ws/{workspace}/datasets/{id}`

Operation id: `ds_get`. Auth: Session cookie. Forbidden (403): Missing dataset:read permission.

Get a dataset

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Dataset id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DatasetDetailDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes |  |
| `name` | string | yes |  |
| `description` | string | yes |  |
| `database_id` | string | yes |  |
| `kind` | string | yes |  |
| `catalog` | string, nullable | no |  |
| `schema` | string, nullable | no |  |
| `table` | string, nullable | no |  |
| `sql` | string, nullable | no |  |
| `updated_at` | string (date-time) | yes |  |
| `columns` | DatasetColumnDto[] | yes |  |
| `metrics` | MetricDto[] | yes |  |
| `certified` | boolean | yes | Certified as a trusted/official dataset. |
| `certified_by` | string | yes |  |
| `certification_details` | string | yes |  |
| `deleted_at` | string (date-time), nullable | no | When the dataset was moved to the trash; null while it is live. Its charts keep running until it is deleted, and say so. |

| Status | Meaning |
|---|---|
| 200 | Dataset detail (columns + metrics) |
| 401 | Not authenticated |
| 403 | Missing dataset:read permission |
| 404 | No such dataset in this workspace, or it is in the trash and you cannot manage it |
| 500 | Internal error |

## PUT `/api/ws/{workspace}/datasets/{id}`

Operation id: `ds_update`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): No `dataset:manage` on this dataset (workspace-wide or granted on this dataset itself).

Update a dataset

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Dataset id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `UpdateDataset`

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | yes |  |
| `description` | string | no |  |
| `sql` | string, nullable | no |  |

**Response 200 (application/json)**: `DatasetDetailDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes |  |
| `name` | string | yes |  |
| `description` | string | yes |  |
| `database_id` | string | yes |  |
| `kind` | string | yes |  |
| `catalog` | string, nullable | no |  |
| `schema` | string, nullable | no |  |
| `table` | string, nullable | no |  |
| `sql` | string, nullable | no |  |
| `updated_at` | string (date-time) | yes |  |
| `columns` | DatasetColumnDto[] | yes |  |
| `metrics` | MetricDto[] | yes |  |
| `certified` | boolean | yes | Certified as a trusted/official dataset. |
| `certified_by` | string | yes |  |
| `certification_details` | string | yes |  |
| `deleted_at` | string (date-time), nullable | no | When the dataset was moved to the trash; null while it is live. Its charts keep running until it is deleted, and say so. |

| Status | Meaning |
|---|---|
| 200 | Dataset updated |
| 401 | Not authenticated |
| 403 | No `dataset:manage` on this dataset (workspace-wide or granted on this dataset itself) |
| 404 | No such dataset in this workspace |
| 422 | The name is blank or over 255 characters (`dataset_name_blank` / `dataset_name_too_long`) |
| 500 | Internal error |

## DELETE `/api/ws/{workspace}/datasets/{id}`

Operation id: `ds_remove`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): No `dataset:manage` on this dataset (workspace-wide or granted on this dataset itself).

Delete a dataset

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Dataset id |
| `confirm` | query | string | no | The dataset's exact name. Required while charts are built on it: with it, those charts are deleted too. |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `Ack`

| Field | Type | Required | Description |
|---|---|---|---|
| `ok` | boolean | yes |  |

| Status | Meaning |
|---|---|
| 200 | Dataset deleted |
| 401 | Not authenticated |
| 403 | No `dataset:manage` on this dataset (workspace-wide or granted on this dataset itself) |
| 404 | No such dataset in this workspace |
| 409 | Charts are built on this dataset (live or in the trash) and `confirm` is not its name. Body: `\{error, code: "in_use", charts: [\{id, name, viz_type, trashed\}]\}` |
| 500 | Internal error |

## POST `/api/ws/{workspace}/datasets/{id}/bookmark`

Operation id: `ds_bookmark_add`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dataset:read permission.

Bookmark a dataset

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Dataset id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `Ack`

| Field | Type | Required | Description |
|---|---|---|---|
| `ok` | boolean | yes |  |

| Status | Meaning |
|---|---|
| 200 | Dataset bookmarked for the caller |
| 401 | Not authenticated |
| 403 | Missing dataset:read permission |
| 404 | No such dataset in this workspace |
| 500 | Internal error |

## DELETE `/api/ws/{workspace}/datasets/{id}/bookmark`

Operation id: `ds_bookmark_remove`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dataset:read permission.

Remove a dataset bookmark

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Dataset id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `Ack`

| Field | Type | Required | Description |
|---|---|---|---|
| `ok` | boolean | yes |  |

| Status | Meaning |
|---|---|
| 200 | Dataset bookmark removed for the caller |
| 401 | Not authenticated |
| 403 | Missing dataset:read permission |
| 404 | No such dataset in this workspace |
| 500 | Internal error |

## PUT `/api/ws/{workspace}/datasets/{id}/certification`

Operation id: `ds_set_certification`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dataset:certify permission.

Set a dataset certification

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Dataset id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `SetDatasetCertification`

| Field | Type | Required | Description |
|---|---|---|---|
| `certified` | boolean | yes |  |
| `details` | string | no | Ignored when `certified` is false — withdrawing clears the note rather than leaving a stale justification attached to an uncertified dataset. |

**Response 200 (application/json)**: `DatasetDetailDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes |  |
| `name` | string | yes |  |
| `description` | string | yes |  |
| `database_id` | string | yes |  |
| `kind` | string | yes |  |
| `catalog` | string, nullable | no |  |
| `schema` | string, nullable | no |  |
| `table` | string, nullable | no |  |
| `sql` | string, nullable | no |  |
| `updated_at` | string (date-time) | yes |  |
| `columns` | DatasetColumnDto[] | yes |  |
| `metrics` | MetricDto[] | yes |  |
| `certified` | boolean | yes | Certified as a trusted/official dataset. |
| `certified_by` | string | yes |  |
| `certification_details` | string | yes |  |
| `deleted_at` | string (date-time), nullable | no | When the dataset was moved to the trash; null while it is live. Its charts keep running until it is deleted, and say so. |

| Status | Meaning |
|---|---|
| 200 | Certification set |
| 401 | Not authenticated |
| 403 | Missing dataset:certify permission |
| 404 | No such dataset in this workspace |
| 500 | Internal error |

## POST `/api/ws/{workspace}/datasets/{id}/columns`

Operation id: `ds_add_column`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): No `dataset:manage` on this dataset (workspace-wide or granted on this dataset itself).

Add a calculated column to a dataset

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Dataset id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `AddColumnBody`

| Field | Type | Required | Description |
|---|---|---|---|
| `column_name` | string | yes |  |
| `expression` | string | yes |  |
| `verbose_name` | string | no |  |
| `description` | string | no |  |

**Response 200 (application/json)**: `DatasetDetailDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes |  |
| `name` | string | yes |  |
| `description` | string | yes |  |
| `database_id` | string | yes |  |
| `kind` | string | yes |  |
| `catalog` | string, nullable | no |  |
| `schema` | string, nullable | no |  |
| `table` | string, nullable | no |  |
| `sql` | string, nullable | no |  |
| `updated_at` | string (date-time) | yes |  |
| `columns` | DatasetColumnDto[] | yes |  |
| `metrics` | MetricDto[] | yes |  |
| `certified` | boolean | yes | Certified as a trusted/official dataset. |
| `certified_by` | string | yes |  |
| `certification_details` | string | yes |  |
| `deleted_at` | string (date-time), nullable | no | When the dataset was moved to the trash; null while it is live. Its charts keep running until it is deleted, and say so. |

| Status | Meaning |
|---|---|
| 200 | Calculated column added (expression validated) |
| 400 | Empty column name, or invalid column expression |
| 401 | Not authenticated |
| 403 | No `dataset:manage` on this dataset (workspace-wide or granted on this dataset itself) |
| 404 | No such dataset in this workspace |
| 422 | Formula error: `calculated_column_invalid` (unknown column / invalid formula) or `calculated_column_cycle` (cycle or depth > 8), naming the column, or a Trino physical source names no catalog and the connection has no default catalog... |
| 500 | Internal error |

## DELETE `/api/ws/{workspace}/datasets/{id}/columns`

Operation id: `ds_delete_column_by_query`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): No `dataset:manage` on this dataset (workspace-wide or granted on this dataset itself).

Delete a calculated column named in the query string

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Dataset id |
| `name` | query | string | no | Exact name of the calculated column to delete; empty addresses a blank-named column |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DatasetDetailDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes |  |
| `name` | string | yes |  |
| `description` | string | yes |  |
| `database_id` | string | yes |  |
| `kind` | string | yes |  |
| `catalog` | string, nullable | no |  |
| `schema` | string, nullable | no |  |
| `table` | string, nullable | no |  |
| `sql` | string, nullable | no |  |
| `updated_at` | string (date-time) | yes |  |
| `columns` | DatasetColumnDto[] | yes |  |
| `metrics` | MetricDto[] | yes |  |
| `certified` | boolean | yes | Certified as a trusted/official dataset. |
| `certified_by` | string | yes |  |
| `certification_details` | string | yes |  |
| `deleted_at` | string (date-time), nullable | no | When the dataset was moved to the trash; null while it is live. Its charts keep running until it is deleted, and say so. |

| Status | Meaning |
|---|---|
| 200 | Calculated column deleted |
| 400 | No calculated column with that name |
| 401 | Not authenticated |
| 403 | No `dataset:manage` on this dataset (workspace-wide or granted on this dataset itself) |
| 404 | No such dataset in this workspace |
| 500 | Internal error |

## PUT `/api/ws/{workspace}/datasets/{id}/columns/{column_name}`

Operation id: `ds_update_column`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): No `dataset:manage` on this dataset (workspace-wide or granted on this dataset itself).

Update a dataset column

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Dataset id |
| `column_name` | path | string | yes | Column name |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `UpdateColumnBody`

| Field | Type | Required | Description |
|---|---|---|---|
| `verbose_name` | string, nullable | no |  |
| `description` | string, nullable | no |  |
| `expression` | string, nullable | no |  |
| `groupby` | boolean, nullable | no |  |
| `filterable` | boolean, nullable | no |  |
| `is_temporal` | boolean, nullable | no |  |
| `format` | string, nullable | no |  |
| `semantic_type` | "" / "category" / "country" / "currency" / "email" / "url" / "image" / "latitude" / "longitude" / null, nullable | no | Semantic role driving smart rendering and chart defaults; "" = none. Rejected with 400 if not one of the listed values. |

**Response 200 (application/json)**: `DatasetDetailDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes |  |
| `name` | string | yes |  |
| `description` | string | yes |  |
| `database_id` | string | yes |  |
| `kind` | string | yes |  |
| `catalog` | string, nullable | no |  |
| `schema` | string, nullable | no |  |
| `table` | string, nullable | no |  |
| `sql` | string, nullable | no |  |
| `updated_at` | string (date-time) | yes |  |
| `columns` | DatasetColumnDto[] | yes |  |
| `metrics` | MetricDto[] | yes |  |
| `certified` | boolean | yes | Certified as a trusted/official dataset. |
| `certified_by` | string | yes |  |
| `certification_details` | string | yes |  |
| `deleted_at` | string (date-time), nullable | no | When the dataset was moved to the trash; null while it is live. Its charts keep running until it is deleted, and say so. |

| Status | Meaning |
|---|---|
| 200 | Column updated |
| 400 | Cannot set an expression on a physical column, or invalid expression |
| 401 | Not authenticated |
| 403 | No `dataset:manage` on this dataset (workspace-wide or granted on this dataset itself) |
| 404 | No such dataset or column in this workspace |
| 422 | Formula error: `calculated_column_invalid` or `calculated_column_cycle`, naming the column, or a Trino physical source names no catalog and the connection has no default catalog (`source_catalog_missing`, with `field`) |
| 500 | Internal error |

## DELETE `/api/ws/{workspace}/datasets/{id}/columns/{column_name}`

Operation id: `ds_delete_column`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): No `dataset:manage` on this dataset (workspace-wide or granted on this dataset itself).

Delete a calculated column

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Dataset id |
| `column_name` | path | string | yes | Calculated column name |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DatasetDetailDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes |  |
| `name` | string | yes |  |
| `description` | string | yes |  |
| `database_id` | string | yes |  |
| `kind` | string | yes |  |
| `catalog` | string, nullable | no |  |
| `schema` | string, nullable | no |  |
| `table` | string, nullable | no |  |
| `sql` | string, nullable | no |  |
| `updated_at` | string (date-time) | yes |  |
| `columns` | DatasetColumnDto[] | yes |  |
| `metrics` | MetricDto[] | yes |  |
| `certified` | boolean | yes | Certified as a trusted/official dataset. |
| `certified_by` | string | yes |  |
| `certification_details` | string | yes |  |
| `deleted_at` | string (date-time), nullable | no | When the dataset was moved to the trash; null while it is live. Its charts keep running until it is deleted, and say so. |

| Status | Meaning |
|---|---|
| 200 | Calculated column deleted |
| 401 | Not authenticated |
| 403 | No `dataset:manage` on this dataset (workspace-wide or granted on this dataset itself) |
| 404 | No such dataset in this workspace |
| 500 | Internal error |

## POST `/api/ws/{workspace}/datasets/{id}/data`

Operation id: `ds_data`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): No dataset:read grant on this dataset.

Preview a dataset's data

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Dataset id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DatasetDataBody`

| Field | Type | Required | Description |
|---|---|---|---|
| `limit` | integer (int64), nullable | no | Rows to preview. Clamped to [100, 1000]; defaults to 200 when absent. |

**Response 200 (application/json)**: `ChartRunResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `columns` | ColumnMeta[] | yes |  |
| `rows` | object[][] | yes | Row-major cell values; each inner vec is one row aligned to `columns`. |
| `sheet_chart` | SheetChartInfo | no |  |

| Status | Meaning |
|---|---|
| 200 | A bounded preview of the dataset's own source (physical + calculated columns, … LIMIT n): columns + rows |
| 400 | Malformed request body |
| 401 | Not authenticated |
| 403 | No dataset:read grant on this dataset |
| 404 | No such dataset in this workspace, or it is in the trash and you cannot manage it |
| 422 | A calculated column formula cannot be expanded (`calculated_column_invalid` / `calculated_column_cycle`), the source table does not exist (`source_table_missing`, with `table`), or a Trino physical source names no catalog and the connection... |
| 500 | Internal error |
| 502 | Query engine error |

## POST `/api/ws/{workspace}/datasets/{id}/duplicate`

Operation id: `ds_duplicate`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): No dataset:read on the source, or no dataset:manage (or the database is not granted).

Duplicate a dataset

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Dataset id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DuplicateDataset`

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | yes | Name of the copy; unique in the workspace. |

**Response 200 (application/json)**: `DatasetDetailDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes |  |
| `name` | string | yes |  |
| `description` | string | yes |  |
| `database_id` | string | yes |  |
| `kind` | string | yes |  |
| `catalog` | string, nullable | no |  |
| `schema` | string, nullable | no |  |
| `table` | string, nullable | no |  |
| `sql` | string, nullable | no |  |
| `updated_at` | string (date-time) | yes |  |
| `columns` | DatasetColumnDto[] | yes |  |
| `metrics` | MetricDto[] | yes |  |
| `certified` | boolean | yes | Certified as a trusted/official dataset. |
| `certified_by` | string | yes |  |
| `certification_details` | string | yes |  |
| `deleted_at` | string (date-time), nullable | no | When the dataset was moved to the trash; null while it is live. Its charts keep running until it is deleted, and say so. |

| Status | Meaning |
|---|---|
| 200 | The copy: same source, every column setting and metric (not the certification) |
| 401 | Not authenticated |
| 403 | No dataset:read on the source, or no dataset:manage (or the database is not granted) |
| 404 | No such dataset in this workspace, or it is in the trash |
| 409 | A dataset with this name already exists |
| 422 | The name is blank or over 255 characters (`dataset_name_blank` / `dataset_name_too_long`) |
| 500 | Internal error |

## PATCH `/api/ws/{workspace}/datasets/{id}/folder`

Operation id: `ds_set_folder`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dataset:manage permission.

Move a dataset to a folder

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Dataset id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `SetFolder`

| Field | Type | Required | Description |
|---|---|---|---|
| `folder_id` | string (uuid), nullable | no |  |

**Response 200 (application/json)**: `Ack`

| Field | Type | Required | Description |
|---|---|---|---|
| `ok` | boolean | yes |  |

| Status | Meaning |
|---|---|
| 200 | Dataset moved to folder |
| 401 | Not authenticated |
| 403 | Missing dataset:manage permission |
| 404 | No such dataset or target folder in this workspace |
| 500 | Internal error |

## POST `/api/ws/{workspace}/datasets/{id}/metrics`

Operation id: `ds_add_metric`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): No `dataset:manage` on this dataset (workspace-wide or granted on this dataset itself).

Add a metric to a dataset

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Dataset id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `MetricBody`

| Field | Type | Required | Description |
|---|---|---|---|
| `metric_name` | string | yes |  |
| `expression` | string | yes |  |
| `verbose_name` | string | no |  |
| `description` | string | no |  |
| `format` | string | no |  |

**Response 200 (application/json)**: `DatasetDetailDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes |  |
| `name` | string | yes |  |
| `description` | string | yes |  |
| `database_id` | string | yes |  |
| `kind` | string | yes |  |
| `catalog` | string, nullable | no |  |
| `schema` | string, nullable | no |  |
| `table` | string, nullable | no |  |
| `sql` | string, nullable | no |  |
| `updated_at` | string (date-time) | yes |  |
| `columns` | DatasetColumnDto[] | yes |  |
| `metrics` | MetricDto[] | yes |  |
| `certified` | boolean | yes | Certified as a trusted/official dataset. |
| `certified_by` | string | yes |  |
| `certification_details` | string | yes |  |
| `deleted_at` | string (date-time), nullable | no | When the dataset was moved to the trash; null while it is live. Its charts keep running until it is deleted, and say so. |

| Status | Meaning |
|---|---|
| 200 | Metric added (expression validated) |
| 400 | Invalid metric expression, or not an aggregate |
| 401 | Not authenticated |
| 403 | No `dataset:manage` on this dataset (workspace-wide or granted on this dataset itself) |
| 404 | No such dataset in this workspace |
| 422 | Calculated-column reference error: `calculated_column_invalid` or `calculated_column_cycle`, naming the column, or a Trino physical source names no catalog and the connection has no default catalog (`source_catalog_missing`, with `field`) |
| 500 | Internal error |

## PUT `/api/ws/{workspace}/datasets/{id}/metrics/{metric_id}`

Operation id: `ds_update_metric`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): No `dataset:manage` on this dataset (workspace-wide or granted on this dataset itself).

Update a dataset metric

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Dataset id |
| `metric_id` | path | string (uuid) | yes | Metric id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `MetricBody`

| Field | Type | Required | Description |
|---|---|---|---|
| `metric_name` | string | yes |  |
| `expression` | string | yes |  |
| `verbose_name` | string | no |  |
| `description` | string | no |  |
| `format` | string | no |  |

**Response 200 (application/json)**: `DatasetDetailDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes |  |
| `name` | string | yes |  |
| `description` | string | yes |  |
| `database_id` | string | yes |  |
| `kind` | string | yes |  |
| `catalog` | string, nullable | no |  |
| `schema` | string, nullable | no |  |
| `table` | string, nullable | no |  |
| `sql` | string, nullable | no |  |
| `updated_at` | string (date-time) | yes |  |
| `columns` | DatasetColumnDto[] | yes |  |
| `metrics` | MetricDto[] | yes |  |
| `certified` | boolean | yes | Certified as a trusted/official dataset. |
| `certified_by` | string | yes |  |
| `certification_details` | string | yes |  |
| `deleted_at` | string (date-time), nullable | no | When the dataset was moved to the trash; null while it is live. Its charts keep running until it is deleted, and say so. |

| Status | Meaning |
|---|---|
| 200 | Metric updated (expression validated). A rename rewrites the charts that use the metric in the same transaction. |
| 400 | Invalid metric expression, or not an aggregate |
| 401 | Not authenticated |
| 403 | No `dataset:manage` on this dataset (workspace-wide or granted on this dataset itself) |
| 404 | No such dataset, or metric not in this dataset |
| 409 | Name taken, or a rename of a used metric whose old or new name is also a column name (the charts could not be rewritten unambiguously). Body of the latter: `\{error, code: "in_use", charts\}` |
| 422 | Calculated-column reference error: `calculated_column_invalid` or `calculated_column_cycle`, naming the column, or a Trino physical source names no catalog and the connection has no default catalog (`source_catalog_missing`, with `field`) |
| 500 | Internal error |

## DELETE `/api/ws/{workspace}/datasets/{id}/metrics/{metric_id}`

Operation id: `ds_delete_metric`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): No `dataset:manage` on this dataset (workspace-wide or granted on this dataset itself).

Delete a dataset metric

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Dataset id |
| `metric_id` | path | string (uuid) | yes | Metric id |
| `confirm` | query | string | no | The metric's exact name. Required while charts use it: with it, the metric is deleted and those charts stop running. |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DatasetDetailDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes |  |
| `name` | string | yes |  |
| `description` | string | yes |  |
| `database_id` | string | yes |  |
| `kind` | string | yes |  |
| `catalog` | string, nullable | no |  |
| `schema` | string, nullable | no |  |
| `table` | string, nullable | no |  |
| `sql` | string, nullable | no |  |
| `updated_at` | string (date-time) | yes |  |
| `columns` | DatasetColumnDto[] | yes |  |
| `metrics` | MetricDto[] | yes |  |
| `certified` | boolean | yes | Certified as a trusted/official dataset. |
| `certified_by` | string | yes |  |
| `certification_details` | string | yes |  |
| `deleted_at` | string (date-time), nullable | no | When the dataset was moved to the trash; null while it is live. Its charts keep running until it is deleted, and say so. |

| Status | Meaning |
|---|---|
| 200 | Metric deleted |
| 401 | Not authenticated |
| 403 | No `dataset:manage` on this dataset (workspace-wide or granted on this dataset itself) |
| 404 | No such dataset, or metric not in this dataset |
| 409 | Charts use this metric and `confirm` is not its name. Body: `\{error, code: "in_use", charts\}` |
| 500 | Internal error |

## PUT `/api/ws/{workspace}/datasets/{id}/metrics/{metric_id}/certification`

Operation id: `ds_set_metric_certification`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dataset:certify permission.

Set a metric's certification

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Dataset id |
| `metric_id` | path | string (uuid) | yes | Metric id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `SetDatasetCertification`

| Field | Type | Required | Description |
|---|---|---|---|
| `certified` | boolean | yes |  |
| `details` | string | no | Ignored when `certified` is false — withdrawing clears the note rather than leaving a stale justification attached to an uncertified dataset. |

**Response 200 (application/json)**: `DatasetDetailDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes |  |
| `name` | string | yes |  |
| `description` | string | yes |  |
| `database_id` | string | yes |  |
| `kind` | string | yes |  |
| `catalog` | string, nullable | no |  |
| `schema` | string, nullable | no |  |
| `table` | string, nullable | no |  |
| `sql` | string, nullable | no |  |
| `updated_at` | string (date-time) | yes |  |
| `columns` | DatasetColumnDto[] | yes |  |
| `metrics` | MetricDto[] | yes |  |
| `certified` | boolean | yes | Certified as a trusted/official dataset. |
| `certified_by` | string | yes |  |
| `certification_details` | string | yes |  |
| `deleted_at` | string (date-time), nullable | no | When the dataset was moved to the trash; null while it is live. Its charts keep running until it is deleted, and say so. |

| Status | Meaning |
|---|---|
| 200 | Certification set |
| 401 | Not authenticated |
| 403 | Missing dataset:certify permission |
| 404 | No such dataset or metric |
| 500 | Internal error |

## POST `/api/ws/{workspace}/datasets/{id}/refresh`

Operation id: `ds_refresh`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): No `dataset:manage` on this dataset (workspace-wide or granted on this dataset itself).

Refresh a dataset's columns from its source

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Dataset id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DatasetRefreshDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes |  |
| `name` | string | yes |  |
| `description` | string | yes |  |
| `database_id` | string | yes |  |
| `kind` | string | yes |  |
| `catalog` | string, nullable | no |  |
| `schema` | string, nullable | no |  |
| `table` | string, nullable | no |  |
| `sql` | string, nullable | no |  |
| `updated_at` | string (date-time) | yes |  |
| `columns` | DatasetColumnDto[] | yes |  |
| `metrics` | MetricDto[] | yes |  |
| `certified` | boolean | yes | Certified as a trusted/official dataset. |
| `certified_by` | string | yes |  |
| `certification_details` | string | yes |  |
| `deleted_at` | string (date-time), nullable | no | When the dataset was moved to the trash; null while it is live. Its charts keep running until it is deleted, and say so. |
| `added_columns` | string[] | yes |  |
| `removed_columns` | string[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | Physical columns reconciled from the source; names the columns added and removed. A column that kept its engine type keeps its Time switch. |
| 401 | Not authenticated |
| 403 | No `dataset:manage` on this dataset (workspace-wide or granted on this dataset itself) |
| 404 | No such dataset in this workspace |
| 422 | The source table does not exist (`source_table_missing`, with `table`), or a Trino physical source names no catalog and the connection has no default catalog (`source_catalog_missing`, with `field`) |
| 500 | Internal error |

## POST `/api/ws/{workspace}/datasets/{id}/restore`

Operation id: `ds_restore`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dataset:manage permission.

Restore a dataset from the trash

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Dataset id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `Ack`

| Field | Type | Required | Description |
|---|---|---|---|
| `ok` | boolean | yes |  |

| Status | Meaning |
|---|---|
| 200 | Dataset restored from trash |
| 401 | Not authenticated |
| 403 | Missing dataset:manage permission |
| 404 | No such dataset in this workspace |
| 500 | Internal error |

## POST `/api/ws/{workspace}/datasets/{id}/trash`

Operation id: `ds_trash`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dataset:manage permission.

Move a dataset to the trash

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Dataset id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `Ack`

| Field | Type | Required | Description |
|---|---|---|---|
| `ok` | boolean | yes |  |

| Status | Meaning |
|---|---|
| 200 | Dataset moved to trash |
| 401 | Not authenticated |
| 403 | Missing dataset:manage permission |
| 404 | No such dataset in this workspace |
| 500 | Internal error |

## GET `/api/ws/{workspace}/datasets/{id}/usage`

Operation id: `ds_usage`. Auth: Session cookie. Forbidden (403): Missing dataset:read permission.

List the charts and dashboards that use a dataset

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Dataset id |
| `include_trashed` | query | boolean | no | Also list charts in the trash: every chart a delete of the dataset would delete with it |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DatasetUsageResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `charts` | DatasetUsageDto[] | yes |  |
| `dashboards` | DatasetDashboardUsageDto[] | yes | Empty when `dashboard:read` is missing, so dashboard names never leak. |

| Status | Meaning |
|---|---|
| 200 | Charts built on this dataset and the live dashboards showing them |
| 403 | Missing dataset:read permission |
| 404 | No such dataset in this workspace, or it is in the trash and you cannot manage it |

