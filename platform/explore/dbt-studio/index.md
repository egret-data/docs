---
sidebar_position: 1
---

# dbt Studio

dbt Studio is a web IDE for dbt projects that live in git. You open a project in the browser, edit models, preview and compile them, run `dbt build`, and commit a branch for review. Every command runs **as you**, against real data, and writes only to **your personal schema**.

:::warning Draft: work in progress
dbt Studio is being built in phases. This page documents what is merged on `main` and marks what is not yet available. Screenshots are placeholders until the live check on the demo stack.
:::

<!-- TODO(screenshot): dbt-studio/studio.png — Studio with a project open: file explorer, editor, Results tab. Capture during the P1c live check. -->

## How it works

- A **project** binds a git repository (URL, branch, optional subdirectory, optional credential) to a query engine and a development catalog.
- When you open a project, Egret starts a **session**: a private working environment for you and that project, with a clone of the repository. Your uncommitted files survive when the session is stopped; the session itself stops after it has been idle for a while.
- Each dbt command gets a fresh engine token for **your** identity. Reads follow your own grants; there is no service account in between.
- Writes go to your **personal schema** in the project's development catalog.

## Turn on dbt Studio

dbt Studio needs two things: the workspace feature and the server configuration.

1. A platform admin enables the **dbt Studio** feature for the workspace in **Control Plane → Workspaces → \<workspace\> → Features**. It is off by default. While it is off, every dbt route answers `403 feature_disabled`.
2. The operator sets the `[dbt]` keys below. With the default `launcher = "none"`, projects can be created and edited but no session can start (session routes answer `501`).

| Key | Environment variable | Default | What it does |
|---|---|---|---|
| `dbt.launcher` | `EGRET_DBT__LAUNCHER` | `none` | How sessions start: `none` (no sessions) or `subprocess` (development only, one host process per session, no isolation). A Kubernetes launcher is planned and not yet available. |
| `dbt.allow_dev_launcher` | `EGRET_DBT__ALLOW_DEV_LAUNCHER` | `false` | Must be `true` to use `subprocess`; Egret refuses to start otherwise and logs a warning when it is set. Never enable it in production. |
| `dbt.command` | `EGRET_DBT__COMMAND` | empty | `subprocess` only: the command that starts the session server. Required with `subprocess`. |
| `dbt.data_dir` | `EGRET_DBT__DATA_DIR` | `data/dbt` | `subprocess` only: parent directory of the per-user, per-project working copies. |
| `dbt.idle_minutes` | `EGRET_DBT__IDLE_MINUTES` | `60` | A session with no activity for this long is stopped by the idle reaper. The working copy stays. Must be greater than 0. |
| `dbt.start_timeout_secs` | `EGRET_DBT__START_TIMEOUT_SECS` | `60` | How long a starting session may take to answer. Must be greater than 0. |
| `dbt.policy_wait_secs` | `EGRET_DBT__POLICY_WAIT_SECS` | `90` | How long session start waits for the engine's Ranger plugin to apply your personal-schema grant. The plugin polls about every 30 seconds, so keep this above that. Must be greater than 0. |
| `dbt.allow_dev_provisioner` | `EGRET_DBT__ALLOW_DEV_PROVISIONER` | `false` | Development only. Skips the personal-schema grant: the operator must have granted it out of band. Leave off in production. |

## Who can do what

| Permission | What it allows | Built-in roles |
|---|---|---|
| `dbt:read` | List and open project definitions | `ws_admin`, `ws_editor` |
| `dbt:develop` | Start and use your own session: edit files, preview, compile, run commands in your personal schema, commit and push a branch. Also lists git credential names for the picker | `ws_admin`, `ws_editor` |
| `dbt:manage` | Create, edit and delete projects, test a connection, attach a git credential | `ws_admin` |

- `dbt:read` alone does **not** let you open a session: every `/session/...` route needs `dbt:develop`.
- Another user's session is invisible to you: asking for it answers `404`, not `403`.
- Attaching a git credential also needs `secret:read` (see below).

## Create a project

1. Open **dbt** in the sidebar and press **+ Project**. You need `dbt:manage`.
2. Fill in the name, **Repository URL**, **Default branch**, optional **Subdirectory** (the dbt project root inside the repo), the **Engine** and the **Development catalog**.
3. Optionally choose a **Git credential**.
4. Press **Test connection**. It does a dry-run clone with the credential and checks the engine.
5. Save the project.

<!-- TODO(screenshot): dbt-studio/project-form.png — The new-project form with Test connection result. -->

### The git credential

A credential is a workspace secret of type `kubernetes.io/basic-auth` (a personal access token) or `kubernetes.io/ssh-auth` (a deploy key). Public repositories need none.

- To attach or change one you need `secret:read` as well as `dbt:manage`. This stops `dbt:manage` alone from pointing any workspace secret at a host you run. Moving a credentialed project to a different repository URL needs `secret:read` too.
- A developer sees the credential's **name** in the picker, never its value.
- Use a token or deploy key limited to **one repository**, with the least rights you need (read, plus push to branches if people will push).
- For `ssh` repositories the server needs the host's keys in a `known_hosts` file that the **operator mounts**; Egret does not accept unknown hosts.
- The repository host must not resolve to internal address space (`422 repo_host_blocked`), unless the operator has allow-listed it.

### Changing a project stops running sessions

Changing the **repository URL**, **branch**, **subdirectory** or **credential** stops every running session of the project, because each holds a clone of the old repository and the old credential. Sessions restart on next open. Deleting a project also stops its sessions.

## Your personal schema

On your first session for a project, Egret grants you a schema named:

```text
dbt_<local part of your email>_<6 hex characters>
```

The local part is lower-cased, other characters become `_`, and the name is cut to 63 characters. The suffix is derived from your user id and is always present, so nobody can be granted a shared schema such as `analytics` by having a matching email.

The grant is `write`, `create` and `manage` on that schema in the project's development catalog:

| Right | Why dbt needs it |
|---|---|
| `write` | Insert and delete rows |
| `create` | Create tables and views |
| `manage` | Drop and rename relations, which dbt does on every rebuild. It also lets you **grant** access to your schema to other people. |

While the Ranger plugin applies the grant, the session reports `provisioning` and session routes answer `409 session_not_ready`. The wait is bounded by `dbt.policy_wait_secs`.

:::note Ranger engines only
Personal schemas are enforced only on engines managed through Ranger. For an engine on OPA, the embedded catalog or iceberg-rest, creating the project is refused with `422 personal_schema_unsupported`.
:::

The personal schema is not a boundary beyond your own grants: if you already have write rights on a shared schema, a dbt model can write there too.

## The session lifecycle

| State | Meaning |
|---|---|
| `starting` | The session server is coming up |
| `provisioning` | Waiting for the personal-schema grant to take effect |
| `ready` | You can edit and run |
| `stopping` / `stopped` | Being stopped, or stopped (idle, project changed, or you stopped it). Open the project to start again |
| `failed` | Start failed; the error is shown. Restart the session |

The **idle reaper** stops a session after `dbt.idle_minutes` without activity. Files you saved stay in the working copy; unsaved editor buffers are kept in your browser's local storage.

## Work in Studio

<!-- TODO(P1a-4): preview, compile, commands, logs and lineage are written once the backend endpoints are merged and live-checked. -->

- **Files and git:** browse and edit files, see M/A/D/? flags, pull, commit, push, create and switch branches, revert, discard. Commits on the project's default branch are refused (`422 protected_branch`); create a branch first.
- **Preview and compile**: *to be documented (P1a-4).*
- **Commands** (`dbt build`, `run`, `test`, …) with live logs and cancel: *to be documented (P1a-4).*
- **Lineage:** *to be documented (P1a-4).*

<!-- TODO(screenshot): dbt-studio/git-changes.png, dbt-studio/preview.png, dbt-studio/commands.png, dbt-studio/lineage.png -->

## Errors

| Status and code | Meaning | What to do |
|---|---|---|
| `403 feature_disabled` | The dbt feature is off for this workspace | Ask a platform admin to enable it |
| `403` | Missing `dbt:read`, `dbt:develop`, `dbt:manage`, or `secret:read` when attaching a credential | Ask a workspace admin for the role |
| `404` | The project does not exist, or the session belongs to someone else | |
| `409 session_not_ready` | The session is starting, or your schema grant is still being applied | Retry in a few seconds |
| `409 file_changed` | You saved a file that changed on disk since you opened it | Reload the file and merge |
| `422 protected_branch` | You tried to commit on the default branch | Create a branch and commit there |
| `422 personal_schema_unsupported` | The engine is not Ranger-managed | Choose a Ranger engine |
| `422 repo_host_blocked` | The repository host is internal address space | Use a public host or ask the operator to allow-list it |
| `501 not_implemented` | The route or the launcher is not available yet in this build | |

## Limits and known issues

- Only the **Trino** engine in JWT mode is supported; StarRocks is planned.
- Only Ranger-managed engines support personal schemas.
- `dbt show` needs the upstream models built in your personal schema.
- Production runs and scheduling are not part of dbt Studio yet.
- The Kubernetes launcher is not available; `subprocess` is for development.

## Further reading

- [Roles and permissions](../../workspace-settings/roles-and-permissions.md)
- [Secrets](../../control-plane/secrets.md)
- [Configuration keys](../../reference/configuration-keys.md)
