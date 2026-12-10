---
sidebar_position: 16
---

# Pipelines (preview)

A pipeline is a file, `pipelines/<name>.yml`, in the dbt repository. It lists steps (dbt commands, a wait for another pipeline's asset, a notification), when to start, and an optional daily partition. The copy that runs is the one stamped into the release an environment pins, never the branch.

:::warning Preview: read side only
Platform PR #1078 (depends on #1065) makes the read side real: list, open, validate, convert and step types. Run now, partitions, runs, backfills and pools still answer `501 not_implemented` after their permission check. Only the **Runs** list has a screen so far, shown on a mock because its endpoint is still a stub. Nothing here is verified against a running pipeline.
:::

## Permissions

| Permission | What it allows | Default roles |
|---|---|---|
| `dbt:read` | Read pipelines, partitions, backfills and pools | `ws_admin`, `ws_editor` |
| `dbt:run:read` | Read the workspace **Runs** list and run results. CI runs inside the list also need `dbt:cr:read`; without it they are left out, not refused | `ws_admin`, `ws_editor` |
| `dbt:develop` | Validate a pipeline file and convert it between the form and YAML | `ws_admin`, `ws_editor` |
| `pipeline:manage` | Run now, rerun, pause and resume a pipeline. Run now and rerun also need `dbt:job:run` | `ws_admin` |
| `pipeline:backfill` | Plan a backfill, start it, pause, resume, cancel and rerun its failed partitions. Approving or rejecting a backfill does not need it: that is decided by the environment's access list (**can approve**), as for a deployment | `ws_admin` |
| `dbt:manage` | Create, change and delete concurrency pools | `ws_admin` |

`pipeline:manage` and `pipeline:backfill` are granted to `ws_admin` only. To let another role use them, add them to a custom role under **Manage → Roles**.

Pausing a pipeline turns its triggers off in one environment. **Run now** and backfills still work while it is paused. Every permission change and every run, pause, backfill decision and pool change is written to the audit log.

## Runs

**Runs** in the DBT section of the sidebar lists the runs of every project in the workspace: pipelines, jobs and backfills, newest queued first. It shows the last 24 hours until you pick another period.

![Runs list, light](/img/platform/dbt-studio/runs-list-light.png)
![Runs list, dark](/img/platform/dbt-studio/runs-list-dark.png)

- **Status.** A run that is queued and waiting for a pool or an asset shows **Waiting**, with the reason and its place in the queue under the name. A failed run shows the model that failed and a short error.
- **Backfills.** A backfill row says how many partitions are done and how many failed. Open the arrow to see its partitions.
- **Filters.** Model, pipeline, project, status, who started it and period. They are kept in the address, so you can share the link. **Clear filters** resets them.
- **CI runs** are hidden by default. Switch on **Include CI** to see them; the switch shows how many are hidden. It appears only if you have `dbt:cr:read`. A CI row opens its change request.
- **If one source fails,** the rows of the others stay, and a message says which source could not be loaded, with a **Retry** button.

On a narrow screen the environment, release and trigger move under the run name.

![Runs list on a narrow screen, with a backfill and CI runs open](/img/platform/dbt-studio/runs-list-narrow.png)

## Limits and known issues

- The preview supports daily partitions only.
- Steps that do not depend on each other run one at a time for now.
- Backfill of a production environment from two partitions up waits for approval, as a deployment does.

## Further reading

- [Runs](./runs)
- [Releases and deployments](./releases-and-deployments)
- [Permissions reference](../../reference/permissions)

## Reading pipelines from a release

Creating a release also reads `pipelines/*.yml` at that commit and stores each file with the release (one level down; the file name without `.yml` is the pipeline name; at most 200 files). A file that is over 64 KB, is not YAML, or does not have the shape of a pipeline is still kept, with status `invalid` and its findings, so the editor can show it.

| Route | Needs | Answers |
|---|---|---|
| `GET /projects/{id}/pipelines` | `dbt:read` | One page. Query: `env`, `ref`, `q` (name contains), `status` (repeatable: `ok`, `invalid`, `not_deployed`), `trigger` (`schedule` or `asset`), `limit` (1 to 100, default 25), `cursor` |
| `GET /projects/{id}/pipelines/{name}` | `dbt:read` | The spec, the YAML as stored, `has_comments`, the findings of the release copy, and the state in each environment |
| `POST /projects/{id}/pipelines/validate` | `dbt:develop` | `valid`, `errors`, `warnings` and the step graph, for a `spec` or a `yaml` (exactly one, else `400`) |
| `POST /projects/{id}/pipelines/convert` | `dbt:develop` | YAML to spec (`has_comments` says a form edit would drop comments) or spec to YAML. YAML that does not parse is `422 yaml_syntax` with line and column |
| `GET /projects/{id}/pipelines/step-types` | `dbt:develop` | The step types and their parameter schemas |

- **Which copy is read.** Only `ref=release:<n>` is supported. With `env`, the release that environment pins; without either, the newest release. A pipeline in a release the environment does not pin is `not_deployed`. A `branch:` ref is `400` for now.
- **Findings.** Errors make a pipeline `invalid`: `name_invalid`, `name_mismatch` (name differs from the file), `step_id_duplicate`, `step_id_unknown_after`, `cycle`, `trigger_invalid_cron`, `timezone_invalid`, `partition_required_for_asset_trigger`, `full_refresh_in_code`, `selector_invalid`, `limit_exceeded` (over 30 steps or 5 triggers). Steps run one at a time in dependency order, so `steps_serialized` is a warning when a graph could have run in parallel. Selector counts need a manifest and are not read yet, so a step with `select` gets a `manifest_unavailable` warning and `selector_matches` is `null`.
- **Not checked yet.** That a named pool or asset exists.
- **Counts that are zero for now.** `summary` and `last_run` in the list stay empty until runs land.
- **Other workspaces.** A project of another workspace is `404`.
