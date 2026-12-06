---
sidebar_position: 36
sidebar_label: dbt
description: REST endpoints in the dbt group.
---

# dbt API

dbt Studio: projects, per-user sessions, files, git, preview, runs, lineage.

This page lists 58 endpoints (OpenAPI tag `dbt`). It is generated from `openapi.json`; see the [REST API overview](../rest-api) for authentication, CSRF and error conventions.

| Method | Path | Operation id | Notes |
|---|---|---|---|
| GET | `/api/ws/{workspace}/dbt/git-secrets` | `list_git_secrets` | List git credentials a project can use |
| POST | `/api/ws/{workspace}/dbt/git-secrets` | `create_git_secret` | Create a git credential |
| DELETE | `/api/ws/{workspace}/dbt/git-secrets/{id}` | `delete_git_secret` | Delete a git credential |
| GET | `/api/ws/{workspace}/dbt/projects` | `list_projects` | List dbt projects |
| POST | `/api/ws/{workspace}/dbt/projects` | `create_project` | Create dbt project |
| GET | `/api/ws/{workspace}/dbt/projects/{id}` | `get_project` | Get dbt project |
| PATCH | `/api/ws/{workspace}/dbt/projects/{id}` | `update_project` | Update dbt project |
| DELETE | `/api/ws/{workspace}/dbt/projects/{id}` | `delete_project` | Delete dbt project |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/environments` | `list_environments` | List dbt environments |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/environments` | `create_environment` | Create dbt environment |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}` | `get_environment` | Get dbt environment |
| PATCH | `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}` | `update_environment` | Update dbt environment |
| DELETE | `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}` | `delete_environment` | Delete dbt environment |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}/state` | `environment_state` | Get the state environments defer to |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/jobs` | `list_jobs` | List dbt jobs |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/jobs` | `create_job` | Create dbt job |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/jobs/validate-schedule` | `validate_schedule` | Validate a job schedule |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/jobs/{job}` | `get_job` | Get dbt job |
| PATCH | `/api/ws/{workspace}/dbt/projects/{id}/jobs/{job}` | `update_job` | Update dbt job |
| DELETE | `/api/ws/{workspace}/dbt/projects/{id}/jobs/{job}` | `delete_job` | Delete dbt job |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/jobs/{job}/run` | `run_job` | Run a dbt job now |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/jobs/{job}/runs` | `list_job_runs` | List runs of a job |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/runs` | `list_runs` | List dbt runs of a project |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/runs/{run}` | `get_run` | Get a dbt run |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/runs/{run}/artifacts/{name}` | `run_artifact` | Download a run artifact |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/runs/{run}/cancel` | `cancel_run` | Cancel a dbt run |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/runs/{run}/steps/{step}/logs` | `run_step_logs` | Read the log of a run step |
| GET | `/api/ws/{workspace}/dbt/projects/{id}/session` | `get_session` | Get dbt session |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/session` | `start_session` | Start or resume dbt session |
| DELETE | `/api/ws/{workspace}/dbt/projects/{id}/session` | `stop_session` | Stop dbt session |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/session/compile` | `compile` | Compile a model or SQL |
| POST | `/api/ws/{workspace}/dbt/projects/{id}/session/defer` | `session_defer` | Defer the session to an environment |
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

## POST `/api/ws/{workspace}/dbt/git-secrets`

Operation id: `create_git_secret`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:manage, or the dbt module is disabled for this workspace; `code: git_secret_bind_forbidden` when only the bind right is missing.

Create a git credential

Seals a token (username + personal access token) or an ssh deploy key as a workspace secret a project can then use. The value is write-only: no response, list or audit line carries it. Needs dbt:manage and the bind right (secret:use in this workspace, or the Platform secret:read).

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |

**Request body (application/json)**: `DbtCreateGitSecretRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | yes | Unique among the workspace's secrets. |
| `kind` | string | yes | `token` (username + personal access token) or `deploy_key` (ssh private key). |
| `username` | string, nullable | no | Required for `token`; ignored for `deploy_key`. |
| `value` | string | yes | The token, or the private key. |

**Response 201 (application/json)**: `DbtGitSecretDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `name` | string | yes |  |
| `kind` | string | yes | `token` (basic-auth: username + PAT) or `deploy_key` (ssh-auth). |

| Status | Meaning |
|---|---|
| 201 | Created |
| 400 | Invalid field (unknown kind, missing username or value, bad name) |
| 401 | Not authenticated |
| 403 | Missing dbt:manage, or the dbt module is disabled for this workspace; `code: git_secret_bind_forbidden` when only the bind right is missing |
| 409 | A secret with this name exists (`code: secret_name_taken`) |
| 500 | Internal error |

## DELETE `/api/ws/{workspace}/dbt/git-secrets/{id}`

Operation id: `delete_git_secret`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:manage, or the dbt module is disabled for this workspace; `code: git_secret_bind_forbidden` when only the bind right is missing.

Delete a git credential

Only a git credential of this workspace; anything else is 404. Blocked while a project uses it.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Secret id |
| `workspace` | path | string | yes |  |

| Status | Meaning |
|---|---|
| 204 | Done |
| 401 | Not authenticated |
| 403 | Missing dbt:manage, or the dbt module is disabled for this workspace; `code: git_secret_bind_forbidden` when only the bind right is missing |
| 404 | No such git credential in this workspace |
| 409 | Still attached to a project (`code: secret_in_use`) |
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

## GET `/api/ws/{workspace}/dbt/projects/{id}/environments`

Operation id: `list_environments`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:environment:read, or the dbt module is disabled for this workspace.

List dbt environments

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: array of `DbtEnvironmentDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `project_id` | string (uuid) | yes |  |
| `name` | string | yes |  |
| `kind` | string | yes | Always `deployment` today. |
| `deployment_type` | DbtDeploymentType | yes |  |
| `git_ref` | string, nullable | no | Branch, tag or SHA the jobs check out; `null` means the project's default branch. |
| `target_catalog` | string | yes |  |
| `target_schema` | string | yes |  |
| `dbt_version` | string | yes |  |
| `env_vars` | object | yes | Non-secret variables, name to value. Secrets do not belong here (see `env_vars` rules). |
| `run_as` | DbtRunAs | yes | The engine principal an environment's jobs run as. Egret creates one per environment, `svc_dbt_&lt;workspace>_&lt;environment>`, with no groups: an admin grants it data rights in Ranger/OPA under that name. Jobs never run as the person who... |
| `job_count` | integer (int64) | yes |  |
| `state` | DbtEnvironmentState | no |  |
| `created_by` | string (uuid), nullable | no |  |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:environment:read, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/environments`

Operation id: `create_environment`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:environment:manage, or dbt:environment:set_run_as when `run_as` is given, or the dbt module is disabled for this workspace.

Create dbt environment

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtCreateEnvironmentRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | yes | Lowercase letters, digits and `_`, starting with a letter, up to 32 characters. |
| `deployment_type` | DbtDeploymentType | yes |  |
| `git_ref` | string, nullable | no | Defaults to the project's default branch. |
| `target_catalog` | string | yes |  |
| `target_schema` | string | yes |  |
| `dbt_version` | string, nullable | no | Defaults to the project's dbt version. |
| `env_vars` | object, nullable | no | Names matching `*_TOKEN`, `*_SECRET`, `*_PASSWORD` (any case) or starting with `EGRET_` are refused (400): secrets are not environment variables. |
| `run_as` | DbtRunAs | no |  |

**Response 201 (application/json)**: `DbtEnvironmentDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `project_id` | string (uuid) | yes |  |
| `name` | string | yes |  |
| `kind` | string | yes | Always `deployment` today. |
| `deployment_type` | DbtDeploymentType | yes |  |
| `git_ref` | string, nullable | no | Branch, tag or SHA the jobs check out; `null` means the project's default branch. |
| `target_catalog` | string | yes |  |
| `target_schema` | string | yes |  |
| `dbt_version` | string | yes |  |
| `env_vars` | object | yes | Non-secret variables, name to value. Secrets do not belong here (see `env_vars` rules). |
| `run_as` | DbtRunAs | yes | The engine principal an environment's jobs run as. Egret creates one per environment, `svc_dbt_&lt;workspace>_&lt;environment>`, with no groups: an admin grants it data rights in Ranger/OPA under that name. Jobs never run as the person who... |
| `job_count` | integer (int64) | yes |  |
| `state` | DbtEnvironmentState | no |  |
| `created_by` | string (uuid), nullable | no |  |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |

| Status | Meaning |
|---|---|
| 201 | Created |
| 400 | Invalid field |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:environment:manage, or dbt:environment:set_run_as when `run_as` is given, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 409 | An environment with this name exists, or the project already has a production environment (`production_environment_exists`) |
| 422 | `run_as` is not a principal egret manages for this workspace (`run_as_not_allowed`) |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}`

Operation id: `get_environment`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:environment:read, or the dbt module is disabled for this workspace.

Get dbt environment

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `env` | path | string (uuid) | yes | Environment id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtEnvironmentDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `project_id` | string (uuid) | yes |  |
| `name` | string | yes |  |
| `kind` | string | yes | Always `deployment` today. |
| `deployment_type` | DbtDeploymentType | yes |  |
| `git_ref` | string, nullable | no | Branch, tag or SHA the jobs check out; `null` means the project's default branch. |
| `target_catalog` | string | yes |  |
| `target_schema` | string | yes |  |
| `dbt_version` | string | yes |  |
| `env_vars` | object | yes | Non-secret variables, name to value. Secrets do not belong here (see `env_vars` rules). |
| `run_as` | DbtRunAs | yes | The engine principal an environment's jobs run as. Egret creates one per environment, `svc_dbt_&lt;workspace>_&lt;environment>`, with no groups: an admin grants it data rights in Ranger/OPA under that name. Jobs never run as the person who... |
| `job_count` | integer (int64) | yes |  |
| `state` | DbtEnvironmentState | no |  |
| `created_by` | string (uuid), nullable | no |  |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:environment:read, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 500 | Internal error |

## PATCH `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}`

Operation id: `update_environment`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:environment:manage, or dbt:environment:set_run_as when `run_as` changes, or the dbt module is disabled for this workspace.

Update dbt environment

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `env` | path | string (uuid) | yes | Environment id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtUpdateEnvironmentRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string, nullable | no |  |
| `deployment_type` | DbtDeploymentType | no |  |
| `git_ref` | string, nullable | no | Replace the ref; to go back to the default branch send `clear_git_ref: true`. |
| `clear_git_ref` | boolean, nullable | no |  |
| `target_catalog` | string, nullable | no |  |
| `target_schema` | string, nullable | no |  |
| `dbt_version` | string, nullable | no |  |
| `env_vars` | object, nullable | no |  |
| `run_as` | DbtRunAs | no |  |

**Response 200 (application/json)**: `DbtEnvironmentDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `project_id` | string (uuid) | yes |  |
| `name` | string | yes |  |
| `kind` | string | yes | Always `deployment` today. |
| `deployment_type` | DbtDeploymentType | yes |  |
| `git_ref` | string, nullable | no | Branch, tag or SHA the jobs check out; `null` means the project's default branch. |
| `target_catalog` | string | yes |  |
| `target_schema` | string | yes |  |
| `dbt_version` | string | yes |  |
| `env_vars` | object | yes | Non-secret variables, name to value. Secrets do not belong here (see `env_vars` rules). |
| `run_as` | DbtRunAs | yes | The engine principal an environment's jobs run as. Egret creates one per environment, `svc_dbt_&lt;workspace>_&lt;environment>`, with no groups: an admin grants it data rights in Ranger/OPA under that name. Jobs never run as the person who... |
| `job_count` | integer (int64) | yes |  |
| `state` | DbtEnvironmentState | no |  |
| `created_by` | string (uuid), nullable | no |  |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | Invalid field |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:environment:manage, or dbt:environment:set_run_as when `run_as` changes, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 409 | Name taken, or the project already has a production environment (`production_environment_exists`) |
| 422 | `run_as` is not a principal egret manages for this workspace (`run_as_not_allowed`) |
| 500 | Internal error |

## DELETE `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}`

Operation id: `delete_environment`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:environment:manage, or the dbt module is disabled for this workspace.

Delete dbt environment

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `env` | path | string (uuid) | yes | Environment id |
| `workspace` | path | string | yes |  |

| Status | Meaning |
|---|---|
| 204 | Deleted |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:environment:manage, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 409 | Jobs still run in or defer to the environment (`environment_has_jobs`) |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/environments/{env}/state`

Operation id: `environment_state`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:environment:read, or the dbt module is disabled for this workspace.

Get the state environments defer to

Metadata of the manifest of the newest successful run of the environment.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `env` | path | string (uuid) | yes | Environment id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtEnvironmentStateDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `environment_id` | string (uuid) | yes |  |
| `run_id` | string (uuid) | yes |  |
| `at` | string (date-time) | yes |  |
| `git_sha` | string, nullable | no |  |
| `size` | integer (int64) | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:environment:read, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 409 | No successful run yet (`no_deferral_state`) |
| 500 | Internal error |
| 501 | Declared; answers 501 `not_implemented` until the runner and state steps land |

## GET `/api/ws/{workspace}/dbt/projects/{id}/jobs`

Operation id: `list_jobs`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:job:read, or the dbt module is disabled for this workspace.

List dbt jobs

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `environment` | query | string (uuid) | no | Only the jobs of this environment |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: array of `DbtJobDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `project_id` | string (uuid) | yes |  |
| `environment_id` | string (uuid) | yes |  |
| `name` | string | yes |  |
| `enabled` | boolean | yes |  |
| `steps` | string[] | yes | `dbt` commands without the leading `dbt`, run in order, e.g. `build --select tag:daily`. |
| `generate_docs` | boolean | yes |  |
| `defer_to` | DbtDeferTo | no |  |
| `timeout_s` | integer (int32) | yes |  |
| `schedule` | DbtJobSchedule | no |  |
| `api_trigger` | boolean | yes | Whether the run-by-API trigger is on. |
| `on_overlap` | DbtOverlap | yes |  |
| `notifications` | DbtJobNotifications | yes |  |
| `last_run` | DbtJobLastRun | no |  |
| `next_run_at` | string (date-time), nullable | no | Next scheduled start in UTC; `null` for a job without a schedule, or a disabled one (and until the scheduler lands). |
| `created_by` | string (uuid), nullable | no |  |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:job:read, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/jobs`

Operation id: `create_job`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:job:manage, or the dbt module is disabled for this workspace.

Create dbt job

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtCreateJobRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | yes |  |
| `environment_id` | string (uuid) | yes |  |
| `enabled` | boolean, nullable | no |  |
| `steps` | string[] | yes | 1 to 20 commands. Only `build`, `run`, `test`, `seed`, `snapshot`, `source freshness` and `compile`. |
| `generate_docs` | boolean, nullable | no |  |
| `defer_to` | DbtDeferTo | no |  |
| `timeout_s` | integer (int32), nullable | no | Seconds, 60 to 86400. Default 3600. |
| `schedule` | DbtJobSchedule | no |  |
| `api_trigger` | boolean, nullable | no |  |
| `on_overlap` | DbtOverlap | no |  |
| `notifications` | DbtJobNotifications | no |  |

**Response 201 (application/json)**: `DbtJobDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `project_id` | string (uuid) | yes |  |
| `environment_id` | string (uuid) | yes |  |
| `name` | string | yes |  |
| `enabled` | boolean | yes |  |
| `steps` | string[] | yes | `dbt` commands without the leading `dbt`, run in order, e.g. `build --select tag:daily`. |
| `generate_docs` | boolean | yes |  |
| `defer_to` | DbtDeferTo | no |  |
| `timeout_s` | integer (int32) | yes |  |
| `schedule` | DbtJobSchedule | no |  |
| `api_trigger` | boolean | yes | Whether the run-by-API trigger is on. |
| `on_overlap` | DbtOverlap | yes |  |
| `notifications` | DbtJobNotifications | yes |  |
| `last_run` | DbtJobLastRun | no |  |
| `next_run_at` | string (date-time), nullable | no | Next scheduled start in UTC; `null` for a job without a schedule, or a disabled one (and until the scheduler lands). |
| `created_by` | string (uuid), nullable | no |  |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |

| Status | Meaning |
|---|---|
| 201 | Created |
| 400 | Invalid field |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:job:manage, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 409 | A job with this name exists in the project |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/jobs/validate-schedule`

Operation id: `validate_schedule`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:job:manage, or the dbt module is disabled for this workspace.

Validate a job schedule

Checks a 5-field crontab in an IANA time zone and returns the next 5 start times. A schedule that would start a job more often than every 5 minutes is not valid.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtValidateScheduleRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `cron` | string | yes |  |
| `timezone` | string | yes |  |

**Response 200 (application/json)**: `DbtValidateScheduleResponse`

| Field | Type | Required | Description |
|---|---|---|---|
| `valid` | boolean | yes |  |
| `error` | string, nullable | no | Why it is not valid, for the field's error text. |
| `next_fire_times` | string (date-time)[] | yes | The next 5 start times in UTC; empty when not valid. |

| Status | Meaning |
|---|---|
| 200 | OK (check `valid`) |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:job:manage, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 500 | Internal error |

## GET `/api/ws/{workspace}/dbt/projects/{id}/jobs/{job}`

Operation id: `get_job`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:job:read, or the dbt module is disabled for this workspace.

Get dbt job

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `job` | path | string (uuid) | yes | Job id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtJobDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `project_id` | string (uuid) | yes |  |
| `environment_id` | string (uuid) | yes |  |
| `name` | string | yes |  |
| `enabled` | boolean | yes |  |
| `steps` | string[] | yes | `dbt` commands without the leading `dbt`, run in order, e.g. `build --select tag:daily`. |
| `generate_docs` | boolean | yes |  |
| `defer_to` | DbtDeferTo | no |  |
| `timeout_s` | integer (int32) | yes |  |
| `schedule` | DbtJobSchedule | no |  |
| `api_trigger` | boolean | yes | Whether the run-by-API trigger is on. |
| `on_overlap` | DbtOverlap | yes |  |
| `notifications` | DbtJobNotifications | yes |  |
| `last_run` | DbtJobLastRun | no |  |
| `next_run_at` | string (date-time), nullable | no | Next scheduled start in UTC; `null` for a job without a schedule, or a disabled one (and until the scheduler lands). |
| `created_by` | string (uuid), nullable | no |  |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:job:read, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 500 | Internal error |

## PATCH `/api/ws/{workspace}/dbt/projects/{id}/jobs/{job}`

Operation id: `update_job`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:job:manage, or the dbt module is disabled for this workspace.

Update dbt job

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `job` | path | string (uuid) | yes | Job id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtUpdateJobRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string, nullable | no |  |
| `environment_id` | string (uuid), nullable | no |  |
| `enabled` | boolean, nullable | no |  |
| `steps` | string[], nullable | no |  |
| `generate_docs` | boolean, nullable | no |  |
| `defer_to` | DbtDeferTo | no |  |
| `clear_defer_to` | boolean, nullable | no |  |
| `timeout_s` | integer (int32), nullable | no |  |
| `schedule` | DbtJobSchedule | no |  |
| `clear_schedule` | boolean, nullable | no |  |
| `api_trigger` | boolean, nullable | no |  |
| `on_overlap` | DbtOverlap | no |  |
| `notifications` | DbtJobNotifications | no |  |

**Response 200 (application/json)**: `DbtJobDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `project_id` | string (uuid) | yes |  |
| `environment_id` | string (uuid) | yes |  |
| `name` | string | yes |  |
| `enabled` | boolean | yes |  |
| `steps` | string[] | yes | `dbt` commands without the leading `dbt`, run in order, e.g. `build --select tag:daily`. |
| `generate_docs` | boolean | yes |  |
| `defer_to` | DbtDeferTo | no |  |
| `timeout_s` | integer (int32) | yes |  |
| `schedule` | DbtJobSchedule | no |  |
| `api_trigger` | boolean | yes | Whether the run-by-API trigger is on. |
| `on_overlap` | DbtOverlap | yes |  |
| `notifications` | DbtJobNotifications | yes |  |
| `last_run` | DbtJobLastRun | no |  |
| `next_run_at` | string (date-time), nullable | no | Next scheduled start in UTC; `null` for a job without a schedule, or a disabled one (and until the scheduler lands). |
| `created_by` | string (uuid), nullable | no |  |
| `created_at` | string (date-time) | yes |  |
| `updated_at` | string (date-time) | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 400 | Invalid field |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:job:manage, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 409 | A job with this name exists in the project |
| 500 | Internal error |

## DELETE `/api/ws/{workspace}/dbt/projects/{id}/jobs/{job}`

Operation id: `delete_job`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:job:manage, or the dbt module is disabled for this workspace.

Delete dbt job

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `job` | path | string (uuid) | yes | Job id |
| `workspace` | path | string | yes |  |

| Status | Meaning |
|---|---|
| 204 | Deleted |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:job:manage, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 409 | Other jobs defer to this job (`job_is_deferred_to`) |
| 500 | Internal error |

## POST `/api/ws/{workspace}/dbt/projects/{id}/jobs/{job}/run`

Operation id: `run_job`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:job:run (overriding `git_ref` or `steps` needs dbt:job:manage), or the dbt module is disabled for this workspace.

Run a dbt job now

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `job` | path | string (uuid) | yes | Job id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtRunJobRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `git_ref` | string, nullable | no |  |
| `steps` | string[], nullable | no |  |

**Response 202 (application/json)**: `DbtRunDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `job_id` | string (uuid) | yes |  |
| `environment_id` | string (uuid) | yes |  |
| `status` | DbtRunStatus | yes |  |
| `git_sha` | string, nullable | no | Commit the run checked out. |
| `triggered_by` | DbtTriggeredBy | yes |  |
| `queued_at` | string (date-time) | yes |  |
| `started_at` | string (date-time), nullable | no |  |
| `finished_at` | string (date-time), nullable | no |  |
| `error` | string, nullable | no | Why the run ended in `error`, one line without paths or tracebacks. |
| `overlap_skipped` | boolean | yes | The run was not started because the job already had an active one (`on_overlap: skip`). |
| `steps` | DbtRunStepDto[] | yes |  |
| `artifacts` | DbtRunArtifactDto[] | yes |  |

| Status | Meaning |
|---|---|
| 202 | Queued |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:job:run (overriding `git_ref` or `steps` needs dbt:job:manage), or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 409 | The job already has an active run and `on_overlap` is `skip` (`job_overlap_skipped`) |
| 500 | Internal error |
| 501 | Declared; answers 501 `not_implemented` until the runner and state steps land |

## GET `/api/ws/{workspace}/dbt/projects/{id}/jobs/{job}/runs`

Operation id: `list_job_runs`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:run:read, or the dbt module is disabled for this workspace.

List runs of a job

Newest first, cursor pagination.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `job` | path | string (uuid) | yes | Job id |
| `status` | query | DbtRunStatus[] | no | Repeat to filter by several statuses |
| `since` | query | string (date-time) | no | Queued at or after |
| `until` | query | string (date-time) | no | Queued before |
| `limit` | query | integer (int32) | no | Page size, 1 to 100 (default 25) |
| `cursor` | query | string | no | `next_cursor` of the previous page |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtRunPage`

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | DbtRunDto[] | yes |  |
| `next_cursor` | string, nullable | no |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:run:read, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 500 | Internal error |
| 501 | Declared; answers 501 `not_implemented` until the runner and state steps land |

## GET `/api/ws/{workspace}/dbt/projects/{id}/runs`

Operation id: `list_runs`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:run:read, or the dbt module is disabled for this workspace.

List dbt runs of a project

Newest first, cursor pagination.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `job` | query | string (uuid) | no | Only runs of this job |
| `environment` | query | string (uuid) | no | Only runs in this environment |
| `status` | query | DbtRunStatus[] | no | Repeat to filter by several statuses |
| `since` | query | string (date-time) | no | Queued at or after |
| `until` | query | string (date-time) | no | Queued before |
| `limit` | query | integer (int32) | no | Page size, 1 to 100 (default 25) |
| `cursor` | query | string | no | `next_cursor` of the previous page |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtRunPage`

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | DbtRunDto[] | yes |  |
| `next_cursor` | string, nullable | no |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:run:read, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 500 | Internal error |
| 501 | Declared; answers 501 `not_implemented` until the runner and state steps land |

## GET `/api/ws/{workspace}/dbt/projects/{id}/runs/{run}`

Operation id: `get_run`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:run:read, or the dbt module is disabled for this workspace.

Get a dbt run

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `run` | path | string (uuid) | yes | Run id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtRunDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `job_id` | string (uuid) | yes |  |
| `environment_id` | string (uuid) | yes |  |
| `status` | DbtRunStatus | yes |  |
| `git_sha` | string, nullable | no | Commit the run checked out. |
| `triggered_by` | DbtTriggeredBy | yes |  |
| `queued_at` | string (date-time) | yes |  |
| `started_at` | string (date-time), nullable | no |  |
| `finished_at` | string (date-time), nullable | no |  |
| `error` | string, nullable | no | Why the run ended in `error`, one line without paths or tracebacks. |
| `overlap_skipped` | boolean | yes | The run was not started because the job already had an active one (`on_overlap: skip`). |
| `steps` | DbtRunStepDto[] | yes |  |
| `artifacts` | DbtRunArtifactDto[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:run:read, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 500 | Internal error |
| 501 | Declared; answers 501 `not_implemented` until the runner and state steps land |

## GET `/api/ws/{workspace}/dbt/projects/{id}/runs/{run}/artifacts/{name}`

Operation id: `run_artifact`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:run:read, or the dbt module is disabled for this workspace.

Download a run artifact

The storage key is built by the server from workspace, project and run; a run of another workspace is 404.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `run` | path | string (uuid) | yes | Run id |
| `name` | path | string | yes | `manifest.json`, `run_results.json`, `catalog.json` or `sources.json` |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `string`

| Status | Meaning |
|---|---|
| 200 | The artifact |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:run:read, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 500 | Internal error |
| 501 | Declared; answers 501 `not_implemented` until the runner and state steps land |

## POST `/api/ws/{workspace}/dbt/projects/{id}/runs/{run}/cancel`

Operation id: `cancel_run`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:read or dbt:job:run, or the dbt module is disabled for this workspace.

Cancel a dbt run

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `run` | path | string (uuid) | yes | Run id |
| `workspace` | path | string | yes |  |

**Response 200 (application/json)**: `DbtRunDto`

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | string (uuid) | yes |  |
| `job_id` | string (uuid) | yes |  |
| `environment_id` | string (uuid) | yes |  |
| `status` | DbtRunStatus | yes |  |
| `git_sha` | string, nullable | no | Commit the run checked out. |
| `triggered_by` | DbtTriggeredBy | yes |  |
| `queued_at` | string (date-time) | yes |  |
| `started_at` | string (date-time), nullable | no |  |
| `finished_at` | string (date-time), nullable | no |  |
| `error` | string, nullable | no | Why the run ended in `error`, one line without paths or tracebacks. |
| `overlap_skipped` | boolean | yes | The run was not started because the job already had an active one (`on_overlap: skip`). |
| `steps` | DbtRunStepDto[] | yes |  |
| `artifacts` | DbtRunArtifactDto[] | yes |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:job:run, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 409 | The run has already finished |
| 500 | Internal error |
| 501 | Declared; answers 501 `not_implemented` until the runner and state steps land |

## GET `/api/ws/{workspace}/dbt/projects/{id}/runs/{run}/steps/{step}/logs`

Operation id: `run_step_logs`. Auth: Session cookie. Forbidden (403): Missing dbt:read or dbt:run:read, or the dbt module is disabled for this workspace.

Read the log of a run step

Same shape as an invocation's log: `?after=&lt;seq>` resumes. A finished step is replayed in full and the stream closes.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `run` | path | string (uuid) | yes | Run id |
| `step` | path | integer (int32) | yes | Step index |
| `after` | query | integer (int64) | no | Resume after this `seq` |
| `workspace` | path | string | yes |  |

**Response 200 (text/event-stream)**: `DbtRunLogLine`

| Field | Type | Required | Description |
|---|---|---|---|
| `seq` | integer (int64) | yes |  |
| `ts` | string (date-time) | yes |  |
| `level` | string | yes |  |
| `message` | string | yes |  |

| Status | Meaning |
|---|---|
| 200 | A `text/event-stream` of `DbtRunLogLine` while the step runs; with `Accept: application/json` a `DbtRunLogPage` |
| 401 | Not authenticated |
| 403 | Missing dbt:read or dbt:run:read, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 500 | Internal error |
| 501 | Declared; answers 501 `not_implemented` until the runner and state steps land |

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
| `defer` | DbtSessionDeferDto | no |  |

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
| `defer` | DbtSessionDeferDto | no |  |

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
| `defer` | DbtSessionDeferDto | no |  |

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

## POST `/api/ws/{workspace}/dbt/projects/{id}/session/defer`

Operation id: `session_defer`. Auth: Session cookie and `X-Egret-CSRF` header. Forbidden (403): Missing dbt:develop, or the dbt module is disabled for this workspace.

Defer the session to an environment

`dbt:develop` is enough: the session only reads the manifest.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `workspace` | path | string | yes | Workspace slug |
| `id` | path | string (uuid) | yes | Project id |
| `workspace` | path | string | yes |  |

**Request body (application/json)**: `DbtSessionDeferRequest`

| Field | Type | Required | Description |
|---|---|---|---|
| `environment` | string (uuid), nullable | no |  |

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
| `defer` | DbtSessionDeferDto | no |  |

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Not authenticated |
| 403 | Missing dbt:develop, or the dbt module is disabled for this workspace |
| 404 | Project or object not found |
| 409 | `no_deferral_state`: the environment has no successful run; or `session_not_ready` |
| 500 | Internal error |
| 501 | Declared; answers 501 `not_implemented` until the runner and state steps land |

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
| `deferred_to` | string (uuid), nullable | no | The environment this command deferred to; `null` when it did not defer. |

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
| `deferred_to` | string (uuid), nullable | no | The environment this command deferred to; `null` when it did not defer. |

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
| `deferred_to` | string (uuid), nullable | no | The environment this command deferred to; `null` when it did not defer. |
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
| `deferred_to` | string (uuid), nullable | no | The environment this command deferred to; `null` when it did not defer. |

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

