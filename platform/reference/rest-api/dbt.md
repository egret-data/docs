---
sidebar_position: 36
sidebar_label: dbt
description: REST endpoints in the dbt group.
---

# dbt API

dbt Studio: projects, per-user sessions, files, git, preview, runs, lineage.

This page lists 36 endpoints (OpenAPI tag `dbt`). It is generated from `openapi.json`; see the [REST API overview](../rest-api) for authentication, CSRF and error conventions.

| Method | Path | Operation id | Notes |
|---|---|---|---|
| GET | `/api/ws/{workspace}/dbt/git-secrets` | `list_git_secrets` | List git credentials a project can use |
| GET | `/api/ws/{workspace}/dbt/projects` | `list_projects` | List dbt projects |
| POST | `/api/ws/{workspace}/dbt/projects` | `create_project` | Create dbt project |
| GET | `/api/ws/{workspace}/dbt/projects/{id}` | `get_project` | Get dbt project |
| PATCH | `/api/ws/{workspace}/dbt/projects/{id}` | `update_project` | Update dbt project |
| DELETE | `/api/ws/{workspace}/dbt/projects/{id}` | `delete_project` | Delete dbt project |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/session` | `get_session` | Get dbt session |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/session` | `start_session` | Start or resume dbt session |
| DELETE | `/api/ws/{workspace}/dbt/projects/{id}/session` | `stop_session` | Stop dbt session |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/session/compile` | `compile` | Compile a model or SQL |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/session/file` | `read_file` | Read dbt project file |
| PUT | `/api/ws/{workspace}/dbt/projects/{id}/session/file` | `save_file` | Save dbt project file |
| DELETE | `/api/ws/{workspace}/dbt/projects/{id}/session/file` | `delete_file` | Delete dbt project file |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/session/file/move` | `move_file` | Rename or move dbt project file |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/session/files` | `list_files` | List dbt project files |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/session/format` | `format` | Format a SQL file |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/session/git/branch` | `git_create_branch` | Create and check out a git branch |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/session/git/branches` | `git_branches` | List git branches |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/session/git/checkout` | `git_checkout` | Check out a git branch |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/session/git/commit` | `git_commit` | Commit changes |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/session/git/diff` | `git_diff` | Get git diff of a file |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/session/git/prune` | `git_prune` | Prune merged and stale git branches |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/session/git/pull` | `git_pull` | Pull from the git remote |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/session/git/push` | `git_push` | Push the current branch |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/session/git/revert` | `git_revert` | Discard working-tree changes |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/session/git/status` | `git_status` | Get git status |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/session/invocations` | `list_invocations` | List dbt invocations |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/session/invocations` | `start_invocation` | Run a dbt command |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/session/invocations/{invocation_id}` | `get_invocation` | Get dbt invocation |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/session/invocations/{invocation_id}/cancel` | `cancel_invocation` | Cancel a dbt invocation |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/session/invocations/{invocation_id}/logs` | `invocation_logs` | Stream dbt invocation logs |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/session/lint` | `lint` | Lint a SQL file |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/session/manifest/index` | `manifest_index` | Get dbt manifest index |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/session/manifest/lineage` | `manifest_lineage` | Get dbt lineage graph |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/session/preview` | `preview` | Preview a model or SQL |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/test-connection` | `test_project_connection` | Test dbt project connection |

## GET `/api/ws/{workspace}/dbt/git-secrets`

Operation id: `list_git_secrets`. Auth: Session cookie. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

List git credentials a project can use

Workspace secrets of type basic-auth (token) or ssh-auth (deploy key): id, name and kind only, never a value. Needs dbt:develop (not secret:use) so the editor can show a picker; attaching one to a project needs secret:use in this workspace (or the Platform secret:read).

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |

**Response 200 (application/json)**: array of `DbtGitSecretDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `name` | string | yes |  |
| `kind` | string | yes | `token` (basic-auth: username + PAT) or `deploy_key` (ssh-auth). |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects`

Operation id: `list_projects`. Auth: Session cookie. Forbidden (403): Missing dbt:read, or the dbt module is disabled for this workspace.

List dbt projects

Projects of the workspace, newest first.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |

**Response 200 (application/json)**: array of `DbtProjectDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `name` | string | yes |  |
| `repo_url` | string | yes | HTTPS or SSH remote of the repository. |
| `default_branch` | string | yes | Protected branch: commits and pushes on it are refused (422 `protected_branch`). |
| `subdirectory` | string | yes | Project root inside the repository; empty means the repository root. |
| `git_secret_id` | string (uuid), nullable | no | Workspace secret holding the git credential (PAT or deploy key); `None` for a public repo. |
| `engine_database_id` | string (uuid) | yes | Registered engine connection (Trino) the project runs against. |
| `dev_catalog` | string | yes | Catalog that holds each user's personal schema `dbt_&lt;username>`. |
| `dbt_version` | string | yes | dbt-core minor the session image runs, e.g. `1.10`. |
| `created_by` | string (uuid), nullable | no |  |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read, or the dbt module is disabled for this workspace |
| 500 | Internal error |
| 501 | Declared but not implemented yet (`not_implemented`) |

## POST `/api/ws/{workspace}/dbt/projects`

Operation id: `create_project`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:manage, or the dbt module is disabled for this workspace. Without the bind right (secret:use in this workspace, or the Platform secret:read), `code` says why: `git_secret_bind_forbidden` when attaching a credential, `git_host_change_requires_bind` when moving a credentialed repository to another host, port or transport.

Create dbt project

A project with this name exists.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |

**Request body (application/json)**: `DbtCreateProjectRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | yes |  |
| `repo_url` | string | yes |  |
| `default_branch` | string, nullable | no | Defaults to `main`. |
| `subdirectory` | string, nullable | no |  |
| `git_secret_id` | string (uuid), nullable | no |  |
| `engine_database_id` | string (uuid) | yes |  |
| `dev_catalog` | string | yes |  |
| `dbt_version` | string, nullable | no | Defaults to the newest supported minor. |

**Response 201 (application/json)**: `DbtProjectDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `name` | string | yes |  |
| `repo_url` | string | yes | HTTPS or SSH remote of the repository. |
| `default_branch` | string | yes | Protected branch: commits and pushes on it are refused (422 `protected_branch`). |
| `subdirectory` | string | yes | Project root inside the repository; empty means the repository root. |
| `git_secret_id` | string (uuid), nullable | no | Workspace secret holding the git credential (PAT or deploy key); `None` for a public repo. |
| `engine_database_id` | string (uuid) | yes | Registered engine connection (Trino) the project runs against. |
| `dev_catalog` | string | yes | Catalog that holds each user's personal schema `dbt_&lt;username>`. |
| `dbt_version` | string | yes | dbt-core minor the session image runs, e.g. `1.10`. |
| `created_by` | string (uuid), nullable | no |  |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |

| Status | Meaning |
|---|---|
| 201 | OK |
| 400 | Invalid field |
| 401 | Not authenticated |
| 403 | Missing dbt:manage, or the dbt module is disabled for this workspace. Without the bind right (secret:use in this workspace, or the Platform secret:read), `code` says why: `git_secret_bind_forbidden` when attaching a credential,... |
| 404 | Project not found |
| 409 | A project with this name already exists |
| 422 | The engine cannot enforce a personal schema (`personal_schema_unsupported`), or the repository host is internal address space (`repo_host_blocked`) |
| 500 | Internal error |
| 501 | Declared but not implemented yet (`not_implemented`) |

## GET `/api/ws/{workspace}/dbt/projects/{id}`

Operation id: `get_project`. Auth: Session cookie. Forbidden (403): Missing dbt:read, or the dbt module is disabled for this workspace.

Get dbt project

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtProjectDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `name` | string | yes |  |
| `repo_url` | string | yes | HTTPS or SSH remote of the repository. |
| `default_branch` | string | yes | Protected branch: commits and pushes on it are refused (422 `protected_branch`). |
| `subdirectory` | string | yes | Project root inside the repository; empty means the repository root. |
| `git_secret_id` | string (uuid), nullable | no | Workspace secret holding the git credential (PAT or deploy key); `None` for a public repo. |
| `engine_database_id` | string (uuid) | yes | Registered engine connection (Trino) the project runs against. |
| `dev_catalog` | string | yes | Catalog that holds each user's personal schema `dbt_&lt;username>`. |
| `dbt_version` | string | yes | dbt-core minor the session image runs, e.g. `1.10`. |
| `created_by` | string (uuid), nullable | no |  |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 500 | Internal error |
| 501 | Declared but not implemented yet (`not_implemented`) |

## PATCH `/api/ws/{workspace}/dbt/projects/{id}`

Operation id: `update_project`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:manage, or the dbt module is disabled for this workspace. Without the bind right (secret:use in this workspace, or the Platform secret:read), `code` says why: `git_secret_bind_forbidden` when attaching a credential, `git_host_change_requires_bind` when moving a credentialed repository to another host, port or transport.

Update dbt project

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtUpdateProjectRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string, nullable | no |  |
| `repo_url` | string, nullable | no |  |
| `default_branch` | string, nullable | no |  |
| `subdirectory` | string, nullable | no |  |
| `git_secret_id` | string (uuid), nullable | no | Replace the credential; to detach it send `clear_git_secret: true`. |
| `clear_git_secret` | boolean, nullable | no |  |
| `engine_database_id` | string (uuid), nullable | no |  |
| `dev_catalog` | string, nullable | no |  |
| `dbt_version` | string, nullable | no |  |

**Response 200 (application/json)**: `DbtProjectDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `name` | string | yes |  |
| `repo_url` | string | yes | HTTPS or SSH remote of the repository. |
| `default_branch` | string | yes | Protected branch: commits and pushes on it are refused (422 `protected_branch`). |
| `subdirectory` | string | yes | Project root inside the repository; empty means the repository root. |
| `git_secret_id` | string (uuid), nullable | no | Workspace secret holding the git credential (PAT or deploy key); `None` for a public repo. |
| `engine_database_id` | string (uuid) | yes | Registered engine connection (Trino) the project runs against. |
| `dev_catalog` | string | yes | Catalog that holds each user's personal schema `dbt_&lt;username>`. |
| `dbt_version` | string | yes | dbt-core minor the session image runs, e.g. `1.10`. |
| `created_by` | string (uuid), nullable | no |  |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | Invalid field |
| 401 | Not authenticated |
| 403 | Missing dbt:manage, or the dbt module is disabled for this workspace. Without the bind right (secret:use in this workspace, or the Platform secret:read), `code` says why: `git_secret_bind_forbidden` when attaching a credential,... |
| 404 | Project, session or path not found |
| 409 | A project with this name already exists |
| 422 | The engine cannot enforce a personal schema (`personal_schema_unsupported`), or the repository host is internal address space (`repo_host_blocked`) |
| 500 | Internal error |
| 501 | Declared but not implemented yet (`not_implemented`) |

## DELETE `/api/ws/{workspace}/dbt/projects/{id}`

Operation id: `delete_project`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:manage, or the dbt module is disabled for this workspace.

Delete dbt project

Sessions of the project are stopped first; working copies are removed.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

| Status | Meaning |
|---|---|
| 204 | Done |
| 401 | Not authenticated |
| 403 | Missing dbt:manage, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 500 | Internal error |
| 501 | Declared but not implemented yet (`not_implemented`) |

## GET `/api/ws/{workspace}/dbt/projects/{id}/session`

Operation id: `get_session`. Auth: Session cookie. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Get dbt session

State, branch and git summary of the caller's session. 404 when the caller has none.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtSessionDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `project_id` | string (uuid) | yes |  |
| `state` | DbtSessionState | yes |  |
| `branch` | string, nullable | no | Current git branch of the working copy; `None` until the clone finished. |
| `personal_schema` | string, nullable | no | The caller's personal schema, e.g. `dbt_alice`. |
| `dbt_version` | string, nullable | no | dbt-core version the session reports at runtime; `None` until `ready`. |
| `error` | string, nullable | no | Set when `state` is `failed`. A working copy that cannot be opened as configured starts with its code: `subdirectory_not_found` or `default_branch_not_found`. |
| `warning` | string, nullable | no | A condition worth the user's attention on a `ready` session, code first. Today only `default_branch_pending: ...`: the project's default branch changed but uncommitted or untracked files stop the checkout, so the session stays on its... |
| `started_at` | string (date-time) | yes |  |
| `last_activity_at` | string (date-time) | yes |  |
| `git` | DbtGitSummaryDto | no |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | The project does not exist, or the caller has no session |
| 500 | Internal error |
| 501 | Declared but not implemented yet (`not_implemented`) |

## POST `/api/ws/{workspace}/dbt/projects/{id}/session`

Operation id: `start_session`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Start or resume dbt session

Idempotent: returns the caller's existing session when one is live. 422 `personal_schema_unsupported` when the project's engine cannot enforce a personal schema.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtSessionDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `project_id` | string (uuid) | yes |  |
| `state` | DbtSessionState | yes |  |
| `branch` | string, nullable | no | Current git branch of the working copy; `None` until the clone finished. |
| `personal_schema` | string, nullable | no | The caller's personal schema, e.g. `dbt_alice`. |
| `dbt_version` | string, nullable | no | dbt-core version the session reports at runtime; `None` until `ready`. |
| `error` | string, nullable | no | Set when `state` is `failed`. A working copy that cannot be opened as configured starts with its code: `subdirectory_not_found` or `default_branch_not_found`. |
| `warning` | string, nullable | no | A condition worth the user's attention on a `ready` session, code first. Today only `default_branch_pending: ...`: the project's default branch changed but uncommitted or untracked files stop the checkout, so the session stays on its... |
| `started_at` | string (date-time) | yes |  |
| `last_activity_at` | string (date-time) | yes |  |
| `git` | DbtGitSummaryDto | no |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 422 | `personal_schema_unsupported`: the project's engine cannot enforce a personal schema |
| 500 | Internal error |
| 501 | Declared but not implemented yet (`not_implemented`) |

## DELETE `/api/ws/{workspace}/dbt/projects/{id}/session`

Operation id: `stop_session`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Stop dbt session

Stops the pod; the working copy volume stays. Restart is stop then start.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtSessionDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `project_id` | string (uuid) | yes |  |
| `state` | DbtSessionState | yes |  |
| `branch` | string, nullable | no | Current git branch of the working copy; `None` until the clone finished. |
| `personal_schema` | string, nullable | no | The caller's personal schema, e.g. `dbt_alice`. |
| `dbt_version` | string, nullable | no | dbt-core version the session reports at runtime; `None` until `ready`. |
| `error` | string, nullable | no | Set when `state` is `failed`. A working copy that cannot be opened as configured starts with its code: `subdirectory_not_found` or `default_branch_not_found`. |
| `warning` | string, nullable | no | A condition worth the user's attention on a `ready` session, code first. Today only `default_branch_pending: ...`: the project's default branch changed but uncommitted or untracked files stop the checkout, so the session stays on its... |
| `started_at` | string (date-time) | yes |  |
| `last_activity_at` | string (date-time) | yes |  |
| `git` | DbtGitSummaryDto | no |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 500 | Internal error |
| 501 | Declared but not implemented yet (`not_implemented`) |

## POST `/api/ws/{workspace}/dbt/projects/{id}/session/compile`

Operation id: `compile`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Compile a model or SQL

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtCompileRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `sql` | string, nullable | no |  |
| `path` | string, nullable | no |  |

**Response 200 (application/json)**: `DbtCompileResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `compiled_sql` | string | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | Invalid request |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`: the pod is starting or the personal schema is being provisioned |
| 500 | Internal error |
| 501 | Declared but not implemented yet (`not_implemented`) |

## GET `/api/ws/{workspace}/dbt/projects/{id}/session/file`

Operation id: `read_file`. Auth: Session cookie. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Read dbt project file

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `path` | query | string | yes | File path relative to the project root |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtFileContentDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `path` | string | yes |  |
| `content` | string | yes |  |
| `encoding` | DbtFileEncoding | yes |  |
| `size` | integer (int64) | yes |  |
| `sha256` | string | yes | Hex SHA-256 of the bytes on disk; send it back as `base_sha256` when saving. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`: the pod is starting or the personal schema is being provisioned |
| 500 | Internal error |
| 501 | Declared but not implemented yet (`not_implemented`) |

## PUT `/api/ws/{workspace}/dbt/projects/{id}/session/file`

Operation id: `save_file`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Save dbt project file

Creates the file when it does not exist. 409 `file_changed` when `base_sha256` no longer matches.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `path` | query | string | yes | File path relative to the project root |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtSaveFileRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `content` | string | yes |  |
| `encoding` | DbtFileEncoding | no |  |
| `base_sha256` | string, nullable | no | `sha256` of the version this edit started from. A mismatch answers 409 `file_changed`. Omit it to overwrite, or to create a new file. |

**Response 200 (application/json)**: `DbtSaveFileResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `path` | string | yes |  |
| `sha256` | string | yes |  |
| `size` | integer (int64) | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`, or `file_changed` when the file changed since `base_sha256` |
| 500 | Internal error |
| 501 | Declared but not implemented yet (`not_implemented`) |

## DELETE `/api/ws/{workspace}/dbt/projects/{id}/session/file`

Operation id: `delete_file`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Delete dbt project file

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `path` | query | string | yes | File path relative to the project root |
| `workspace` | path | string | yes |  |

| Status | Meaning |
|---|---|
| 204 | Done |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`, or the target path already exists |
| 500 | Internal error |
| 501 | Declared but not implemented yet (`not_implemented`) |

## POST `/api/ws/{workspace}/dbt/projects/{id}/session/file/move`

Operation id: `move_file`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Rename or move dbt project file

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtMoveFileRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `from` | string | yes |  |
| `to` | string | yes |  |

**Response 200 (application/json)**: `DbtFileEntryDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `path` | string | yes | Path relative to the project root, `/`-separated, no leading slash. |
| `name` | string | yes |  |
| `kind` | DbtFileKind | yes |  |
| `size` | integer (int64), nullable | no | Bytes; absent for directories. |
| `git_status` | DbtGitStatusFlag | no |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`, or the target path already exists |
| 500 | Internal error |
| 501 | Declared but not implemented yet (`not_implemented`) |

## GET `/api/ws/{workspace}/dbt/projects/{id}/session/files`

Operation id: `list_files`. Auth: Session cookie. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

List dbt project files

Flat listing with git status flags; the client builds the tree. The first call of a session clones the repository, so it also reports `subdirectory_not_found` and `default_branch_not_found`.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `path` | query | string | no | Directory to list; empty is the project root |
| `recursive` | query | boolean | no | List the whole subtree; default false |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtFileTreeDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `path` | string | yes | The listed directory (`""` for the project root). |
| `entries` | DbtFileEntryDto[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`: the pod is starting or the personal schema is being provisioned |
| 422 | `subdirectory_not_found` or `default_branch_not_found`: the project subdirectory or default branch is not in the repository (the session is then `failed`; fix the project and start again). Reported by the first call after a start, which... |
| 500 | Internal error |
| 501 | Declared but not implemented yet (`not_implemented`) |

## POST `/api/ws/{workspace}/dbt/projects/{id}/session/format`

Operation id: `format`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Format a SQL file

sqlfmt on the editor text in `sql`, or on the saved file when `sql` is absent. `unchanged` is true when the text was already formatted. A project `pyproject.toml` `[tool.sqlfmt]` is honoured.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtFormatRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `sql` | string, nullable | no |  |
| `path` | string | yes |  |

**Response 200 (application/json)**: `DbtFormatResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `formatted` | string | yes |  |
| `unchanged` | boolean | yes | The formatter output equals the input. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | Invalid request: bad path or body, a path that is not a .sql file, input over 1 MiB, a run over the 30 s deadline, or a tool failure (`lint_failed` / `format_failed`, one line, no traceback) |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`: the pod is starting or the personal schema is being provisioned; `session_busy`: two lint or format runs are already in flight |
| 500 | Internal error |
| 501 | `not_implemented`: dbt sessions are not enabled on this deployment (`dbt.launcher = none`) |

## POST `/api/ws/{workspace}/dbt/projects/{id}/session/git/branch`

Operation id: `git_create_branch`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Create and check out a git branch

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtGitCreateBranchRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | yes |  |
| `from` | string, nullable | no | Start point; defaults to the current `HEAD`. The new branch is checked out. |

**Response 200 (application/json)**: `DbtGitActionResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `status` | DbtGitStatusDto | yes |  |
| `sha` | string, nullable | no | Commit sha, set by `commit` only. |
| `message` | string, nullable | no | Human-readable git output (pull summary, pruned branches, ...). |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`: the pod is starting or the personal schema is being provisioned |
| 500 | Internal error |
| 501 | Declared but not implemented yet (`not_implemented`) |

## GET `/api/ws/{workspace}/dbt/projects/{id}/session/git/branches`

Operation id: `git_branches`. Auth: Session cookie. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

List git branches

Local and remote-tracking branches.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtGitBranchesDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `current` | string | yes |  |
| `branches` | DbtGitBranchDto[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`: the pod is starting or the personal schema is being provisioned |
| 500 | Internal error |
| 501 | Declared but not implemented yet (`not_implemented`) |

## POST `/api/ws/{workspace}/dbt/projects/{id}/session/git/checkout`

Operation id: `git_checkout`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Check out a git branch

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtGitCheckoutRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `branch` | string | yes |  |

**Response 200 (application/json)**: `DbtGitActionResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `status` | DbtGitStatusDto | yes |  |
| `sha` | string, nullable | no | Commit sha, set by `commit` only. |
| `message` | string, nullable | no | Human-readable git output (pull summary, pruned branches, ...). |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`, or the checkout would overwrite uncommitted changes |
| 500 | Internal error |
| 501 | Declared but not implemented yet (`not_implemented`) |

## POST `/api/ws/{workspace}/dbt/projects/{id}/session/git/commit`

Operation id: `git_commit`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Commit changes

422 `protected_branch` on the project's default branch: create a branch first.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtGitCommitRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `message` | string | yes |  |
| `paths` | string[], nullable | no | Paths to commit; absent commits every change. Refused on the protected branch. |

**Response 200 (application/json)**: `DbtGitActionResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `status` | DbtGitStatusDto | yes |  |
| `sha` | string, nullable | no | Commit sha, set by `commit` only. |
| `message` | string, nullable | no | Human-readable git output (pull summary, pruned branches, ...). |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`: the pod is starting or the personal schema is being provisioned |
| 422 | `protected_branch`: the current branch is the project's protected default branch |
| 500 | Internal error |
| 501 | Declared but not implemented yet (`not_implemented`) |

## GET `/api/ws/{workspace}/dbt/projects/{id}/session/git/diff`

Operation id: `git_diff`. Auth: Session cookie. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Get git diff of a file

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `path` | query | string | yes | File path relative to the project root |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtGitDiffDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `path` | string | yes |  |
| `status` | DbtGitStatusFlag | yes | Git status flag of a path. |
| `old_text` | string, nullable | no | `HEAD` version; absent for an added file. |
| `new_text` | string, nullable | no | Working-tree version; absent for a deleted file. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`: the pod is starting or the personal schema is being provisioned |
| 500 | Internal error |
| 501 | Declared but not implemented yet (`not_implemented`) |

## POST `/api/ws/{workspace}/dbt/projects/{id}/session/git/prune`

Operation id: `git_prune`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Prune merged and stale git branches

Removes local branches already merged into the default branch and stale remote-tracking refs.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtGitActionResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `status` | DbtGitStatusDto | yes |  |
| `sha` | string, nullable | no | Commit sha, set by `commit` only. |
| `message` | string, nullable | no | Human-readable git output (pull summary, pruned branches, ...). |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`: the pod is starting or the personal schema is being provisioned |
| 500 | Internal error |
| 501 | Declared but not implemented yet (`not_implemented`) |

## POST `/api/ws/{workspace}/dbt/projects/{id}/session/git/pull`

Operation id: `git_pull`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Pull from the git remote

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtGitPullRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `rebase` | boolean, nullable | no | Rebase instead of merge. Defaults to false. |

**Response 200 (application/json)**: `DbtGitActionResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `status` | DbtGitStatusDto | yes |  |
| `sha` | string, nullable | no | Commit sha, set by `commit` only. |
| `message` | string, nullable | no | Human-readable git output (pull summary, pruned branches, ...). |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`: the pod is starting or the personal schema is being provisioned |
| 500 | Internal error |
| 501 | Declared but not implemented yet (`not_implemented`) |

## POST `/api/ws/{workspace}/dbt/projects/{id}/session/git/push`

Operation id: `git_push`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Push the current branch

422 `protected_branch` on the project's default branch.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtGitPushRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `set_upstream` | boolean, nullable | no | Create the upstream when the branch has none. Defaults to true. |

**Response 200 (application/json)**: `DbtGitActionResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `status` | DbtGitStatusDto | yes |  |
| `sha` | string, nullable | no | Commit sha, set by `commit` only. |
| `message` | string, nullable | no | Human-readable git output (pull summary, pruned branches, ...). |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`: the pod is starting or the personal schema is being provisioned |
| 422 | `protected_branch`: the current branch is the project's protected default branch |
| 500 | Internal error |
| 501 | Declared but not implemented yet (`not_implemented`) |

## POST `/api/ws/{workspace}/dbt/projects/{id}/session/git/revert`

Operation id: `git_revert`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Discard working-tree changes

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtGitRevertRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `paths` | string[], nullable | no | Paths whose working-tree changes are discarded; absent reverts every change. |

**Response 200 (application/json)**: `DbtGitActionResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `status` | DbtGitStatusDto | yes |  |
| `sha` | string, nullable | no | Commit sha, set by `commit` only. |
| `message` | string, nullable | no | Human-readable git output (pull summary, pruned branches, ...). |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`: the pod is starting or the personal schema is being provisioned |
| 500 | Internal error |
| 501 | Declared but not implemented yet (`not_implemented`) |

## GET `/api/ws/{workspace}/dbt/projects/{id}/session/git/status`

Operation id: `git_status`. Auth: Session cookie. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Get git status

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtGitStatusDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `branch` | string | yes |  |
| `upstream` | string, nullable | no |  |
| `protected_branch` | boolean | yes |  |
| `ahead` | integer (int32) | yes |  |
| `behind` | integer (int32) | yes |  |
| `changes` | DbtGitChangeDto[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`: the pod is starting or the personal schema is being provisioned |
| 500 | Internal error |
| 501 | Declared but not implemented yet (`not_implemented`) |

## GET `/api/ws/{workspace}/dbt/projects/{id}/session/invocations`

Operation id: `list_invocations`. Auth: Session cookie. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

List dbt invocations

Newest first.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `limit` | query | integer (int32) | no | Page size, default 50, at most 200 |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: array of `DbtInvocationDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `kind` | DbtInvocationKind | yes |  |
| `argv` | string[] | yes | The dbt argv that ran, for display. |
| `git_sha` | string, nullable | no |  |
| `status` | DbtInvocationStatus | yes |  |
| `started_at` | string (date-time) | yes |  |
| `finished_at` | string (date-time), nullable | no |  |
| `summary` | DbtInvocationSummaryDto | no |  |
| `error` | string, nullable | no | Why the run ended in `error`, one line without paths or tracebacks (for example `stopped: the engine token expired`). `null` while running and on success or cancel. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`: the pod is starting or the personal schema is being provisioned |
| 500 | Internal error |
| 501 | Declared but not implemented yet (`not_implemented`) |

## POST `/api/ws/{workspace}/dbt/projects/{id}/session/invocations`

Operation id: `start_invocation`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Run a dbt command

argv is built server-side from an allowlist; the run is queued and returned immediately.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtStartInvocationRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `command` | DbtCommand | yes | Allowlisted dbt commands. argv is built server-side; free-form shell is never accepted. |
| `select` | string, nullable | no | dbt node selection, e.g. `+orders_enriched` or `tag:daily`. |
| `flags` | object, nullable | no | Allowlisted flags (`full_refresh`, `fail_fast`, `threads`, `defer`, ...); unknown keys answer 400. |

**Response 202 (application/json)**: `DbtInvocationDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `kind` | DbtInvocationKind | yes |  |
| `argv` | string[] | yes | The dbt argv that ran, for display. |
| `git_sha` | string, nullable | no |  |
| `status` | DbtInvocationStatus | yes |  |
| `started_at` | string (date-time) | yes |  |
| `finished_at` | string (date-time), nullable | no |  |
| `summary` | DbtInvocationSummaryDto | no |  |
| `error` | string, nullable | no | Why the run ended in `error`, one line without paths or tracebacks (for example `stopped: the engine token expired`). `null` while running and on success or cancel. |

| Status | Meaning |
|---|---|
| 202 | OK |
| 400 | Invalid request |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`: the pod is starting or the personal schema is being provisioned |
| 500 | Internal error |
| 501 | Declared but not implemented yet (`not_implemented`) |

## GET `/api/ws/{workspace}/dbt/projects/{id}/session/invocations/{invocation_id}`

Operation id: `get_invocation`. Auth: Session cookie. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Get dbt invocation

Summary and per-node results.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `invocation_id` | path | string (uuid) | yes | Invocation id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtInvocationDetailDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `kind` | DbtInvocationKind | yes |  |
| `argv` | string[] | yes | The dbt argv that ran, for display. |
| `git_sha` | string, nullable | no |  |
| `status` | DbtInvocationStatus | yes |  |
| `started_at` | string (date-time) | yes |  |
| `finished_at` | string (date-time), nullable | no |  |
| `summary` | DbtInvocationSummaryDto | no |  |
| `error` | string, nullable | no | Why the run ended in `error`, one line without paths or tracebacks (for example `stopped: the engine token expired`). `null` while running and on success or cancel. |
| `results` | DbtNodeResultDto[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`: the pod is starting or the personal schema is being provisioned |
| 500 | Internal error |
| 501 | Declared but not implemented yet (`not_implemented`) |

## POST `/api/ws/{workspace}/dbt/projects/{id}/session/invocations/{invocation_id}/cancel`

Operation id: `cancel_invocation`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Cancel a dbt invocation

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `invocation_id` | path | string (uuid) | yes | Invocation id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtInvocationDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `kind` | DbtInvocationKind | yes |  |
| `argv` | string[] | yes | The dbt argv that ran, for display. |
| `git_sha` | string, nullable | no |  |
| `status` | DbtInvocationStatus | yes |  |
| `started_at` | string (date-time) | yes |  |
| `finished_at` | string (date-time), nullable | no |  |
| `summary` | DbtInvocationSummaryDto | no |  |
| `error` | string, nullable | no | Why the run ended in `error`, one line without paths or tracebacks (for example `stopped: the engine token expired`). `null` while running and on success or cancel. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`: the pod is starting or the personal schema is being provisioned |
| 500 | Internal error |
| 501 | Declared but not implemented yet (`not_implemented`) |

## GET `/api/ws/{workspace}/dbt/projects/{id}/session/invocations/{invocation_id}/logs`

Operation id: `invocation_logs`. Auth: Session cookie. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Stream dbt invocation logs

`text/event-stream`, one event per log line; after completion the full log is replayed and the stream closes.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `invocation_id` | path | string (uuid) | yes | Invocation id |
| `after` | query | integer (int64) | no | Resume after this `seq` |
| `workspace` | path | string | yes |  |

**Response 200 (text/event-stream)**: `DbtLogLineDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `seq` | integer (int64) | yes | Monotonic per invocation; reconnect with `?after=&lt;seq>`. |
| `ts` | string (date-time) | yes |  |
| `level` | string | yes | `debug`, `info`, `warn` or `error`. |
| `message` | string | yes |  |

| Status | Meaning |
|---|---|
| 200 | A `text/event-stream` of log lines (`DbtLogLineDto` as JSON data) |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`: the pod is starting or the personal schema is being provisioned |
| 500 | Internal error |
| 501 | Declared but not implemented yet (`not_implemented`) |

## POST `/api/ws/{workspace}/dbt/projects/{id}/session/lint`

Operation id: `lint`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Lint a SQL file

sqlfluff (jinja templater, not the dbt templater, so no warehouse connection is needed) on the editor text in `sql`, or on the saved file when `sql` is absent. The project `.sqlfluff` wins over the egret defaults (dialect trino). With `fix` the response also carries `fixed_sql`; `diagnostics` always describe the input text.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtLintRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `sql` | string, nullable | no | Unsaved editor text; when absent the saved file at `path` is linted. |
| `path` | string | yes |  |
| `fix` | boolean, nullable | no | Apply sqlfluff fixes and return the fixed text. |

**Response 200 (application/json)**: `DbtLintResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `diagnostics` | DbtLintDiagnosticDto[] | yes |  |
| `fixed_sql` | string, nullable | no | Fixed text; set only when the request asked for `fix`. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | Invalid request: bad path or body, a path that is not a .sql file, input over 1 MiB, a run over the 30 s deadline, or a tool failure (`lint_failed` / `format_failed`, one line, no traceback) |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`: the pod is starting or the personal schema is being provisioned; `session_busy`: two lint or format runs are already in flight |
| 500 | Internal error |
| 501 | `not_implemented`: dbt sessions are not enabled on this deployment (`dbt.launcher = none`) |

## GET `/api/ws/{workspace}/dbt/projects/{id}/session/manifest/index`

Operation id: `manifest_index`. Auth: Session cookie. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Get dbt manifest index

Models, sources, macros and columns for editor autocomplete.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtManifestIndexDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `nodes` | DbtIndexNodeDto[] | yes | Models, seeds, snapshots and sources. |
| `macros` | DbtIndexMacroDto[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`: the pod is starting or the personal schema is being provisioned |
| 500 | Internal error |
| 501 | Declared but not implemented yet (`not_implemented`) |

## GET `/api/ws/{workspace}/dbt/projects/{id}/session/manifest/lineage`

Operation id: `manifest_lineage`. Auth: Session cookie. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Get dbt lineage graph

Nodes and edges from `manifest.json`.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `select` | query | string | no | dbt node selection with graph operators, e.g. `2+model+2` |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtLineageDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `nodes` | DbtLineageNodeDto[] | yes |  |
| `edges` | DbtLineageEdgeDto[] | yes |  |
| `stale` | boolean | yes | The manifest was older than the working copy (not re-parsed yet). |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`: the pod is starting or the personal schema is being provisioned |
| 500 | Internal error |
| 501 | Declared but not implemented yet (`not_implemented`) |

## POST `/api/ws/{workspace}/dbt/projects/{id}/session/preview`

Operation id: `preview`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Preview a model or SQL

Compiles and runs the SQL with the caller's engine identity. Upstream models must exist in the personal schema (build them first).

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtPreviewRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `sql` | string, nullable | no | Inline SQL (unsaved editor text accepted). One of `sql` or `path` is required. |
| `path` | string, nullable | no | A model or analysis file in the working copy; its saved content is compiled and run. |
| `selection` | string, nullable | no | Run only this part of the SQL; the full text still compiles. |
| `limit` | integer (int32), nullable | no | Row cap. Defaults to 500, at most 10000. |

**Response 200 (application/json)**: `DbtPreviewResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `columns` | ColumnMeta[] | yes |  |
| `rows` | object[][] | yes | Row-major cells aligned to `columns`. |
| `row_count` | integer (int64) | yes |  |
| `truncated` | boolean | yes | The row cap cut the result. |
| `compiled_sql` | string | yes | The SQL dbt compiled and ran. |
| `elapsed_ms` | integer (int64) | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | Invalid request |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 409 | `session_not_ready`: the pod is starting or the personal schema is being provisioned |
| 500 | Internal error |
| 501 | Declared but not implemented yet (`not_implemented`) |

## POST `/api/ws/{workspace}/dbt/projects/{id}/test-connection`

Operation id: `test_project_connection`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:manage, or the dbt module is disabled for this workspace.

Test dbt project connection

Clone dry-run with the project's git credential, and engine reachability as the caller.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtTestConnectionResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `git` | DbtProbeResult | yes | Clone dry-run (`git ls-remote`) with the project's credential. |
| `remote_default_branch` | string, nullable | no | Remote default branch, when the git probe succeeded. |
| `engine` | DbtProbeResult | yes | Engine reachable with the caller's own engine identity. |
| `personal_schema_supported` | boolean | yes | The engine profile can enforce a personal schema (`write, create, manage`); false on OPA, embedded-catalog and iceberg-rest profiles, where a session start answers 422 `personal_schema_unsupported`. |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:manage, or the dbt module is disabled for this workspace |
| 404 | Project, session or path not found |
| 500 | Internal error |
| 501 | Declared but not implemented yet (`not_implemented`) |

