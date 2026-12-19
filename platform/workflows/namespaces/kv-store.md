---
sidebar_position: 3
---

# KV store

:::note Legacy workflows are read-only
Legacy workflows are read-only in the UI and in the API: you can browse flows, their source, executions, triggers, namespaces, files and KV keys. Only **Kill**, **Unqueue**, trigger on/off switches, pausing, resuming or deleting a running backfill, and the read-only checks (`validate`, `graph`, `eval`, the flow export and source-replace previews, and the latest-execution lookup) remain. Every other write route answers `403` with code `legacy_workflows_read_only`, whatever permission the caller holds. Build new jobs as pipelines.
:::

The KV store holds small named values that flows share: a counter, the time of the last run, an email address, a threshold. Each namespace has its own store. Flows read a value with `kv('key')` or the `Get` task, and write it with `Set`. You can also edit the keys by hand on the **KV** tab of a namespace.

![The KV tab listing five keys with their type, description, last modified time and expiration](/img/platform/workflows/namespace-kv.png)

## Open the KV tab

Go to **Manage → Workspace settings → Pipelines → Legacy workflows**, then open **Namespaces**, a namespace and **KV**. The table lists the namespace's live keys:

| Column | Meaning |
|---|---|
| **Key** | The key name. Sortable; the arrow shows the direction. |
| **Type** | `STRING`, `NUMBER`, `BOOLEAN`, `DATETIME`, `DATE`, `DURATION` or `JSON`. |
| **Description** | Free text, or a dash. |
| **Last modified** | When the latest revision was written. |
| **Expiration** | When the key expires, or **Never**. |

**Filter keys** (*Key contains…*) narrows the table. The line above the table counts the keys, for example *5 keys*. A key that has expired no longer appears.

## Add a key (disabled in the UI and the API)

The **Add a key** button is disabled with *Legacy workflows are read-only. Build new jobs as pipelines.*, and the create drawer cannot be opened from the page. Creating keys through the API is refused too: the write routes answer `403` with code `legacy_workflows_read_only`. Reading keys stays available.

## View, copy and delete

Each row has a menu (**⋯**):

| Action | What it does |
|---|---|
| **View value** | Shows the stored value with its description, revision number and expiry. Still enabled. |
| **Copy expression** | Copies `{{ kv('key') }}` so you can paste it into a flow. Still enabled. |
| **Edit** | Disabled: legacy workflows are read-only. |
| **Delete** | Disabled: legacy workflows are read-only. |

There are no row check boxes in the read-only UI, and **Delete selected** is disabled. Reading needs `workflow:read`; the write API routes answer `403` with code `legacy_workflows_read_only`.

Every write through a flow's `Set` or `Put` task writes a new **revision**; earlier values stay until the key is purged. Deleting a key hides it; writing it again continues the revision numbers.

## Inherited keys

**Inherited keys** opens a drawer with the keys of the parent namespaces. A flow in `docs.demo` that reads `kv('support_email')` finds the key in `docs.demo`, and if it is not there, in `docs`. The drawer lists those keys with the namespace each comes from (**Key**, **Namespace**, **Type**, **Description**, **Last modified**). It says *No inherited keys* when no parent namespace holds a live key. When a flow asks for a key from a particular namespace, `kv('key', 'docs')`, the lookup does not walk up.

## Use the store in a flow

| Need | Use |
|---|---|
| Read in an expression | `{{ kv('key') }}`, `{{ kv('key', 'other.namespace') }}` |
| Read as a task | `io.kestra.plugin.core.kv.Get` with output `value` |
| Write | `io.kestra.plugin.core.kv.Set` (create or replace) or `Put` (update an existing key) |
| List keys | `io.kestra.plugin.core.kv.GetKeys` with a `prefix` |
| Delete | `io.kestra.plugin.core.kv.Delete` or `PurgeKV` |

```yaml
id: kv-roundtrip
namespace: docs.demo
tasks:
  - id: save
    type: io.kestra.plugin.core.kv.Set
    key: last_run_note
    value: "written by {{ flow.id }}"
    kvType: STRING
  - id: read_back
    type: io.kestra.plugin.core.kv.Get
    key: last_run_note
  - id: show
    type: io.kestra.plugin.core.log.Log
    message: "KV says: {{ outputs.read_back.value }} / {{ kv('last_run_note') }}"
```

This run logged `KV says: written by kv-roundtrip / written by kv-roundtrip`, and the key `last_run_note` then appeared in the **KV** tab with type `STRING`.

A key that is missing makes `kv()` and `Get` fail unless you pass `errorOnMissing: false`.

### Set options

| Property of `Set` | What it does |
|---|---|
| `key`, `value` | The key and the value. |
| `kvType` | The type: `STRING`, `NUMBER`, `BOOLEAN`, `DATETIME`, `DATE`, `DURATION`, `JSON`. |
| `ttl` | An ISO-8601 duration after which the key expires, for example `PT1H`. |
| `overwrite` | Whether to replace an existing key. |
| `kvDescription` | The description shown in the table. |
| `namespace` | Defaults to the flow's own namespace, the only one a flow may write. |

## From a plugin task

A Kestra plugin task that runs in the [plugin host](../runtime.md#workspace-features) — the JDBC plugins and `egret.sql` — reaches the same KV store through Kestra's `namespaceKv()` run-context API. The scope matches the rest of egret: the task reads any namespace in the workspace and writes only its flow's own namespace. A write takes effect when the task succeeds; a task that ends with an error writes nothing.

:::note
No plugin shipped with egret calls `namespaceKv()` yet, so this is a capability the host provides rather than something a built-in task exercises, and it is documented from the source: the plugin host does not run on the Docker demo stack. A plugin that calls the parts of the Kestra run context egret does not provide — a local scratch path, `encrypt`/`decrypt`, namespace ACLs, the SDK or the application context — fails with a message that names what to use instead.
:::

## Use the API

Reading is a `GET` and still works:

```bash
curl -b cookies.txt "http://egret.localtest.me:8080/api/ws/default/workflows/namespaces/docs.demo/kv"
```

Writing was a `PUT` with the value as the body and `description` and `ttl` headers. It answered `204` before the read-only change and now answers `403` with code `legacy_workflows_read_only`. The type was inferred from the body: `3` became a `NUMBER` and `P7D` a `DURATION` in testing. A `ttl` header was an ISO-8601 duration; a negative or malformed one was refused.

## Limits and known issues

- A key name is at most 350 bytes. A `NUMBER` has at most 1 000 digits. A TTL is at most 1 000 years.
- The most that is read into an expression is `workflow.storage.max_read_bytes` (10 MiB by default).
- `secret()` inside the value of `Set` or `Put` is refused when you save, so a secret is never stored in clear. This stays refused even though `secret()` now works in `Log` messages, `runIf`, input defaults and trigger inputs; see [Where `secret()` works](../flows/expressions.md#where-secret-works).
- A flow writes only to its own namespace; it can read the keys of any namespace in the workspace.
- A plugin task's `put` with `overwrite: false` is checked again against the live store when the task succeeds. If a second writer took the key after the task started, the task fails with "KV key already exists" and the other writer's value stays. A key the task itself deleted or wrote first is not checked this way, and a plugin that predates this check is treated as overwriting. The writes are not atomic with the task's outcome (they go to the object store): egret refuses the whole batch before writing when a conditional key is already taken and applies the conditional puts first, but a second writer taking a later conditional key in between, or a later write the store refuses (for example a value over `workflow.storage.max_read_bytes`), can leave the batch's earlier puts applied (KI-368). An invalid key from a plugin task is refused with a dedicated `invalid KV key:` validation failure, not a generic plugin error; the run still fails and nothing is written.

## Further reading

- [Namespaces](./index.md)
- [Task catalogue: key-value store](../flows/task-catalogue.md#5-key-value-store)
- [Expressions](../flows/expressions.md)
