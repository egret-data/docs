---
sidebar_position: 23
sidebar_label: Workflows
description: REST endpoints in the workflow group.
---

# Workflows API

Flow drafts and published versions (W1).

This page lists 120 endpoints (OpenAPI tag `workflow`). It is generated from `openapi.json`; see the [REST API overview](../rest-api) for authentication, CSRF and error conventions.

| Method | Path | Operation id | Notes |
|---|---|---|---|
| GET | `/api/ws/{workspace}/workflows/executions` | `list_executions` | List executions |
| DELETE | `/api/ws/{workspace}/workflows/executions/by-ids` | `delete_executions_by_ids` | Delete executions by IDs |
| DELETE | `/api/ws/{workspace}/workflows/executions/by-query` | `delete_executions_by_query` | Delete executions matching a filter |
| POST | `/api/ws/{workspace}/workflows/executions/change-status/by-ids` | `change_status_executions_by_ids` | Change the status of executions by IDs |
| POST | `/api/ws/{workspace}/workflows/executions/change-status/by-query` | `change_status_executions_by_query` | Change the status of executions matching a filter |
| GET | `/api/ws/{workspace}/workflows/executions/export.csv` | `export_executions_csv` | Export executions as CSV |
| POST | `/api/ws/{workspace}/workflows/executions/force-run/by-ids` | `force_run_executions_by_ids` | Force run executions by IDs |
| POST | `/api/ws/{workspace}/workflows/executions/force-run/by-query` | `force_run_executions_by_query` | Force run executions matching a filter |
| DELETE | `/api/ws/{workspace}/workflows/executions/kill/by-ids` | `kill_executions_by_ids` | Kill executions by IDs |
| DELETE | `/api/ws/{workspace}/workflows/executions/kill/by-query` | `kill_executions_by_query` | Kill executions matching a filter |
| POST | `/api/ws/{workspace}/workflows/executions/labels/by-ids` | `labels_executions_by_ids` | Set labels on executions by IDs |
| POST | `/api/ws/{workspace}/workflows/executions/labels/by-query` | `labels_executions_by_query` | Set labels on executions matching a filter |
| POST | `/api/ws/{workspace}/workflows/executions/latest` | `latest_executions` | Get the latest executions of flows |
| GET | `/api/ws/{workspace}/workflows/executions/namespaces` | `list_execution_namespaces` | List execution namespaces |
| GET | `/api/ws/{workspace}/workflows/executions/namespaces/{namespace}/flows` | `list_execution_namespace_flows` | List execution namespace flows |
| GET | `/api/ws/{workspace}/workflows/executions/namespaces/{namespace}/flows/{flowId}/average-duration` | `execution_average_duration` | Get a flow's average execution duration |
| POST | `/api/ws/{workspace}/workflows/executions/pause/by-ids` | `pause_executions_by_ids` | Pause executions by IDs |
| POST | `/api/ws/{workspace}/workflows/executions/pause/by-query` | `pause_executions_by_query` | Pause executions matching a filter |
| POST | `/api/ws/{workspace}/workflows/executions/replay/by-ids` | `replay_executions_by_ids` | Replay executions by IDs |
| POST | `/api/ws/{workspace}/workflows/executions/replay/by-query` | `replay_executions_by_query` | Replay executions matching a filter |
| POST | `/api/ws/{workspace}/workflows/executions/restart/by-ids` | `restart_executions_by_ids` | Restart executions by IDs |
| POST | `/api/ws/{workspace}/workflows/executions/restart/by-query` | `restart_executions_by_query` | Restart executions matching a filter |
| POST | `/api/ws/{workspace}/workflows/executions/resume/by-ids` | `resume_executions_by_ids` | Resume executions by IDs |
| POST | `/api/ws/{workspace}/workflows/executions/resume/by-query` | `resume_executions_by_query` | Resume executions matching a filter |
| POST | `/api/ws/{workspace}/workflows/executions/unqueue/by-ids` | `unqueue_executions_by_ids` | Unqueue executions by IDs |
| POST | `/api/ws/{workspace}/workflows/executions/unqueue/by-query` | `unqueue_executions_by_query` | Unqueue executions matching a filter |
| GET | `/api/ws/{workspace}/workflows/executions/{id}` | `get_execution` | Get execution |
| DELETE | `/api/ws/{workspace}/workflows/executions/{id}` | `delete_execution` | Delete execution |
| POST | `/api/ws/{workspace}/workflows/executions/{id}/eval` | `eval_execution_expression` | Evaluate an expression against an execution |
| GET | `/api/ws/{workspace}/workflows/executions/{id}/file` | `download_execution_file` | Download execution file |
| GET | `/api/ws/{workspace}/workflows/executions/{id}/file/metas` | `execution_file_metas` | Get an execution file's metadata |
| GET | `/api/ws/{workspace}/workflows/executions/{id}/file/preview` | `preview_execution_file` | Preview execution file |
| GET | `/api/ws/{workspace}/workflows/executions/{id}/follow` | `follow_execution` | Stream an execution's updates |
| POST | `/api/ws/{workspace}/workflows/executions/{id}/force-run` | `force_run_execution` | Force run execution |
| GET | `/api/ws/{workspace}/workflows/executions/{id}/graph` | `get_execution_graph` | Get execution graph |
| POST | `/api/ws/{workspace}/workflows/executions/{id}/kill` | `kill_execution` | Kill execution |
| POST | `/api/ws/{workspace}/workflows/executions/{id}/labels` | `set_execution_labels` | Set execution labels |
| GET | `/api/ws/{workspace}/workflows/executions/{id}/logs` | `get_execution_logs` | Get execution logs |
| DELETE | `/api/ws/{workspace}/workflows/executions/{id}/logs` | `delete_execution_logs` | Delete execution logs |
| GET | `/api/ws/{workspace}/workflows/executions/{id}/logs/download` | `download_execution_logs` | Download execution logs |
| GET | `/api/ws/{workspace}/workflows/executions/{id}/logs/follow` | `follow_execution_logs` | Stream an execution's logs |
| POST | `/api/ws/{workspace}/workflows/executions/{id}/pause` | `pause_execution` | Pause execution |
| POST | `/api/ws/{workspace}/workflows/executions/{id}/replay` | `replay_execution` | Replay execution |
| POST | `/api/ws/{workspace}/workflows/executions/{id}/restart` | `restart_execution` | Restart execution |
| POST | `/api/ws/{workspace}/workflows/executions/{id}/resume` | `resume_execution` | Resume execution |
| POST | `/api/ws/{workspace}/workflows/executions/{id}/resume/validate` | `validate_resume_inputs` | Validate resume inputs |
| POST | `/api/ws/{workspace}/workflows/executions/{id}/status` | `set_execution_status` | Change an execution's status |
| POST | `/api/ws/{workspace}/workflows/executions/{id}/task-runs/{task_run_id}/eval` | `eval_task_run_expression` | Evaluate an expression against a task run |
| POST | `/api/ws/{workspace}/workflows/executions/{id}/task-runs/{task_run_id}/state` | `set_task_run_state` | Set a task run's state |
| POST | `/api/ws/{workspace}/workflows/executions/{id}/unqueue` | `unqueue_execution` | Unqueue execution |
| GET | `/api/ws/{workspace}/workflows/flows` | `list_flows` | List flows |
| POST | `/api/ws/{workspace}/workflows/flows` | `create_flow` | Create flow |
| POST | `/api/ws/{workspace}/workflows/flows/delete/by-ids` | `delete_flows_by_ids` | Delete flows by IDs |
| POST | `/api/ws/{workspace}/workflows/flows/delete/by-query` | `delete_flows_by_query` | Delete flows matching a filter |
| POST | `/api/ws/{workspace}/workflows/flows/disable/by-ids` | `disable_flows_by_ids` | Disable flows by IDs |
| POST | `/api/ws/{workspace}/workflows/flows/disable/by-query` | `disable_flows_by_query` | Disable flows matching a filter |
| POST | `/api/ws/{workspace}/workflows/flows/enable/by-ids` | `enable_flows_by_ids` | Enable flows by IDs |
| POST | `/api/ws/{workspace}/workflows/flows/enable/by-query` | `enable_flows_by_query` | Enable flows matching a filter |
| POST | `/api/ws/{workspace}/workflows/flows/export/by-ids` | `export_flows_by_ids` | Export flows by IDs |
| GET | `/api/ws/{workspace}/workflows/flows/export/by-query` | `export_flows_by_query` | Export flows matching a filter |
| POST | `/api/ws/{workspace}/workflows/flows/graph` | `graph_unsaved_flow` | Get the graph of an unsaved flow |
| POST | `/api/ws/{workspace}/workflows/flows/import` | `import_flows` | Import flows |
| GET | `/api/ws/{workspace}/workflows/flows/source` | `search_flow_sources` | Search flow sources |
| POST | `/api/ws/{workspace}/workflows/flows/source/replace` | `apply_flow_source_replace` | Replace text across flow sources |
| POST | `/api/ws/{workspace}/workflows/flows/source/replace/line` | `apply_flow_source_replace_line` | Replace one match in a flow source |
| POST | `/api/ws/{workspace}/workflows/flows/source/replace/preview` | `preview_flow_source_replace` | Preview a flow source replace |
| POST | `/api/ws/{workspace}/workflows/flows/validate` | `validate_unsaved_flow` | Validate an unsaved flow |
| POST | `/api/ws/{workspace}/workflows/flows/validate/task` | `validate_flow_task` | Validate a flow task |
| POST | `/api/ws/{workspace}/workflows/flows/validate/trigger` | `validate_flow_trigger` | Validate a flow trigger |
| GET | `/api/ws/{workspace}/workflows/flows/{id}` | `get_flow` | Get flow |
| PUT | `/api/ws/{workspace}/workflows/flows/{id}` | `update_flow` | Update flow |
| DELETE | `/api/ws/{workspace}/workflows/flows/{id}` | `delete_flow` | Delete flow |
| POST | `/api/ws/{workspace}/workflows/flows/{id}/executions` | `start_flow_execution` | Start a flow execution |
| POST | `/api/ws/{workspace}/workflows/flows/{id}/executions/validate` | `validate_execution_inputs` | Validate an execution's inputs |
| GET | `/api/ws/{workspace}/workflows/flows/{id}/graph` | `get_flow_graph` | Get flow graph |
| DELETE | `/api/ws/{workspace}/workflows/flows/{id}/permanent` | `purge_flow` | Permanently delete a flow |
| POST | `/api/ws/{workspace}/workflows/flows/{id}/publish` | `publish_flow` | Publish flow |
| POST | `/api/ws/{workspace}/workflows/flows/{id}/restore` | `restore_flow` | Restore flow |
| DELETE | `/api/ws/{workspace}/workflows/flows/{id}/revisions` | `delete_flow_revisions` | Delete flow revisions |
| GET | `/api/ws/{workspace}/workflows/flows/{id}/triggers` | `list_flow_triggers` | List flow triggers |
| POST | `/api/ws/{workspace}/workflows/flows/{id}/triggers/{trigger_id}/backfill` | `create_trigger_backfill` | Start a trigger backfill |
| DELETE | `/api/ws/{workspace}/workflows/flows/{id}/triggers/{trigger_id}/backfill` | `delete_trigger_backfill` | Delete a trigger backfill |
| PUT | `/api/ws/{workspace}/workflows/flows/{id}/triggers/{trigger_id}/backfill/paused` | `set_trigger_backfill_paused` | Pause or resume a trigger backfill |
| PUT | `/api/ws/{workspace}/workflows/flows/{id}/triggers/{trigger_id}/disabled` | `set_trigger_disabled` | Enable or disable a trigger |
| POST | `/api/ws/{workspace}/workflows/flows/{id}/validate` | `validate_flow` | Validate flow |
| GET | `/api/ws/{workspace}/workflows/flows/{id}/versions` | `list_flow_versions` | List flow versions |
| GET | `/api/ws/{workspace}/workflows/flows/{id}/versions/{version}` | `get_flow_version` | Get flow version |
| GET | `/api/ws/{workspace}/workflows/metrics/aggregates/{namespace}/{flow}/{metric}` | `aggregate_flow_metric` | Aggregate flow metric |
| GET | `/api/ws/{workspace}/workflows/metrics/aggregates/{namespace}/{flow}/{task_id}/{metric}` | `aggregate_task_metric` | Aggregate task metric |
| GET | `/api/ws/{workspace}/workflows/metrics/executions/{execution}` | `list_execution_metrics` | List execution metrics |
| GET | `/api/ws/{workspace}/workflows/metrics/names/{namespace}/{flow}` | `list_flow_metric_names` | List flow metric names |
| GET | `/api/ws/{workspace}/workflows/metrics/names/{namespace}/{flow}/{task_id}` | `list_task_metric_names` | List task metric names |
| GET | `/api/ws/{workspace}/workflows/metrics/tasks/{namespace}/{flow}` | `list_tasks_with_metrics` | List tasks with metrics |
| GET | `/api/ws/{workspace}/workflows/namespaces` | `list_namespaces` | List namespaces |
| GET | `/api/ws/{workspace}/workflows/namespaces/{namespace}` | `get_namespace` | Get namespace |
| GET | `/api/ws/{workspace}/workflows/namespaces/{namespace}/dependencies` | `namespace_dependencies` | Get a namespace's flow dependencies |
| GET | `/api/ws/{workspace}/workflows/namespaces/{namespace}/files` | `download_namespace_file` | Download namespace file |
| POST | `/api/ws/{workspace}/workflows/namespaces/{namespace}/files` | `upload_namespace_file` | Upload namespace file |
| PUT | `/api/ws/{workspace}/workflows/namespaces/{namespace}/files` | `move_namespace_file` | Move namespace file |
| DELETE | `/api/ws/{workspace}/workflows/namespaces/{namespace}/files` | `delete_namespace_file` | Delete namespace file |
| GET | `/api/ws/{workspace}/workflows/namespaces/{namespace}/files/directory` | `list_namespace_directory` | List namespace directory |
| POST | `/api/ws/{workspace}/workflows/namespaces/{namespace}/files/directory` | `create_namespace_directory` | Create namespace directory |
| GET | `/api/ws/{workspace}/workflows/namespaces/{namespace}/files/export` | `export_namespace_files` | Export namespace files |
| GET | `/api/ws/{workspace}/workflows/namespaces/{namespace}/files/revisions` | `namespace_file_revisions` | List a namespace file's revisions |
| GET | `/api/ws/{workspace}/workflows/namespaces/{namespace}/files/search` | `search_namespace_files` | Search namespace files |
| GET | `/api/ws/{workspace}/workflows/namespaces/{namespace}/files/stats` | `namespace_file_stats` | Get a namespace file's stats |
| GET | `/api/ws/{workspace}/workflows/namespaces/{namespace}/kv` | `list_kv` | List a namespace's key-value entries |
| DELETE | `/api/ws/{workspace}/workflows/namespaces/{namespace}/kv` | `delete_kv_values` | Delete several key-value entries |
| GET | `/api/ws/{workspace}/workflows/namespaces/{namespace}/kv/inheritance` | `list_inherited_kv` | List key-value entries inherited from parent namespaces |
| PUT | `/api/ws/{workspace}/workflows/namespaces/{namespace}/kv/inheritance` | `put_kv_inheritance_key` | Set the inheritance key-value entry |
| DELETE | `/api/ws/{workspace}/workflows/namespaces/{namespace}/kv/inheritance` | `delete_kv_inheritance_key` | Delete the inheritance key-value entry |
| GET | `/api/ws/{workspace}/workflows/namespaces/{namespace}/kv/{key}` | `get_kv_value` | Get a key-value entry |
| PUT | `/api/ws/{workspace}/workflows/namespaces/{namespace}/kv/{key}` | `put_kv_value` | Set a key-value entry |
| DELETE | `/api/ws/{workspace}/workflows/namespaces/{namespace}/kv/{key}` | `delete_kv_value` | Delete a key-value entry |
| GET | `/api/ws/{workspace}/workflows/namespaces/{namespace}/kv/{key}/revisions` | `kv_revisions` | List a key-value entry's revisions |
| GET | `/api/ws/{workspace}/workflows/schema` | `get_flow_schema` | Get the flow JSON schema |
| GET | `/api/ws/{workspace}/workflows/triggers` | `list_triggers` | List triggers |
| POST | `/api/ws/{workspace}/workflows/triggers/backfill/delete` | `delete_triggers_backfill` | Delete backfills of several triggers |
| PUT | `/api/ws/{workspace}/workflows/triggers/backfill/paused` | `set_triggers_backfill_paused` | Pause or resume backfills of several triggers |
| PUT | `/api/ws/{workspace}/workflows/triggers/disabled` | `set_triggers_disabled` | Enable or disable several triggers |

## GET `/api/ws/{workspace}/workflows/executions`

Operation id: `list_executions`. Auth: Session cookie. Forbidden (403): Missing workflow:read permission, or the workflows module is disabled for this workspace.

List executions

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `flow_id` | query | string (uuid) | no | Only executions started from this draft. A trashed draft still matches: `FlowRepo`'s delete is soft, so the column keeps pointing at it. |
| `namespace` | query | string | no | Exactly this namespace. Cannot be combined with `namespace_prefix` (400). |
| `namespace_prefix` | query | string | no | This namespace and every namespace beneath it, dot-anchored: `a.b` matches `a.b` and `a.b.c`, never `a.bc`. A `_` or `%` is a literal character, not a wildcard. Cannot be combined with `namespace` (400). |
| `flow_key` | query | string | no | The YAML's own `id` — the only filter that still finds an execution whose `flow_id` was `NULL`ed by a real `DELETE`. |
| `state` | query | string | no | One or more states, **comma-separated** (`RUNNING,FAILED`): a run list shows failures beside what is in flight. |
| `since` | query | string (date-time) | no | Window over the execution's `created_at`, **inclusive**. |
| `until` | query | string (date-time) | no | Window over the execution's `created_at`, **exclusive**, so consecutive windows tile without double-counting the row on the boundary. |
| `root_only` | query | boolean | no | `true`: hide child executions — a loop iteration (`loop_index` set) and a subflow or flow-trigger child (`trigger_execution_id` set). A `CREATE_NEW_EXECUTION` retry is NOT hidden: it carries `parent_execution_id` without a `loop_index`, and... |
| `parent` | query | string (uuid) | no | Only the direct children of this execution: the rows whose `parent_execution_id` or `trigger_execution_id` is this id. An id from another workspace answers an empty page, never an error. Cannot be combined with `root_only=true` (400). |
| `limit` | query | integer (int64) | no | How many rows to return. Default 50, maximum 200; a larger value is clamped rather than refused, and the clamped value comes back in the response's own `limit`. |
| `offset` | query | integer (int64) | no | How many rows to skip. Negative is clamped to zero. |

**Response 200 (application/json)**: `ExecutionPageDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `rows` | ExecutionListItemDto[] | yes |  |
| `total` | integer (int64) | yes | Every execution matching the filter, not just this page's. Counted by a second statement carrying the same predicates, workspace one included. |
| `limit` | integer (int64) | yes | The page size actually used, after the clamp. |
| `offset` | integer (int64) | yes | The offset actually used, after the clamp. |
| `worker_enabled` | boolean | yes | Whether this deployment runs the workflow worker (`workflow.worker_enabled`, `EGRET_WORKFLOW__WORKER_ENABLED`; off by default). **False: an execution is created and stays `RUNNING`, and nothing runs it until an administrator turns the... |

| Status | Meaning |
|---|---|
| 200 | One page of the workspace's executions, newest first, with the total behind it |
| 400 | The query string does not decode — a malformed `flow_id`/`parent`/`since`/`until`, a `root_only` that is not `true`/`false`, a non-numeric `limit`/`offset`, or a **repeated** key (`?state=A&state=B` answers `duplicate field state`; several... |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission, or the workflows module is disabled for this workspace |
| 404 | No such workspace |
| 500 | Internal error |

## DELETE `/api/ws/{workspace}/workflows/executions/by-ids`

Operation id: `delete_executions_by_ids`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Delete executions by IDs

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `deleteStorage` | query | boolean | no | Default true: also delete the stored files of the execution, its loop iterations and its retries. |
| `deleteLogs` | query | boolean | no | Default true. `false` is refused (400 `delete_logs_required`): an execution's logs always go with it. |
| `deleteMetrics` | query | boolean | no | Accepted for Kestra compatibility; egret keeps no metrics. |

**Request body (application/json)**: `BulkIds`

| Field | Type | Required | Description |
|---|---|---|---|
| `ids` | string (uuid)[] | yes | At most 1000 execution ids. |

**Response 200 (application/json)**: `BulkResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `count` | integer | yes |  |

| Status | Meaning |
|---|---|
| 200 | Every listed execution was deleted, each as the single route does (its family, logs and, with `deleteStorage`, files). |
| 400 | Nothing was deleted: `delete_logs_required` (`deleteLogs=false`), `too_many` (more than 1000 ids) or an `invalids` list naming every id that is missing, not yours to manage, not terminated, not a root or has dependents. |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 500 | Internal error |

## DELETE `/api/ws/{workspace}/workflows/executions/by-query`

Operation id: `delete_executions_by_query`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Delete executions matching a filter

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `flow_id` | query | string (uuid) | no |  |
| `namespace` | query | string | no |  |
| `namespace_prefix` | query | string | no |  |
| `flow_key` | query | string | no |  |
| `state` | query | string | no | Comma-separated states, as on the list. |
| `since` | query | string (date-time) | no |  |
| `until` | query | string (date-time) | no |  |
| `root_only` | query | boolean | no |  |
| `parent` | query | string (uuid) | no |  |
| `deleteStorage` | query | boolean | no | Default true: also delete the stored files of the execution, its loop iterations and its retries. |
| `deleteLogs` | query | boolean | no | Default true. `false` is refused (400 `delete_logs_required`): an execution's logs always go with it. |
| `deleteMetrics` | query | boolean | no | Accepted for Kestra compatibility; egret keeps no metrics. |

**Response 200 (application/json)**: `BulkResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `count` | integer | yes |  |

| Status | Meaning |
|---|---|
| 200 | Every matched execution was deleted. |
| 400 | Nothing was deleted: `delete_logs_required`, `too_many` (the filter matches more than 1000) or an `invalids` list. |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/executions/change-status/by-ids`

Operation id: `change_status_executions_by_ids`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Change the status of executions by IDs

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |

**Request body (application/json)**: `BulkStatusByIds`

| Field | Type | Required | Description |
|---|---|---|---|
| `ids` | string (uuid)[] | yes | At most 1000 execution ids. |
| `state` | StateChangeTarget | yes | The state every listed execution takes, as the single route's body. |

**Response 200 (application/json)**: `BulkResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `count` | integer | yes |  |

| Status | Meaning |
|---|---|
| 200 | Every listed execution took the status. |
| 400 | Nothing was changed: `too_many` (more than 1000 ids) or an `invalids` list naming every id that is missing, not yours to manage, a loop iteration, not ended (or KILLED), still running its afterExecution tasks, or already in that state. |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/executions/change-status/by-query`

Operation id: `change_status_executions_by_query`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Change the status of executions matching a filter

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `flow_id` | query | string (uuid) | no |  |
| `namespace` | query | string | no |  |
| `namespace_prefix` | query | string | no |  |
| `flow_key` | query | string | no |  |
| `state` | query | string | no | Comma-separated states, as on the list. |
| `since` | query | string (date-time) | no |  |
| `until` | query | string (date-time) | no |  |
| `root_only` | query | boolean | no |  |
| `parent` | query | string (uuid) | no |  |

**Request body (application/json)**: `StateChangeBody`

| Field | Type | Required | Description |
|---|---|---|---|
| `state` | StateChangeTarget | yes | The state to set: `SUCCESS`, `WARNING`, `FAILED` or `CANCELLED`. |

**Response 200 (application/json)**: `BulkResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `count` | integer | yes |  |

| Status | Meaning |
|---|---|
| 200 | Every matched execution took the status. |
| 400 | Nothing was changed: `too_many` (the filter matches more than 1000) or an `invalids` list. |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 500 | Internal error |

## GET `/api/ws/{workspace}/workflows/executions/export.csv`

Operation id: `export_executions_csv`. Auth: Session cookie. Forbidden (403): Missing workflow:read permission, or the workflows module is disabled for this workspace.

Export executions as CSV

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `flow_id` | query | string (uuid) | no |  |
| `namespace` | query | string | no |  |
| `namespace_prefix` | query | string | no |  |
| `flow_key` | query | string | no |  |
| `state` | query | string | no | Comma-separated states, as on the list. |
| `since` | query | string (date-time) | no |  |
| `until` | query | string (date-time) | no |  |
| `root_only` | query | boolean | no |  |
| `parent` | query | string (uuid) | no |  |

**Response 200 (text/csv)**: `string`

| Status | Meaning |
|---|---|
| 200 | Every matching execution, newest first, as a streamed CSV (header row first): id, namespace, flow_id (the flow key), state, created_at, started_at, ended_at |
| 400 | The query string does not decode, or `root_only=true` and `parent` (or `namespace` and `namespace_prefix`) were both sent |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission, or the workflows module is disabled for this workspace |
| 404 | No such workspace |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/executions/force-run/by-ids`

Operation id: `force_run_executions_by_ids`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Force run executions by IDs

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |

**Request body (application/json)**: `BulkIds`

| Field | Type | Required | Description |
|---|---|---|---|
| `ids` | string (uuid)[] | yes | At most 1000 execution ids. |

**Response 200 (application/json)**: `BulkResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `count` | integer | yes |  |

| Status | Meaning |
|---|---|
| 200 | Every listed execution started now, bypassing the flow's limit. |
| 400 | Nothing was started: `too_many` (more than 1000 ids), or an `invalids` list naming every id that is missing, not yours to manage, or not `QUEUED`. |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/executions/force-run/by-query`

Operation id: `force_run_executions_by_query`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Force run executions matching a filter

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `flow_id` | query | string (uuid) | no |  |
| `namespace` | query | string | no |  |
| `namespace_prefix` | query | string | no |  |
| `flow_key` | query | string | no |  |
| `state` | query | string | no | Comma-separated states, as on the list. |
| `since` | query | string (date-time) | no |  |
| `until` | query | string (date-time) | no |  |
| `root_only` | query | boolean | no |  |
| `parent` | query | string (uuid) | no |  |

**Response 200 (application/json)**: `BulkResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `count` | integer | yes |  |

| Status | Meaning |
|---|---|
| 200 | Every matched execution started now, bypassing the flow's limit. |
| 400 | Nothing was started: `too_many` (the filter matches more than 1000) or an `invalids` list. |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 500 | Internal error |

## DELETE `/api/ws/{workspace}/workflows/executions/kill/by-ids`

Operation id: `kill_executions_by_ids`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission.

Kill executions by IDs

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |

**Request body (application/json)**: `BulkKillByIds`

| Field | Type | Required | Description |
|---|---|---|---|
| `ids` | string (uuid)[] | yes | At most 1000 execution ids. |
| `cascade` | boolean, nullable | no | As the single route's `cascade` (default `true`). |

**Response 200 (application/json)**: `BulkResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `count` | integer | yes |  |

| Status | Meaning |
|---|---|
| 200 | Every listed execution was killed (as the single route: `KILLING` while a worker still has to stop a task, else `KILLED`). |
| 400 | Nothing was killed: `too_many` (more than 1000 ids) or an `invalids` list naming every id that is missing, not yours to manage, or already ended (with `cascade=false`; by default an ended execution is accepted and its live descendants are... |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission |
| 500 | Internal error |

## DELETE `/api/ws/{workspace}/workflows/executions/kill/by-query`

Operation id: `kill_executions_by_query`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission.

Kill executions matching a filter

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `flow_id` | query | string (uuid) | no |  |
| `namespace` | query | string | no |  |
| `namespace_prefix` | query | string | no |  |
| `flow_key` | query | string | no |  |
| `state` | query | string | no | Comma-separated states, as on the list. |
| `since` | query | string (date-time) | no |  |
| `until` | query | string (date-time) | no |  |
| `root_only` | query | boolean | no |  |
| `parent` | query | string (uuid) | no |  |
| `cascade` | query | boolean | no | Also kill the execution's child executions -- its `Loop` iterations and its `Subflow` children, recursively (default `true`). A replay of it, or an execution a Flow trigger fired on it, is not a child. With `false`, the children run on, and... |

**Response 200 (application/json)**: `BulkResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `count` | integer | yes |  |

| Status | Meaning |
|---|---|
| 200 | Every matched execution was killed. |
| 400 | Nothing was killed: `too_many` (the filter matches more than 1000) or an `invalids` list. |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/executions/labels/by-ids`

Operation id: `labels_executions_by_ids`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Set labels on executions by IDs

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |

**Request body (application/json)**: `BulkLabelsByIds`

| Field | Type | Required | Description |
|---|---|---|---|
| `ids` | string (uuid)[] | yes | At most 1000 execution ids. |
| `labels` | LabelDto[] | yes | The whole list each execution shows afterwards (as the single route). |

**Response 200 (application/json)**: `BulkResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `count` | integer | yes |  |

| Status | Meaning |
|---|---|
| 200 | Every listed execution's labels were replaced. |
| 400 | Nothing was changed: `too_many` (more than 1000 ids) or an `invalids` list naming every id that is missing, not yours to manage, not ended, or whose labels break the rules. |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/executions/labels/by-query`

Operation id: `labels_executions_by_query`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Set labels on executions matching a filter

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `flow_id` | query | string (uuid) | no |  |
| `namespace` | query | string | no |  |
| `namespace_prefix` | query | string | no |  |
| `flow_key` | query | string | no |  |
| `state` | query | string | no | Comma-separated states, as on the list. |
| `since` | query | string (date-time) | no |  |
| `until` | query | string (date-time) | no |  |
| `root_only` | query | boolean | no |  |
| `parent` | query | string (uuid) | no |  |

**Request body (application/json)**: array of `LabelDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `key` | string | yes |  |
| `value` | string | yes |  |

**Response 200 (application/json)**: `BulkResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `count` | integer | yes |  |

| Status | Meaning |
|---|---|
| 200 | Every matched execution's labels were replaced. |
| 400 | Nothing was changed: `too_many` (the filter matches more than 1000) or an `invalids` list. |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/executions/latest`

Operation id: `latest_executions`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:read permission, or the workflows module is disabled for this workspace.

Get the latest executions of flows

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |

**Request body (application/json)**: array of `FlowFilterDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `namespace` | string | yes |  |
| `id` | string | yes | The flow's id (its flow key). |

**Response 200 (application/json)**: array of `LastExecutionDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `state` | string | yes |  |
| `created_at` | string (date-time) | yes |  |

| Status | Meaning |
|---|---|
| 200 | The newest execution of each requested flow that has any; flows with none are omitted |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission, or the workflows module is disabled for this workspace |
| 404 | No such workspace |
| 500 | Internal error |

## GET `/api/ws/{workspace}/workflows/executions/namespaces`

Operation id: `list_execution_namespaces`. Auth: Session cookie. Forbidden (403): Missing workflow:read permission, or the workflows module is disabled for this workspace.

List execution namespaces

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |

**Response 200 (application/json)**: array of `string`

| Status | Meaning |
|---|---|
| 200 | The distinct namespaces this workspace has executions in, sorted |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission, or the workflows module is disabled for this workspace |
| 404 | No such workspace |
| 500 | Internal error |

## GET `/api/ws/{workspace}/workflows/executions/namespaces/{namespace}/flows`

Operation id: `list_execution_namespace_flows`. Auth: Session cookie. Forbidden (403): Missing workflow:read permission, or the workflows module is disabled for this workspace.

List execution namespace flows

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `namespace` | path | string | yes | Exact namespace |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: array of `string`

| Status | Meaning |
|---|---|
| 200 | The distinct flow ids (flow keys) with executions in this namespace, sorted; empty for an unknown namespace |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission, or the workflows module is disabled for this workspace |
| 404 | No such workspace |
| 500 | Internal error |

## GET `/api/ws/{workspace}/workflows/executions/namespaces/{namespace}/flows/{flowId}/average-duration`

Operation id: `execution_average_duration`. Auth: Session cookie. Forbidden (403): Missing workflow:read permission, or the workflows module is disabled for this workspace.

Get a flow's average execution duration

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `namespace` | path | string | yes | Exact namespace |
| `flowId` | path | string | yes | The flow's id (its flow key, the YAML's `id`) |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `AvgDurationDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `avgDurationMs` | integer (int64), nullable | no | Mean of `ended_at - started_at` over the flow's terminated executions, in milliseconds; `null` when none has terminated. |
| `count` | integer (int64) | yes | How many executions the mean is over. |

| Status | Meaning |
|---|---|
| 200 | The average duration of the flow's terminated executions; `avgDurationMs` is null with `count` 0 when there are none (or no such flow) |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission, or the workflows module is disabled for this workspace |
| 404 | No such workspace |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/executions/pause/by-ids`

Operation id: `pause_executions_by_ids`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Pause executions by IDs

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |

**Request body (application/json)**: `BulkIds`

| Field | Type | Required | Description |
|---|---|---|---|
| `ids` | string (uuid)[] | yes | At most 1000 execution ids. |

**Response 200 (application/json)**: `BulkResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `count` | integer | yes |  |

| Status | Meaning |
|---|---|
| 200 | Every listed execution is `PAUSED`. |
| 400 | Nothing was paused: `too_many` (more than 1000 ids) or an `invalids` list naming every id that is missing, not yours to manage, a loop iteration, not `RUNNING`/`RESTARTED`, or already has a `Pause`/`LoopUntil` waiting. |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/executions/pause/by-query`

Operation id: `pause_executions_by_query`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Pause executions matching a filter

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `flow_id` | query | string (uuid) | no |  |
| `namespace` | query | string | no |  |
| `namespace_prefix` | query | string | no |  |
| `flow_key` | query | string | no |  |
| `state` | query | string | no | Comma-separated states, as on the list. |
| `since` | query | string (date-time) | no |  |
| `until` | query | string (date-time) | no |  |
| `root_only` | query | boolean | no |  |
| `parent` | query | string (uuid) | no |  |

**Response 200 (application/json)**: `BulkResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `count` | integer | yes |  |

| Status | Meaning |
|---|---|
| 200 | Every matched execution is `PAUSED`. |
| 400 | Nothing was paused: `too_many` (the filter matches more than 1000) or an `invalids` list. |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/executions/replay/by-ids`

Operation id: `replay_executions_by_ids`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Replay executions by IDs

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `source` | query | string | no | `frozen` (the default), `current` or `version:N`. |
| `revision` | query | string | no | Kestra's spelling of `version:N`: an integer N ≥ 1. Not with `source`. |
| `latestRevision` | query | boolean | no | Kestra's `latestRevision`: `true` is `source=current`. Not with `source` or `revision`. |

**Request body (application/json)**: `BulkIds`

| Field | Type | Required | Description |
|---|---|---|---|
| `ids` | string (uuid)[] | yes | At most 1000 execution ids. |

**Response 200 (application/json)**: `BulkResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `count` | integer | yes |  |

| Status | Meaning |
|---|---|
| 200 | Every listed execution was replayed from the start into a NEW execution, with its own inputs (the default replay of the single route; no `taskRunId`). |
| 400 | Nothing was replayed: `too_many` (more than 1000 ids), an invalid `source`/`revision`/`latestRevision`, or an `invalids` list naming every id that is missing, not yours to manage, a loop iteration, not finished, or that the chosen source... |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/executions/replay/by-query`

Operation id: `replay_executions_by_query`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Replay executions matching a filter

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `flow_id` | query | string (uuid) | no |  |
| `namespace` | query | string | no |  |
| `namespace_prefix` | query | string | no |  |
| `flow_key` | query | string | no |  |
| `state` | query | string | no | Comma-separated states, as on the list. |
| `since` | query | string (date-time) | no |  |
| `until` | query | string (date-time) | no |  |
| `root_only` | query | boolean | no |  |
| `parent` | query | string (uuid) | no |  |
| `source` | query | string | no | `frozen` (the default), `current` or `version:N`. |
| `revision` | query | string | no | Kestra's spelling of `version:N`: an integer N ≥ 1. Not with `source`. |
| `latestRevision` | query | boolean | no | Kestra's `latestRevision`: `true` is `source=current`. Not with `source` or `revision`. |

**Response 200 (application/json)**: `BulkResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `count` | integer | yes |  |

| Status | Meaning |
|---|---|
| 200 | Every matched execution was replayed into a new execution. |
| 400 | Nothing was replayed: `too_many` (the filter matches more than 1000), an invalid source, or an `invalids` list. |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/executions/restart/by-ids`

Operation id: `restart_executions_by_ids`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Restart executions by IDs

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `source` | query | string | no | `frozen` (the default), `current` or `version:N`. |
| `revision` | query | string | no | Kestra's spelling of `version:N`: an integer N ≥ 1. Not with `source`. |
| `latestRevision` | query | boolean | no | Kestra's `latestRevision`: `true` is `source=current`. Not with `source` or `revision`. |

**Request body (application/json)**: `BulkIds`

| Field | Type | Required | Description |
|---|---|---|---|
| `ids` | string (uuid)[] | yes | At most 1000 execution ids. |

**Response 200 (application/json)**: `BulkResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `count` | integer | yes |  |

| Status | Meaning |
|---|---|
| 200 | Every listed execution was restarted, as the single route does (in place on its frozen source by default, else into a new execution of the chosen source). |
| 400 | Nothing was restarted: `too_many` (more than 1000 ids), an invalid `source`/`revision`/`latestRevision`, or an `invalids` list naming every id that is missing, not yours to manage, a loop iteration, not `FAILED`/`PAUSED`, with nothing to... |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/executions/restart/by-query`

Operation id: `restart_executions_by_query`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Restart executions matching a filter

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `flow_id` | query | string (uuid) | no |  |
| `namespace` | query | string | no |  |
| `namespace_prefix` | query | string | no |  |
| `flow_key` | query | string | no |  |
| `state` | query | string | no | Comma-separated states, as on the list. |
| `since` | query | string (date-time) | no |  |
| `until` | query | string (date-time) | no |  |
| `root_only` | query | boolean | no |  |
| `parent` | query | string (uuid) | no |  |
| `source` | query | string | no | `frozen` (the default), `current` or `version:N`. |
| `revision` | query | string | no | Kestra's spelling of `version:N`: an integer N ≥ 1. Not with `source`. |
| `latestRevision` | query | boolean | no | Kestra's `latestRevision`: `true` is `source=current`. Not with `source` or `revision`. |

**Response 200 (application/json)**: `BulkResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `count` | integer | yes |  |

| Status | Meaning |
|---|---|
| 200 | Every matched execution was restarted. |
| 400 | Nothing was restarted: `too_many` (the filter matches more than 1000), an invalid source, or an `invalids` list. |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/executions/resume/by-ids`

Operation id: `resume_executions_by_ids`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Resume executions by IDs

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |

**Request body (application/json)**: `BulkResumeByIds`

| Field | Type | Required | Description |
|---|---|---|---|
| `ids` | string (uuid)[] | yes | At most 1000 execution ids. |
| `inputs` | object, nullable | no | The `onResume` inputs, a JSON object, given to EVERY resumed execution (Kestra's semantic) and checked against each one's own waiting `Pause`. Omit for none. FILE inputs cannot be sent here. |

**Response 200 (application/json)**: `BulkResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `count` | integer | yes |  |

| Status | Meaning |
|---|---|
| 200 | Every listed execution was resumed. |
| 400 | Nothing was resumed: `too_many` (more than 1000 ids), `inputs` that is not a JSON object, or an `invalids` list naming every id that is missing, not yours to manage, not `PAUSED`, waiting only on a `LoopUntil`, or whose waiting Pause... |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/executions/resume/by-query`

Operation id: `resume_executions_by_query`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Resume executions matching a filter

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `flow_id` | query | string (uuid) | no |  |
| `namespace` | query | string | no |  |
| `namespace_prefix` | query | string | no |  |
| `flow_key` | query | string | no |  |
| `state` | query | string | no | Comma-separated states, as on the list. |
| `since` | query | string (date-time) | no |  |
| `until` | query | string (date-time) | no |  |
| `root_only` | query | boolean | no |  |
| `parent` | query | string (uuid) | no |  |

**Request body (application/json)**: `StartExecutionRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `inputs` | object | no | The flow's `inputs:`, as a JSON **object**. |

**Response 200 (application/json)**: `BulkResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `count` | integer | yes |  |

| Status | Meaning |
|---|---|
| 200 | Every matched execution was resumed. |
| 400 | Nothing was resumed: `too_many` (the filter matches more than 1000) or an `invalids` list. |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/executions/unqueue/by-ids`

Operation id: `unqueue_executions_by_ids`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission.

Unqueue executions by IDs

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `state` | query | string | no | The terminal state the queued execution(s) move to, as an execution state wire value (`CANCELLED`, `FAILED`, `KILLED`, `SUCCESS`, ...). Default `CANCELLED`. A non-terminal state is 400 `unqueue_state_not_terminal`. |

**Request body (application/json)**: `BulkIds`

| Field | Type | Required | Description |
|---|---|---|---|
| `ids` | string (uuid)[] | yes | At most 1000 execution ids. |

**Response 200 (application/json)**: `BulkResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `count` | integer | yes |  |

| Status | Meaning |
|---|---|
| 200 | Every listed execution left the queue for the target terminal state. |
| 400 | Nothing was unqueued: `unqueue_state_not_terminal`, `too_many` (more than 1000 ids), or an `invalids` list naming every id that is missing, not yours to manage, or not `QUEUED`. |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/executions/unqueue/by-query`

Operation id: `unqueue_executions_by_query`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission.

Unqueue executions matching a filter

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `flow_id` | query | string (uuid) | no |  |
| `namespace` | query | string | no |  |
| `namespace_prefix` | query | string | no |  |
| `flow_key` | query | string | no |  |
| `state` | query | string | no | Comma-separated states, as on the list. |
| `since` | query | string (date-time) | no |  |
| `until` | query | string (date-time) | no |  |
| `root_only` | query | boolean | no |  |
| `parent` | query | string (uuid) | no |  |
| `target_state` | query | string | no | As [`UnqueueStateQuery::state`]. Default `CANCELLED`. |

**Response 200 (application/json)**: `BulkResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `count` | integer | yes |  |

| Status | Meaning |
|---|---|
| 200 | Every matched execution left the queue for the target terminal state. |
| 400 | Nothing was unqueued: `unqueue_state_not_terminal`, `too_many` (the filter matches more than 1000) or an `invalids` list. |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission |
| 500 | Internal error |

## GET `/api/ws/{workspace}/workflows/executions/{id}`

Operation id: `get_execution`. Auth: Session cookie. Forbidden (403): Missing workflow:read permission, or the workflows module is disabled for this workspace.

Get execution

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Execution id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `ExecutionDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `flow_id` | string (uuid), nullable | no | The draft this execution came from, and `NULL` once that flow was deleted permanently from the trash (`FlowRepo::purge`, KI-119) — **trashing a flow does not clear it**, because `FlowRepo`'s delete is soft. A trashed flow's executions are... |
| `namespace` | string | yes |  |
| `flow_key` | string | yes | The YAML's own `id`; `flow_id` is taken by the draft's uuid above. |
| `state` | string | yes | Kestra's wire spelling — `RUNNING`, `SUCCESS`, `FAILED`, … |
| `history` | string[] | yes | The state timeline, as stored: an array of state NAMES, e.g. `["CREATED","RUNNING","SUCCESS"]`. It carries no timestamps — see [`TaskRunDto::history`], which is written by the same function. |
| `inputs` | object | yes |  |
| `seq` | integer (int64) | yes |  |
| `execution_trigger` | object, nullable | no | The trigger record, `NULL` for an API start. |
| `trigger_execution_id` | string (uuid), nullable | no |  |
| `trigger_run_ix` | integer (int32), nullable | no |  |
| `parent_execution_id` | string (uuid), nullable | no |  |
| `parent_run_ix` | integer (int32), nullable | no |  |
| `loop_index` | integer (int32), nullable | no |  |
| `loop_value` | string, nullable | no |  |
| `attempt_number` | integer (int32) | yes |  |
| `origin_offset_ms` | integer (int64) | yes |  |
| `replayed_from_execution_id` | string (uuid), nullable | no | The execution this one is a manual replay of (`POST …/replay`), `NULL` for every other start. A `CREATE_NEW_EXECUTION` retry is NOT linked here; it carries `parent_execution_id` instead. |
| `started_at` | string (date-time), nullable | no | The first time the execution entered `RUNNING`. `NULL` before it runs, for one that never ran (an SLA that cancelled it at creation), and for an execution recorded before these times existed — a UI shows that last case as estimated, never... |
| `ended_at` | string (date-time), nullable | no | When the execution entered a terminal state; `NULL` while it has not (a paused execution has none), and for an execution recorded before these times existed. Written once: later writes to a finished execution do not move it. |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |
| `labels` | LabelDto[], nullable | no | The execution's own label column; `null` for none. At start it holds the labels beyond the flow's own `labels:` (a backfill's, a replay's copy); once a `Labels` task has run it holds the full merged list, the flow's labels included. The... |
| `backfill_id` | string (uuid), nullable | no | The backfill that fired this execution (W7f), `null` otherwise. |
| `source` | string | yes | The flow source this execution runs, frozen at start. The plan is pure over it, which is why a detail page can draw the topology from this string alone. |
| `runs` | TaskRunDto[] | yes | Every task run, in `run_ix` order — the executor's creation order. |
| `outputs` | object, nullable | no | The flow's `outputs:` as the execution's end evaluated them, typed by each output's `type`; `null` when none were evaluated: the flow declares none, the execution has not ended, or the evaluation failed (the execution then ended `FAILED`... |
| `can_manage` | boolean | yes | Whether the caller may resume and replay this execution: they hold `workflow:manage` in this workspace. A detail page hides both actions when this is false; the routes still check for themselves. |
| `effective_labels` | LabelDto[] | yes | What the run sees as `labels`: the flow's, then `labels`, the later key winning; or, once a person replaced them (`POST …/labels`), exactly `labels`. Empty when the frozen source does not parse and nothing was replaced. |
| `worker_enabled` | boolean | yes | Whether this deployment runs the workflow worker (`workflow.worker_enabled`, `EGRET_WORKFLOW__WORKER_ENABLED`; off by default). **False: an execution is created and stays `RUNNING`, and nothing runs it until an administrator turns the... |
| `paused_by_hand` | boolean | yes | `true` when the execution is `PAUSED` and no task run waits: it was paused by hand (`POST …/pause`). A resume sends it on; it takes no inputs. `false` for a `Pause` task or a `LoopUntil` waiting, and for every other state. |
| `idle` | boolean | yes | `true` when the execution has ended and no task run of it is still running, `afterExecution:` runs included (`workflow.execution_is_idle`). Delete and Edit labels need it; the routes check again. |

| Status | Meaning |
|---|---|
| 200 | The execution, its frozen source, and every task run in run_ix order |
| 400 | `\{id\}` is not a UUID. Decided by axum's `Path` extractor before any handler runs — and AFTER `Auth`, so an anonymous caller still gets 401 and this leaks no existence |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission, or the workflows module is disabled for this workspace |
| 404 | No such execution in this workspace. **An execution belonging to another workspace answers exactly this**, indistinguishably from one that never existed: a 403 would confirm the id is real. |
| 500 | Internal error |

## DELETE `/api/ws/{workspace}/workflows/executions/{id}`

Operation id: `delete_execution`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace. **workflow:read is not enough.**; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Delete execution

Every check is the worker's, under the execution's lock (`worker::delete_execution`, plan S5): the route reads nothing but the permission and the query.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Execution id |
| `deleteStorage` | query | boolean | no | Default true: also delete the stored files of the execution, its loop iterations and its retries. |
| `deleteLogs` | query | boolean | no | Default true. `false` is refused (400 `delete_logs_required`): an execution's logs always go with it. |
| `deleteMetrics` | query | boolean | no | Accepted for Kestra compatibility; egret keeps no metrics. |
| `workspace` | path | string | yes |  |

| Status | Meaning |
|---|---|
| 204 | Deleted, with its loop iterations and retries, their task runs, logs and file index; with `deleteStorage` (the default) their stored files too. Executions its Flow triggers fired are kept, their link to it cleared. Nothing is killed: only... |
| 400 | `delete_logs_required`: `deleteLogs=false` (an execution's logs always go with it); or a flag that is not `true`/`false`, or a malformed `\{id\}` (no code) |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace. **workflow:read is not enough.**; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 404 | No such execution in this workspace, indistinguishably from one that never existed. A flow in the trash or deleted does not matter. |
| 409 | `not_terminated`: the execution, or a loop iteration or retry of it, has not ended or still runs `afterExecution:` tasks; or its Flow triggers have not all heard it ended (try again in a minute). `has_dependents`: subflow children, replays... |
| 500 | Internal error, including the file store failing: nothing was deleted, and the call can be repeated |

## POST `/api/ws/{workspace}/workflows/executions/{id}/eval`

Operation id: `eval_execution_expression`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:read permission, or the workflows module is disabled for this workspace.

Evaluate an expression against an execution

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Execution id |
| `workspace` | path | string | yes |  |

**Request body (text/plain)**: `string`

**Response 200 (application/json)**: `EvalResultDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `result` | string, nullable | no | The rendered string, when the expression rendered. |
| `error` | string, nullable | no | The render error's message, when it did not. A SECRET expression (`\{\{ secret('X') \}\}`) arrives here, never as a `result`. |

| Status | Meaning |
|---|---|
| 200 | The render result in the execution context: `\{result\}` on success, or `\{error\}` when the expression does not render — a broken expression is a 200, not a 400. A SECRET expression (`\{\{ secret('X') \}\}`) is sealed and arrives as `error`, and... |
| 400 | `\{id\}` is not a UUID |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission, or the workflows module is disabled for this workspace |
| 404 | No such execution in this workspace, indistinguishably from one that never existed |
| 500 | Internal error |

## GET `/api/ws/{workspace}/workflows/executions/{id}/file`

Operation id: `download_execution_file`. Auth: Session cookie. Forbidden (403): Missing workflow:read permission, or the workflows module is disabled for this workspace.

Download execution file

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Execution id: any id of the file's loop family (its loop root or any iteration under it) |
| `path` | query | string | yes | The file's `kestra:///…` URI, as the execution's outputs or inputs name it. |
| `workspace` | path | string | yes |  |

**Response 200 (application/octet-stream)**: array of `integer (int32)`

| Status | Meaning |
|---|---|
| 200 | The file's bytes, streamed. `Content-Type: application/octet-stream`, `Content-Disposition: attachment` with the file's name (sanitised, and percent-encoded in `filename*`), `X-Content-Type-Options: nosniff`. |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission, or the workflows module is disabled for this workspace |
| 404 | No such execution in this workspace, or `path` is not a file of its loop family: malformed, another execution's (a trigger's or a replay source's too -- ask that execution by its own id), never stored, or its contents are gone. **One answer... |
| 500 | Internal error |
| 503 | Internal storage is unavailable or not configured; the request can be retried. |

## GET `/api/ws/{workspace}/workflows/executions/{id}/file/metas`

Operation id: `execution_file_metas`. Auth: Session cookie. Forbidden (403): Missing workflow:read permission, or the workflows module is disabled for this workspace.

Get an execution file's metadata

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Execution id: any id of the file's loop family |
| `path` | query | string | yes | The file's `kestra:///…` URI, as the execution's outputs or inputs name it. |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `FileMetasDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `size` | integer (int64) | yes | The file's size in bytes, as indexed when it was stored. |

| Status | Meaning |
|---|---|
| 200 | The file's size, from the index (the store is not asked). |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission, or the workflows module is disabled for this workspace |
| 404 | No such execution in this workspace, or `path` is not a file of its loop family (one answer, never a redirect). |
| 500 | Internal error |

## GET `/api/ws/{workspace}/workflows/executions/{id}/file/preview`

Operation id: `preview_execution_file`. Auth: Session cookie. Forbidden (403): Missing workflow:read permission, or the workflows module is disabled for this workspace.

Preview execution file

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Execution id: any id of the file's loop family |
| `path` | query | string | yes | The file's `kestra:///…` URI, as the execution's outputs or inputs name it. |
| `maxRows` | query | integer (int32) | no | At most this many rows (default 100; anything above 5000 is 5000, below 1 is 1). |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `FilePreviewDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `previewable` | boolean | yes | `false` (with no rows) for a file that is neither Ion nor UTF-8 text, Ion that does not parse, or Ion nested deeper than 100 levels. |
| `rows` | object[] | yes | `.ion`: one JSON value per top-level Ion value (a struct's null fields omitted, a timestamp as its Ion text, a decimal as a number). Anything else: one string per line. |
| `truncated` | boolean | yes | More rows follow than `maxRows`, or the preview's byte budget (`workflow.storage.max_read_bytes`) ended the read. |

| Status | Meaning |
|---|---|
| 200 | Up to `maxRows` rows (default 100, at most 5000), read from the start of the file and never more than `workflow.storage.max_read_bytes` of it. A `.ion` file (text or binary Ion) gives one JSON value per top-level value; any other file whose... |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission, or the workflows module is disabled for this workspace |
| 404 | No such execution in this workspace, or `path` is not a file of its loop family, or its contents are gone (one answer, never a redirect). |
| 500 | Internal error |
| 503 | Internal storage is unavailable or not configured; the request can be retried. |

## GET `/api/ws/{workspace}/workflows/executions/{id}/follow`

Operation id: `follow_execution`. Auth: Session cookie. Forbidden (403): Missing workflow:read permission, or the workflows module is disabled for this workspace.

Stream an execution's updates

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Execution id |
| `workspace` | path | string | yes |  |

**Response 200 (text/event-stream)**: `ExecutionDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `flow_id` | string (uuid), nullable | no | The draft this execution came from, and `NULL` once that flow was deleted permanently from the trash (`FlowRepo::purge`, KI-119) — **trashing a flow does not clear it**, because `FlowRepo`'s delete is soft. A trashed flow's executions are... |
| `namespace` | string | yes |  |
| `flow_key` | string | yes | The YAML's own `id`; `flow_id` is taken by the draft's uuid above. |
| `state` | string | yes | Kestra's wire spelling — `RUNNING`, `SUCCESS`, `FAILED`, … |
| `history` | string[] | yes | The state timeline, as stored: an array of state NAMES, e.g. `["CREATED","RUNNING","SUCCESS"]`. It carries no timestamps — see [`TaskRunDto::history`], which is written by the same function. |
| `inputs` | object | yes |  |
| `seq` | integer (int64) | yes |  |
| `execution_trigger` | object, nullable | no | The trigger record, `NULL` for an API start. |
| `trigger_execution_id` | string (uuid), nullable | no |  |
| `trigger_run_ix` | integer (int32), nullable | no |  |
| `parent_execution_id` | string (uuid), nullable | no |  |
| `parent_run_ix` | integer (int32), nullable | no |  |
| `loop_index` | integer (int32), nullable | no |  |
| `loop_value` | string, nullable | no |  |
| `attempt_number` | integer (int32) | yes |  |
| `origin_offset_ms` | integer (int64) | yes |  |
| `replayed_from_execution_id` | string (uuid), nullable | no | The execution this one is a manual replay of (`POST …/replay`), `NULL` for every other start. A `CREATE_NEW_EXECUTION` retry is NOT linked here; it carries `parent_execution_id` instead. |
| `started_at` | string (date-time), nullable | no | The first time the execution entered `RUNNING`. `NULL` before it runs, for one that never ran (an SLA that cancelled it at creation), and for an execution recorded before these times existed — a UI shows that last case as estimated, never... |
| `ended_at` | string (date-time), nullable | no | When the execution entered a terminal state; `NULL` while it has not (a paused execution has none), and for an execution recorded before these times existed. Written once: later writes to a finished execution do not move it. |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |
| `labels` | LabelDto[], nullable | no | The execution's own label column; `null` for none. At start it holds the labels beyond the flow's own `labels:` (a backfill's, a replay's copy); once a `Labels` task has run it holds the full merged list, the flow's labels included. The... |
| `backfill_id` | string (uuid), nullable | no | The backfill that fired this execution (W7f), `null` otherwise. |
| `source` | string | yes | The flow source this execution runs, frozen at start. The plan is pure over it, which is why a detail page can draw the topology from this string alone. |
| `runs` | TaskRunDto[] | yes | Every task run, in `run_ix` order — the executor's creation order. |
| `outputs` | object, nullable | no | The flow's `outputs:` as the execution's end evaluated them, typed by each output's `type`; `null` when none were evaluated: the flow declares none, the execution has not ended, or the evaluation failed (the execution then ended `FAILED`... |
| `can_manage` | boolean | yes | Whether the caller may resume and replay this execution: they hold `workflow:manage` in this workspace. A detail page hides both actions when this is false; the routes still check for themselves. |
| `effective_labels` | LabelDto[] | yes | What the run sees as `labels`: the flow's, then `labels`, the later key winning; or, once a person replaced them (`POST …/labels`), exactly `labels`. Empty when the frozen source does not parse and nothing was replaced. |
| `worker_enabled` | boolean | yes | Whether this deployment runs the workflow worker (`workflow.worker_enabled`, `EGRET_WORKFLOW__WORKER_ENABLED`; off by default). **False: an execution is created and stays `RUNNING`, and nothing runs it until an administrator turns the... |
| `paused_by_hand` | boolean | yes | `true` when the execution is `PAUSED` and no task run waits: it was paused by hand (`POST …/pause`). A resume sends it on; it takes no inputs. `false` for a `Pause` task or a `LoopUntil` waiting, and for every other state. |
| `idle` | boolean | yes | `true` when the execution has ended and no task run of it is still running, `afterExecution:` runs included (`workflow.execution_is_idle`). Delete and Edit labels need it; the routes check again. |

| Status | Meaning |
|---|---|
| 200 | A `text/event-stream`: the current execution (same shape as `GET …/executions/\{id\}`) as the first event, then a fresh event each time it changes. On a terminal state one final event is sent and the stream closes. The poll interval is 1 s. |
| 400 | `\{id\}` is not a UUID |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission, or the workflows module is disabled for this workspace |
| 404 | No such execution in this workspace, indistinguishably from one that never existed. **Answered before the stream opens**, so a foreign id is a 404 response and never a 200 stream. |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/executions/{id}/force-run`

Operation id: `force_run_execution`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Force run execution

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Execution id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `ExecutionDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `flow_id` | string (uuid), nullable | no | The draft this execution came from, and `NULL` once that flow was deleted permanently from the trash (`FlowRepo::purge`, KI-119) — **trashing a flow does not clear it**, because `FlowRepo`'s delete is soft. A trashed flow's executions are... |
| `namespace` | string | yes |  |
| `flow_key` | string | yes | The YAML's own `id`; `flow_id` is taken by the draft's uuid above. |
| `state` | string | yes | Kestra's wire spelling — `RUNNING`, `SUCCESS`, `FAILED`, … |
| `history` | string[] | yes | The state timeline, as stored: an array of state NAMES, e.g. `["CREATED","RUNNING","SUCCESS"]`. It carries no timestamps — see [`TaskRunDto::history`], which is written by the same function. |
| `inputs` | object | yes |  |
| `seq` | integer (int64) | yes |  |
| `execution_trigger` | object, nullable | no | The trigger record, `NULL` for an API start. |
| `trigger_execution_id` | string (uuid), nullable | no |  |
| `trigger_run_ix` | integer (int32), nullable | no |  |
| `parent_execution_id` | string (uuid), nullable | no |  |
| `parent_run_ix` | integer (int32), nullable | no |  |
| `loop_index` | integer (int32), nullable | no |  |
| `loop_value` | string, nullable | no |  |
| `attempt_number` | integer (int32) | yes |  |
| `origin_offset_ms` | integer (int64) | yes |  |
| `replayed_from_execution_id` | string (uuid), nullable | no | The execution this one is a manual replay of (`POST …/replay`), `NULL` for every other start. A `CREATE_NEW_EXECUTION` retry is NOT linked here; it carries `parent_execution_id` instead. |
| `started_at` | string (date-time), nullable | no | The first time the execution entered `RUNNING`. `NULL` before it runs, for one that never ran (an SLA that cancelled it at creation), and for an execution recorded before these times existed — a UI shows that last case as estimated, never... |
| `ended_at` | string (date-time), nullable | no | When the execution entered a terminal state; `NULL` while it has not (a paused execution has none), and for an execution recorded before these times existed. Written once: later writes to a finished execution do not move it. |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |
| `labels` | LabelDto[], nullable | no | The execution's own label column; `null` for none. At start it holds the labels beyond the flow's own `labels:` (a backfill's, a replay's copy); once a `Labels` task has run it holds the full merged list, the flow's labels included. The... |
| `backfill_id` | string (uuid), nullable | no | The backfill that fired this execution (W7f), `null` otherwise. |
| `source` | string | yes | The flow source this execution runs, frozen at start. The plan is pure over it, which is why a detail page can draw the topology from this string alone. |
| `runs` | TaskRunDto[] | yes | Every task run, in `run_ix` order — the executor's creation order. |
| `outputs` | object, nullable | no | The flow's `outputs:` as the execution's end evaluated them, typed by each output's `type`; `null` when none were evaluated: the flow declares none, the execution has not ended, or the evaluation failed (the execution then ended `FAILED`... |
| `can_manage` | boolean | yes | Whether the caller may resume and replay this execution: they hold `workflow:manage` in this workspace. A detail page hides both actions when this is false; the routes still check for themselves. |
| `effective_labels` | LabelDto[] | yes | What the run sees as `labels`: the flow's, then `labels`, the later key winning; or, once a person replaced them (`POST …/labels`), exactly `labels`. Empty when the frozen source does not parse and nothing was replaced. |
| `worker_enabled` | boolean | yes | Whether this deployment runs the workflow worker (`workflow.worker_enabled`, `EGRET_WORKFLOW__WORKER_ENABLED`; off by default). **False: an execution is created and stays `RUNNING`, and nothing runs it until an administrator turns the... |
| `paused_by_hand` | boolean | yes | `true` when the execution is `PAUSED` and no task run waits: it was paused by hand (`POST …/pause`). A resume sends it on; it takes no inputs. `false` for a `Pause` task or a `LoopUntil` waiting, and for every other state. |
| `idle` | boolean | yes | `true` when the execution has ended and no task run of it is still running, `afterExecution:` runs included (`workflow.execution_is_idle`). Delete and Edit labels need it; the routes check again. |

| Status | Meaning |
|---|---|
| 200 | The queued execution started now, bypassing the flow's concurrency limit. The body is its detail afterwards. |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 404 | No such execution in this workspace, indistinguishably from one that never existed. |
| 409 | `not_queued`: the execution is not `QUEUED` (the message names the state). Nothing is written. |
| 500 | Internal error |

## GET `/api/ws/{workspace}/workflows/executions/{id}/graph`

Operation id: `get_execution_graph`. Auth: Session cookie. Forbidden (403): Missing workflow:read permission, or the workflows module is disabled for this workspace.

Get execution graph

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Execution id |
| `subflows` | query | string[] | no | Uids of `Subflow` nodes to expand in place, repeated (`subflows=a&subflows=b`). A `Subflow` whose run started a child execution expands from that execution's frozen source, with its states; otherwise from the child flow's current draft,... |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `ExecutionGraph`

| Field | Type | Required | Description |
|---|---|---|---|
| `graph` | FlowGraph | yes |  |
| `states` | object | yes | Node uid -> its state. A node with no run has no entry. |

| Status | Meaning |
|---|---|
| 200 | The graph of the execution's frozen source, and the state of every node that has a run. A task with no run has no entry; a task in a `Loop` body is folded over every iteration by Kestra's priority, with `iterations` and no `run_id` |
| 400 | `\{id\}` is not a UUID |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission, or the workflows module is disabled for this workspace |
| 404 | No such execution in this workspace; one of another workspace answers exactly this |
| 422 | The graph, counted after expansion, has more than 5,000 nodes; the message names the count |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/executions/{id}/kill`

Operation id: `kill_execution`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace. **workflow:read is not enough.**.

Kill execution

Tasks retrying, paused or not yet started end `KILLED` at once; a running task is stopped by a worker -- the one running it, or the next one to claim it -- and the execution is `KILLING` until it has. With `cascade` (the default) its `Loop` iterations and `Subflow` child executions are killed the same way. On an ended execution whose `afterExecution:` tasks still run, only those are killed and the execution's state is not changed; the audit `outcome` is then that state, with `after_execution` saying what happened to the tasks.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Execution id |
| `cascade` | query | boolean | no | Also kill the execution's child executions -- its `Loop` iterations and its `Subflow` children, recursively (default `true`). A replay of it, or an execution a Flow trigger fired on it, is not a child. With `false`, the children run on, and... |
| `workspace` | path | string | yes |  |

**Response 202 (application/json)**: `ExecutionDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `flow_id` | string (uuid), nullable | no | The draft this execution came from, and `NULL` once that flow was deleted permanently from the trash (`FlowRepo::purge`, KI-119) — **trashing a flow does not clear it**, because `FlowRepo`'s delete is soft. A trashed flow's executions are... |
| `namespace` | string | yes |  |
| `flow_key` | string | yes | The YAML's own `id`; `flow_id` is taken by the draft's uuid above. |
| `state` | string | yes | Kestra's wire spelling — `RUNNING`, `SUCCESS`, `FAILED`, … |
| `history` | string[] | yes | The state timeline, as stored: an array of state NAMES, e.g. `["CREATED","RUNNING","SUCCESS"]`. It carries no timestamps — see [`TaskRunDto::history`], which is written by the same function. |
| `inputs` | object | yes |  |
| `seq` | integer (int64) | yes |  |
| `execution_trigger` | object, nullable | no | The trigger record, `NULL` for an API start. |
| `trigger_execution_id` | string (uuid), nullable | no |  |
| `trigger_run_ix` | integer (int32), nullable | no |  |
| `parent_execution_id` | string (uuid), nullable | no |  |
| `parent_run_ix` | integer (int32), nullable | no |  |
| `loop_index` | integer (int32), nullable | no |  |
| `loop_value` | string, nullable | no |  |
| `attempt_number` | integer (int32) | yes |  |
| `origin_offset_ms` | integer (int64) | yes |  |
| `replayed_from_execution_id` | string (uuid), nullable | no | The execution this one is a manual replay of (`POST …/replay`), `NULL` for every other start. A `CREATE_NEW_EXECUTION` retry is NOT linked here; it carries `parent_execution_id` instead. |
| `started_at` | string (date-time), nullable | no | The first time the execution entered `RUNNING`. `NULL` before it runs, for one that never ran (an SLA that cancelled it at creation), and for an execution recorded before these times existed — a UI shows that last case as estimated, never... |
| `ended_at` | string (date-time), nullable | no | When the execution entered a terminal state; `NULL` while it has not (a paused execution has none), and for an execution recorded before these times existed. Written once: later writes to a finished execution do not move it. |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |
| `labels` | LabelDto[], nullable | no | The execution's own label column; `null` for none. At start it holds the labels beyond the flow's own `labels:` (a backfill's, a replay's copy); once a `Labels` task has run it holds the full merged list, the flow's labels included. The... |
| `backfill_id` | string (uuid), nullable | no | The backfill that fired this execution (W7f), `null` otherwise. |
| `source` | string | yes | The flow source this execution runs, frozen at start. The plan is pure over it, which is why a detail page can draw the topology from this string alone. |
| `runs` | TaskRunDto[] | yes | Every task run, in `run_ix` order — the executor's creation order. |
| `outputs` | object, nullable | no | The flow's `outputs:` as the execution's end evaluated them, typed by each output's `type`; `null` when none were evaluated: the flow declares none, the execution has not ended, or the evaluation failed (the execution then ended `FAILED`... |
| `can_manage` | boolean | yes | Whether the caller may resume and replay this execution: they hold `workflow:manage` in this workspace. A detail page hides both actions when this is false; the routes still check for themselves. |
| `effective_labels` | LabelDto[] | yes | What the run sees as `labels`: the flow's, then `labels`, the later key winning; or, once a person replaced them (`POST …/labels`), exactly `labels`. Empty when the frozen source does not parse and nothing was replaced. |
| `worker_enabled` | boolean | yes | Whether this deployment runs the workflow worker (`workflow.worker_enabled`, `EGRET_WORKFLOW__WORKER_ENABLED`; off by default). **False: an execution is created and stays `RUNNING`, and nothing runs it until an administrator turns the... |
| `paused_by_hand` | boolean | yes | `true` when the execution is `PAUSED` and no task run waits: it was paused by hand (`POST …/pause`). A resume sends it on; it takes no inputs. `false` for a `Pause` task or a `LoopUntil` waiting, and for every other state. |
| `idle` | boolean | yes | `true` when the execution has ended and no task run of it is still running, `afterExecution:` runs included (`workflow.execution_is_idle`). Delete and Edit labels need it; the routes check again. |

| Status | Meaning |
|---|---|
| 202 | The kill is recorded. The body is the execution afterwards: `KILLING` while a running task still has to be stopped by a worker (it then becomes `KILLED` on its own), or `KILLED` if nothing was running. Every run that was retrying, paused or... |
| 400 | `cascade` is not `true` or `false` |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace. **workflow:read is not enough.** |
| 404 | No such execution in this workspace, indistinguishably from one that never existed |
| 409 | The execution has already ended, none of its `afterExecution:` tasks is running and `cascade` is `false` (code `execution_terminated`; with `cascade` -- the default -- the same kill is accepted, see 202), or its `afterExecution:` kill... |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/executions/{id}/labels`

Operation id: `set_execution_labels`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace. **workflow:read is not enough.**; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Set execution labels

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Execution id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: array of `LabelDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `key` | string | yes |  |
| `value` | string | yes |  |

**Response 200 (application/json)**: `ExecutionDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `flow_id` | string (uuid), nullable | no | The draft this execution came from, and `NULL` once that flow was deleted permanently from the trash (`FlowRepo::purge`, KI-119) — **trashing a flow does not clear it**, because `FlowRepo`'s delete is soft. A trashed flow's executions are... |
| `namespace` | string | yes |  |
| `flow_key` | string | yes | The YAML's own `id`; `flow_id` is taken by the draft's uuid above. |
| `state` | string | yes | Kestra's wire spelling — `RUNNING`, `SUCCESS`, `FAILED`, … |
| `history` | string[] | yes | The state timeline, as stored: an array of state NAMES, e.g. `["CREATED","RUNNING","SUCCESS"]`. It carries no timestamps — see [`TaskRunDto::history`], which is written by the same function. |
| `inputs` | object | yes |  |
| `seq` | integer (int64) | yes |  |
| `execution_trigger` | object, nullable | no | The trigger record, `NULL` for an API start. |
| `trigger_execution_id` | string (uuid), nullable | no |  |
| `trigger_run_ix` | integer (int32), nullable | no |  |
| `parent_execution_id` | string (uuid), nullable | no |  |
| `parent_run_ix` | integer (int32), nullable | no |  |
| `loop_index` | integer (int32), nullable | no |  |
| `loop_value` | string, nullable | no |  |
| `attempt_number` | integer (int32) | yes |  |
| `origin_offset_ms` | integer (int64) | yes |  |
| `replayed_from_execution_id` | string (uuid), nullable | no | The execution this one is a manual replay of (`POST …/replay`), `NULL` for every other start. A `CREATE_NEW_EXECUTION` retry is NOT linked here; it carries `parent_execution_id` instead. |
| `started_at` | string (date-time), nullable | no | The first time the execution entered `RUNNING`. `NULL` before it runs, for one that never ran (an SLA that cancelled it at creation), and for an execution recorded before these times existed — a UI shows that last case as estimated, never... |
| `ended_at` | string (date-time), nullable | no | When the execution entered a terminal state; `NULL` while it has not (a paused execution has none), and for an execution recorded before these times existed. Written once: later writes to a finished execution do not move it. |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |
| `labels` | LabelDto[], nullable | no | The execution's own label column; `null` for none. At start it holds the labels beyond the flow's own `labels:` (a backfill's, a replay's copy); once a `Labels` task has run it holds the full merged list, the flow's labels included. The... |
| `backfill_id` | string (uuid), nullable | no | The backfill that fired this execution (W7f), `null` otherwise. |
| `source` | string | yes | The flow source this execution runs, frozen at start. The plan is pure over it, which is why a detail page can draw the topology from this string alone. |
| `runs` | TaskRunDto[] | yes | Every task run, in `run_ix` order — the executor's creation order. |
| `outputs` | object, nullable | no | The flow's `outputs:` as the execution's end evaluated them, typed by each output's `type`; `null` when none were evaluated: the flow declares none, the execution has not ended, or the evaluation failed (the execution then ended `FAILED`... |
| `can_manage` | boolean | yes | Whether the caller may resume and replay this execution: they hold `workflow:manage` in this workspace. A detail page hides both actions when this is false; the routes still check for themselves. |
| `effective_labels` | LabelDto[] | yes | What the run sees as `labels`: the flow's, then `labels`, the later key winning; or, once a person replaced them (`POST …/labels`), exactly `labels`. Empty when the frozen source does not parse and nothing was replaced. |
| `worker_enabled` | boolean | yes | Whether this deployment runs the workflow worker (`workflow.worker_enabled`, `EGRET_WORKFLOW__WORKER_ENABLED`; off by default). **False: an execution is created and stays `RUNNING`, and nothing runs it until an administrator turns the... |
| `paused_by_hand` | boolean | yes | `true` when the execution is `PAUSED` and no task run waits: it was paused by hand (`POST …/pause`). A resume sends it on; it takes no inputs. `false` for a `Pause` task or a `LoopUntil` waiting, and for every other state. |
| `idle` | boolean | yes | `true` when the execution has ended and no task run of it is still running, `afterExecution:` runs included (`workflow.execution_is_idle`). Delete and Edit labels need it; the routes check again. |

| Status | Meaning |
|---|---|
| 200 | Its detail afterwards; `effective_labels` is the new list. |
| 400 | `invalid_labels`, naming the label; or a body that is not a list of `\{key, value\}` (no code) |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace. **workflow:read is not enough.**; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 404 | No such execution in this workspace, indistinguishably from one that never existed. A flow in the trash or deleted does not matter. |
| 409 | `not_terminated`: it has not ended, or still runs `afterExecution:` tasks. Nothing is written. |
| 500 | Internal error |

## GET `/api/ws/{workspace}/workflows/executions/{id}/logs`

Operation id: `get_execution_logs`. Auth: Session cookie. Forbidden (403): Missing workflow:read permission, or the workflows module is disabled for this workspace.

Get execution logs

Returns the logs of a workflow execution, optionally filtered by node.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Execution id |
| `after` | query | integer (int64) | no | The cursor: only lines with an `id` greater than this. Omit it for the first call, then pass the previous response's `next_after`. |
| `limit` | query | integer (int64) | no | How many lines to return, 1..=2000 (default 500). Outside that range is a 400, not a clamp. |
| `task_id` | query | string | no | Only lines of this task (the YAML's task `id`). |
| `task_run_id` | query | string (uuid) | no | Only lines of this task run. |
| `min_level` | query | LogLevel | no | Only lines at this level or above. The five names, upper case, compared case-sensitively; anything else is a 400. |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `LogPageDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | LogLineDto[] | yes | In `id` order, at most `limit` of them. |
| `next_after` | integer (int64), nullable | no | The last returned `id` -- the next call's `after` -- or `null` when nothing was returned (keep the `after` you sent). |
| `execution_state` | string | yes | The execution's state (Kestra's wire spelling, `RUNNING`, `SUCCESS`, ...), read on this call. For display: **do not stop polling on a terminal state alone** -- see `complete`. |
| `complete` | boolean | yes | The execution is idle -- terminal AND every one of its task runs terminal, `afterExecution:` runs included -- AND the later of its last update and its last run's end is more than the 2 s settle lag ago. **Stop polling when `complete` is... |

| Status | Meaning |
|---|---|
| 200 | Up to `limit` settled lines after `after`, in id order, with the next cursor, the execution's current state, and `complete`. Lines appear about 2 s after they are written (the settle lag guards against out-of-order commits). Stop polling on... |
| 400 | `limit` outside 1..=2000, a `min_level` that is not one of TRACE/DEBUG/INFO/WARN/ERROR, or a malformed `\{id\}`/`after`/`task_run_id` |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission, or the workflows module is disabled for this workspace |
| 404 | No such execution in this workspace. **An execution belonging to another workspace answers exactly this**, indistinguishably from one that never existed. |
| 500 | Internal error |

## DELETE `/api/ws/{workspace}/workflows/executions/{id}/logs`

Operation id: `delete_execution_logs`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace. **workflow:read is not enough.**; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Delete execution logs

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Execution id |
| `task_id` | query | string | no | Only lines of this task (the YAML's task `id`). |
| `task_run_id` | query | string (uuid) | no | Only lines of this task run. |
| `attempt` | query | integer (int32) | no | Only lines of this attempt, 0-based as `LogLineDto.attempt`. |
| `min_level` | query | LogLevel | no | Only lines at this level or above. The five names, upper case, compared case-sensitively; anything else is a 400. |
| `workspace` | path | string | yes |  |

| Status | Meaning |
|---|---|
| 204 | The matching lines are deleted; a line written after this call stays. Allowed while the execution runs. |
| 400 | A `min_level` that is not one of TRACE/DEBUG/INFO/WARN/ERROR, or a malformed `\{id\}`/`task_run_id`/`attempt` |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace. **workflow:read is not enough.**; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 404 | No such execution in this workspace, indistinguishably from one that never existed. |
| 500 | Internal error |

## GET `/api/ws/{workspace}/workflows/executions/{id}/logs/download`

Operation id: `download_execution_logs`. Auth: Session cookie. Forbidden (403): Missing workflow:read permission, or the workflows module is disabled for this workspace.

Download execution logs

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Execution id |
| `task_id` | query | string | no | Only lines of this task (the YAML's task `id`). |
| `task_run_id` | query | string (uuid) | no | Only lines of this task run. |
| `min_level` | query | LogLevel | no | Only lines at this level or above. The five names, upper case, compared case-sensitively; anything else is a 400. |
| `workspace` | path | string | yes |  |

**Response 200 (text/plain)**: `string`

| Status | Meaning |
|---|---|
| 200 | One line per log line in id order, `&lt;instant RFC 3339 UTC, ms> &lt;LEVEL> &lt;message>`, joined with `\n`, as `&lt;id>.log`. At most 100 000 lines; then the last line is `… truncated at 100000 lines`. `Cache-Control: no-cache` while the execution... |
| 400 | A `min_level` that is not one of TRACE/DEBUG/INFO/WARN/ERROR, or a malformed `\{id\}`/`task_run_id` |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission, or the workflows module is disabled for this workspace |
| 404 | No such execution in this workspace, indistinguishably from one that never existed. |
| 500 | Internal error |

## GET `/api/ws/{workspace}/workflows/executions/{id}/logs/follow`

Operation id: `follow_execution_logs`. Auth: Session cookie. Forbidden (403): Missing workflow:read permission, or the workflows module is disabled for this workspace.

Stream an execution's logs

Streams new log lines of a running workflow execution as server-sent events.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Execution id |
| `workspace` | path | string | yes |  |

**Response 200 (text/event-stream)**: `LogPageDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | LogLineDto[] | yes | In `id` order, at most `limit` of them. |
| `next_after` | integer (int64), nullable | no | The last returned `id` -- the next call's `after` -- or `null` when nothing was returned (keep the `after` you sent). |
| `execution_state` | string | yes | The execution's state (Kestra's wire spelling, `RUNNING`, `SUCCESS`, ...), read on this call. For display: **do not stop polling on a terminal state alone** -- see `complete`. |
| `complete` | boolean | yes | The execution is idle -- terminal AND every one of its task runs terminal, `afterExecution:` runs included -- AND the later of its last update and its last run's end is more than the 2 s settle lag ago. **Stop polling when `complete` is... |

| Status | Meaning |
|---|---|
| 200 | A `text/event-stream`: each event is a page of new log lines (same shape as `GET …/executions/\{id\}/logs`) after the stream's watermark, in id order, carrying the execution state and `complete`. The stream closes once `complete` is true and... |
| 400 | `\{id\}` is not a UUID |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission, or the workflows module is disabled for this workspace |
| 404 | No such execution in this workspace, indistinguishably from one that never existed. **Answered before the stream opens.** |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/executions/{id}/pause`

Operation id: `pause_execution`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace. **workflow:read is not enough.**; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Pause execution

One `SetExecutionState \{ PAUSED \}` under the execution's lock (`worker::pause_by_hand`), which re-checks the state and the runs there. A disabled flow does not block it (D9).

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Execution id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `ExecutionDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `flow_id` | string (uuid), nullable | no | The draft this execution came from, and `NULL` once that flow was deleted permanently from the trash (`FlowRepo::purge`, KI-119) — **trashing a flow does not clear it**, because `FlowRepo`'s delete is soft. A trashed flow's executions are... |
| `namespace` | string | yes |  |
| `flow_key` | string | yes | The YAML's own `id`; `flow_id` is taken by the draft's uuid above. |
| `state` | string | yes | Kestra's wire spelling — `RUNNING`, `SUCCESS`, `FAILED`, … |
| `history` | string[] | yes | The state timeline, as stored: an array of state NAMES, e.g. `["CREATED","RUNNING","SUCCESS"]`. It carries no timestamps — see [`TaskRunDto::history`], which is written by the same function. |
| `inputs` | object | yes |  |
| `seq` | integer (int64) | yes |  |
| `execution_trigger` | object, nullable | no | The trigger record, `NULL` for an API start. |
| `trigger_execution_id` | string (uuid), nullable | no |  |
| `trigger_run_ix` | integer (int32), nullable | no |  |
| `parent_execution_id` | string (uuid), nullable | no |  |
| `parent_run_ix` | integer (int32), nullable | no |  |
| `loop_index` | integer (int32), nullable | no |  |
| `loop_value` | string, nullable | no |  |
| `attempt_number` | integer (int32) | yes |  |
| `origin_offset_ms` | integer (int64) | yes |  |
| `replayed_from_execution_id` | string (uuid), nullable | no | The execution this one is a manual replay of (`POST …/replay`), `NULL` for every other start. A `CREATE_NEW_EXECUTION` retry is NOT linked here; it carries `parent_execution_id` instead. |
| `started_at` | string (date-time), nullable | no | The first time the execution entered `RUNNING`. `NULL` before it runs, for one that never ran (an SLA that cancelled it at creation), and for an execution recorded before these times existed — a UI shows that last case as estimated, never... |
| `ended_at` | string (date-time), nullable | no | When the execution entered a terminal state; `NULL` while it has not (a paused execution has none), and for an execution recorded before these times existed. Written once: later writes to a finished execution do not move it. |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |
| `labels` | LabelDto[], nullable | no | The execution's own label column; `null` for none. At start it holds the labels beyond the flow's own `labels:` (a backfill's, a replay's copy); once a `Labels` task has run it holds the full merged list, the flow's labels included. The... |
| `backfill_id` | string (uuid), nullable | no | The backfill that fired this execution (W7f), `null` otherwise. |
| `source` | string | yes | The flow source this execution runs, frozen at start. The plan is pure over it, which is why a detail page can draw the topology from this string alone. |
| `runs` | TaskRunDto[] | yes | Every task run, in `run_ix` order — the executor's creation order. |
| `outputs` | object, nullable | no | The flow's `outputs:` as the execution's end evaluated them, typed by each output's `type`; `null` when none were evaluated: the flow declares none, the execution has not ended, or the evaluation failed (the execution then ended `FAILED`... |
| `can_manage` | boolean | yes | Whether the caller may resume and replay this execution: they hold `workflow:manage` in this workspace. A detail page hides both actions when this is false; the routes still check for themselves. |
| `effective_labels` | LabelDto[] | yes | What the run sees as `labels`: the flow's, then `labels`, the later key winning; or, once a person replaced them (`POST …/labels`), exactly `labels`. Empty when the frozen source does not parse and nothing was replaced. |
| `worker_enabled` | boolean | yes | Whether this deployment runs the workflow worker (`workflow.worker_enabled`, `EGRET_WORKFLOW__WORKER_ENABLED`; off by default). **False: an execution is created and stays `RUNNING`, and nothing runs it until an administrator turns the... |
| `paused_by_hand` | boolean | yes | `true` when the execution is `PAUSED` and no task run waits: it was paused by hand (`POST …/pause`). A resume sends it on; it takes no inputs. `false` for a `Pause` task or a `LoopUntil` waiting, and for every other state. |
| `idle` | boolean | yes | `true` when the execution has ended and no task run of it is still running, `afterExecution:` runs included (`workflow.execution_is_idle`). Delete and Edit labels need it; the routes check again. |

| Status | Meaning |
|---|---|
| 200 | The execution is `PAUSED`. Runs already running finish and record their results; no run is created or started until it is resumed. The body is its detail afterwards, with `paused_by_hand: true`. |
| 400 | The execution is a loop iteration: pause its loop root instead (the message names it). Nothing is written. |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace. **workflow:read is not enough.**; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 404 | No such execution in this workspace, indistinguishably from one that never existed; or its flow is in the trash, or no longer exists at all. |
| 409 | `not_running`: the execution is not `RUNNING` or `RESTARTED` (`KILLING`, `PAUSED` and every terminal state included; the message names the state), or a `Pause` or `LoopUntil` task is already waiting (resume that task instead). Nothing is... |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/executions/{id}/replay`

Operation id: `replay_execution`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace. **workflow:read is not enough.**; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Replay execution

Replays a finished execution with the same input, creating a new execution.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Execution id to replay |
| `taskRunId` | query | string | no | Replay from this task run of the execution (Kestra `taskRunId`). Without it, the whole execution is replayed. |
| `source` | query | string | no | `frozen` (default), `current`, or `version:N` (N ≥ 1). |
| `revision` | query | string | no | Kestra's spelling of `version:N`: an integer N ≥ 1. Not with `source`. |
| `breakpoints` | query | string | no | **Not supported** (spec Q3): any value answers 400 `replay_breakpoints_unsupported`. |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `StartExecutionRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `inputs` | object | no | The flow's `inputs:`, as a JSON **object**. |

**Response 201 (application/json)**: `ExecutionDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `flow_id` | string (uuid), nullable | no | The draft this execution came from, and `NULL` once that flow was deleted permanently from the trash (`FlowRepo::purge`, KI-119) — **trashing a flow does not clear it**, because `FlowRepo`'s delete is soft. A trashed flow's executions are... |
| `namespace` | string | yes |  |
| `flow_key` | string | yes | The YAML's own `id`; `flow_id` is taken by the draft's uuid above. |
| `state` | string | yes | Kestra's wire spelling — `RUNNING`, `SUCCESS`, `FAILED`, … |
| `history` | string[] | yes | The state timeline, as stored: an array of state NAMES, e.g. `["CREATED","RUNNING","SUCCESS"]`. It carries no timestamps — see [`TaskRunDto::history`], which is written by the same function. |
| `inputs` | object | yes |  |
| `seq` | integer (int64) | yes |  |
| `execution_trigger` | object, nullable | no | The trigger record, `NULL` for an API start. |
| `trigger_execution_id` | string (uuid), nullable | no |  |
| `trigger_run_ix` | integer (int32), nullable | no |  |
| `parent_execution_id` | string (uuid), nullable | no |  |
| `parent_run_ix` | integer (int32), nullable | no |  |
| `loop_index` | integer (int32), nullable | no |  |
| `loop_value` | string, nullable | no |  |
| `attempt_number` | integer (int32) | yes |  |
| `origin_offset_ms` | integer (int64) | yes |  |
| `replayed_from_execution_id` | string (uuid), nullable | no | The execution this one is a manual replay of (`POST …/replay`), `NULL` for every other start. A `CREATE_NEW_EXECUTION` retry is NOT linked here; it carries `parent_execution_id` instead. |
| `started_at` | string (date-time), nullable | no | The first time the execution entered `RUNNING`. `NULL` before it runs, for one that never ran (an SLA that cancelled it at creation), and for an execution recorded before these times existed — a UI shows that last case as estimated, never... |
| `ended_at` | string (date-time), nullable | no | When the execution entered a terminal state; `NULL` while it has not (a paused execution has none), and for an execution recorded before these times existed. Written once: later writes to a finished execution do not move it. |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |
| `labels` | LabelDto[], nullable | no | The execution's own label column; `null` for none. At start it holds the labels beyond the flow's own `labels:` (a backfill's, a replay's copy); once a `Labels` task has run it holds the full merged list, the flow's labels included. The... |
| `backfill_id` | string (uuid), nullable | no | The backfill that fired this execution (W7f), `null` otherwise. |
| `source` | string | yes | The flow source this execution runs, frozen at start. The plan is pure over it, which is why a detail page can draw the topology from this string alone. |
| `runs` | TaskRunDto[] | yes | Every task run, in `run_ix` order — the executor's creation order. |
| `outputs` | object, nullable | no | The flow's `outputs:` as the execution's end evaluated them, typed by each output's `type`; `null` when none were evaluated: the flow declares none, the execution has not ended, or the evaluation failed (the execution then ended `FAILED`... |
| `can_manage` | boolean | yes | Whether the caller may resume and replay this execution: they hold `workflow:manage` in this workspace. A detail page hides both actions when this is false; the routes still check for themselves. |
| `effective_labels` | LabelDto[] | yes | What the run sees as `labels`: the flow's, then `labels`, the later key winning; or, once a person replaced them (`POST …/labels`), exactly `labels`. Empty when the frozen source does not parse and nothing was replaced. |
| `worker_enabled` | boolean | yes | Whether this deployment runs the workflow worker (`workflow.worker_enabled`, `EGRET_WORKFLOW__WORKER_ENABLED`; off by default). **False: an execution is created and stays `RUNNING`, and nothing runs it until an administrator turns the... |
| `paused_by_hand` | boolean | yes | `true` when the execution is `PAUSED` and no task run waits: it was paused by hand (`POST …/pause`). A resume sends it on; it takes no inputs. `false` for a `Pause` task or a `LoopUntil` waiting, and for every other state. |
| `idle` | boolean | yes | `true` when the execution has ended and no task run of it is still running, `afterExecution:` runs included (`workflow.execution_is_idle`). Delete and Edit labels need it; the routes check again. |

| Status | Meaning |
|---|---|
| 201 | A NEW execution of the chosen source, linked by `replayed_from_execution_id`, with the label `system.replay: true` and `attempt_number + 1`. Without `taskRunId` it runs from the start. With `taskRunId`, the runs before that task run are... |
| 400 | `invalid_source`: `source` is not `frozen`, `current` or `version:N` (N ≥ 1), `revision` is not an integer ≥ 1, or both are given. `replay_breakpoints_unsupported`: `breakpoints` was given (not supported yet). `replay_task_not_in_source`: a... |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace. **workflow:read is not enough.**; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 404 | `task_run_not_found`: `taskRunId` is not a run of this execution (another execution's, another workspace's, one a restart removed, or not a UUID). `flow_version_not_found`: the flow has no published version N. No code: no such execution in... |
| 409 | Nothing is written. No code: the execution has not finished, **or its flow is disabled** (by the `state` column or by its own YAML's `disabled: true`), or the chosen source (`current` or `version:N`) itself says `disabled: true`, as Kestra... |
| 413 | An uploaded file is over `workflow.storage.max_file_bytes`, a text part is over 1 MiB, or the JSON body is over 2 MiB. Nothing is created. |
| 415 | A `Content-Type` that is neither `application/json` nor `multipart/form-data`. |
| 500 | Internal error |
| 503 | Internal storage failed while an uploaded file was being stored. Nothing is created; the request can be retried. |

## POST `/api/ws/{workspace}/workflows/executions/{id}/restart`

Operation id: `restart_execution`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace. **workflow:read is not enough.**; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Restart execution

The scoped read keeps a foreign id from reaching the worker, which is unscoped; every other check is the worker's (`worker::restart_execution` in place, `worker::replay_execution` into a new execution), made under the execution's lock, and its answer is authoritative.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Execution id |
| `source` | query | string | no | `frozen` (the default: restart in place, 200), `current` (the flow's draft) or `version:N` (published version N, N ≥ 1). Any source but `frozen` restarts into a NEW execution (201). |
| `revision` | query | string | no | Kestra's spelling of `version:N`: an integer N ≥ 1. Not with `source`. |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `ExecutionDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `flow_id` | string (uuid), nullable | no | The draft this execution came from, and `NULL` once that flow was deleted permanently from the trash (`FlowRepo::purge`, KI-119) — **trashing a flow does not clear it**, because `FlowRepo`'s delete is soft. A trashed flow's executions are... |
| `namespace` | string | yes |  |
| `flow_key` | string | yes | The YAML's own `id`; `flow_id` is taken by the draft's uuid above. |
| `state` | string | yes | Kestra's wire spelling — `RUNNING`, `SUCCESS`, `FAILED`, … |
| `history` | string[] | yes | The state timeline, as stored: an array of state NAMES, e.g. `["CREATED","RUNNING","SUCCESS"]`. It carries no timestamps — see [`TaskRunDto::history`], which is written by the same function. |
| `inputs` | object | yes |  |
| `seq` | integer (int64) | yes |  |
| `execution_trigger` | object, nullable | no | The trigger record, `NULL` for an API start. |
| `trigger_execution_id` | string (uuid), nullable | no |  |
| `trigger_run_ix` | integer (int32), nullable | no |  |
| `parent_execution_id` | string (uuid), nullable | no |  |
| `parent_run_ix` | integer (int32), nullable | no |  |
| `loop_index` | integer (int32), nullable | no |  |
| `loop_value` | string, nullable | no |  |
| `attempt_number` | integer (int32) | yes |  |
| `origin_offset_ms` | integer (int64) | yes |  |
| `replayed_from_execution_id` | string (uuid), nullable | no | The execution this one is a manual replay of (`POST …/replay`), `NULL` for every other start. A `CREATE_NEW_EXECUTION` retry is NOT linked here; it carries `parent_execution_id` instead. |
| `started_at` | string (date-time), nullable | no | The first time the execution entered `RUNNING`. `NULL` before it runs, for one that never ran (an SLA that cancelled it at creation), and for an execution recorded before these times existed — a UI shows that last case as estimated, never... |
| `ended_at` | string (date-time), nullable | no | When the execution entered a terminal state; `NULL` while it has not (a paused execution has none), and for an execution recorded before these times existed. Written once: later writes to a finished execution do not move it. |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |
| `labels` | LabelDto[], nullable | no | The execution's own label column; `null` for none. At start it holds the labels beyond the flow's own `labels:` (a backfill's, a replay's copy); once a `Labels` task has run it holds the full merged list, the flow's labels included. The... |
| `backfill_id` | string (uuid), nullable | no | The backfill that fired this execution (W7f), `null` otherwise. |
| `source` | string | yes | The flow source this execution runs, frozen at start. The plan is pure over it, which is why a detail page can draw the topology from this string alone. |
| `runs` | TaskRunDto[] | yes | Every task run, in `run_ix` order — the executor's creation order. |
| `outputs` | object, nullable | no | The flow's `outputs:` as the execution's end evaluated them, typed by each output's `type`; `null` when none were evaluated: the flow declares none, the execution has not ended, or the evaluation failed (the execution then ended `FAILED`... |
| `can_manage` | boolean | yes | Whether the caller may resume and replay this execution: they hold `workflow:manage` in this workspace. A detail page hides both actions when this is false; the routes still check for themselves. |
| `effective_labels` | LabelDto[] | yes | What the run sees as `labels`: the flow's, then `labels`, the later key winning; or, once a person replaced them (`POST …/labels`), exactly `labels`. Empty when the frozen source does not parse and nothing was replaced. |
| `worker_enabled` | boolean | yes | Whether this deployment runs the workflow worker (`workflow.worker_enabled`, `EGRET_WORKFLOW__WORKER_ENABLED`; off by default). **False: an execution is created and stays `RUNNING`, and nothing runs it until an administrator turns the... |
| `paused_by_hand` | boolean | yes | `true` when the execution is `PAUSED` and no task run waits: it was paused by hand (`POST …/pause`). A resume sends it on; it takes no inputs. `false` for a `Pause` task or a `LoopUntil` waiting, and for every other state. |
| `idle` | boolean | yes | `true` when the execution has ended and no task run of it is still running, `afterExecution:` runs included (`workflow.execution_is_idle`). Delete and Edit labels need it; the routes check again. |

| Status | Meaning |
|---|---|
| 200 | `source` absent or `frozen`: the execution was restarted in place, as Kestra restarts one: it keeps its id, its `FAILED` and `PAUSED` runs are reset, runs that ended `SUCCESS` keep their outputs and are not run again, and it carries the... |
| 201 | `source=current`, `source=version:N` or `revision=N`: the restart runs in a NEW execution of the chosen source (Kestra's restart with a revision). The old execution is untouched. Its runs are copied with their outputs, the `FAILED` and... |
| 400 | `invalid_source`: `source` is not `frozen`, `current` or `version:N` (N ≥ 1), `revision` is not an integer ≥ 1, or both are given. `replay_task_not_in_source`: a task the new execution keeps or runs again is missing from the chosen source,... |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace. **workflow:read is not enough.**; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 404 | No such execution in this workspace, indistinguishably from one that never existed; or its flow is in the trash or was deleted (as for a replay). `flow_version_not_found`: the flow has no published version N. |
| 409 | Nothing is written. The flow is disabled, or the chosen source (`current` or `version:N`) itself says `disabled: true` (no code, as for a replay). `not_restartable`: the execution is not `FAILED` or `PAUSED` (the message names its state).... |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/executions/{id}/resume`

Operation id: `resume_execution`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace. **workflow:read is not enough.**; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Resume execution

The `PAUSED` check is made twice: here off the scoped read (so a foreign id never reaches the unscoped worker, and the common refusal is cheap), and again by `worker::resume_with` under the execution's lock, which decides the race with the waker and with another resume. The `egret.sql` gate (D7) and the trash gate (D9) come before the body is read, so a refused resume stores nothing; once files are stored under the `Pause` run (S2), every answer but a success deletes them.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Execution id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `StartExecutionRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `inputs` | object | no | The flow's `inputs:`, as a JSON **object**. |

**Response 200 (application/json)**: `ExecutionDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `flow_id` | string (uuid), nullable | no | The draft this execution came from, and `NULL` once that flow was deleted permanently from the trash (`FlowRepo::purge`, KI-119) — **trashing a flow does not clear it**, because `FlowRepo`'s delete is soft. A trashed flow's executions are... |
| `namespace` | string | yes |  |
| `flow_key` | string | yes | The YAML's own `id`; `flow_id` is taken by the draft's uuid above. |
| `state` | string | yes | Kestra's wire spelling — `RUNNING`, `SUCCESS`, `FAILED`, … |
| `history` | string[] | yes | The state timeline, as stored: an array of state NAMES, e.g. `["CREATED","RUNNING","SUCCESS"]`. It carries no timestamps — see [`TaskRunDto::history`], which is written by the same function. |
| `inputs` | object | yes |  |
| `seq` | integer (int64) | yes |  |
| `execution_trigger` | object, nullable | no | The trigger record, `NULL` for an API start. |
| `trigger_execution_id` | string (uuid), nullable | no |  |
| `trigger_run_ix` | integer (int32), nullable | no |  |
| `parent_execution_id` | string (uuid), nullable | no |  |
| `parent_run_ix` | integer (int32), nullable | no |  |
| `loop_index` | integer (int32), nullable | no |  |
| `loop_value` | string, nullable | no |  |
| `attempt_number` | integer (int32) | yes |  |
| `origin_offset_ms` | integer (int64) | yes |  |
| `replayed_from_execution_id` | string (uuid), nullable | no | The execution this one is a manual replay of (`POST …/replay`), `NULL` for every other start. A `CREATE_NEW_EXECUTION` retry is NOT linked here; it carries `parent_execution_id` instead. |
| `started_at` | string (date-time), nullable | no | The first time the execution entered `RUNNING`. `NULL` before it runs, for one that never ran (an SLA that cancelled it at creation), and for an execution recorded before these times existed — a UI shows that last case as estimated, never... |
| `ended_at` | string (date-time), nullable | no | When the execution entered a terminal state; `NULL` while it has not (a paused execution has none), and for an execution recorded before these times existed. Written once: later writes to a finished execution do not move it. |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |
| `labels` | LabelDto[], nullable | no | The execution's own label column; `null` for none. At start it holds the labels beyond the flow's own `labels:` (a backfill's, a replay's copy); once a `Labels` task has run it holds the full merged list, the flow's labels included. The... |
| `backfill_id` | string (uuid), nullable | no | The backfill that fired this execution (W7f), `null` otherwise. |
| `source` | string | yes | The flow source this execution runs, frozen at start. The plan is pure over it, which is why a detail page can draw the topology from this string alone. |
| `runs` | TaskRunDto[] | yes | Every task run, in `run_ix` order — the executor's creation order. |
| `outputs` | object, nullable | no | The flow's `outputs:` as the execution's end evaluated them, typed by each output's `type`; `null` when none were evaluated: the flow declares none, the execution has not ended, or the evaluation failed (the execution then ended `FAILED`... |
| `can_manage` | boolean | yes | Whether the caller may resume and replay this execution: they hold `workflow:manage` in this workspace. A detail page hides both actions when this is false; the routes still check for themselves. |
| `effective_labels` | LabelDto[] | yes | What the run sees as `labels`: the flow's, then `labels`, the later key winning; or, once a person replaced them (`POST …/labels`), exactly `labels`. Empty when the frozen source does not parse and nothing was replaced. |
| `worker_enabled` | boolean | yes | Whether this deployment runs the workflow worker (`workflow.worker_enabled`, `EGRET_WORKFLOW__WORKER_ENABLED`; off by default). **False: an execution is created and stays `RUNNING`, and nothing runs it until an administrator turns the... |
| `paused_by_hand` | boolean | yes | `true` when the execution is `PAUSED` and no task run waits: it was paused by hand (`POST …/pause`). A resume sends it on; it takes no inputs. `false` for a `Pause` task or a `LoopUntil` waiting, and for every other state. |
| `idle` | boolean | yes | `true` when the execution has ended and no task run of it is still running, `afterExecution:` runs included (`workflow.execution_is_idle`). Delete and Edit labels need it; the routes check again. |

| Status | Meaning |
|---|---|
| 200 | Paused by hand: the execution is `RUNNING` again and runs on. A `Pause` waiting: the first one in run order ends `SUCCESS` with `outputs.onResume` (the checked values; a SECRET value is `******`, a FILE value the URI of the file stored... |
| 400 | `resume_inputs_unexpected`: inputs (or any multipart part) were sent, and the execution is paused by hand, the waiting Pause declares no `onResume`, or no Pause waits (only a `LoopUntil`). No code: `inputs` is not a JSON object; an input is... |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace. **workflow:read is not enough.**; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 404 | No such execution in this workspace, indistinguishably from one that never existed; or its flow is in the trash, or no longer exists at all. A disabled flow is not refused. |
| 409 | `not_paused`: the execution is not PAUSED, or its pause ended before the resume took the execution's lock. No code: it is PAUSED only because a `LoopUntil` waits for its next iteration and no `Pause` task is waiting; or what waits changed... |
| 413 | An uploaded file is over `workflow.storage.max_file_bytes`, a text part is over 1 MiB, or the JSON body is over 2 MiB. Nothing is written. |
| 415 | A `Content-Type` that is neither `application/json` nor `multipart/form-data`. |
| 500 | Internal error |
| 503 | Internal storage failed while an uploaded file was being stored. Nothing is written; the request can be retried. |

## POST `/api/ws/{workspace}/workflows/executions/{id}/resume/validate`

Operation id: `validate_resume_inputs`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission (the resume's), or the workflows module is disabled for this workspace..

Validate resume inputs

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Execution id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `StartExecutionRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `inputs` | object | no | The flow's `inputs:`, as a JSON **object**. |

**Response 200 (application/json)**: `ValidateInputsDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | The flow's `id:` (its key, not the draft's UUID). |
| `namespace` | string | yes |  |
| `inputs` | InputValidationDto[] | yes | Every declared input, in declared order (a repeated id keeps its first declaration), disabled ones included. |
| `checks` | object[] | yes | The flow's `checks:`; always empty here -- validate-inputs does not evaluate them (checks are enforced at execution start). |

| Status | Meaning |
|---|---|
| 200 | Every `onResume` input of the first waiting Pause, with the start check's errors; an empty body answers each with its default; an empty list when the execution is paused by hand or the Pause has no `onResume`. Nothing is stored: a file part... |
| 400 | `inputs` is not a JSON object, or a multipart part names no `onResume` input of the waiting Pause, names one twice, carries a file for a non-`FILE` input or with an extension that input does not allow, or is not readable. |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission (the resume's), or the workflows module is disabled for this workspace. |
| 404 | No such execution in this workspace; or its flow is in the trash, or no longer exists at all, as the resume answers. |
| 409 | `not_paused`: the execution is not PAUSED. |
| 413 | A part or the body is over its cap, as the resume's. |
| 415 | A `Content-Type` that is neither `application/json` nor `multipart/form-data`. |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/executions/{id}/status`

Operation id: `set_execution_status`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace. **workflow:read is not enough.**; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Change an execution's status

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Execution id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `StateChangeBody`

| Field | Type | Required | Description |
|---|---|---|---|
| `state` | StateChangeTarget | yes | The state to set: `SUCCESS`, `WARNING`, `FAILED` or `CANCELLED`. |

**Response 200 (application/json)**: `ExecutionDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `flow_id` | string (uuid), nullable | no | The draft this execution came from, and `NULL` once that flow was deleted permanently from the trash (`FlowRepo::purge`, KI-119) — **trashing a flow does not clear it**, because `FlowRepo`'s delete is soft. A trashed flow's executions are... |
| `namespace` | string | yes |  |
| `flow_key` | string | yes | The YAML's own `id`; `flow_id` is taken by the draft's uuid above. |
| `state` | string | yes | Kestra's wire spelling — `RUNNING`, `SUCCESS`, `FAILED`, … |
| `history` | string[] | yes | The state timeline, as stored: an array of state NAMES, e.g. `["CREATED","RUNNING","SUCCESS"]`. It carries no timestamps — see [`TaskRunDto::history`], which is written by the same function. |
| `inputs` | object | yes |  |
| `seq` | integer (int64) | yes |  |
| `execution_trigger` | object, nullable | no | The trigger record, `NULL` for an API start. |
| `trigger_execution_id` | string (uuid), nullable | no |  |
| `trigger_run_ix` | integer (int32), nullable | no |  |
| `parent_execution_id` | string (uuid), nullable | no |  |
| `parent_run_ix` | integer (int32), nullable | no |  |
| `loop_index` | integer (int32), nullable | no |  |
| `loop_value` | string, nullable | no |  |
| `attempt_number` | integer (int32) | yes |  |
| `origin_offset_ms` | integer (int64) | yes |  |
| `replayed_from_execution_id` | string (uuid), nullable | no | The execution this one is a manual replay of (`POST …/replay`), `NULL` for every other start. A `CREATE_NEW_EXECUTION` retry is NOT linked here; it carries `parent_execution_id` instead. |
| `started_at` | string (date-time), nullable | no | The first time the execution entered `RUNNING`. `NULL` before it runs, for one that never ran (an SLA that cancelled it at creation), and for an execution recorded before these times existed — a UI shows that last case as estimated, never... |
| `ended_at` | string (date-time), nullable | no | When the execution entered a terminal state; `NULL` while it has not (a paused execution has none), and for an execution recorded before these times existed. Written once: later writes to a finished execution do not move it. |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |
| `labels` | LabelDto[], nullable | no | The execution's own label column; `null` for none. At start it holds the labels beyond the flow's own `labels:` (a backfill's, a replay's copy); once a `Labels` task has run it holds the full merged list, the flow's labels included. The... |
| `backfill_id` | string (uuid), nullable | no | The backfill that fired this execution (W7f), `null` otherwise. |
| `source` | string | yes | The flow source this execution runs, frozen at start. The plan is pure over it, which is why a detail page can draw the topology from this string alone. |
| `runs` | TaskRunDto[] | yes | Every task run, in `run_ix` order — the executor's creation order. |
| `outputs` | object, nullable | no | The flow's `outputs:` as the execution's end evaluated them, typed by each output's `type`; `null` when none were evaluated: the flow declares none, the execution has not ended, or the evaluation failed (the execution then ended `FAILED`... |
| `can_manage` | boolean | yes | Whether the caller may resume and replay this execution: they hold `workflow:manage` in this workspace. A detail page hides both actions when this is false; the routes still check for themselves. |
| `effective_labels` | LabelDto[] | yes | What the run sees as `labels`: the flow's, then `labels`, the later key winning; or, once a person replaced them (`POST …/labels`), exactly `labels`. Empty when the frozen source does not parse and nothing was replaced. |
| `worker_enabled` | boolean | yes | Whether this deployment runs the workflow worker (`workflow.worker_enabled`, `EGRET_WORKFLOW__WORKER_ENABLED`; off by default). **False: an execution is created and stays `RUNNING`, and nothing runs it until an administrator turns the... |
| `paused_by_hand` | boolean | yes | `true` when the execution is `PAUSED` and no task run waits: it was paused by hand (`POST …/pause`). A resume sends it on; it takes no inputs. `false` for a `Pause` task or a `LoopUntil` waiting, and for every other state. |
| `idle` | boolean | yes | `true` when the execution has ended and no task run of it is still running, `afterExecution:` runs included (`workflow.execution_is_idle`). Delete and Edit labels need it; the routes check again. |

| Status | Meaning |
|---|---|
| 200 | The execution took the status (Kestra's change-state): the state is appended to its history and the execution settles on from it; no task run is touched and no label is added. The body is its detail afterwards. |
| 400 | The body is not valid JSON, is not `\{"state": ...\}` with exactly one of `SUCCESS`, `WARNING`, `FAILED`, `CANCELLED` (upper case), or has another field (always 400, never 422); or the execution is a **loop iteration** (no code; the message... |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace. **workflow:read is not enough.**; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 404 | No such execution in this workspace, indistinguishably from one that never existed |
| 409 | Nothing is written. The worker checks, in this order: loop iteration (the 400 above), `not_restartable` (the execution has not ended, or ended `KILLED`; the message names its state), `after_execution_running` (the execution has ended but... |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/executions/{id}/task-runs/{task_run_id}/eval`

Operation id: `eval_task_run_expression`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:read permission, or the workflows module is disabled for this workspace.

Evaluate an expression against a task run

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Execution id |
| `task_run_id` | path | string (uuid) | yes | Task run id |
| `workspace` | path | string | yes |  |

**Request body (text/plain)**: `string`

**Response 200 (application/json)**: `EvalResultDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `result` | string, nullable | no | The rendered string, when the expression rendered. |
| `error` | string, nullable | no | The render error's message, when it did not. A SECRET expression (`\{\{ secret('X') \}\}`) arrives here, never as a `result`. |

| Status | Meaning |
|---|---|
| 200 | The render result in the task-run context: the execution context plus `task` and `taskrun`. `\{result\}` on success, `\{error\}` on a render error (200, not 400); a SECRET expression is sealed and arrives as `error`. |
| 400 | `\{id\}` or `\{task_run_id\}` is not a UUID |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission, or the workflows module is disabled for this workspace |
| 404 | No such execution in this workspace, or no task run of it with this id |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/executions/{id}/task-runs/{task_run_id}/state`

Operation id: `set_task_run_state`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace. **workflow:read is not enough.**; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Set a task run's state

The scoped read keeps a foreign execution, and a run that is not this execution's, from reaching the worker. The worker decides the rest under the execution's lock. The audit record's `from_state` is the RUN's state before the change.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Execution id |
| `task_run_id` | path | string (uuid) | yes | Task run id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `StateChangeBody`

| Field | Type | Required | Description |
|---|---|---|---|
| `state` | StateChangeTarget | yes | The state to set: `SUCCESS`, `WARNING`, `FAILED` or `CANCELLED`. |

**Response 200 (application/json)**: `ExecutionDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `flow_id` | string (uuid), nullable | no | The draft this execution came from, and `NULL` once that flow was deleted permanently from the trash (`FlowRepo::purge`, KI-119) — **trashing a flow does not clear it**, because `FlowRepo`'s delete is soft. A trashed flow's executions are... |
| `namespace` | string | yes |  |
| `flow_key` | string | yes | The YAML's own `id`; `flow_id` is taken by the draft's uuid above. |
| `state` | string | yes | Kestra's wire spelling — `RUNNING`, `SUCCESS`, `FAILED`, … |
| `history` | string[] | yes | The state timeline, as stored: an array of state NAMES, e.g. `["CREATED","RUNNING","SUCCESS"]`. It carries no timestamps — see [`TaskRunDto::history`], which is written by the same function. |
| `inputs` | object | yes |  |
| `seq` | integer (int64) | yes |  |
| `execution_trigger` | object, nullable | no | The trigger record, `NULL` for an API start. |
| `trigger_execution_id` | string (uuid), nullable | no |  |
| `trigger_run_ix` | integer (int32), nullable | no |  |
| `parent_execution_id` | string (uuid), nullable | no |  |
| `parent_run_ix` | integer (int32), nullable | no |  |
| `loop_index` | integer (int32), nullable | no |  |
| `loop_value` | string, nullable | no |  |
| `attempt_number` | integer (int32) | yes |  |
| `origin_offset_ms` | integer (int64) | yes |  |
| `replayed_from_execution_id` | string (uuid), nullable | no | The execution this one is a manual replay of (`POST …/replay`), `NULL` for every other start. A `CREATE_NEW_EXECUTION` retry is NOT linked here; it carries `parent_execution_id` instead. |
| `started_at` | string (date-time), nullable | no | The first time the execution entered `RUNNING`. `NULL` before it runs, for one that never ran (an SLA that cancelled it at creation), and for an execution recorded before these times existed — a UI shows that last case as estimated, never... |
| `ended_at` | string (date-time), nullable | no | When the execution entered a terminal state; `NULL` while it has not (a paused execution has none), and for an execution recorded before these times existed. Written once: later writes to a finished execution do not move it. |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |
| `labels` | LabelDto[], nullable | no | The execution's own label column; `null` for none. At start it holds the labels beyond the flow's own `labels:` (a backfill's, a replay's copy); once a `Labels` task has run it holds the full merged list, the flow's labels included. The... |
| `backfill_id` | string (uuid), nullable | no | The backfill that fired this execution (W7f), `null` otherwise. |
| `source` | string | yes | The flow source this execution runs, frozen at start. The plan is pure over it, which is why a detail page can draw the topology from this string alone. |
| `runs` | TaskRunDto[] | yes | Every task run, in `run_ix` order — the executor's creation order. |
| `outputs` | object, nullable | no | The flow's `outputs:` as the execution's end evaluated them, typed by each output's `type`; `null` when none were evaluated: the flow declares none, the execution has not ended, or the evaluation failed (the execution then ended `FAILED`... |
| `can_manage` | boolean | yes | Whether the caller may resume and replay this execution: they hold `workflow:manage` in this workspace. A detail page hides both actions when this is false; the routes still check for themselves. |
| `effective_labels` | LabelDto[] | yes | What the run sees as `labels`: the flow's, then `labels`, the later key winning; or, once a person replaced them (`POST …/labels`), exactly `labels`. Empty when the frozen source does not parse and nothing was replaced. |
| `worker_enabled` | boolean | yes | Whether this deployment runs the workflow worker (`workflow.worker_enabled`, `EGRET_WORKFLOW__WORKER_ENABLED`; off by default). **False: an execution is created and stays `RUNNING`, and nothing runs it until an administrator turns the... |
| `paused_by_hand` | boolean | yes | `true` when the execution is `PAUSED` and no task run waits: it was paused by hand (`POST …/pause`). A resume sends it on; it takes no inputs. `false` for a `Pause` task or a `LoopUntil` waiting, and for every other state. |
| `idle` | boolean | yes | `true` when the execution has ended and no task run of it is still running, `afterExecution:` runs included (`workflow.execution_is_idle`). Delete and Edit labels need it; the routes check again. |

| Status | Meaning |
|---|---|
| 200 | The task run took the state (Kestra's mark-as): its outputs are kept, its ancestors are reopened and the execution runs on from `RESTARTED` (or ends `CANCELLED` for a `CANCELLED` target), with the label `system.restarted: true`. The body is... |
| 400 | The body is not valid JSON, is not `\{"state": ...\}` with exactly one of `SUCCESS`, `WARNING`, `FAILED`, `CANCELLED` (upper case), or has another field (always 400, never 422); or the execution is a **loop iteration** (no code; the message... |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace. **workflow:read is not enough.**; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 404 | No such execution in this workspace, or no task run of it with this id (one removed by a restart counts as none); or its flow is in the trash or was deleted (as for a replay) |
| 409 | Nothing is written. The flow is disabled (no code, as for a replay). The worker then checks, in this order: loop iteration (the 400 above), `files_pruned`, `after_execution_running` (the execution has ended but its `afterExecution:` still... |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/executions/{id}/unqueue`

Operation id: `unqueue_execution`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace..

Unqueue execution

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Execution id |
| `state` | query | string | no | The terminal state the queued execution(s) move to, as an execution state wire value (`CANCELLED`, `FAILED`, `KILLED`, `SUCCESS`, ...). Default `CANCELLED`. A non-terminal state is 400 `unqueue_state_not_terminal`. |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `ExecutionDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `flow_id` | string (uuid), nullable | no | The draft this execution came from, and `NULL` once that flow was deleted permanently from the trash (`FlowRepo::purge`, KI-119) — **trashing a flow does not clear it**, because `FlowRepo`'s delete is soft. A trashed flow's executions are... |
| `namespace` | string | yes |  |
| `flow_key` | string | yes | The YAML's own `id`; `flow_id` is taken by the draft's uuid above. |
| `state` | string | yes | Kestra's wire spelling — `RUNNING`, `SUCCESS`, `FAILED`, … |
| `history` | string[] | yes | The state timeline, as stored: an array of state NAMES, e.g. `["CREATED","RUNNING","SUCCESS"]`. It carries no timestamps — see [`TaskRunDto::history`], which is written by the same function. |
| `inputs` | object | yes |  |
| `seq` | integer (int64) | yes |  |
| `execution_trigger` | object, nullable | no | The trigger record, `NULL` for an API start. |
| `trigger_execution_id` | string (uuid), nullable | no |  |
| `trigger_run_ix` | integer (int32), nullable | no |  |
| `parent_execution_id` | string (uuid), nullable | no |  |
| `parent_run_ix` | integer (int32), nullable | no |  |
| `loop_index` | integer (int32), nullable | no |  |
| `loop_value` | string, nullable | no |  |
| `attempt_number` | integer (int32) | yes |  |
| `origin_offset_ms` | integer (int64) | yes |  |
| `replayed_from_execution_id` | string (uuid), nullable | no | The execution this one is a manual replay of (`POST …/replay`), `NULL` for every other start. A `CREATE_NEW_EXECUTION` retry is NOT linked here; it carries `parent_execution_id` instead. |
| `started_at` | string (date-time), nullable | no | The first time the execution entered `RUNNING`. `NULL` before it runs, for one that never ran (an SLA that cancelled it at creation), and for an execution recorded before these times existed — a UI shows that last case as estimated, never... |
| `ended_at` | string (date-time), nullable | no | When the execution entered a terminal state; `NULL` while it has not (a paused execution has none), and for an execution recorded before these times existed. Written once: later writes to a finished execution do not move it. |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |
| `labels` | LabelDto[], nullable | no | The execution's own label column; `null` for none. At start it holds the labels beyond the flow's own `labels:` (a backfill's, a replay's copy); once a `Labels` task has run it holds the full merged list, the flow's labels included. The... |
| `backfill_id` | string (uuid), nullable | no | The backfill that fired this execution (W7f), `null` otherwise. |
| `source` | string | yes | The flow source this execution runs, frozen at start. The plan is pure over it, which is why a detail page can draw the topology from this string alone. |
| `runs` | TaskRunDto[] | yes | Every task run, in `run_ix` order — the executor's creation order. |
| `outputs` | object, nullable | no | The flow's `outputs:` as the execution's end evaluated them, typed by each output's `type`; `null` when none were evaluated: the flow declares none, the execution has not ended, or the evaluation failed (the execution then ended `FAILED`... |
| `can_manage` | boolean | yes | Whether the caller may resume and replay this execution: they hold `workflow:manage` in this workspace. A detail page hides both actions when this is false; the routes still check for themselves. |
| `effective_labels` | LabelDto[] | yes | What the run sees as `labels`: the flow's, then `labels`, the later key winning; or, once a person replaced them (`POST …/labels`), exactly `labels`. Empty when the frozen source does not parse and nothing was replaced. |
| `worker_enabled` | boolean | yes | Whether this deployment runs the workflow worker (`workflow.worker_enabled`, `EGRET_WORKFLOW__WORKER_ENABLED`; off by default). **False: an execution is created and stays `RUNNING`, and nothing runs it until an administrator turns the... |
| `paused_by_hand` | boolean | yes | `true` when the execution is `PAUSED` and no task run waits: it was paused by hand (`POST …/pause`). A resume sends it on; it takes no inputs. `false` for a `Pause` task or a `LoopUntil` waiting, and for every other state. |
| `idle` | boolean | yes | `true` when the execution has ended and no task run of it is still running, `afterExecution:` runs included (`workflow.execution_is_idle`). Delete and Edit labels need it; the routes check again. |

| Status | Meaning |
|---|---|
| 200 | The execution left the queue for the target terminal state (`CANCELLED` unless `?state=` says otherwise). It never runs. The body is its detail afterwards. |
| 400 | `unqueue_state_not_terminal`: `?state=` is not a terminal state (or not an execution state at all). Nothing is written. |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace. |
| 404 | No such execution in this workspace, indistinguishably from one that never existed. |
| 409 | `not_queued`: the execution is not `QUEUED` (the message names the state). Nothing is written. |
| 500 | Internal error |

## GET `/api/ws/{workspace}/workflows/flows`

Operation id: `list_flows`. Auth: Session cookie. Forbidden (403): Missing workflow:read permission, or the workflows module is disabled for this workspace.

List flows

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `folder_id` | query | string (uuid) | no | List only flows in this folder |
| `namespace` | query | string | no | List only flows in this namespace |
| `state` | query | string | no | List only flows in this state (draft, live, disabled) |
| `trashed` | query | boolean | no | `true` lists only the flows in the trash; absent or `false`, only the others |

**Response 200 (application/json)**: array of `FlowListItemDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `folder_id` | string (uuid), nullable | no |  |
| `namespace` | string | yes |  |
| `flow_id` | string | yes |  |
| `state` | string | yes |  |
| `live_version_id` | string (uuid), nullable | no |  |
| `created_by` | string (uuid), nullable | no |  |
| `created_by_name` | string, nullable | no | The creator's display name: the profile name, else the email. Null when `created_by` is null or the user no longer exists (W7a spec §7.4). |
| `latest_version` | integer (int32), nullable | no | The flow's highest version number; null when it has none. Versions are snapshots to compare and restore: executions run the saved draft (W7a spec §4, §5.3). |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |
| `deleted_at` | string (date-time), nullable | no | When the flow was moved to the trash; null for a flow that is not in it (KI-119: `GET /flows?trashed=true` lists only these). |

| Status | Meaning |
|---|---|
| 200 | Flow drafts in the workspace, newest first |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission, or the workflows module is disabled for this workspace |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/flows`

Operation id: `create_flow`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace, or the flow calls secret() and the caller lacks workflow:use_secrets; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`); a folder the caller may not write to: `code: folder_write_required`.

Create flow

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |

**Request body (application/json)**: `CreateFlowRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `source` | string | yes | The flow's YAML, byte for byte. `namespace`/`flow_id` are DERIVED from it (parsed, never accepted as separate body fields) so the stored identity can never disagree with what the YAML itself declares. |
| `folder_id` | string (uuid), nullable | no |  |

**Response 201 (application/json)**: `FlowDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `folder_id` | string (uuid), nullable | no |  |
| `namespace` | string | yes |  |
| `flow_id` | string | yes |  |
| `source` | string | yes |  |
| `plan` | object | yes |  |
| `state` | string | yes |  |
| `live_version_id` | string (uuid), nullable | no |  |
| `created_by` | string (uuid), nullable | no |  |
| `created_by_name` | string, nullable | no | The creator's display name: the profile name, else the email. Null when `created_by` is null or the user no longer exists (W7a spec §7.4). |
| `latest_version` | integer (int32), nullable | no | The flow's highest version number; null when it has none. Versions are snapshots to compare and restore: executions run the saved draft (W7a spec §4, §5.3). |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |
| `validation` | ValidationReportDto | yes | A flow's validation report, over the wire. Errors block publish; warnings do not — see [`ValidationReport`]'s own doc comment. |
| `can_manage` | boolean | yes | Whether the caller may save, publish, run and delete this flow: they hold `workflow:manage` in this workspace. An editor opens read-only when this is false; every mutating route still checks for itself. |
| `worker_enabled` | boolean | yes | Whether this deployment runs the workflow worker (`workflow.worker_enabled`, `EGRET_WORKFLOW__WORKER_ENABLED`; off by default). **False: an execution is created and stays `RUNNING`, and nothing runs it until an administrator turns the... |
| `concurrency` | Concurrency | no |  |
| `managed_by` | string, nullable | no | Which part of egret owns this flow (`"dbt"`: the schedule of a dbt job), or null for a flow a person wrote. An owned flow is hidden from the flow list, search and export, can be read here, and refuses every change through this API with `409... |

| Status | Meaning |
|---|---|
| 201 | Draft created, with its validation report |
| 400 | The YAML does not parse, or holds a task only egret's own flow of a dbt job may hold (`io.egret.dbt.RunJob`, or a `Subflow` into the `egret.dbt` namespace): `flow_system_managed` |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace, or the flow calls secret() and the caller lacks workflow:use_secrets; the legacy workflow API is read-only (403 with code... |
| 409 | A flow with this namespace and id already exists in the workspace |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/flows/delete/by-ids`

Operation id: `delete_flows_by_ids`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Delete flows by IDs

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |

**Request body (application/json)**: array of `string (uuid)`

**Response 200 (application/json)**: `BulkResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `count` | integer | yes |  |

| Status | Meaning |
|---|---|
| 200 | Every listed flow was moved to the trash, as `DELETE /flows/\{id\}` does (restorable). |
| 400 | Nothing was deleted: `too_many` (more than 1000 ids) or an `invalids` list naming every id that is missing, in another workspace, already in the trash or not yours to manage. A divergence from Kestra, which reports a per-flow count. |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/flows/delete/by-query`

Operation id: `delete_flows_by_query`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Delete flows matching a filter

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `folder_id` | query | string (uuid) | no | Only flows in this folder |
| `namespace` | query | string | no | Only flows in this namespace |
| `state` | query | string | no | Only flows in this state (draft, live, disabled) |

**Response 200 (application/json)**: `BulkResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `count` | integer | yes |  |

| Status | Meaning |
|---|---|
| 200 | Every flow the filter matches (outside the trash) was moved to the trash. |
| 400 | Nothing was deleted: `too_many` (the filter matches more than 1000) or an `invalids` list. |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/flows/disable/by-ids`

Operation id: `disable_flows_by_ids`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Disable flows by IDs

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |

**Request body (application/json)**: array of `string (uuid)`

**Response 200 (application/json)**: `BulkResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `count` | integer | yes |  |

| Status | Meaning |
|---|---|
| 200 | Every listed flow is disabled: its draft source now says `disabled: true`. Saves the DRAFT; nothing is published, so a published version keeps running until the flow is published again. |
| 400 | Nothing was changed: `too_many` (more than 1000 ids) or an `invalids` list naming every id that is missing, in another workspace, in the trash or not yours to manage. A divergence from Kestra, which reports a per-flow count. |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/flows/disable/by-query`

Operation id: `disable_flows_by_query`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Disable flows matching a filter

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `folder_id` | query | string (uuid) | no | Only flows in this folder |
| `namespace` | query | string | no | Only flows in this namespace |
| `state` | query | string | no | Only flows in this state (draft, live, disabled) |

**Response 200 (application/json)**: `BulkResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `count` | integer | yes |  |

| Status | Meaning |
|---|---|
| 200 | Every flow the filter matches (outside the trash) is disabled, as `disable/by-ids`. |
| 400 | Nothing was changed: `too_many` (the filter matches more than 1000) or an `invalids` list. |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/flows/enable/by-ids`

Operation id: `enable_flows_by_ids`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Enable flows by IDs

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |

**Request body (application/json)**: array of `string (uuid)`

**Response 200 (application/json)**: `BulkResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `count` | integer | yes |  |

| Status | Meaning |
|---|---|
| 200 | Every listed flow is enabled: its draft source no longer says `disabled: true` (the key is removed). A flow already enabled is left untouched. Saves the DRAFT; nothing is published. |
| 400 | Nothing was changed: `too_many` (more than 1000 ids) or an `invalids` list naming every id that is missing, in another workspace, in the trash or not yours to manage. A divergence from Kestra, which reports a per-flow count. |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/flows/enable/by-query`

Operation id: `enable_flows_by_query`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Enable flows matching a filter

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `folder_id` | query | string (uuid) | no | Only flows in this folder |
| `namespace` | query | string | no | Only flows in this namespace |
| `state` | query | string | no | Only flows in this state (draft, live, disabled) |

**Response 200 (application/json)**: `BulkResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `count` | integer | yes |  |

| Status | Meaning |
|---|---|
| 200 | Every flow the filter matches (outside the trash) is enabled, as `enable/by-ids`. |
| 400 | Nothing was changed: `too_many` (the filter matches more than 1000) or an `invalids` list. |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/flows/export/by-ids`

Operation id: `export_flows_by_ids`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:read permission (on the workspace, or on one of the flows), or the workflows module is disabled for this workspace.

Export flows by IDs

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |

**Request body (application/json)**: array of `string (uuid)`

**Response 200 (application/zip)**: `ZipBytes`

| Status | Meaning |
|---|---|
| 200 | A zip of the named flows' DRAFT sources, one entry per flow named `\{namespace\}.\{flow_id\}.yaml` (Kestra's by-ids layout). `Content-Type: application/zip`, `Content-Disposition: attachment; filename="flows.zip"` |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission (on the workspace, or on one of the flows), or the workflows module is disabled for this workspace |
| 404 | An id names no flow in this workspace; nothing is exported (a flow managed by egret, as the flow of a dbt job schedule is, answers the same) |
| 500 | Internal error |

## GET `/api/ws/{workspace}/workflows/flows/export/by-query`

Operation id: `export_flows_by_query`. Auth: Session cookie. Forbidden (403): Missing workflow:read permission, or the workflows module is disabled for this workspace.

Export flows matching a filter

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `folder_id` | query | string (uuid) | no | Export only flows in this folder |
| `namespace` | query | string | no | Export only flows in this namespace |
| `state` | query | string | no | Export only flows in this state (draft, live, disabled) |
| `trashed` | query | boolean | no | `true` exports only the flows in the trash; absent or `false`, only the others |

**Response 200 (application/zip)**: `ZipBytes`

| Status | Meaning |
|---|---|
| 200 | A zip of the matching flows' DRAFT sources (what `GET /flows/\{id\}` returns as `source`), one entry per flow named `\{namespace\}-\{flow_id\}.yml` (Kestra's by-query layout). No match is a valid empty archive. `Content-Type: application/zip`,... |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission, or the workflows module is disabled for this workspace |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/flows/graph`

Operation id: `graph_unsaved_flow`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace.

Get the graph of an unsaved flow

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `subflows` | query | string[] | no | Uids of `Subflow` nodes to expand in place, repeated (`subflows=a&subflows=b`). A uid inside an expansion is `\{subflow_uid\}/\{child_uid\}`; a uid that names no `Subflow` node is ignored |

**Request body (application/json)**: `FlowGraphRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `source` | string | yes |  |

**Response 200 (application/json)**: `FlowGraph`

| Field | Type | Required | Description |
|---|---|---|---|
| `nodes` | Node[] | yes |  |
| `edges` | Edge[] | yes |  |
| `clusters` | Cluster[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | The topology of the unsaved YAML. A flow that parses but fails validation still gets its graph; its refused tasks carry `refusal`. Nothing is written |
| 400 | The YAML does not parse; the message carries the line and column |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace |
| 422 | The graph, counted after expansion, has more than 5,000 nodes; the message names the count |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/flows/import`

Operation id: `import_flows`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Import flows

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `failOnError` | query | boolean | no | Default `true`: any invalid document refuses the whole upload (400, nothing written). `false`: import the valid documents and list the rest in `failed`. |

**Request body (multipart/form-data)**: `ImportFlowsMultipart`

| Field | Type | Required | Description |
|---|---|---|---|
| `fileUpload` | string (binary) | yes | A YAML file of one or more flows separated by `---` lines. |

**Response 200 (application/json)**: `ImportFlowsResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `imported` | ImportedFlowDto[] | yes |  |
| `failed` | ImportFailedDto[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | Each valid document was created (new namespace + id) or its draft updated (existing). DRAFTS only: nothing is published. `failed` lists the documents refused when `failOnError=false`. |
| 400 | Nothing was written: the upload is not a readable multipart file, has no documents, has more than 1000, or (with `failOnError=true`, the default) an `invalids` list names every document that does not parse, is a duplicate identity, calls... |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 500 | Internal error |

## GET `/api/ws/{workspace}/workflows/flows/source`

Operation id: `search_flow_sources`. Auth: Session cookie. Forbidden (403): Missing workflow:read permission, or the workflows module is disabled for this workspace.

Search flow sources

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `q` | query | string | yes | The text (or pattern, with `regex`) to look for in the flows' DRAFT sources |
| `case_sensitive` | query | boolean | no | Match case (default: no) |
| `whole_word` | query | boolean | no | Match whole words only |
| `regex` | query | boolean | no | Treat `q` as a regular expression |
| `folder_id` | query | string (uuid) | no | Only flows in this folder |
| `namespace` | query | string | no | Only flows in this namespace |
| `state` | query | string | no | Only flows in this state (draft, live, disabled) |
| `scope` | query | SourceScope | no | Only look inside this top-level block: ALL (default), TASKS, TRIGGERS or INPUTS |
| `page` | query | integer | no | 1-based page (default 1) |
| `size` | query | integer | no | Flows per page (default 10, at most 500) |

**Response 200 (application/json)**: `SourceSearchResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `results` | SourceSearchResult[] | yes | The requested page of matching flows. |
| `total` | integer | yes | Matching flows in all, before paging. |

| Status | Meaning |
|---|---|
| 200 | One page of the flows (outside the trash) whose draft source matches, each with its matching lines and whether the caller may edit it; `total` counts every matching flow. Read-only. |
| 400 | `q` is empty, or not a valid pattern |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission, or the workflows module is disabled for this workspace |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/flows/source/replace`

Operation id: `apply_flow_source_replace`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Replace text across flow sources

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |

**Request body (application/json)**: `SourceReplaceRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `query` | string | yes | The text (or, with `regex`, the pattern) to look for. |
| `case_sensitive` | boolean | no |  |
| `whole_word` | boolean | no |  |
| `regex` | boolean | no | Treat `query` as a regular expression (and `$1`-style references in a replacement as capture groups). |
| `replacement` | string | yes | What replaces each match (`$1`-style groups with `regex`). |
| `ids` | string (uuid)[], nullable | no | The flows to rewrite (at most 1000). Absent: every flow the filter below selects that has a match. |
| `folder_id` | string (uuid), nullable | no |  |
| `namespace` | string, nullable | no |  |
| `state` | string, nullable | no |  |
| `scope` | SourceScope | no | Only replace inside this top-level block (default `ALL`). |

**Response 200 (application/json)**: `BulkResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `count` | integer | yes |  |

| Status | Meaning |
|---|---|
| 200 | Every targeted flow's draft source was rewritten (`count` flows). DRAFTS only: nothing is published, so a published version keeps running until the flow is published again. |
| 400 | Nothing was changed: `too_many` (more than 1000 ids), an invalid query, or an `invalids` list naming every id that is missing, trashed, not yours to manage, has no match, or would not be a valid flow after the replacement. A divergence from... |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/flows/source/replace/line`

Operation id: `apply_flow_source_replace_line`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Replace one match in a flow source

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |

**Request body (application/json)**: `SourceReplaceLineRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `query` | string | yes | The text (or, with `regex`, the pattern) to look for. |
| `case_sensitive` | boolean | no |  |
| `whole_word` | boolean | no |  |
| `regex` | boolean | no | Treat `query` as a regular expression (and `$1`-style references in a replacement as capture groups). |
| `replacement` | string | yes | What replaces the match (`$1`-style groups with `regex`). |
| `namespace` | string | yes | The flow's namespace. |
| `id` | string | yes | The flow's id (its `id:` in the source, not the egret UUID). |
| `line` | integer | yes | 1-based line of the match (min 1). |
| `column` | integer | yes | 1-based column of the first character of the match, the same convention as `SourceMatch.column`. Kestra's is 0-based. |
| `scope` | SourceScope | no | Only a match inside this top-level block counts (default `ALL`). |

**Response 200 (application/json)**: `SourceReplaceLineResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `updated` | SourceReplaceUpdated[] | yes | The flow rewritten (empty when skipped). |
| `skipped` | SourceReplaceSkipped[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | Replaces the ONE match that starts at `line`/`column` (1-based) of the flow's draft source. Always 200: when nothing is written the flow is listed in `skipped` with a reason (unknown flow, in the trash, not yours to manage, no match at that... |
| 400 | `query` is empty or not a valid pattern, or `line` is 0 |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/flows/source/replace/preview`

Operation id: `preview_flow_source_replace`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:read permission, or the workflows module is disabled for this workspace.

Preview a flow source replace

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |

**Request body (application/json)**: `SourceReplaceRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `query` | string | yes | The text (or, with `regex`, the pattern) to look for. |
| `case_sensitive` | boolean | no |  |
| `whole_word` | boolean | no |  |
| `regex` | boolean | no | Treat `query` as a regular expression (and `$1`-style references in a replacement as capture groups). |
| `replacement` | string | yes | What replaces each match (`$1`-style groups with `regex`). |
| `ids` | string (uuid)[], nullable | no | The flows to rewrite (at most 1000). Absent: every flow the filter below selects that has a match. |
| `folder_id` | string (uuid), nullable | no |  |
| `namespace` | string, nullable | no |  |
| `state` | string, nullable | no |  |
| `scope` | SourceScope | no | Only replace inside this top-level block (default `ALL`). |

**Response 200 (application/json)**: `SourceReplacePreviewResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `changes` | SourceReplacePreviewItem[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | What the apply would write, per flow with a match: the source before and after and whether `after` is still a valid flow. Nothing is written. |
| 400 | `query` is empty or not a valid pattern, or more than 1000 ids |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission, or the workflows module is disabled for this workspace |
| 404 | An id names no flow in this workspace |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/flows/validate`

Operation id: `validate_unsaved_flow`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace.

Validate an unsaved flow

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |

**Request body (application/json)**: `ValidateFlowRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `source` | string | yes |  |

**Response 200 (application/json)**: `ValidationReportDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `errors` | FindingDto[] | yes |  |
| `warnings` | FindingDto[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | The validation report of a source that belongs to no saved flow yet (the create page). The same report `POST /flows/\{id\}/validate` gives for the same source; nothing is written |
| 400 | The YAML does not parse; the message carries the line and column |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/flows/validate/task`

Operation id: `validate_flow_task`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace.

Validate a flow task

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |

**Request body (application/json)**: `object`

**Response 200 (application/json)**: `ValidateFragmentDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `constraints` | string, nullable | no | Null when the fragment has no error; otherwise one line per error. |
| `errors` | FindingDto[] | yes |  |
| `warnings` | FindingDto[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | Kestra's `validate/task` shape. **Always 200**, valid or not: `constraints` is null for a clean task, else the violations; `errors`/`warnings` are the structured findings at the task's own path (relative to it). A body that is not a task... |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/flows/validate/trigger`

Operation id: `validate_flow_trigger`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace.

Validate a flow trigger

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |

**Request body (application/json)**: `object`

**Response 200 (application/json)**: `ValidateFragmentDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `constraints` | string, nullable | no | Null when the fragment has no error; otherwise one line per error. |
| `errors` | FindingDto[] | yes |  |
| `warnings` | FindingDto[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | Kestra's `validate/trigger` shape. **Always 200**, valid or not: `constraints` is null for a clean trigger, else the violations; `errors`/`warnings` are the structured findings at the trigger's own path (relative to it). Nothing is stored |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace |
| 500 | Internal error |

## GET `/api/ws/{workspace}/workflows/flows/{id}`

Operation id: `get_flow`. Auth: Session cookie. Forbidden (403): Missing workflow:read permission, or the workflows module is disabled for this workspace.

Get flow

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Flow id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `FlowDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `folder_id` | string (uuid), nullable | no |  |
| `namespace` | string | yes |  |
| `flow_id` | string | yes |  |
| `source` | string | yes |  |
| `plan` | object | yes |  |
| `state` | string | yes |  |
| `live_version_id` | string (uuid), nullable | no |  |
| `created_by` | string (uuid), nullable | no |  |
| `created_by_name` | string, nullable | no | The creator's display name: the profile name, else the email. Null when `created_by` is null or the user no longer exists (W7a spec §7.4). |
| `latest_version` | integer (int32), nullable | no | The flow's highest version number; null when it has none. Versions are snapshots to compare and restore: executions run the saved draft (W7a spec §4, §5.3). |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |
| `validation` | ValidationReportDto | yes | A flow's validation report, over the wire. Errors block publish; warnings do not — see [`ValidationReport`]'s own doc comment. |
| `can_manage` | boolean | yes | Whether the caller may save, publish, run and delete this flow: they hold `workflow:manage` in this workspace. An editor opens read-only when this is false; every mutating route still checks for itself. |
| `worker_enabled` | boolean | yes | Whether this deployment runs the workflow worker (`workflow.worker_enabled`, `EGRET_WORKFLOW__WORKER_ENABLED`; off by default). **False: an execution is created and stays `RUNNING`, and nothing runs it until an administrator turns the... |
| `concurrency` | Concurrency | no |  |
| `managed_by` | string, nullable | no | Which part of egret owns this flow (`"dbt"`: the schedule of a dbt job), or null for a flow a person wrote. An owned flow is hidden from the flow list, search and export, can be read here, and refuses every change through this API with `409... |

| Status | Meaning |
|---|---|
| 200 | The draft, with its validation report |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission, or the workflows module is disabled for this workspace |
| 404 | No such flow in this workspace |
| 500 | Internal error |

## PUT `/api/ws/{workspace}/workflows/flows/{id}`

Operation id: `update_flow`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace, or the flow calls secret() and the caller lacks workflow:use_secrets; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`); a folder the caller may not write to: `code: folder_write_required`.

Update flow

With `if_updated_at`, the save happens only if the draft is still the one the editor opened; otherwise it is refused with 409 and nothing is written. Saving and publishing both move `updated_at`, so after a publish the editor reads the draft again before saving.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Flow id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `UpdateFlowRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `source` | string | yes |  |
| `folder_id` | string (uuid), nullable | no |  |
| `if_updated_at` | string (date-time), nullable | no | The draft's `updated_at` as the editor last read it (RFC 3339, the exact string `FlowDto.updated_at` carried -- microseconds included). When present and no longer the row's, the save is refused with 409 and nothing is written; absent, the... |

**Response 200 (application/json)**: `FlowDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `folder_id` | string (uuid), nullable | no |  |
| `namespace` | string | yes |  |
| `flow_id` | string | yes |  |
| `source` | string | yes |  |
| `plan` | object | yes |  |
| `state` | string | yes |  |
| `live_version_id` | string (uuid), nullable | no |  |
| `created_by` | string (uuid), nullable | no |  |
| `created_by_name` | string, nullable | no | The creator's display name: the profile name, else the email. Null when `created_by` is null or the user no longer exists (W7a spec §7.4). |
| `latest_version` | integer (int32), nullable | no | The flow's highest version number; null when it has none. Versions are snapshots to compare and restore: executions run the saved draft (W7a spec §4, §5.3). |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |
| `validation` | ValidationReportDto | yes | A flow's validation report, over the wire. Errors block publish; warnings do not — see [`ValidationReport`]'s own doc comment. |
| `can_manage` | boolean | yes | Whether the caller may save, publish, run and delete this flow: they hold `workflow:manage` in this workspace. An editor opens read-only when this is false; every mutating route still checks for itself. |
| `worker_enabled` | boolean | yes | Whether this deployment runs the workflow worker (`workflow.worker_enabled`, `EGRET_WORKFLOW__WORKER_ENABLED`; off by default). **False: an execution is created and stays `RUNNING`, and nothing runs it until an administrator turns the... |
| `concurrency` | Concurrency | no |  |
| `managed_by` | string, nullable | no | Which part of egret owns this flow (`"dbt"`: the schedule of a dbt job), or null for a flow a person wrote. An owned flow is hidden from the flow list, search and export, can be read here, and refuses every change through this API with `409... |

| Status | Meaning |
|---|---|
| 200 | Draft updated, with its validation report |
| 400 | The YAML does not parse, or holds a task only egret's own flow of a dbt job may hold (`io.egret.dbt.RunJob`, or a `Subflow` into the `egret.dbt` namespace): `flow_system_managed` |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace, or the flow calls secret() and the caller lacks workflow:use_secrets; the legacy workflow API is read-only (403 with code... |
| 404 | No such flow in this workspace |
| 409 | Another flow already claims this namespace and id in the workspace, or `if_updated_at` was sent and the draft was changed since (`code` is `draft_changed`; the other conflict carries no code); nothing was written; or the flow is managed by... |
| 500 | Internal error |

## DELETE `/api/ws/{workspace}/workflows/flows/{id}`

Operation id: `delete_flow`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Delete flow

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Flow id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `Ack`

| Field | Type | Required | Description |
|---|---|---|---|
| `ok` | boolean | yes |  |

| Status | Meaning |
|---|---|
| 200 | Draft soft-deleted |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 404 | No such flow in this workspace |
| 409 | The flow is managed by egret (`managed_by` is set, as the flow of a dbt job schedule is): `code: flow_system_managed`, nothing is written |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/flows/{id}/executions`

Operation id: `start_flow_execution`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace. **workflow:read is not enough** — starting an execution is a write; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Start a flow execution

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Flow id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `StartExecutionRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `inputs` | object | no | The flow's `inputs:`, as a JSON **object**. |

**Response 201 (application/json)**: `ExecutionDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `flow_id` | string (uuid), nullable | no | The draft this execution came from, and `NULL` once that flow was deleted permanently from the trash (`FlowRepo::purge`, KI-119) — **trashing a flow does not clear it**, because `FlowRepo`'s delete is soft. A trashed flow's executions are... |
| `namespace` | string | yes |  |
| `flow_key` | string | yes | The YAML's own `id`; `flow_id` is taken by the draft's uuid above. |
| `state` | string | yes | Kestra's wire spelling — `RUNNING`, `SUCCESS`, `FAILED`, … |
| `history` | string[] | yes | The state timeline, as stored: an array of state NAMES, e.g. `["CREATED","RUNNING","SUCCESS"]`. It carries no timestamps — see [`TaskRunDto::history`], which is written by the same function. |
| `inputs` | object | yes |  |
| `seq` | integer (int64) | yes |  |
| `execution_trigger` | object, nullable | no | The trigger record, `NULL` for an API start. |
| `trigger_execution_id` | string (uuid), nullable | no |  |
| `trigger_run_ix` | integer (int32), nullable | no |  |
| `parent_execution_id` | string (uuid), nullable | no |  |
| `parent_run_ix` | integer (int32), nullable | no |  |
| `loop_index` | integer (int32), nullable | no |  |
| `loop_value` | string, nullable | no |  |
| `attempt_number` | integer (int32) | yes |  |
| `origin_offset_ms` | integer (int64) | yes |  |
| `replayed_from_execution_id` | string (uuid), nullable | no | The execution this one is a manual replay of (`POST …/replay`), `NULL` for every other start. A `CREATE_NEW_EXECUTION` retry is NOT linked here; it carries `parent_execution_id` instead. |
| `started_at` | string (date-time), nullable | no | The first time the execution entered `RUNNING`. `NULL` before it runs, for one that never ran (an SLA that cancelled it at creation), and for an execution recorded before these times existed — a UI shows that last case as estimated, never... |
| `ended_at` | string (date-time), nullable | no | When the execution entered a terminal state; `NULL` while it has not (a paused execution has none), and for an execution recorded before these times existed. Written once: later writes to a finished execution do not move it. |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |
| `labels` | LabelDto[], nullable | no | The execution's own label column; `null` for none. At start it holds the labels beyond the flow's own `labels:` (a backfill's, a replay's copy); once a `Labels` task has run it holds the full merged list, the flow's labels included. The... |
| `backfill_id` | string (uuid), nullable | no | The backfill that fired this execution (W7f), `null` otherwise. |
| `source` | string | yes | The flow source this execution runs, frozen at start. The plan is pure over it, which is why a detail page can draw the topology from this string alone. |
| `runs` | TaskRunDto[] | yes | Every task run, in `run_ix` order — the executor's creation order. |
| `outputs` | object, nullable | no | The flow's `outputs:` as the execution's end evaluated them, typed by each output's `type`; `null` when none were evaluated: the flow declares none, the execution has not ended, or the evaluation failed (the execution then ended `FAILED`... |
| `can_manage` | boolean | yes | Whether the caller may resume and replay this execution: they hold `workflow:manage` in this workspace. A detail page hides both actions when this is false; the routes still check for themselves. |
| `effective_labels` | LabelDto[] | yes | What the run sees as `labels`: the flow's, then `labels`, the later key winning; or, once a person replaced them (`POST …/labels`), exactly `labels`. Empty when the frozen source does not parse and nothing was replaced. |
| `worker_enabled` | boolean | yes | Whether this deployment runs the workflow worker (`workflow.worker_enabled`, `EGRET_WORKFLOW__WORKER_ENABLED`; off by default). **False: an execution is created and stays `RUNNING`, and nothing runs it until an administrator turns the... |
| `paused_by_hand` | boolean | yes | `true` when the execution is `PAUSED` and no task run waits: it was paused by hand (`POST …/pause`). A resume sends it on; it takes no inputs. `false` for a `Pause` task or a `LoopUntil` waiting, and for every other state. |
| `idle` | boolean | yes | `true` when the execution has ended and no task run of it is still running, `afterExecution:` runs included (`workflow.execution_is_idle`). Delete and Edit labels need it; the routes check again. |

| Status | Meaning |
|---|---|
| 201 | The execution was created and driven as far as it goes without a worker; the body is its detail, read back after the start committed. Its uploaded files and its row were committed in one transaction. |
| 400 | `inputs` is not a JSON object; the flow's stored source does not parse or plan, or uses a task type this deployment does not serve; a declared input is refused by the start check (the first one in declared order, in Kestra's words: `Missing... |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace. **workflow:read is not enough** — starting an execution is a write; the legacy workflow API is read-only (403 with code... |
| 404 | No such flow in this workspace, or it is in the trash. **A flow belonging to another workspace answers exactly this**, indistinguishably from one that never existed. |
| 409 | The flow is disabled — by its `state` column or by its own YAML's `disabled: true`; or the flow is managed by egret (the flow of a dbt job schedule): `code: flow_system_managed`, start the job from the dbt API instead |
| 413 | An uploaded file is over `workflow.storage.max_file_bytes` (the message names the input and the cap), a text part is over 1 MiB, or the JSON body is over 2 MiB. Nothing is created. |
| 415 | A `Content-Type` that is neither `application/json` nor `multipart/form-data`. A request with no `Content-Type` is read as JSON (an empty body is `\{\}`). |
| 500 | Internal error |
| 503 | Internal storage failed while an uploaded file was being stored. Nothing is created; the request can be retried. |

## POST `/api/ws/{workspace}/workflows/flows/{id}/executions/validate`

Operation id: `validate_execution_inputs`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission (the start's), or the workflows module is disabled for this workspace..

Validate an execution's inputs

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Flow id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `StartExecutionRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `inputs` | object | no | The flow's `inputs:`, as a JSON **object**. |

**Response 200 (application/json)**: `ValidateInputsDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string | yes | The flow's `id:` (its key, not the draft's UUID). |
| `namespace` | string | yes |  |
| `inputs` | InputValidationDto[] | yes | Every declared input, in declared order (a repeated id keeps its first declaration), disabled ones included. |
| `checks` | object[] | yes | The flow's `checks:`; always empty here -- validate-inputs does not evaluate them (checks are enforced at execution start). |

| Status | Meaning |
|---|---|
| 200 | **Always 200 when the flow can be started**, valid or not: every declared input of the flow's draft, in declared order, with the start check's errors (Kestra's validate shape). The check is the start's own (`required`, the type,... |
| 400 | The body is not a JSON object, `inputs` is not a JSON object, or the flow's stored source does not parse. |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission (the start's), or the workflows module is disabled for this workspace. |
| 404 | No such flow in this workspace, or it is in the trash, as the start answers. |
| 409 | The flow is disabled, as the start answers. |
| 413 | The body is over 2 MiB. |
| 500 | Internal error |

## GET `/api/ws/{workspace}/workflows/flows/{id}/graph`

Operation id: `get_flow_graph`. Auth: Session cookie. Forbidden (403): Missing workflow:read permission, or the workflows module is disabled for this workspace.

Get flow graph

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Flow id |
| `version` | query | integer (int32) | no | Draw this published version's frozen source instead of the draft |
| `subflows` | query | string[] | no | Uids of `Subflow` nodes to expand in place, repeated (`subflows=a&subflows=b`). A uid inside an expansion is `\{subflow_uid\}/\{child_uid\}`; a uid that names no `Subflow` node is ignored |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `FlowGraph`

| Field | Type | Required | Description |
|---|---|---|---|
| `nodes` | Node[] | yes |  |
| `edges` | Edge[] | yes |  |
| `clusters` | Cluster[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | The topology of the draft, or of the version |
| 400 | `version` is not an integer |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission, or the workflows module is disabled for this workspace |
| 404 | No such flow, or no such version of it, in this workspace |
| 422 | The graph, counted after expansion, has more than 5,000 nodes; the message names the count |
| 500 | Internal error |

## DELETE `/api/ws/{workspace}/workflows/flows/{id}/permanent`

Operation id: `purge_flow`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Permanently delete a flow

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Flow id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `Ack`

| Field | Type | Required | Description |
|---|---|---|---|
| `ok` | boolean | yes |  |

| Status | Meaning |
|---|---|
| 200 | A flow in the trash deleted permanently, with its versions and trigger state; its namespace and id are free again. Its executions are kept |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 404 | No such flow in this workspace |
| 409 | The flow is not in the trash; move it there first; or the flow is managed by egret (`managed_by` is set, as the flow of a dbt job schedule is): `code: flow_system_managed`, nothing is written |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/flows/{id}/publish`

Operation id: `publish_flow`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace, or the flow calls secret() and the caller lacks workflow:use_secrets; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Publish flow

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Flow id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `PublishFlowRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `note` | string | no |  |

**Response 200 (application/json)**: `FlowVersionDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `flow_id` | string (uuid) | yes |  |
| `version` | integer (int32) | yes |  |
| `snapshot` | object | yes |  |
| `note` | string | yes |  |
| `created_by` | string (uuid), nullable | no |  |
| `created_by_name` | string, nullable | no | The publisher's display name: the profile name, else the email. Null when `created_by` is null or the user no longer exists (W7a spec §7.4). |
| `created_at` | string (date-time) | yes |  |

| Status | Meaning |
|---|---|
| 200 | A new immutable version was frozen and is now live |
| 400 | The draft does not parse or validate, a task names an unknown type or a type this deployment does not serve (`task_type_not_served`), or a script task is refused by the container gate (workflow_containers off, no or empty allowed-images for... |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace, or the flow calls secret() and the caller lacks workflow:use_secrets; the legacy workflow API is read-only (403 with code... |
| 404 | No such flow in this workspace, or a task references an object that does not exist or belongs to another workspace |
| 409 | The flow is managed by egret (`managed_by` is set, as the flow of a dbt job schedule is): `code: flow_system_managed`, nothing is written |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/flows/{id}/restore`

Operation id: `restore_flow`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Restore flow

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Flow id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `FlowDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `folder_id` | string (uuid), nullable | no |  |
| `namespace` | string | yes |  |
| `flow_id` | string | yes |  |
| `source` | string | yes |  |
| `plan` | object | yes |  |
| `state` | string | yes |  |
| `live_version_id` | string (uuid), nullable | no |  |
| `created_by` | string (uuid), nullable | no |  |
| `created_by_name` | string, nullable | no | The creator's display name: the profile name, else the email. Null when `created_by` is null or the user no longer exists (W7a spec §7.4). |
| `latest_version` | integer (int32), nullable | no | The flow's highest version number; null when it has none. Versions are snapshots to compare and restore: executions run the saved draft (W7a spec §4, §5.3). |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |
| `validation` | ValidationReportDto | yes | A flow's validation report, over the wire. Errors block publish; warnings do not — see [`ValidationReport`]'s own doc comment. |
| `can_manage` | boolean | yes | Whether the caller may save, publish, run and delete this flow: they hold `workflow:manage` in this workspace. An editor opens read-only when this is false; every mutating route still checks for itself. |
| `worker_enabled` | boolean | yes | Whether this deployment runs the workflow worker (`workflow.worker_enabled`, `EGRET_WORKFLOW__WORKER_ENABLED`; off by default). **False: an execution is created and stays `RUNNING`, and nothing runs it until an administrator turns the... |
| `concurrency` | Concurrency | no |  |
| `managed_by` | string, nullable | no | Which part of egret owns this flow (`"dbt"`: the schedule of a dbt job), or null for a flow a person wrote. An owned flow is hidden from the flow list, search and export, can be read here, and refuses every change through this API with `409... |

| Status | Meaning |
|---|---|
| 200 | Flow restored from the trash, with its source, state and versions; its schedules start at their next tick |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 404 | No such flow in this workspace |
| 409 | The flow is not in the trash; or the flow is managed by egret (`managed_by` is set, as the flow of a dbt job schedule is): `code: flow_system_managed`, nothing is written |
| 500 | Internal error |

## DELETE `/api/ws/{workspace}/workflows/flows/{id}/revisions`

Operation id: `delete_flow_revisions`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Delete flow revisions

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Flow id |
| `revisions` | query | integer (int32)[] | yes | Revision numbers to delete, repeated (`revisions=1&revisions=2`). A number that names no revision is ignored |
| `workspace` | path | string | yes |  |

| Status | Meaning |
|---|---|
| 204 | The named revisions are deleted |
| 400 | No revision given, or one is not a number |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 404 | No such flow in this workspace |
| 409 | One of the revisions is the flow's live revision; nothing was deleted |
| 500 | Internal error |

## GET `/api/ws/{workspace}/workflows/flows/{id}/triggers`

Operation id: `list_flow_triggers`. Auth: Session cookie. Forbidden (403): Missing workflow:read permission, or the workflows module is disabled for this workspace.

List flow triggers

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Flow id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `FlowTriggersDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `flow_disabled` | boolean | yes | The flow's YAML says `disabled: true`, or its `state` is `disabled`. |
| `flow_deleted` | boolean | yes | The flow is in the trash: every trigger is effective-disabled. |
| `scheduler_enabled` | boolean | yes | This deployment runs the schedule loop. |
| `worker_enabled` | boolean | yes | This deployment runs the worker (and the Flow-trigger processor). |
| `webhooks_enabled` | boolean | yes | This deployment serves webhooks. |
| `triggers` | TriggerEntryDto[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | Every trigger the flow's saved draft declares, in declaration order, with its runtime switch, its schedule or listener state, its webhook path and its last execution. A trashed flow answers too, with `flow_deleted: true`. |
| 400 | The flow's saved source does not parse, so its triggers are unknown |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission, or the workflows module is disabled for this workspace |
| 404 | No such flow in this workspace |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/flows/{id}/triggers/{trigger_id}/backfill`

Operation id: `create_trigger_backfill`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Start a trigger backfill

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Flow id |
| `trigger_id` | path | string | yes | The trigger's `id` in the flow's YAML |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `CreateBackfillRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `start` | string (date-time) | yes | The window's first instant (inclusive): the first tick at or after it fires first. |
| `end` | string (date-time), nullable | no | The window's last instant (inclusive); absent: the server's now. Must not be after the server's now. |
| `inputs` | object, nullable | no | Overlaid on the schedule's `inputs:` key by key. An object; no key may name a `FILE` input. |
| `labels` | LabelDto[] | no | Added to every execution the backfill fires, in this order. A list of `\{key, value\}` or a map. |

**Response 201 (application/json)**: `TriggerEntryDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `trigger_id` | string | yes |  |
| `type` | string | yes | The YAML's `type`, in full. |
| `kind` | TriggerKindDto | yes | What a trigger is, as egret runs it: one of the kinds it fires, or `other` (a `Leaf`: any other type, which egret never fires). |
| `yaml_disabled` | boolean | yes | The flow's or the trigger's YAML says `disabled: true`. |
| `runtime_disabled` | boolean | yes | Switched off at runtime (`workflow.disabled_triggers`). |
| `disabled_by` | string (uuid), nullable | no |  |
| `disabled_by_name` | string, nullable | no | The switcher's display name. |
| `disabled_at` | string (date-time), nullable | no |  |
| `effective_disabled` | boolean | yes | What the scheduler, the listener and the webhook route honour: the YAML (flow or trigger), the runtime switch, the flow's `state` being `disabled`, or the flow being in the trash. |
| `can_toggle` | boolean | yes | Whether the UI's switch is enabled. It is disabled for a trigger the YAML disables (`toggle_refusal: yaml_disabled`), but the switch route still accepts switching such a trigger OFF; only switching it ON is refused there (409... |
| `toggle_refusal` | ToggleRefusal | no |  |
| `duplicate_id` | boolean | yes | The flow declares this trigger id more than once (a save-time error, `duplicate_trigger_id`); the state is the id's. |
| `schedule` | ScheduleInfoDto | no |  |
| `flow` | FlowTriggerInfoDto | no |  |
| `webhook` | WebhookInfoDto | no |  |
| `last_execution` | LastExecutionDto | no |  |
| `backfill` | BackfillDto | no |  |
| `can_backfill` | boolean | yes | Whether the Backfill button is usable; the create route checks for itself. |
| `backfill_refusal` | CannotBackfill | no |  |

| Status | Meaning |
|---|---|
| 201 | Created. The window `[start, end]` is inclusive at both ends; the trigger's next date moves to the window's first tick, so the scheduler fires the window one tick per pass, then resumes the regular schedule from where it stood under its... |
| 400 | `code: source_does_not_parse`, `invalid_body`, `backfill_window_invalid` (start not before end), `backfill_end_in_future` (the message gives the server's time), `backfill_start_too_early` (more than ten years back), `backfill_no_ticks`,... |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 404 | No such flow in this workspace, the flow is in the trash, or its source declares no trigger with this id (`code: not_found`) |
| 409 | `code: backfill_not_supported` (not a Schedule), `trigger_disabled` (the trigger is effective-disabled), `trigger_off_queue` (the schedule has no next date; the message gives why) or `backfill_exists` |
| 413 | The body is over 64 KiB (`code: body_too_large`) |
| 500 | Internal error |

## DELETE `/api/ws/{workspace}/workflows/flows/{id}/triggers/{trigger_id}/backfill`

Operation id: `delete_trigger_backfill`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace.

Delete a trigger backfill

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Flow id |
| `trigger_id` | path | string | yes | The trigger's `id` in the flow's YAML |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `TriggerEntryDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `trigger_id` | string | yes |  |
| `type` | string | yes | The YAML's `type`, in full. |
| `kind` | TriggerKindDto | yes | What a trigger is, as egret runs it: one of the kinds it fires, or `other` (a `Leaf`: any other type, which egret never fires). |
| `yaml_disabled` | boolean | yes | The flow's or the trigger's YAML says `disabled: true`. |
| `runtime_disabled` | boolean | yes | Switched off at runtime (`workflow.disabled_triggers`). |
| `disabled_by` | string (uuid), nullable | no |  |
| `disabled_by_name` | string, nullable | no | The switcher's display name. |
| `disabled_at` | string (date-time), nullable | no |  |
| `effective_disabled` | boolean | yes | What the scheduler, the listener and the webhook route honour: the YAML (flow or trigger), the runtime switch, the flow's `state` being `disabled`, or the flow being in the trash. |
| `can_toggle` | boolean | yes | Whether the UI's switch is enabled. It is disabled for a trigger the YAML disables (`toggle_refusal: yaml_disabled`), but the switch route still accepts switching such a trigger OFF; only switching it ON is refused there (409... |
| `toggle_refusal` | ToggleRefusal | no |  |
| `duplicate_id` | boolean | yes | The flow declares this trigger id more than once (a save-time error, `duplicate_trigger_id`); the state is the id's. |
| `schedule` | ScheduleInfoDto | no |  |
| `flow` | FlowTriggerInfoDto | no |  |
| `webhook` | WebhookInfoDto | no |  |
| `last_execution` | LastExecutionDto | no |  |
| `backfill` | BackfillDto | no |  |
| `can_backfill` | boolean | yes | Whether the Backfill button is usable; the create route checks for itself. |
| `backfill_refusal` | CannotBackfill | no |  |

| Status | Meaning |
|---|---|
| 200 | Deleted. The ticks not yet fired are dropped; the executions already fired stay. The regular schedule resumes from the later of where it stood at create and the backfill's next tick, under its `recoverMissedSchedules` (absent: ALL); a... |
| 400 | `code: source_does_not_parse` |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace |
| 404 | `code: not_found` (no such flow or trigger) or `no_backfill` |
| 409 | `code: backfill_not_supported` (not a Schedule) |
| 500 | Internal error |

## PUT `/api/ws/{workspace}/workflows/flows/{id}/triggers/{trigger_id}/backfill/paused`

Operation id: `set_trigger_backfill_paused`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace.

Pause or resume a trigger backfill

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Flow id |
| `trigger_id` | path | string | yes | The trigger's `id` in the flow's YAML |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `SetBackfillPausedRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `paused` | boolean | yes |  |

**Response 200 (application/json)**: `TriggerEntryDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `trigger_id` | string | yes |  |
| `type` | string | yes | The YAML's `type`, in full. |
| `kind` | TriggerKindDto | yes | What a trigger is, as egret runs it: one of the kinds it fires, or `other` (a `Leaf`: any other type, which egret never fires). |
| `yaml_disabled` | boolean | yes | The flow's or the trigger's YAML says `disabled: true`. |
| `runtime_disabled` | boolean | yes | Switched off at runtime (`workflow.disabled_triggers`). |
| `disabled_by` | string (uuid), nullable | no |  |
| `disabled_by_name` | string, nullable | no | The switcher's display name. |
| `disabled_at` | string (date-time), nullable | no |  |
| `effective_disabled` | boolean | yes | What the scheduler, the listener and the webhook route honour: the YAML (flow or trigger), the runtime switch, the flow's `state` being `disabled`, or the flow being in the trash. |
| `can_toggle` | boolean | yes | Whether the UI's switch is enabled. It is disabled for a trigger the YAML disables (`toggle_refusal: yaml_disabled`), but the switch route still accepts switching such a trigger OFF; only switching it ON is refused there (409... |
| `toggle_refusal` | ToggleRefusal | no |  |
| `duplicate_id` | boolean | yes | The flow declares this trigger id more than once (a save-time error, `duplicate_trigger_id`); the state is the id's. |
| `schedule` | ScheduleInfoDto | no |  |
| `flow` | FlowTriggerInfoDto | no |  |
| `webhook` | WebhookInfoDto | no |  |
| `last_execution` | LastExecutionDto | no |  |
| `backfill` | BackfillDto | no |  |
| `can_backfill` | boolean | yes | Whether the Backfill button is usable; the create route checks for itself. |
| `backfill_refusal` | CannotBackfill | no |  |

| Status | Meaning |
|---|---|
| 200 | Paused or resumed (idempotent: already in that state is a 200 with no write and no audit event). Only the backfill row is written: a paused backfill is not fired, and a resumed one fires its next tick on the next pass. A switched-off... |
| 400 | `code: source_does_not_parse` or `invalid_body` |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace |
| 404 | `code: not_found` (no such flow or trigger) or `no_backfill` |
| 409 | `code: backfill_not_supported` (not a Schedule) |
| 413 | The body is over 64 KiB (`code: body_too_large`) |
| 500 | Internal error |

## PUT `/api/ws/{workspace}/workflows/flows/{id}/triggers/{trigger_id}/disabled`

Operation id: `set_trigger_disabled`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace.

Enable or disable a trigger

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Flow id |
| `trigger_id` | path | string | yes | The trigger's `id` in the flow's YAML |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `SetTriggerDisabledRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `disabled` | boolean | yes | `true`: off; `false`: on. |
| `recover_missed` | boolean | no | On a re-enable of a switched-off, overdue `Schedule` only (an already-on trigger keeps its dates): `false` (the default) skips the missed ticks (the next date becomes the first tick after now); `true` follows the trigger's... |

**Response 200 (application/json)**: `TriggerEntryDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `trigger_id` | string | yes |  |
| `type` | string | yes | The YAML's `type`, in full. |
| `kind` | TriggerKindDto | yes | What a trigger is, as egret runs it: one of the kinds it fires, or `other` (a `Leaf`: any other type, which egret never fires). |
| `yaml_disabled` | boolean | yes | The flow's or the trigger's YAML says `disabled: true`. |
| `runtime_disabled` | boolean | yes | Switched off at runtime (`workflow.disabled_triggers`). |
| `disabled_by` | string (uuid), nullable | no |  |
| `disabled_by_name` | string, nullable | no | The switcher's display name. |
| `disabled_at` | string (date-time), nullable | no |  |
| `effective_disabled` | boolean | yes | What the scheduler, the listener and the webhook route honour: the YAML (flow or trigger), the runtime switch, the flow's `state` being `disabled`, or the flow being in the trash. |
| `can_toggle` | boolean | yes | Whether the UI's switch is enabled. It is disabled for a trigger the YAML disables (`toggle_refusal: yaml_disabled`), but the switch route still accepts switching such a trigger OFF; only switching it ON is refused there (409... |
| `toggle_refusal` | ToggleRefusal | no |  |
| `duplicate_id` | boolean | yes | The flow declares this trigger id more than once (a save-time error, `duplicate_trigger_id`); the state is the id's. |
| `schedule` | ScheduleInfoDto | no |  |
| `flow` | FlowTriggerInfoDto | no |  |
| `webhook` | WebhookInfoDto | no |  |
| `last_execution` | LastExecutionDto | no |  |
| `backfill` | BackfillDto | no |  |
| `can_backfill` | boolean | yes | Whether the Backfill button is usable; the create route checks for itself. |
| `backfill_refusal` | CannotBackfill | no |  |

| Status | Meaning |
|---|---|
| 200 | Switched (idempotent: off twice, or on with no switch, is a 200). The answer is the trigger's entry as `GET .../triggers` returns it. Off stops the trigger's schedule claim, Flow-trigger listener and webhook; a fire already claimed commits... |
| 400 | The flow's saved source does not parse (`code: source_does_not_parse`), or the body is not a switch request: bad JSON, a missing or mistyped field, or no JSON content type (`code: invalid_body`) |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace |
| 404 | No such flow in this workspace, the flow is in the trash, or its source declares no trigger with this id (`code: not_found`) |
| 409 | `code: trigger_disabled_in_source` (switching on a trigger whose flow or trigger YAML says `disabled: true`; switching it off is accepted), `trigger_not_supported` (a trigger type egret does not run), or `recover_missed_unknown`... |
| 413 | The body is over 2 MiB (`code: body_too_large`) |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/flows/{id}/validate`

Operation id: `validate_flow`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace.

Validate flow

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Flow id — scopes the request to this workspace, but the YAML checked is the request body, not the stored draft |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `ValidateFlowRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `source` | string | yes |  |

**Response 200 (application/json)**: `ValidationReportDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `errors` | FindingDto[] | yes |  |
| `warnings` | FindingDto[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | The validation report — never blocks on errors, since this route is called on unsaved edits |
| 400 | The YAML does not parse |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace |
| 404 | No such flow in this workspace |
| 500 | Internal error |

## GET `/api/ws/{workspace}/workflows/flows/{id}/versions`

Operation id: `list_flow_versions`. Auth: Session cookie. Forbidden (403): Missing workflow:read permission, or the workflows module is disabled for this workspace.

List flow versions

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Flow id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: array of `FlowVersionDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `flow_id` | string (uuid) | yes |  |
| `version` | integer (int32) | yes |  |
| `snapshot` | object | yes |  |
| `note` | string | yes |  |
| `created_by` | string (uuid), nullable | no |  |
| `created_by_name` | string, nullable | no | The publisher's display name: the profile name, else the email. Null when `created_by` is null or the user no longer exists (W7a spec §7.4). |
| `created_at` | string (date-time) | yes |  |

| Status | Meaning |
|---|---|
| 200 | Published versions, newest first |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission, or the workflows module is disabled for this workspace |
| 404 | No such flow in this workspace |
| 500 | Internal error |

## GET `/api/ws/{workspace}/workflows/flows/{id}/versions/{version}`

Operation id: `get_flow_version`. Auth: Session cookie. Forbidden (403): Missing workflow:read permission, or the workflows module is disabled for this workspace.

Get flow version

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Flow id |
| `version` | path | integer (int32) | yes | Version number |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `FlowVersionDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `flow_id` | string (uuid) | yes |  |
| `version` | integer (int32) | yes |  |
| `snapshot` | object | yes |  |
| `note` | string | yes |  |
| `created_by` | string (uuid), nullable | no |  |
| `created_by_name` | string, nullable | no | The publisher's display name: the profile name, else the email. Null when `created_by` is null or the user no longer exists (W7a spec §7.4). |
| `created_at` | string (date-time) | yes |  |

| Status | Meaning |
|---|---|
| 200 | One published version's frozen snapshot |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission, or the workflows module is disabled for this workspace |
| 404 | No such flow, or no such version of it, in this workspace |
| 500 | Internal error |

## GET `/api/ws/{workspace}/workflows/metrics/aggregates/{namespace}/{flow}/{metric}`

Operation id: `aggregate_flow_metric`. Auth: Session cookie. Forbidden (403): Missing workflow:read permission, or the workflows module is disabled for this workspace.

Aggregate flow metric

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `namespace` | path | string | yes | Flow namespace |
| `flow` | path | string | yes | Flow id |
| `metric` | path | string | yes | Metric name |
| `startDate` | query | string | no | RFC 3339 start of the window (inclusive); default now - 30 days. |
| `endDate` | query | string | no | RFC 3339 end of the window (inclusive); default now. |
| `aggregation` | query | string | no | `sum` (default) \| `avg` \| `min` \| `max`. |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `MetricAggregationsDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `group_by` | string | yes | The bucket unit: `month` \| `week` \| `day` \| `hour` \| `minute`, derived from the span of the window. |
| `aggregations` | MetricAggregationDto[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | A dense date-bucketed series |
| 400 | An unknown `aggregation`, an unparseable date, or startDate after endDate |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission, or the workflows module is disabled for this workspace |
| 500 | Internal error |

## GET `/api/ws/{workspace}/workflows/metrics/aggregates/{namespace}/{flow}/{task_id}/{metric}`

Operation id: `aggregate_task_metric`. Auth: Session cookie. Forbidden (403): Missing workflow:read permission, or the workflows module is disabled for this workspace.

Aggregate task metric

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `namespace` | path | string | yes | Flow namespace |
| `flow` | path | string | yes | Flow id |
| `task_id` | path | string | yes | Task id |
| `metric` | path | string | yes | Metric name |
| `startDate` | query | string | no | RFC 3339 start of the window (inclusive); default now - 30 days. |
| `endDate` | query | string | no | RFC 3339 end of the window (inclusive); default now. |
| `aggregation` | query | string | no | `sum` (default) \| `avg` \| `min` \| `max`. |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `MetricAggregationsDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `group_by` | string | yes | The bucket unit: `month` \| `week` \| `day` \| `hour` \| `minute`, derived from the span of the window. |
| `aggregations` | MetricAggregationDto[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | A dense date-bucketed series for one task |
| 400 | An unknown `aggregation`, an unparseable date, or startDate after endDate |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission, or the workflows module is disabled for this workspace |
| 500 | Internal error |

## GET `/api/ws/{workspace}/workflows/metrics/executions/{execution}`

Operation id: `list_execution_metrics`. Auth: Session cookie. Forbidden (403): Missing workflow:read permission on the execution's flow, or the workflows module is disabled for this workspace.

List execution metrics

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `execution` | path | string (uuid) | yes | Execution id |
| `taskId` | query | string | no | Only metrics of this task (the YAML's task `id`). |
| `taskRunId` | query | string (uuid) | no | Only metrics of this task run. |
| `limit` | query | integer (int64) | no | Page size, clamped to 1..=200 (default 50). |
| `offset` | query | integer (int64) | no |  |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `MetricPageDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `rows` | MetricRowDto[] | yes |  |
| `total` | integer (int64) | yes |  |
| `limit` | integer (int64) | yes |  |
| `offset` | integer (int64) | yes |  |

| Status | Meaning |
|---|---|
| 200 | A page of the execution's metrics, newest first |
| 400 | A malformed `execution`, `taskRunId`, `limit` or `offset` |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission on the execution's flow, or the workflows module is disabled for this workspace |
| 404 | No such execution in this workspace |
| 500 | Internal error |

## GET `/api/ws/{workspace}/workflows/metrics/names/{namespace}/{flow}`

Operation id: `list_flow_metric_names`. Auth: Session cookie. Forbidden (403): Missing workflow:read permission, or the workflows module is disabled for this workspace.

List flow metric names

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `namespace` | path | string | yes | Flow namespace |
| `flow` | path | string | yes | Flow id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: array of `string`

| Status | Meaning |
|---|---|
| 200 | The distinct metric names the flow recorded, sorted |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission, or the workflows module is disabled for this workspace |
| 500 | Internal error |

## GET `/api/ws/{workspace}/workflows/metrics/names/{namespace}/{flow}/{task_id}`

Operation id: `list_task_metric_names`. Auth: Session cookie. Forbidden (403): Missing workflow:read permission, or the workflows module is disabled for this workspace.

List task metric names

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `namespace` | path | string | yes | Flow namespace |
| `flow` | path | string | yes | Flow id |
| `task_id` | path | string | yes | Task id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: array of `string`

| Status | Meaning |
|---|---|
| 200 | The distinct metric names the task recorded, sorted |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission, or the workflows module is disabled for this workspace |
| 500 | Internal error |

## GET `/api/ws/{workspace}/workflows/metrics/tasks/{namespace}/{flow}`

Operation id: `list_tasks_with_metrics`. Auth: Session cookie. Forbidden (403): Missing workflow:read permission, or the workflows module is disabled for this workspace.

List tasks with metrics

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `namespace` | path | string | yes | Flow namespace |
| `flow` | path | string | yes | Flow id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: array of `string`

| Status | Meaning |
|---|---|
| 200 | The distinct task ids of the flow that recorded a metric, sorted |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission, or the workflows module is disabled for this workspace |
| 500 | Internal error |

## GET `/api/ws/{workspace}/workflows/namespaces`

Operation id: `list_namespaces`. Auth: Session cookie. Forbidden (403): Missing workflow:read permission, or the workflows module is disabled for this workspace.

List namespaces

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `prefix` | query | string | no | Only this namespace and the ones beneath it, dot-anchored: `company` matches `company` and `company.team`, never `companyx`. Empty means no filter. |

**Response 200 (application/json)**: array of `WorkflowNamespaceDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `namespace` | string | yes |  |
| `flows` | integer (int64) | yes | Flows in exactly this namespace that are not deleted. |
| `files` | integer (int64) | yes | Live namespace files (a path whose latest revision is not deleted; several revisions of one path are one file; directories are not counted). |
| `kv_keys` | integer (int64) | yes | Live KV keys (the latest revision neither deleted nor expired). |
| `own` | boolean | yes | False when the namespace is present only as a parent by dots of another (its counts are then all zero). True for a source, whose counts can all be zero when it holds only a live empty directory. |

| Status | Meaning |
|---|---|
| 200 | The workspace's namespaces, from flows that are not deleted, live namespace files and live KV keys, plus every parent by dots (`own: false`); a namespace holding only a live directory is listed (`own: true`, `files: 0`); sorted by namespace... |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission, or the workflows module is disabled for this workspace |
| 500 | Internal error |

## GET `/api/ws/{workspace}/workflows/namespaces/{namespace}`

Operation id: `get_namespace`. Auth: Session cookie. Forbidden (403): Missing workflow:read permission, or the workflows module is disabled for this workspace.

Get namespace

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `namespace` | path | string | yes | The namespace |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `WorkflowNamespaceDetailDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `namespace` | string | yes |  |
| `flows` | integer (int64) | yes | Flows in exactly this namespace that are not deleted. |
| `files` | integer (int64) | yes | Live namespace files (directories are not counted). |
| `kv_keys` | integer (int64) | yes | Live KV keys (the latest revision neither deleted nor expired). |
| `own` | boolean | yes | False when the namespace is present only as a parent by dots of another. |
| `can_manage` | boolean | yes | The caller holds `workflow:manage` in this workspace: the same PDP decision as the namespace file and KV write routes, which still check for themselves. The UI disables its writes when this is false. |

| Status | Meaning |
|---|---|
| 200 | The namespace's own counts; `own: false` when it is only a parent by dots of another; `can_manage` whether the caller holds workflow:manage |
| 400 | Not a valid namespace name (`^[a-z0-9][a-z0-9._-]*`, 1-150 characters) |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission, or the workflows module is disabled for this workspace |
| 404 | Nothing lives in this namespace or beneath it in this workspace |
| 500 | Internal error |

## GET `/api/ws/{workspace}/workflows/namespaces/{namespace}/dependencies`

Operation id: `namespace_dependencies`. Auth: Session cookie. Forbidden (403): Missing workflow:read permission, or the workflows module is disabled for this workspace.

Get a namespace's flow dependencies

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `namespace` | path | string | yes | The namespace; its children (dot-anchored) are inside it |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `NamespaceDependenciesDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `nodes` | NamespaceDependencyNodeDto[] | yes | The namespace's flows and its children's, then every flow elsewhere with a direct edge to or from one of them; by namespace, then flow id. |
| `edges` | NamespaceDependencyEdgeDto[] | yes | Edges with at least one end in the namespace; one per (source, target, kind). |
| `unparsable` | integer (int64) | yes | Drafts in the WORKSPACE (not only this namespace) whose YAML does not parse. Each is still a node (`unparsable: true`) when it is in the namespace or an edge reaches it, but its own edges are unknown. |

| Status | Meaning |
|---|---|
| 200 | The flow-to-flow graph of the namespace, built from every flow's saved draft: `subflow` edges from `Subflow` tasks with a literal target, `flow_trigger` edges from `Flow` triggers' `dependsOn` entries naming a flow. A namespace with no... |
| 400 | Not a valid namespace name (`^[a-z0-9][a-z0-9._-]*`, 1-150 characters) |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission, or the workflows module is disabled for this workspace |
| 422 | The workspace has more than 2000 flows (not deleted), every one of which would be read (`code: dependencies_too_large`) |
| 500 | Internal error |

## GET `/api/ws/{workspace}/workflows/namespaces/{namespace}/files`

Operation id: `download_namespace_file`. Auth: Session cookie. Forbidden (403): Missing workflow:read permission, or the workflows module is disabled for this workspace.

Download namespace file

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `namespace` | path | string | yes | The namespace; one with a `_files` segment, an empty segment or an invalid name is refused (400). A namespace with no flow can hold files. |
| `path` | query | string | yes | The file's path in the namespace (a leading `/` is added when missing). |
| `revision` | query | integer (int32) | no | A given revision, served even when the path is soft-deleted; none = the latest, which must be live. |
| `workspace` | path | string | yes |  |

**Response 200 (application/octet-stream)**: array of `integer (int32)`

| Status | Meaning |
|---|---|
| 200 | The file's bytes, streamed. `Content-Type: application/octet-stream`, `Content-Disposition: attachment` with the file's name (sanitised, and percent-encoded in `filename*`), `X-Content-Type-Options: nosniff`. |
| 400 | A path rule (named), a refused namespace, `/_flows`, or the path is a directory (named): a directory has no contents. Also a revision whose object is gone from internal storage (named; egret never falls back to another revision). |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission, or the workflows module is disabled for this workspace |
| 404 | No such file in this workspace's namespace, no such revision of it, or (with no `revision`) the path is soft-deleted. A given revision of a soft-deleted path IS served. |
| 503 | Internal storage or the database is unavailable or not configured; the request can be retried. |

## POST `/api/ws/{workspace}/workflows/namespaces/{namespace}/files`

Operation id: `upload_namespace_file`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace. **workflow:read is not enough.**; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Upload namespace file

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `namespace` | path | string | yes | The namespace; it needs no flow |
| `path` | query | string | yes | The path in the namespace (a leading `/` is added when missing). |
| `if_revision` | query | integer (int32) | no | Write only if the path's current revision is this one, else 409 with `code: "file_changed"` and nothing written. The current revision is the latest LIVE one: `0` means "the path must not exist" (a path that never existed, or one... |
| `workspace` | path | string | yes |  |

**Request body (multipart/form-data)**: `NsFileUploadForm`

| Field | Type | Required | Description |
|---|---|---|---|
| `fileContent` | string (binary) | yes |  |

| Status | Meaning |
|---|---|
| 200 | Stored, as the path's next revision. No content and no content type (Kestra's answer). |
| 400 | A path rule (named), a refused namespace, `/_flows`, no `fileContent` part or another part before it (named), a malformed multipart body, headers over the budget, or an `if_revision` that is not a whole number from 0 |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace. **workflow:read is not enough.**; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 408 | No byte of the body arrived for 30 seconds, or the body took longer than 12 hours in all; nothing was stored. |
| 409 | A directory is at `path`, a file is where one of its parent directories goes, or a soft-deleted entry of the other kind still holds history there (named; only a flow's `PurgeFiles` task removes history -- the API has no purge route). Also... |
| 413 | The file is over `workflow.storage.max_file_bytes`, or the body over its limit (named) |
| 415 | Not `multipart/form-data` |
| 503 | Internal storage or the database is unavailable or not configured; nothing was stored and the request can be retried. |

## PUT `/api/ws/{workspace}/workflows/namespaces/{namespace}/files`

Operation id: `move_namespace_file`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Move namespace file

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `namespace` | path | string | yes | The namespace |
| `from` | query | string | yes | The file or directory to move; it must exist. |
| `to` | query | string | yes | Where it goes; nothing may be there, not even a deleted path's history. |
| `workspace` | path | string | yes |  |

| Status | Meaning |
|---|---|
| 200 | Moved: every revision of the file (or of every path under the directory), numbers kept; the source is gone, `to`'s missing parents exist. No content and no content type (Kestra's answer). **A move runs to completion once it has started:**... |
| 400 | A path rule (named) for either path, a refused namespace, `/_flows`, or a move onto or under itself |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 404 | Nothing live at `from` in this workspace's namespace (named); nothing is written |
| 409 | `to` has any history -- a live entry, or a soft-deleted path's revisions at it, under it, of the other kind, or a file where one of its parents goes (named); nothing is moved and nothing purged (only a flow's `PurgeFiles` task removes... |
| 413 | Refused before anything is copied: `from` holds more rows -- revisions and directories -- than one move may copy (`workflow.storage.max_namespace_files`), or its revisions hold more bytes in all than one move may copy... |
| 503 | Internal storage or the database is unavailable; every copy made was rolled back and the source is untouched. |

## DELETE `/api/ws/{workspace}/workflows/namespaces/{namespace}/files`

Operation id: `delete_namespace_file`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Delete namespace file

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `namespace` | path | string | yes | The namespace |
| `path` | query | string | yes | The path in the namespace (a leading `/` is added when missing). |
| `workspace` | path | string | yes |  |

| Status | Meaning |
|---|---|
| 200 | Soft-deleted: the path and, for a directory, every path under it; parents left empty stay. Revisions are kept (listed by `revisions`, served by `?revision=N`) until a flow's `PurgeFiles` removes them. A path with nothing live is not an... |
| 400 | A path rule (named), the root, a refused namespace, or `/_flows` |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 409 | The path is busy: a move or another write holds its lock for longer than the API waits (5 s); nothing was deleted, try again. |
| 503 | The database is unavailable; the request can be retried. |

## GET `/api/ws/{workspace}/workflows/namespaces/{namespace}/files/directory`

Operation id: `list_namespace_directory`. Auth: Session cookie. Forbidden (403): Missing workflow:read permission, or the workflows module is disabled for this workspace.

List namespace directory

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `namespace` | path | string | yes | The namespace |
| `path` | query | string | no | A path in the namespace; none (or `/`) = the namespace's root. |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: array of `NsFileStatsDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `path` | string | yes | The stored path: a leading `/`; a directory's ends with `/`. |
| `type` | string | yes | `File` or `Directory`. |
| `size` | integer (int64) | yes | Bytes; 0 for a directory. |
| `revision` | integer (int32) | yes | The latest revision; always 1 for a directory. |
| `created` | string (date-time), nullable | no | When the latest revision was written; `null` only for the namespace's virtual root (`stats` with no `path`), which has no row. |

| Status | Meaning |
|---|---|
| 200 | The live children (files and directories) directly under the directory, in byte order; with no `path`, the namespace root's (an empty list for a namespace with no file). |
| 400 | A path rule (named), a refused namespace, `/_flows`, or the path is a FILE (named): only a directory has children. |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission, or the workflows module is disabled for this workspace |
| 404 | No live directory at `path` in this workspace's namespace |
| 413 | The directory holds more entries than one answer may hold (`workflow.storage.max_namespace_files`, named). |
| 503 | The database is unavailable; the request can be retried. |

## POST `/api/ws/{workspace}/workflows/namespaces/{namespace}/files/directory`

Operation id: `create_namespace_directory`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Create namespace directory

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `namespace` | path | string | yes | The namespace; it needs no flow |
| `path` | query | string | yes | The path in the namespace (a leading `/` is added when missing). |
| `workspace` | path | string | yes |  |

| Status | Meaning |
|---|---|
| 200 | The directory and each missing parent exist (an existing live directory is not an error). No content and no content type (Kestra's answer). |
| 400 | A path rule (named), the root, a refused namespace, or `/_flows` |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 409 | A file is at `path` or where one of its parents goes, live or soft-deleted with its history (named; only a flow's `PurgeFiles` task removes history -- the API has no purge route). Also 409 when the path is busy: a move or another write... |
| 503 | The database is unavailable; the request can be retried. |

## GET `/api/ws/{workspace}/workflows/namespaces/{namespace}/files/export`

Operation id: `export_namespace_files`. Auth: Session cookie. Forbidden (403): Missing workflow:read permission, or the workflows module is disabled for this workspace.

Export namespace files

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `namespace` | path | string | yes | The namespace |
| `workspace` | path | string | yes |  |

**Response 200 (application/zip)**: array of `integer (int32)`

| Status | Meaning |
|---|---|
| 200 | A zip archive of the latest live revision of every FILE of the namespace (no directory entry, no flow, no soft-deleted file), each named by its path without the leading `/`; stored (not compressed), each file read twice (once for its CRC,... |
| 400 | A refused namespace, or a file whose path cannot be a zip entry name (its first segment looks like a Windows drive, `C:`; named) |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission, or the workflows module is disabled for this workspace |
| 413 | Refused before any byte is sent: the namespace holds more entries (files and directories) than one export may hold (`workflow.storage.max_namespace_files`, named), or its files hold more bytes in all than one export may read... |
| 503 | Internal storage or the database is unavailable or not configured; the request can be retried. |

## GET `/api/ws/{workspace}/workflows/namespaces/{namespace}/files/revisions`

Operation id: `namespace_file_revisions`. Auth: Session cookie. Forbidden (403): Missing workflow:read permission, or the workflows module is disabled for this workspace.

List a namespace file's revisions

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `namespace` | path | string | yes | The namespace |
| `path` | query | string | yes | The path in the namespace (a leading `/` is added when missing). |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: array of `NsFileRevisionDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `revision` | integer (int32) | yes |  |
| `deleted` | boolean | yes | The path was soft-deleted at this revision (its latest); its bytes are still served by `GET …/files?path&revision`. |
| `size` | integer (int64) | yes |  |
| `created` | string (date-time) | yes |  |

| Status | Meaning |
|---|---|
| 200 | Every revision of the file, ascending, a soft-deleted path's included, each flagged `deleted` when the path was deleted at it. |
| 400 | A path rule (named), a refused namespace, `/_flows`, or the path is a directory (named): a directory has no revisions. |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission, or the workflows module is disabled for this workspace |
| 404 | The path has never held a file in this workspace's namespace (or its history was purged) |
| 503 | The database is unavailable; the request can be retried. |

## GET `/api/ws/{workspace}/workflows/namespaces/{namespace}/files/search`

Operation id: `search_namespace_files`. Auth: Session cookie. Forbidden (403): Missing workflow:read permission, or the workflows module is disabled for this workspace.

Search namespace files

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `namespace` | path | string | yes | The namespace |
| `q` | query | string | yes | A case-insensitive substring of a file's path; `""` finds nothing. |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: array of `string`

| Status | Meaning |
|---|---|
| 200 | The paths of the live FILES whose path contains `q`, case-insensitively (Kestra's rule), in byte order; directories are never listed; `q=""` finds nothing. |
| 400 | No `q`, or a refused namespace |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission, or the workflows module is disabled for this workspace |
| 413 | More files match than one answer may hold (`workflow.storage.max_namespace_files`, named); narrow `q`. |
| 503 | The database is unavailable; the request can be retried. |

## GET `/api/ws/{workspace}/workflows/namespaces/{namespace}/files/stats`

Operation id: `namespace_file_stats`. Auth: Session cookie. Forbidden (403): Missing workflow:read permission, or the workflows module is disabled for this workspace.

Get a namespace file's stats

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `namespace` | path | string | yes | The namespace |
| `path` | query | string | no | A path in the namespace; none (or `/`) = the namespace's root. |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `NsFileStatsDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `path` | string | yes | The stored path: a leading `/`; a directory's ends with `/`. |
| `type` | string | yes | `File` or `Directory`. |
| `size` | integer (int64) | yes | Bytes; 0 for a directory. |
| `revision` | integer (int32) | yes | The latest revision; always 1 for a directory. |
| `created` | string (date-time), nullable | no | When the latest revision was written; `null` only for the namespace's virtual root (`stats` with no `path`), which has no row. |

| Status | Meaning |
|---|---|
| 200 | The live file or directory at `path`. With no `path` (or `/`): the namespace's virtual root, `\{path: "/", type: "Directory", size: 0, revision: 1, created: null\}` -- nothing is created, in any namespace, with or without files. |
| 400 | A path rule (named), a refused namespace, or `/_flows` |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission, or the workflows module is disabled for this workspace |
| 404 | Nothing live at `path` in this workspace's namespace |
| 503 | The database is unavailable; the request can be retried. |

## GET `/api/ws/{workspace}/workflows/namespaces/{namespace}/kv`

Operation id: `list_kv`. Auth: Session cookie. Forbidden (403): Missing workflow:read permission, or the workflows module is disabled for this workspace.

List a namespace's key-value entries

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `namespace` | path | string | yes | The namespace; one with a `_files` or `_kv` segment, an empty segment or an invalid name is refused (400). A namespace with no flow can hold keys; one that holds none (or that only another workspace holds) answers `[]`. |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: array of `KvEntryDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `key` | string | yes |  |
| `type` | string | yes | `STRING`, `NUMBER`, `BOOLEAN`, `DATETIME`, `DATE`, `DURATION` or `JSON`: the type stored with the latest revision. |
| `size` | integer (int64) | yes | The stored value's size in bytes (its Ion text). |
| `description` | string, nullable | no |  |
| `expiresAt` | string (date-time), nullable | no | When the key expires; `null` never. |
| `revision` | integer (int32) | yes | The latest revision. |
| `updated` | string (date-time) | yes | When the latest revision was written. |

| Status | Meaning |
|---|---|
| 200 | The namespace's live keys (neither soft-deleted nor expired), each its latest revision, in the order their latest revisions were written. |
| 400 | A refused namespace (named) |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission, or the workflows module is disabled for this workspace |
| 413 | The namespace holds more live keys than one answer may hold (`workflow.storage.max_namespace_files`, named). |
| 503 | Internal storage is not configured, or the database is unavailable; the request can be retried. |

## DELETE `/api/ws/{workspace}/workflows/namespaces/{namespace}/kv`

Operation id: `delete_kv_values`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Delete several key-value entries

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `namespace` | path | string | yes | The namespace |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `KvKeysBody`

| Field | Type | Required | Description |
|---|---|---|---|
| `keys` | string[] | yes |  |

**Response 200 (application/json)**: `KvKeysBody`

| Field | Type | Required | Description |
|---|---|---|---|
| `keys` | string[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | `\{"keys": [...]\}`: the keys that were live and are now soft-deleted, ascending; a key that was not live is left out. One transaction: all or nothing. |
| 400 | A malformed or missing body, a key that breaks the key rule (named; nothing is deleted), or a refused namespace |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 409 | A key is busy (named), or other bulk deletes are running, for longer than the API waits (5 s); nothing was deleted, try again. |
| 413 | More than 1,000 keys, or a body over 1 MiB (each cap is named); nothing was deleted. Send several requests. |
| 503 | Internal storage is not configured, or the database is unavailable; nothing was deleted and the request can be retried. |

## GET `/api/ws/{workspace}/workflows/namespaces/{namespace}/kv/inheritance`

Operation id: `list_inherited_kv`. Auth: Session cookie. Forbidden (403): Missing workflow:read permission, or the workflows module is disabled for this workspace.

List key-value entries inherited from parent namespaces

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `namespace` | path | string | yes | The namespace whose PARENTS are listed (cut at dots: `a.b.c` lists `a.b`, then `a`). |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: array of `KvInheritedDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `key` | string | yes |  |
| `type` | string | yes | `STRING`, `NUMBER`, `BOOLEAN`, `DATETIME`, `DATE`, `DURATION` or `JSON`: the type stored with the latest revision. |
| `size` | integer (int64) | yes | The stored value's size in bytes (its Ion text). |
| `description` | string, nullable | no |  |
| `expiresAt` | string (date-time), nullable | no | When the key expires; `null` never. |
| `revision` | integer (int32) | yes | The latest revision. |
| `updated` | string (date-time) | yes | When the latest revision was written. |
| `namespace` | string | yes | The ancestor namespace the key is read from. |

| Status | Meaning |
|---|---|
| 200 | The live keys of the namespace's ancestors only (not its own), deepest first; a key in two ancestors is listed once, from the deeper (Kestra's `KVController`, `:73-100`). Each entry names its namespace. **This path is also where a key named... |
| 400 | A refused namespace (named) |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission, or the workflows module is disabled for this workspace |
| 413 | The ancestors hold more live keys in all than one answer may hold (`workflow.storage.max_namespace_files`, named). |
| 503 | Internal storage is not configured, or the database is unavailable; the request can be retried. |

## PUT `/api/ws/{workspace}/workflows/namespaces/{namespace}/kv/inheritance`

Operation id: `put_kv_inheritance_key`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Set the inheritance key-value entry

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `namespace` | path | string | yes | The namespace; it needs no flow |
| `description` | header | string | no | The key's description, stored with this revision (`""` is kept as given). |
| `ttl` | header | string | no | An ISO-8601 duration (`PT1H`, `P1D`): the key expires that long after the write. `PT0S` is accepted (expired at once); a negative one, a malformed one, or one over 1,000 years is 400. |
| `If-None-Match` | header | string | no | `*` makes the write a create: it is refused (409 `kv_exists`) when the key exists, that is when its latest revision is live (neither deleted nor expired, judged under the key's lock). Absent, the write overwrites. Only `*` is accepted; any... |
| `workspace` | path | string | yes |  |

**Request body (text/plain)**: `string`

| Status | Meaning |
|---|---|
| 200 | Stored as the `inheritance` key's next revision. |
| 400 | A refused namespace, an `If-None-Match` other than `*`, a malformed or negative `ttl`, an empty body, a body that is a single Ion value containing a blob, clob or s-expression at any depth, a timestamp outside years 1-9999 in UTC, a... |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 408 | No byte of the body arrived for 30 seconds, or the body took longer than 12 hours in all; nothing was stored. |
| 409 | `code` `kv_exists`: `If-None-Match: *` was sent and the key exists; nothing was written. Without a `code`: the key is busy for longer than the API waits (5 s); nothing was written, try again. |
| 413 | The body, or the value as stored, is over `workflow.storage.max_read_bytes`; nothing was stored. |
| 415 | A `Content-Type` other than `text/plain` |
| 503 | Internal storage or the database is unavailable or not configured; nothing was stored and the request can be retried. |

## DELETE `/api/ws/{workspace}/workflows/namespaces/{namespace}/kv/inheritance`

Operation id: `delete_kv_inheritance_key`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Delete the inheritance key-value entry

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `namespace` | path | string | yes | The namespace |
| `workspace` | path | string | yes |  |

**Response 200 (text/plain)**: `boolean`

| Status | Meaning |
|---|---|
| 200 | `true`: the `inheritance` key was live and is now soft-deleted; `false`: there was no live key, nothing done. |
| 400 | A refused namespace |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 409 | The key is busy for longer than the API waits (5 s); nothing was deleted, try again. |
| 503 | Internal storage is not configured, or the database is unavailable; nothing was deleted and the request can be retried. |

## GET `/api/ws/{workspace}/workflows/namespaces/{namespace}/kv/{key}`

Operation id: `get_kv_value`. Auth: Session cookie. Forbidden (403): Missing workflow:read permission, or the workflows module is disabled for this workspace.

Get a key-value entry

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `namespace` | path | string | yes | The namespace |
| `key` | path | string | yes | The key: `[a-zA-Z0-9][a-zA-Z0-9._-]*`, at most 350 bytes. `GET …/kv/inheritance` is the inheritance listing, not the key `inheritance`; that key is read here with any letter of it percent-encoded (`inheritanc%65`), since the route is... |
| `revision` | query | integer (int32) | no | A given revision, served even when the key is soft-deleted (not when it has expired); none = the latest, which must be live. |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `KvDetailDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `type` | string | yes | The stored type (never re-inferred on read). |
| `value` | object | yes | The value: a DATETIME as `2025-01-02T03:04:05Z`, a DATE as `2025-01-02`, a DURATION as Java prints it (`PT24H`), a decimal with every digit, a JSON value as itself; any JSON type. |
| `revision` | integer (int32) | yes |  |
| `updated` | string (date-time) | yes | When this revision was written. |
| `description` | string, nullable | no |  |
| `expiresAt` | string (date-time), nullable | no |  |

| Status | Meaning |
|---|---|
| 200 | The value with its stored type. With no `revision`, the latest, which must be live; with one, that revision, served when the key is soft-deleted. |
| 400 | The key rule, a refused namespace, a `revision` that is not an integer, or a stored object that does not match its record (named) |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission, or the workflows module is disabled for this workspace |
| 404 | No such key in this workspace's namespace, a latest read of a soft-deleted or expired key, an expired or unknown revision. Nothing is written by the read. |
| 413 | The stored value is over `workflow.storage.max_read_bytes` (named) |
| 503 | Internal storage or the database is unavailable or not configured; the request can be retried. |

## PUT `/api/ws/{workspace}/workflows/namespaces/{namespace}/kv/{key}`

Operation id: `put_kv_value`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace. **workflow:read is not enough.**; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Set a key-value entry

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `namespace` | path | string | yes | The namespace; it needs no flow |
| `key` | path | string | yes | The key: `[a-zA-Z0-9][a-zA-Z0-9._-]*`, at most 350 bytes (`inheritance` included) |
| `description` | header | string | no | The key's description, stored with this revision (`""` is kept as given). |
| `ttl` | header | string | no | An ISO-8601 duration (`PT1H`, `P1D`): the key expires that long after the write. `PT0S` is accepted (expired at once); a negative one, a malformed one, or one over 1,000 years is 400. |
| `If-None-Match` | header | string | no | `*` makes the write a create: it is refused (409 `kv_exists`) when the key exists, that is when its latest revision is live (neither deleted nor expired, judged under the key's lock). A key whose latest revision is deleted or expired does... |
| `workspace` | path | string | yes |  |

**Request body (text/plain)**: `string`

| Status | Meaning |
|---|---|
| 200 | Stored as the key's next revision (it overwrites unless `If-None-Match: *`). No content and no content type (Kestra's answer). |
| 400 | The key rule, a refused namespace, an `If-None-Match` other than `*`, a malformed or negative `ttl` (`Cannot convert value 'x' to Duration`, `ttl cannot be negative`), an empty or whitespace-only body (`empty body`), a body that is a single... |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace. **workflow:read is not enough.**; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 408 | No byte of the body arrived for 30 seconds, or the body took longer than 12 hours in all; nothing was stored. |
| 409 | `code` `kv_exists`: `If-None-Match: *` was sent and the key exists (its latest revision is live); nothing was written. Without a `code`: the key is busy, another write holds its lock for longer than the API waits (5 s); nothing was written,... |
| 413 | The body, or the value as stored, is over `workflow.storage.max_read_bytes`; or the value holds more values than the dense-value limit (`max_read_bytes`/64), or a number of more than 1,000 digits (each named). Nothing was stored. |
| 415 | A `Content-Type` other than `text/plain` |
| 503 | Internal storage or the database is unavailable or not configured; nothing was stored and the request can be retried. |

## DELETE `/api/ws/{workspace}/workflows/namespaces/{namespace}/kv/{key}`

Operation id: `delete_kv_value`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`).

Delete a key-value entry

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `namespace` | path | string | yes | The namespace |
| `key` | path | string | yes | The key (`inheritance` included) |
| `workspace` | path | string | yes |  |

**Response 200 (text/plain)**: `boolean`

| Status | Meaning |
|---|---|
| 200 | `true`: the key was live and is now soft-deleted (its revisions are kept, listed by `…/revisions` and served by `?revision=N`); `false`: there was no live key (never written, already deleted, or expired), nothing done. |
| 400 | The key rule, or a refused namespace |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace; the legacy workflow API is read-only (403 with code `legacy_workflows_read_only`) |
| 409 | The key is busy: another write holds its lock for longer than the API waits (5 s); nothing was deleted, try again. |
| 503 | Internal storage is not configured, or the database is unavailable; the request can be retried. |

## GET `/api/ws/{workspace}/workflows/namespaces/{namespace}/kv/{key}/revisions`

Operation id: `kv_revisions`. Auth: Session cookie. Forbidden (403): Missing workflow:read permission, or the workflows module is disabled for this workspace.

List a key-value entry's revisions

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `namespace` | path | string | yes | The namespace |
| `key` | path | string | yes | The key (`inheritance` included) |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: array of `KvRevisionDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `revision` | integer (int32) | yes |  |
| `type` | string | yes |  |
| `size` | integer (int64) | yes |  |
| `description` | string, nullable | no |  |
| `expiresAt` | string (date-time), nullable | no |  |
| `created` | string (date-time) | yes |  |
| `deleted` | boolean | yes | The key was soft-deleted at this revision (its latest); the revision is still served by `GET …/kv/\{key\}?revision=N`. |
| `expired` | boolean | yes | This revision has expired: it is not served. |

| Status | Meaning |
|---|---|
| 200 | Every revision of the key, ascending, each flagged `deleted` (soft-deleted at it) and `expired`. |
| 400 | The key rule, or a refused namespace |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission, or the workflows module is disabled for this workspace |
| 404 | The key has no revision in this workspace's namespace |
| 503 | Internal storage is not configured, or the database is unavailable; the request can be retried. |

## GET `/api/ws/{workspace}/workflows/schema`

Operation id: `get_flow_schema`. Auth: Session cookie. Forbidden (403): Missing workflow:read permission, or the workflows module is disabled for this workspace.

Get the flow JSON schema

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |

**Response 200 (application/json)**: `object`

| Status | Meaning |
|---|---|
| 200 | The JSON Schema (draft 2020-12) of one flow document as this workspace may publish it: Kestra's definitions filtered to the types and properties egret honours, egret's own types, and the script and plugin types only when this workspace's... |
| 304 | `If-None-Match` names the current `ETag` |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission, or the workflows module is disabled for this workspace |
| 500 | Internal error |

## GET `/api/ws/{workspace}/workflows/triggers`

Operation id: `list_triggers`. Auth: Session cookie. Forbidden (403): Missing workflow:read permission, or the workflows module is disabled for this workspace.

List triggers

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `namespace_prefix` | query | string | no | This namespace and every namespace beneath it, dot-anchored: `a.b` matches `a.b` and `a.b.c`, never `a.bc`. Must be a valid namespace name (400 otherwise). |
| `flow_id` | query | string (uuid) | no | Only this flow (its uuid). |
| `kind` | query | string | no | One or more kinds, comma-separated: `schedule`, `webhook`, `flow`, `other`. Anything else is a 400. Empty (`kind=`) is no filter. |
| `state` | query | string | no | `enabled` or `disabled`, on `effective_disabled`. Anything else is a 400. Empty (`state=`) is no filter. |
| `backfill` | query | string | no | `running` (a backfill that is not paused), `paused` or `any`. Anything else is a 400. Empty (`backfill=`) is no filter. |
| `q` | query | string | no | A case-insensitive substring of the trigger id, the flow id or the namespace. |
| `limit` | query | integer (int64) | no | How many rows to return. Default 50, maximum 200; a larger value is clamped, and the clamped value comes back in the response's `limit`. |
| `offset` | query | integer (int64) | no | How many rows to skip. Negative is clamped to zero. |

**Response 200 (application/json)**: `TriggerPageDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `rows` | TriggerRowDto[] | yes |  |
| `total` | integer (int64) | yes | Every trigger that matches, across pages. |
| `limit` | integer (int64) | yes | The page size served (clamped). |
| `offset` | integer (int64) | yes |  |
| `unparsable` | integer (int64) | yes | Flows in scope whose source did not parse: their triggers are unknown and not listed. |
| `scheduler_enabled` | boolean | yes |  |
| `worker_enabled` | boolean | yes |  |
| `webhooks_enabled` | boolean | yes |  |
| `can_manage` | boolean | yes | The caller holds `workflow:manage` in this workspace: the switches and the bulk route are theirs to use. Per caller, not per row, so a page whose rows are all refused for another reason still says it. |

| Status | Meaning |
|---|---|
| 200 | One page of the triggers of the workspace's flows not in the trash, by namespace, flow id and declaration order. Rows carry no `depends_on.conditions` and no `webhook` (read the per-flow route), and carry `backfill`, `can_backfill` and... |
| 400 | `namespace_prefix` is not a valid namespace name, or `kind`/`state`/`backfill` holds an unknown value, or the query string does not decode |
| 401 | Not authenticated |
| 403 | Missing workflow:read permission, or the workflows module is disabled for this workspace |
| 422 | More than 2000 flows match the namespace and flow filters (`code: triggers_too_large`); narrow by namespace |
| 500 | Internal error |

## POST `/api/ws/{workspace}/workflows/triggers/backfill/delete`

Operation id: `delete_triggers_backfill`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace.

Delete backfills of several triggers

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DeleteBackfillsRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `triggers` | BulkTriggerRef[] | yes | At most 100. |

**Response 200 (application/json)**: `BulkResultsDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `results` | BulkResultDto[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | A result per entry, in the order given. Each backfill is deleted in its own transaction, as the per-trigger route does, and a refusal (`ok: false` with its `code`: `no_backfill`, `not_found` for a flow outside this workspace, never a 403)... |
| 400 | More than 100 entries (`code: too_many_triggers`; nothing is deleted), or `invalid_body` |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace |
| 413 | The body is over 64 KiB (`code: body_too_large`); nothing is deleted |
| 500 | Internal error; entries before the failing one may be deleted |

## PUT `/api/ws/{workspace}/workflows/triggers/backfill/paused`

Operation id: `set_triggers_backfill_paused`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace.

Pause or resume backfills of several triggers

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `SetBackfillsPausedRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `triggers` | BulkTriggerRef[] | yes | At most 100. |
| `paused` | boolean | yes |  |

**Response 200 (application/json)**: `BulkResultsDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `results` | BulkResultDto[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | A result per entry, in the order given. Each entry is paused or resumed in its own transaction, as the per-trigger route does, and a refusal (`ok: false` with its `code`: `no_backfill`, `not_found` for a flow outside this workspace, never a... |
| 400 | More than 100 entries (`code: too_many_triggers`; nothing is changed), or `invalid_body` |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace |
| 413 | The body is over 64 KiB (`code: body_too_large`); nothing is changed |
| 500 | Internal error; entries before the failing one may be changed |

## PUT `/api/ws/{workspace}/workflows/triggers/disabled`

Operation id: `set_triggers_disabled`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing workflow:manage permission, or the workflows module is disabled for this workspace.

Enable or disable several triggers

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `SetTriggersDisabledRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `triggers` | BulkTriggerRef[] | yes | At most 100. |
| `disabled` | boolean | yes |  |
| `recover_missed` | boolean | no | As [`SetTriggerDisabledRequest::recover_missed`], for every entry. |

**Response 200 (application/json)**: `BulkResultsDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `results` | BulkResultDto[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | A result per entry, in the order given. Each entry is switched in its own transaction, as the per-trigger route does, and a refusal (`ok: false` with its `code`: a flow outside this workspace is `not_found`, never a 403) does not stop the... |
| 400 | More than 100 entries (`code: too_many_triggers`; nothing is switched), or the body is not a bulk switch request: bad JSON, a missing or mistyped field, or no JSON content type (`code: invalid_body`) |
| 401 | Not authenticated |
| 403 | Missing workflow:manage permission, or the workflows module is disabled for this workspace |
| 413 | The body is over 64 KiB (`code: body_too_large`); nothing is switched |
| 500 | Internal error; entries before the failing one may be switched |

