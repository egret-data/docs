---
sidebar_position: 3
---

# Permissions

Egret authorizes actions with a catalog of named permissions. This page lists all 104 of them, grouped by area, with what each
allows and which built-in roles hold it on a fresh install. The catalog is defined in code (`crates/egret-core/src/rbac.rs`)
and every role's permission rows must name a key from it. The same list appears in the app under **Control Plane →
Permissions**, with the number of roles each is granted to.

## How permissions work

- A permission is a string `resource:action`, for example `dataset:manage` or `engine:read`.
- A **role** is a named set of permissions. Roles are assigned to users and groups: *platform roles* under **Control Plane**,
  *workspace roles* per workspace under **Manage → Workspace settings → Members**. See [Access
  control](../control-plane/access-control) and [Roles and permissions](../workspace-settings/roles-and-permissions).
- Each permission has a **scope**:

  | Scope | Checked against | Granted by |
  |---|---|---|
  | `platform` | The whole platform: control-plane routes such as engines, storage, catalogs, secrets, users | A platform role |
  | `workspace` | One workspace: the datasets, charts, dashboards, queries and flows inside it | A workspace role, or an object-level grant on one object |

- **`platform_admin` passes every check.** The authorization model has a rule that lets members of the role do anything, so a
  permission that no other built-in role holds is, in practice, an administrator's permission.
- A person's effective permissions come from every role they hold directly and through groups. **Access Explorer** in the
  Control Plane shows what a user can reach and which grant gives it.
- **Write controls follow your platform permissions.** On the Control Plane **Secrets**, **Storage**, **Users**, **Groups**,
  **Engine monitor** and **Warehouse** pages, and on **Governance → Service accounts**, a button that changes something
  (**Add secret**, **Add connection**, **New user**, **New group**, **Create service account**, **Kill**, **Edit**,
  **Delete** and similar) is hidden unless you hold the platform-scoped permission the action needs, for example
  `secret:create`, `storage:delete`, `user:update` or `engine:kill`. With read access alone you can still open the page and
  see its data; the write buttons are hidden instead of failing with `403 Forbidden`.
- **Workspace permissions on a workspace service account.** The page only learns your platform-scoped
  grants from `/auth/me`, so it reads your workspace-scoped permissions from the workspace list for that account's
  workspace. On a workspace service account, **Create credential** and **Rotate** for a Data API credential follow
  `service_account:manage` in that workspace: they appear when you hold it there, and `platform_admin` always sees
  them. Before the workspace list loads, for a workspace not in it, or from a server that does not report workspace
  permissions, they stay hidden. Catalog credentials still follow `catalog_registry:create`. If the server still
  refuses — for example the permission changed after the page loaded — the page shows the refusal in a message next
  to the action instead of failing silently. Hiding is a convenience; the server checks every request.
- **Engine data access is separate.** These permissions decide what you may do in Egret; what you may read on an engine
  is decided by the engine's policies (grants, masks, row filters). Sheets, for example, needs `sheet:read` for the
  workbook and then runs every data query as you on the engine. The one exception is the snapshot id a Sheets tab is
  pinned to: Egret reads it from the table's `$history` with the engine's service account, so you need no grant on
  `$history`. On a Trino engine that impersonates, the managed policy `egret-delegator-history-snapshot` allows exactly
  that, and nothing else (see [The delegator's snapshot read](../deploy-operate/engines-and-ranger#the-delegators-snapshot-read)).
  When the engine refuses your own query, Sheets answers `403` with the code `source_forbidden`.
- Permissions that guard **changes to the authorization graph itself** (creating roles, assigning permissions to roles, putting
  users in groups, assigning platform roles, reading the audit log) are not in the catalog. They are reserved to
  `platform_admin`, so nobody can delegate the power to give themselves more power.

## Built-in roles

| Role | Scope | Description | Permissions |
|---|---|---|---|
| `platform_admin` | platform | Full platform control | Everything, through the bypass above |
| `data_steward` | platform | Manage catalog, policy, databases | 16 |
| `ws_admin` | workspace | Manage workspace members and resources | 59 |
| `ws_editor` | workspace | Create and edit workspace content | 35 |
| `ws_viewer` | workspace | View workspace content | 8 |
| `data_api_invoker` | workspace | Call one published Data API endpoint. Granted object-scoped to a service account, never assigned as a workspace membership | 1 |

You can create more roles under **Control Plane → Roles**.

## The catalog

The last column is what a fresh install grants; your roles may differ.

Rotating and listing the [token signing keys](../deploy-operate/signing-keys) asks for `signing_key:rotate`. It is not in
the tables below: only `platform_admin` has it, and it cannot be granted to another role.

<!-- perm-table:start -->
### Engines

| Permission | Scope | What it allows | Built-in roles that hold it |
|---|---|---|---|
| `engine:read` | platform | View engines | `data_steward` |
| `engine:create` | platform | Create engines | none (only the `platform_admin` bypass) |
| `engine:update` | platform | Update engine config | none (only the `platform_admin` bypass) |
| `engine:delete` | platform | Delete engines | none (only the `platform_admin` bypass) |
| `engine:provision` | platform | Provision / restart engines on the cluster | none (only the `platform_admin` bypass) |
| `engine:kill` | platform | Kill running queries | none (only the `platform_admin` bypass) |
| `engine:audit` | platform | Read statement text in engine query logs | none (only the `platform_admin` bypass); migration 0218 also grants it to every platform role that holds `engine:update` |

### Catalogs

| Permission | Scope | What it allows | Built-in roles that hold it |
|---|---|---|---|
| `catalog_registry:read` | platform | View registry catalogs and their engine attachments, and browse an egret warehouse's namespaces, tables and Catalog Clients | `data_steward` |
| `catalog_registry:create` | platform | Create registry catalogs and egret warehouses, and mint Catalog Clients (data-lake credentials) and catalog roles | none (only the `platform_admin` bypass) |
| `catalog_registry:update` | platform | Edit registry catalogs, re-apply them to engines, assign them to workspaces, and change an egret warehouse's settings, protection and format policy | none (only the `platform_admin` bypass) |
| `catalog_registry:delete` | platform | Delete registry catalogs and egret warehouses, and revoke Catalog Clients and catalog roles | none (only the `platform_admin` bypass) |

### Storage

| Permission | Scope | What it allows | Built-in roles that hold it |
|---|---|---|---|
| `storage:read` | platform | View storage registrations and browse and download any object of a storage connection, including files that table-level policy hides (see [Known limitations](../known-limitations.md), KI-425) | `data_steward` |
| `storage:create` | platform | Create storage registrations | none (only the `platform_admin` bypass) |
| `storage:update` | platform | Update storage registrations | none (only the `platform_admin` bypass) |
| `storage:delete` | platform | Delete storage registrations | none (only the `platform_admin` bypass) |

### Secrets

| Permission | Scope | What it allows | Built-in roles that hold it |
|---|---|---|---|
| `secret:read` | platform | View secrets (metadata) | none (only the `platform_admin` bypass) |
| `secret:create` | platform | Create secrets | none (only the `platform_admin` bypass) |
| `secret:update` | platform | Update secrets | none (only the `platform_admin` bypass) |
| `secret:delete` | platform | Delete secrets | none (only the `platform_admin` bypass) |
| `secret:use` | workspace | Bind a secret of this workspace to an object (git credential) without reading it | `ws_admin` |

### Data API

| Permission | Scope | What it allows | Built-in roles that hold it |
|---|---|---|---|
| `service_account:read` | workspace | View service accounts and their OAuth2 clients (never the secret) | `ws_admin` |
| `service_account:manage` | workspace | Create and delete service accounts and issue their OAuth2 clients; run a Data API **Try it** trial as a service account (with `data_api_endpoint:manage`) | `ws_admin` |
| `data_api_endpoint:read` | workspace | View Data API endpoints and their versions | `ws_admin` |
| `data_api_endpoint:manage` | workspace | Create, edit, publish and roll back Data API endpoints; run a **Try it** trial (also needs `service_account:manage`) | `ws_admin` |
| `data_api_endpoint:invoke` | workspace | Call a published Data API endpoint | `data_api_invoker`, `ws_admin` |

### Policies

| Permission | Scope | What it allows | Built-in roles that hold it |
|---|---|---|---|
| `policy:read` | platform | View Ranger policies | `data_steward` |
| `policy:create` | platform | Create policies | `data_steward` |
| `policy:update` | platform | Update policies | `data_steward` |
| `policy:delete` | platform | Delete policies | `data_steward` |
| `policy:seed` | platform | Seed default policies for a profile | `data_steward` |

### Classifications

| Permission | Scope | What it allows | Built-in roles that hold it |
|---|---|---|---|
| `tag:read` | platform | View classification tags | `data_steward` |
| `tag:manage` | platform | Create, edit, and delete classification tags | `data_steward` |

### Workspaces

| Permission | Scope | What it allows | Built-in roles that hold it |
|---|---|---|---|
| `workspace:read` | platform | View workspaces | `data_steward`, `platform_admin` |
| `workspace:create` | platform | Create workspaces | `platform_admin` |
| `workspace:update` | platform | Update workspaces | `platform_admin` |
| `workspace:archive` | platform | Archive workspaces | `platform_admin` |
| `workspace:manage_members` | workspace | Manage workspace members and workspace-scoped resources | `ws_admin` |

### Users

| Permission | Scope | What it allows | Built-in roles that hold it |
|---|---|---|---|
| `user:read` | platform | View users | `data_steward`, `platform_admin` |
| `user:create` | platform | Create local users | none (only the `platform_admin` bypass) |
| `user:update` | platform | Update users (name/status) | none (only the `platform_admin` bypass) |
| `user:disable` | platform | Disable users | none (only the `platform_admin` bypass) |
| `user:delete` | platform | Delete users | none (only the `platform_admin` bypass) |

### Groups

| Permission | Scope | What it allows | Built-in roles that hold it |
|---|---|---|---|
| `group:read` | platform | View groups | `data_steward` |
| `group:create` | platform | Create local groups | none (only the `platform_admin` bypass) |
| `group:update` | platform | Update local groups | none (only the `platform_admin` bypass) |
| `group:delete` | platform | Delete local groups | none (only the `platform_admin` bypass) |

### Roles

| Permission | Scope | What it allows | Built-in roles that hold it |
|---|---|---|---|
| `role:read` | platform | View roles | `data_steward` |

### SQL Lab

| Permission | Scope | What it allows | Built-in roles that hold it |
|---|---|---|---|
| `query:run` | workspace | Run SQL queries in a workspace | `ws_admin`, `ws_editor` |
| `saved_query:read` | workspace | View saved queries | `ws_admin`, `ws_editor`, `ws_viewer` |
| `saved_query:manage` | workspace | Create, edit, and delete saved queries | `ws_admin`, `ws_editor` |

### Datasets

| Permission | Scope | What it allows | Built-in roles that hold it |
|---|---|---|---|
| `dataset:read` | workspace | View datasets | `ws_admin`, `ws_editor`, `ws_viewer` |
| `dataset:manage` | workspace | Create, update, and delete datasets | `ws_admin`, `ws_editor` |
| `dataset:certify` | platform | Mark datasets and their metrics as certified, and withdraw certification | `data_steward` |

### Charts

| Permission | Scope | What it allows | Built-in roles that hold it |
|---|---|---|---|
| `chart:read` | workspace | View charts | `ws_admin`, `ws_editor`, `ws_viewer` |
| `chart:manage` | workspace | Create, update, and delete charts | `ws_admin`, `ws_editor` |

### Dashboards

| Permission | Scope | What it allows | Built-in roles that hold it |
|---|---|---|---|
| `dashboard:read` | workspace | View dashboards | `ws_admin`, `ws_editor`, `ws_viewer` |
| `dashboard:manage` | workspace | Create, update, and delete dashboards | `ws_admin`, `ws_editor` |
| `dashboard:certify` | platform | Mark dashboards as certified, and withdraw certification | `data_steward` |

### Apps

| Permission | Scope | What it allows | Built-in roles that hold it |
|---|---|---|---|
| `app:read` | workspace | Open published data apps | `ws_admin`, `ws_editor`, `ws_viewer` |
| `app:write` | workspace | Author, publish and restore data apps | `ws_admin`, `ws_editor` |
| `app:manage` | workspace | Manage data-app shares | `ws_admin` |

### Sheets

| Permission | Scope | What it allows | Built-in roles that hold it |
|---|---|---|---|
| `sheet:read` | workspace | Open sheets and read their data | `ws_admin`, `ws_editor`, `ws_viewer` |
| `sheet:write` | workspace | Create, edit and duplicate sheets | `ws_admin`, `ws_editor` |
| `sheet:manage` | workspace | Manage sheet shares | `ws_admin` |
| `sheet:export` | workspace | Export sheet data | `ws_admin`, `ws_editor` |
| `sheet:comment` | workspace | Comment on sheets | `ws_admin`, `ws_editor`, `ws_viewer` |

### dbt Studio

| Permission | Scope | What it allows | Built-in roles that hold it |
|---|---|---|---|
| `dbt:read` | workspace | List and open dbt project definitions | `ws_admin`, `ws_editor` |
| `dbt:develop` | workspace | Use your own dbt session: edit, preview, run in your personal schema, commit and push a branch | `ws_admin`, `ws_editor` |
| `dbt:manage` | workspace | Create, edit and delete dbt projects; attach a git credential (also needs `secret:use`, or the platform `secret:read`) | `ws_admin` |
| `dbt:environment:read` | workspace | List and open a project's deployment environments (also needs `dbt:read`) | `ws_admin`, `ws_editor` |
| `dbt:environment:manage` | workspace | Create, edit and delete deployment environments (also needs `dbt:read`) | `ws_admin` |
| `dbt:environment:set_run_as` | workspace | Change the service principal a deployment environment runs as; audited separately (also needs `dbt:environment:manage`) | `ws_admin` |
| `dbt:job:read` | workspace | List and open a project's jobs (also needs `dbt:read`) | `ws_admin`, `ws_editor` |
| `dbt:job:manage` | workspace | Create, edit and delete jobs; validate a schedule (also needs `dbt:read`) | `ws_admin` |
| `dbt:job:run` | workspace | Start and cancel a job run (also needs `dbt:read`; with `dbt.job_executor = none` a run answers `503` `dbt_not_configured`) | `ws_admin` |
| `dbt:run:read` | workspace | List runs, read their logs and artifacts (also needs `dbt:read`) | `ws_admin`, `ws_editor` |
| `dbt:release:read` | workspace | View dbt releases, deployments and the Home inbox (also needs `dbt:read`) | `ws_admin` |
| `dbt:release:create` | workspace | Create a dbt release from a commit | `ws_admin` |
| `dbt:deploy` | workspace | Promote, roll back, approve, reject and cancel dbt deployments | `ws_admin` |
| `dbt:policy:manage` | workspace | Change promotion policy, review policy and environment access | `ws_admin` |
| `dbt:cr:read` | workspace | View pull requests, CI runs and plans | `ws_admin`, `ws_editor` |
| `dbt:cr:create` | workspace | Open, edit, close and reopen pull requests | `ws_admin`, `ws_editor` |
| `dbt:ci:run` | workspace | Run and cancel CI for a pull request | `ws_admin`, `ws_editor` |
| `dbt:ci:preview` | workspace | Preview model data from a pull request's CI schema (also needs `dbt.preview_enabled`) | `ws_admin` |
| `dbt:review` | workspace | Approve, request changes on and comment on pull requests | `ws_admin`, `ws_editor` |
| `dbt:merge` | workspace | Merge a pull request whose gate is satisfied | `ws_admin`, `ws_editor` |
| `dbt:design:read` | workspace | View designs, their comments and history (also needs `dbt:read`) | `ws_admin`, `ws_editor` |
| `dbt:design:write` | workspace | Create, edit, submit and comment on designs (also needs `dbt:design:read`) | `ws_admin`, `ws_editor` |
| `dbt:design:approve` | workspace | Approve or request changes on designs; never on a design you wrote or submitted (also needs `dbt:design:read`) | `ws_admin`, `ws_editor` |
| `dbt:plan:read` | workspace | View issues, the board and milestones (also needs `dbt:read`) | `ws_admin`, `ws_editor` |
| `dbt:plan:write` | workspace | Create, edit, close, link and comment on issues; manage labels and milestones (also needs `dbt:read`) | `ws_admin`, `ws_editor` |
| `dbt:asset:publish` | workspace | Publish a partition of an external asset (also needs `dbt:read`). Workspace-wide: it covers every environment of every project, production included. Service accounts get it only by explicit grant | `ws_admin`, `ws_editor` |
| `dbt:gate:override` | platform | Override an unmet merge gate with a recorded reason | none (only the `platform_admin` bypass) |
| `dbt:gate:floor` | platform | Set the workspace floor of the dbt review and merge policy | none (only the `platform_admin` bypass) |
| `pipeline:manage` | workspace | Run now, rerun, pause and resume a dbt pipeline (also needs `dbt:read`; running also needs `dbt:job:run`). Run now and rerun without a job executor (`dbt.job_executor = none`) answer `503` `dbt_not_configured` | `ws_admin` |
| `pipeline:script` | workspace | Write or release a dbt pipeline file that has a `script.container` step (also needs `dbt:develop`). The step also needs the `workflow_containers` feature and an allowed image | `ws_admin` |
| `workflow:use_secrets` | workspace | Write a dbt pipeline file that calls `secret()`, which reads any secret of the workspace. The key keeps its old name because roles already hold it | `ws_admin` |
| `pipeline:backfill` | workspace | Plan and run pipeline backfills, and pause, resume, cancel them (also needs `dbt:read`). Approving or rejecting one needs **can approve** on the environment's access list, not this permission. Starting a backfill without a job executor (`dbt.job_executor = none`) answers `503` `dbt_not_configured` | `ws_admin` |
| `pipeline:run_operation` | workspace | Write, validate and release pipelines with `dbt.run_operation` steps, which run a macro listed in `run_operations` in `egret.yml` (also needs `dbt:develop`) | `ws_admin` |

### Alerts & Reports

| Permission | Scope | What it allows | Built-in roles that hold it |
|---|---|---|---|
| `alert:manage` | workspace | Create, edit, and delete scheduled alerts and reports | `ws_admin`, `ws_editor` |
| `alert:read` | workspace | View scheduled alerts and reports | `ws_admin`, `ws_editor`, `ws_viewer` |

### Airflow

| Permission | Scope | What it allows | Built-in roles that hold it |
|---|---|---|---|
| `airflow:read` | platform | See the Airflow instances Egret runs | none (only the `platform_admin` bypass) |
| `airflow:manage` | platform | Create, stop, start and check Airflow instances and rotate Egret's key | none (only the `platform_admin` bypass) |
| `airflow:delete` | platform | Delete Airflow instances | none (only the `platform_admin` bypass) |

<!-- perm-table:end -->

## Reading the table

- **"none (only the `platform_admin` bypass)"** means no built-in role holds the permission, so only an administrator can act
  until you grant it to a role of your own.
- `*:read` permissions let you view; `*:manage` lets you create, edit and delete within the workspace. Note that these are flat:
  holding `*:manage` does not give you `*:read`.
- `dataset:certify` and `dashboard:certify` are platform-scope permissions that control who can mark a dataset, metric or
  dashboard as certified.
- The four `catalog_registry:*` permissions are **wider than their name**: they also cover browsing an Egret warehouse's
  namespaces and tables, creating and deleting warehouses, and minting and revoking Catalog Clients, which are real
  data-lake credentials. Grant them as you would grant access to the lake.
- `workflow:use_secrets` is separate from the pipeline permissions on purpose: a pipeline's author decides where a secret's
  value goes (into a query, into a request), so writing a file that calls `secret()` is its own permission.
- `secret:use` is a **bind right, not a read right**: it lets you attach a secret that belongs to *this workspace* to an object (a dbt project's git credential, and the `secret_env` of a dbt deployment environment: without it `403 secret_bind_forbidden`); while an environment has secrets attached, any update of it, and creating or editing a job that runs in it, needs the same right, because those changes decide what runs with the secret and never returns the value. Only the workspace's own secrets can be bound, never a platform (global) secret. It is seeded for `ws_admin` only; custom roles get it only if you add it. dbt also still accepts the platform `secret:read` as a fallback, so a custom role that already holds it keeps working.
- `sheet:read` lets you list and open workbooks, read their tabs (open, scroll, count, summary, edge, refresh) and their
  version history. It is checked per workbook, so a share of one workbook or folder gives it for those only; without
  the workspace grant the list shows only the workbooks you can read one by one. Reading the workspace's Sheets limits
  (`GET …/sheets/settings`) needs the workspace grant. **Duplicate** needs `sheet:read` on the source and `sheet:write`.
  The data itself is still read as you on the engine.
- `sheet:manage` covers **sharing and the Trash** of workbooks: a workbook's owner can always move it to the Trash, restore
  it and delete it for good; anyone else needs `sheet:manage`. `sheet:export`, together with read access to a workbook,
  lets you download its tabs or a selection as CSV or Excel; without it the server answers `403 export_forbidden`.
  With write access it also lets you [copy a table into cells](explore/sheets/connected-tables.md#extract).
  Importing a file needs `sheet:write`. See [Import and export](explore/sheets/import-export.md).
- `sheet:comment` lets you write comments in workbooks you can already read. It never gives read access by itself. Whoever
  can edit a workbook can comment in it without this permission. The upgrade adds it to the three built-in workspace roles;
  **custom roles do not get it**, so add it to those that should comment. See
  [Comments](explore/sheets/working-together.md#comments).
- Egret Sheets pins a table to its current Iceberg snapshot by reading the table's `$history` metadata table **as the
  engine's service account** (the delegator), under the managed policy `egret-delegator-history-snapshot`, so a viewer
  needs no grant on `$history`. Only when that read fails does Sheets read `$history` as the viewer, and when the viewer
  is refused too the tab opens **live** instead of pinned; the tab still opens. Every data read runs as the viewer. When Trino refuses a read with `PERMISSION_DENIED`, Sheets answers
  `403 source_forbidden` naming the source, without the engine's message.
- `data_api_endpoint:invoke` is meant to be held **object-scoped** by a service account (one grant per endpoint), not
  workspace-wide by a person.
- A 403 from the REST API names the missing permission, for example *Missing dataset:manage permission*. The
  [REST API reference](./rest-api) lists it under every endpoint.

## Further reading

- [Access control](../control-plane/access-control)
- [Roles and permissions](../workspace-settings/roles-and-permissions)
- [Shared objects](../workspace-settings/shared-objects)
