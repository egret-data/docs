---
sidebar_position: 7
---

# Audit log

The **audit log** is the append-only record of authorization decisions and changes on the platform: who did what, to which object, and whether it was allowed. **Control Plane → System → Audit log** reads it, newest first. It is visible to platform admins only.

The page opens on **Changes and denials**: every recorded change and every refused request, without the allowed decisions that each page view writes. Choose **All** under **Kind** to see those too.

![The Audit log with its filters and rows](/img/platform/admin/cp-audit-log.png)

## Read the log

The page shows a table with six columns:

| Column | Meaning |
|---|---|
| **Time** | When it happened, relative. |
| **Actor** | The user's email, or a short id for an actor that is not a user who still exists (for example a deleted account or a service account). While an admin impersonates, the row ends with *(by admin-email)* naming the admin who really acted. |
| **Action** | What was attempted, in the form `thing:action`, for example `secret:read`, `member:add`, `perm_rule:create`. |
| **Resource** | What it was about: the resource type and id, for example `workspace (e76a8865-…)` or `platform`. |
| **Decision** | **Allow** or **Deny** for an authorization decision, a dash for a recorded change. |
| **Detail** | The reason, or the JSON detail of a change, for example the grants that allowed a decision (`grant-0`) or the fields of an update. |

Every page loads 100 rows. **Load more** fetches the next 100 using a keyset cursor. Changing any filter starts again from the newest row.

## Two kinds of entry

| Kind | What it records | Decision | Example |
|---|---|---|---|
| **Decision** | An authorization check: the actor asked to do something and the policy engine answered. | **Allow** or **Deny**, with the grants that decided. | `secret:read` on `platform`, **Allow**, `grant-0` |
| **Mutation** | A change that was made. | A dash. | `member:add`, `object_grant:put`, `perm_rule:create`, `tag:assign` |

Decisions are recorded for the platform's role-based checks. Impersonation is recorded as the mutations `impersonation.start` (with the reason) and `impersonation.end`, with the admin as the actor; the decisions and changes made while impersonating are recorded under the impersonated user as the actor, and each also names the real admin: **Actor** shows *(by admin-email)*, the entry's `detail.impersonated_by` holds the admin's user id, and the API returns `impersonatorUserId` and `impersonatorEmail`. Governance changes also appear on the Governance overview's **Recent changes**; the audit log keeps the raw entries. Deleting a user is recorded as the mutation `user:delete`, with the deleted person's username, email, name and provider in the detail; on **Recent changes** only readers who hold **user:read** see it. A workspace pre-registration is recorded as `member:invite` and `member:uninvite`, and its redemption at the person's first sign-in as `member:add` with the inviting admin as the actor and `"via": "pre-registration"` in the detail.

## Filter the log

The filter bar sits above the table.

| Filter | Options |
|---|---|
| **Kind** | **Changes and denials** (the default: mutations and denied decisions), **All**, **Decision**, **Mutation**. |
| **Decision** | **All**, **Allow**, **Deny**. |
| **Action** | An exact action, for example `secret:read`, or a prefix ending in `*`, for example `secret:*` for every secret action. A partial word without `*`, such as `secret`, matches nothing. The box suggests the known actions. |
| **From** and **To** | A date and time range, in your browser's local time. Each box reads `YYYY-MM-DD HH:mm`, or *Any time* when empty. Click it to pick a day on the month grid and type the **Time** as `HH:mm` (*Enter a time as HH:mm, from 00:00 to 23:59.* otherwise); **Clear** empties it. A day picked in **From** starts at 00:00, in **To** at 23:59. |

The same filters work in the API: `GET /api/control-plane/audit` accepts `kind`, `decision`, `hideAllowed`, `action` (exact, or a prefix when it ends in `*`), `actor`, `workspace`, `from`, `to`, `cursor` and `limit`. `GET /api/control-plane/audit/actions` lists the known actions (it needs `audit:read`). `hideAllowed=true` is what **Changes and denials** sends. Each entry carries `actorEmail` next to `actorUserId`.

### Audited changes

These changes record a mutation entry. The detail holds names and ids only, never a secret value, password or access key.

| Action | When | Detail |
|---|---|---|
| `secret:create`, `secret:update`, `secret:delete` | A secret is created, changed (a rename shows `renamed_from`; `rotated` says the value changed) or deleted. | `name`, `type` |
| `storage:create`, `storage:update`, `storage:delete` | A storage connection changes. | `name`, `provider`, `bucket`, `key_prefix`, `secret_ref` |
| `workspace:create`, `workspace:update`, `workspace:archive`, `workspace:restore` | A workspace is created, edited, archived or restored. Archiving or restoring is recorded only when the status really changes. | create: `name`, `slug`; update: `name`; archive and restore: none (the entry's target is the workspace) |
| `group:create`, `group:update`, `group:delete` | A group changes (an update shows the old and new name). | `name` |
| `role:create`, `role:update`, `role:delete`, `role:set_permissions` | A role changes. | `name`, sorted `permissions` |
| `user:create` | An admin creates a user. | `email`, `name`, `username` |
| `user:update`, `user:reset_password` | An admin updates a user's name or status (disabling revokes the live sessions), or resets a local user's password. The reset's detail names the target user only and never carries the password. | update: `email`, `name`, `status`, `fields`; reset: `user_id` |
| `tag:create`, `tag:update`, `tag:delete` | A classification tag is created, changed or deleted. A delete that matches no tag records nothing. A tag's access policy records `tag_clearance:set` and `tag_clearance:clear` instead. | `key`, `name` |
| `smtp:save`, `smtp:delete` | A workspace's SMTP settings are saved or removed. | `host`, `port`, `username`, `from_address`, `password_changed` |
| `smtp:test` | A test send is accepted by the relay (a failed test records nothing). | `channel`, `host`, `port`, `to` |
| `slack:save`, `slack:delete` | A workspace's Slack settings are saved or removed. | `channel`, `default_channel`, `token_changed` (save only) |
| `object_grant:put` | An object is shared with a user or group, their role or expiry on it changes, or they are blocked. | `principal_type`, `principal_id`, `role`, `effect` (`allow` or `deny`), `expires_at` (`null` means no expiry), `removed_roles` (the roles this change replaced; empty when none) |
| `group:add_member`, `group:remove_member` | A user is added to or removed from a group. Removing a user who is not a member still succeeds and is recorded. | `group_name`, `user_id` |
| `engine:create`, `engine:update`, `engine:delete`, `engine:restart` | An engine is created (provisioned or external), reconfigured (external via its own PATCH too), deleted or restarted. | create: `name`, `kind`, `origin`, `catalog_ids`; update: `name`, `kind`, `fields` (the names of the fields sent, never their values); delete: `name`, `kind`, `external`; restart: `name`, `kind` |
| `engine:pod_exec` | An interactive shell session is opened in an engine pod over WebSocket (Kubernetes engines only). A refused call (missing `engine:provision`) or a failure before the WebSocket upgrade records nothing. | `name`, `kind`, `pod`, `actor` (the commands typed and the output are never recorded) |
| `engine:set_workspaces`, `engine:assign_workspace`, `engine:unassign_workspace` | An engine's workspace assignments are replaced, or one workspace assignment is added or removed. | set: `name`, `workspace_ids`; assign: `name`, `workspace_id`; unassign: `workspace_id` |
| `engine:rotate_secrets`, `engine:rotate_ranger_credential`, `engine:retire_ranger_credential`, `engine:security_upgrade`, `engine:query_log_setup`, `engine:kill_query` | An engine's internal secrets or Ranger credential are rotated, a previous Ranger credential is retired, the security baseline upgrade runs, the query log is set up, or a running query is cancelled. | rotate secrets/retire/query-log: `name`, `kind`; rotate Ranger credential: `name`, `kind`, `origin`; security upgrade: `name`, `kind`, `image_changed`, `root_password_set`; kill query: `name`, `qid` |
| `catalog:create`, `catalog:update`, `catalog:delete` | A registry catalog is registered, changed or deleted. | `name`, `kind`, `config_keys`, `advanced_keys` (key names only, never values), `description_changed` (update) |
| `catalog:attach`, `catalog:detach`, `catalog:set_workspaces`, `catalog:reapply`, `catalog:apply` | A catalog is attached to or detached from an engine, a catalog's workspace assignments are replaced, a catalog is re-applied to its engines, or a failed attachment is retried. | attach/detach: `engine_id`, `catalog_id`, `name`; set workspaces: `name`, `workspace_ids`; reapply: `name`, `kind`; apply: `name`, `engine_id`, `catalog_id` |
| `warehouse:create`, `warehouse:delete` | A warehouse is created or deleted. | `name`, `workspace_id`, `storage_connection_id` (create) |
| `database:create`, `database:update`, `database:delete` | A workspace database connection is created, changed or deleted. | `name`, `workspace_id` (never the host, options or credentials) |

Egret Sheets records its own `sheet.*` events (for example `sheet.update`, `sheet.paste` and `sheet.settings_update`); see [Sheets settings → Audit events](explore/sheets/settings.md#audit-events) for each event's detail.

A refused or failed call (for example a missing permission, or a name that already exists) records no change. A failed SMTP test still records nothing by design, because it changed nothing. An engine update whose follow-up re-materialize or final read fails after the apply is still recorded.

### Find out who did something

1. Set **Kind** to **Mutation**.
2. Type the **Action**, for example `member:add`.
3. Read **Actor** and **Time**, and open the **Detail** for the change.

### Investigate a refusal

1. Set **Decision** to **Deny**.
2. Narrow with **From** and **To** around when the person tried.
3. Read **Action**, **Resource** and **Detail**. An empty reason list means no grant matched.

## Related views

- A workspace's **Activity** tab shows the entries for one workspace (see [Workspace details](./workspaces/workspace-detail.md#activity)).
- **Governance → Overview → Recent changes** shows governance changes only.

## Limits and known issues

- The **Action** filter is an exact match.
- Some changes, such as role assignments and catalog tags, are recorded after they commit and can be missing if the audit writer was overloaded.
- The log is read-only. There is no export in the UI.
- When the feed fails to load, the page shows a short sentence and **Retry**. The status, error code and server message are behind **Details**; the raw response body is never the headline.

![The Audit log error panel with Retry and Details opened](/img/platform/admin/cp-audit-log-error.png)

## Further reading

- [Access Explorer](./access-control/access-explorer.md)
- [Governance overview](../data-governance/overview.md)
