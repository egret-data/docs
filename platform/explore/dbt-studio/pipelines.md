---
sidebar_position: 16
---

# Pipelines (preview)

A pipeline is a file, `pipelines/<name>.yml`, in the dbt repository. It lists steps (dbt commands, a wait for another pipeline's asset, a notification), when to start, and an optional daily partition. The copy that runs is the one stamped into the release an environment pins, never the branch.

:::warning Preview: API contract only
Platform PR "P4.4 pipelines API contract" declares the endpoints and the permissions below. Every pipeline endpoint answers `501 not_implemented` after its permission check, and there is no screen yet. This page grows as the screens and the engine land. Nothing here is verified against a running pipeline.
:::

## Permissions

| Permission | What it allows | Default roles |
|---|---|---|
| `dbt:read` | Read pipelines, partitions, backfills, pools and the workspace **Runs** list. The list of CI runs inside it also needs `dbt:cr:read` | `ws_admin`, `ws_editor` |
| `dbt:run:read` | Read run results of a pipeline | `ws_admin`, `ws_editor` |
| `dbt:develop` | Validate a pipeline file and convert it between the form and YAML | `ws_admin`, `ws_editor` |
| `pipeline:manage` | Run now, rerun, pause and resume a pipeline. Run now and rerun also need `dbt:job:run` | `ws_admin` |
| `pipeline:backfill` | Plan a backfill, start it, pause, resume, cancel and rerun its failed partitions. Approving or rejecting a backfill does not need it: that is decided by the environment's access list (**can approve**), as for a deployment | `ws_admin` |
| `dbt:manage` | Create, change and delete concurrency pools | `ws_admin` |

`pipeline:manage` and `pipeline:backfill` are granted to `ws_admin` only. To let another role use them, add them to a custom role under **Manage → Roles**.

Pausing a pipeline turns its triggers off in one environment. **Run now** and backfills still work while it is paused. Every permission change and every run, pause, backfill decision and pool change is written to the audit log.

## Limits and known issues

- The preview supports daily partitions only.
- Steps that do not depend on each other run one at a time for now.
- Backfill of a production environment from two partitions up waits for approval, as a deployment does.

## Further reading

- [Runs](./runs)
- [Releases and deployments](./releases-and-deployments)
- [Permissions reference](../../reference/permissions)
