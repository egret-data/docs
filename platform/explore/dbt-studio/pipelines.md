---
sidebar_position: 16
---

# Pipelines (preview)

A pipeline is a file, `pipelines/<name>.yml`, in the dbt repository. It lists steps (dbt commands, a wait for another pipeline's asset, a notification), when to start, and an optional daily partition. The copy that runs is the one stamped into the release an environment pins, never the branch.

:::warning Preview
Platform PR #1078 (depends on #1065) makes the read side real: list, open, validate, convert and step types. Run now, rerun and backfills are described in [Run now and rerun](./pipeline-run-now) and [Backfills](./backfills); pools and the workspace Runs list still answer `501 not_implemented`. The partition grid (days that are Missing, Failed or Done) reads from a real route and is described under [Start a backfill](./backfills#start-a-backfill); a pipeline's own list of runs has no page of its own yet. Nothing here is verified against a running pipeline.
:::

## Permissions

| Permission | What it allows | Default roles |
|---|---|---|
| `dbt:read` | Read pipelines, backfills, pools and the workspace **Runs** list. The list of CI runs inside it also needs `dbt:cr:read` | `ws_admin`, `ws_editor` |
| `dbt:run:read` | Read run results of a pipeline and its partition grid | `ws_admin`, `ws_editor` |
| `dbt:develop` | Validate a pipeline file and convert it between the form and YAML | `ws_admin`, `ws_editor` |
| `pipeline:manage` | Run now, rerun, pause and resume a pipeline. Run now and rerun also need `dbt:job:run` | `ws_admin` |
| `pipeline:backfill` | Plan a backfill, start it, pause, resume, cancel and rerun its failed partitions. Approving or rejecting a backfill does not need it: it needs `dbt:deploy` and a place in the environment's access list (**can approve**), as for a deployment | `ws_admin` |
| `dbt:manage` | Create, change and delete concurrency pools | `ws_admin` |

`pipeline:manage` and `pipeline:backfill` are granted to `ws_admin` only. To let another role use them, add them to a custom role under **Manage → Roles**.

Pausing a pipeline records that its triggers are off in one environment (nothing reads it yet: see Schedules). **Run now** and backfills still work while it is paused. Every permission change and every run, pause, backfill decision and pool change is written to the audit log.

## Limits and known issues

- The preview supports daily partitions only.
- Steps that do not depend on each other run one at a time for now.
- Backfill of a production environment from two partitions up waits for approval, as a deployment does.

## Further reading

- [Backfills](./backfills)
- [Run now and rerun](./pipeline-run-now)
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
- **Notify recipients.** A `notify` step by email whose `to` is not a member of the workspace gets the error `recipient_not_member` (on `params.to`). Only callers with `workspace:manage_members` get this finding; for anyone else the recipient is not checked.
- **Counts that are zero for now.** `summary` and `last_run` in the list stay empty until runs land.
- **Other workspaces.** A project of another workspace is `404`.

## Running a pipeline now

:::note Status
Checked against platform `e8cfe0c5`. The request is checked and the run is created and audited. A server without a dbt executor answers `501 not_implemented` after the checks below pass. A `wait_asset` or `notify` step is not run yet (`400 kind_not_supported`). How the steps then run, the variables and who sees their values are written from the design and not checked against a running stack.
:::

`POST /projects/{id}/environments/{env}/pipelines/{name}/runs` starts one run of the copy of the pipeline in the release that `env` pins, never the branch. It needs `pipeline:manage` and `dbt:job:run` (the Admin role). It answers `202` with the run (`kind: pipeline`, `status: queued`); the run then shows in the run list like a job run, with no job.

Body (all optional): `partition` (`YYYY-MM-DD`), `full_refresh`, `vars`, `confirm`.

| Status | Code | When |
|---|---|---|
| 404 | `pipeline_not_found` | No release of the project has this pipeline, or `env` is not the project's |
| 409 | `pipeline_not_deployed` | The environment pins no release, or the pinned release does not have it |
| 409 | `pipeline_invalid` | The stored copy has findings |
| 409 | `pipeline_overlap_skipped` | `on_overlap: skip` (the default), the run has no partition, and the pipeline already has a queued or running run in this environment |
| 409 | `partition_running` | That partition already has a queued or running run |
| 422 | `partition_required` / `partition_not_supported` | The pipeline has a partition and none was sent, or it has none and one was |
| 422 | `partition_invalid` | Not a `YYYY-MM-DD` date, before `start`, or after today in the pipeline's time zone |
| 422 | `confirmation_required` | `full_refresh` on production without `confirm` equal to the pipeline name |
| 422 | `invalid_vars` | Not an object, a key the pipeline does not declare in `inputs`, a value that is not of the declared type (`string`, `int`, `bool`), the reserved name `egret_partition`, or over 16 KB |
| 400 | `kind_not_supported` | The pipeline has a `wait_asset` or a `notify` step: the runner does not run these yet |
| 501 | `not_implemented` | The server has no dbt executor |

- **How it runs.** The steps run one at a time in dependency order, each as the dbt command of its type (`dbt.build` with `select: tag:daily` runs `dbt build --select tag:daily`). `full_refresh` adds `--full-refresh` to build, run, seed and snapshot steps.
- **Overlap.** A run with a partition is stopped only by another queued or running run of the *same* partition (`partition_running`); different partitions can run together and `on_overlap` does not apply to them. `on_overlap: skip` applies to runs without a partition.
- **Variables.** Each dbt step except `source freshness` gets one `--vars` argument: the declared defaults of `inputs`, then the `vars` of the request, then the partition key as `egret_partition` (read it with `var('egret_partition')`). Values are strings, integers or booleans, as the input declares; nothing nested. They are given to dbt as data in one argument, never through a shell, and white space inside a value is escaped so it cannot split the argument.
- **Quote what you use.** A variable is data, but a model that puts `var()` into SQL text is responsible for quoting it (for example replace `'` with `''` inside a string literal, or use `adapter.quote(var('table'))` for a name). Egret does not rewrite your SQL.
- **Audit.** Each run is recorded as `dbt.pipeline.run` with the pipeline, environment, partition and the *names* of the vars, never their values.
- **Who sees the values.** The run's detail (`inputs.vars`) and the `--vars` argument shown in a step's command carry the values only for someone who may run pipelines (`pipeline:manage` and `dbt:job:run`, the Admin role). Everyone else who can read runs sees the same names with `null` values, in the run detail, in the run lists and after a cancel. Values can be secrets, so do not rely on this for anything you would not give to an Admin: dbt itself may print a variable in its own log.

## Partitions, pause and resume

:::note What exists on platform main
The partition grid, pause and resume are real routes (platform #1088, `fe98c121`). There is **no screen** for them yet: use the API. The pause switch is only recorded for now: nothing reads it, because schedules are not built yet (see [Schedules](#schedules)), and Run now and backfills ignore it by design.
:::

**Partition grid.** `GET /projects/{id}/pipelines/{name}/partitions?env=…&from=…&to=…` gives the latest state of each day of a partitioned pipeline in one environment. It needs `dbt:run:read`. `env` (an environment id) is required; `from` and `to` are `YYYY-MM-DD`. `to` is today in the pipeline's time zone and `from` is 13 days before `to` unless you send them; `from` earlier than the pipeline's `start` is moved up to `start`, so days before `start` do not exist (a range wholly before `start` gives an empty list).

```json
{
  "items": [
    {"key": "2026-12-11", "status": "ready", "run_id": "…", "release_id": "…", "finished_at": "…", "duration_s": 41.2, "error_short": null, "backfill_id": null},
    {"key": "2026-12-12", "status": "missing", "run_id": null, "release_id": null, "finished_at": null, "duration_s": null, "error_short": null, "backfill_id": null}
  ],
  "range": {"from": "2026-11-29", "to": "2026-12-12"},
  "pipeline": {"name": "daily_sales", "partition": {"start": "2026-01-01", "timezone": "Asia/Bangkok"}}
}
```

- **`status`** is `ready` (the last run succeeded), `running`, `queued`, `failed` or `missing`. `failed` covers every run that did not succeed: error, cancelled, timed out or swept. `waiting_asset` can be stored but nothing sets it yet. A `missing` day is one nothing has run for; it is generated and not stored.
- **Where it comes from.** A database trigger on the run table keeps one row per partition from the runs themselves, so a run started by Run now or by a backfill shows up at once, and a cancel, a timeout or the sweeper updates it too. An older run that is touched again never replaces what a newer run wrote. Runs without a partition do not appear.
- **`error_short`** is set on a `failed` day: at most 200 characters of the run's error. `duration_s` is the run's start to finish. `backfill_id` is set when a backfill started the run.
- **Errors.** `400` when `env` is missing or `env`, `from` or `to` is malformed; `404` when the environment is not the project's or its release does not have the pipeline; `422 partition_not_supported` for a pipeline without a partition; `422 partition_invalid` when `from` is after `to`; `422 range_too_large` for more than 400 days (400 days is allowed, 401 is not).

**Pause and resume.** `POST /projects/{id}/environments/{env}/pipelines/{name}/pause` and `…/resume` need `pipeline:manage` (the Admin role). The pause body is `{}` or `{"reason": "…"}` (trimmed, cut at 200 characters, kept in the database but not returned); resume takes no body. Both answer `200` with the state of that one pipeline in that environment:

```json
{"paused": true, "paused_by": {"id": "…", "display_name": "Ada"}, "paused_at": "2026-12-12T03:00:00Z"}
```

After a resume the answer is `{"paused": false, "paused_by": null, "paused_at": null}`.

- **Idempotent.** Pausing a paused pipeline changes nothing: who and when stay as they were, and nothing is audited again. Resuming one that is not paused is also a no-op.
- **Audit.** A real change is written as `dbt.pipeline.pause` or `dbt.pipeline.resume`, with the pipeline name and the environment id.
- **One environment.** Pausing in one environment does not touch another. There is no route that reads the state on its own: the answer to pause or resume is the only place it is returned.
- **Errors.** `404` when the environment is not the project's, or the project has never had a pipeline of that name; `409 pipeline_not_deployed` when the project has the file in some release but the environment's pinned release does not.

:::info Screenshot
TODO: no screen shows the partition grid or the pause switch on platform main, so there is no screenshot. Add one when the screens land.
:::

## Schedules

:::warning Not available yet
Platform `e8cfe0c5` has no code that creates the hidden flow, so a `schedule` trigger in a pipeline file does not start anything yet. The rest of this section is the design.
:::

A `schedule` trigger starts the pipeline by itself. For each environment that pins a release with the file, Egret keeps one hidden flow (namespace `egret.dbt.pipeline`, `managed_by = release`) with a Schedule trigger per `schedule` entry and one task that starts the run and waits for it. You never write or see that flow: it is out of flow lists, search and export, and the workflow API answers `409 flow_system_managed` if you try to change it.

- **When it appears.** The flow follows the release the environment pins, so a deploy that adds, changes or removes a schedule changes the flow. Egret checks them against the pins every five minutes, so a deploy takes effect within that time. A file without a `schedule` trigger has no flow.
- **Pause really stops it.** Pausing a pipeline in an environment switches that environment's triggers off. A run that was already about to start when you paused is refused too (the task ends as a skip, "paused"). Resume switches them back on and never catches up on what was missed. Other environments are not touched.
- **What runs.** The same steps and release as Run now. A partitioned pipeline runs today's partition in the pipeline's own time zone. If that partition is already running, or `on_overlap: skip` and the pipeline is already running, the fire is skipped and nothing is recorded.
- **Who it is.** A scheduled run has no user. It shows as triggered by `schedule` and, like the job schedules, is not written to the audit log; pause and resume are.
- **Same name as a job.** If the environment pins a pipeline with the same name as a scheduled job, the pipeline replaces the job's schedule: the job's flow is switched off and a fire already on its way is skipped. The job is not changed and can still be run by hand.

## Assets

:::warning Not available yet
Platform `e8cfe0c5` reads `publish_assets`, the `asset` trigger and the `wait_asset` step from the file, but a run does not publish assets, nothing starts on an `asset` trigger and a run with a `wait_asset` step is refused (`kind_not_supported`). The `waiting_asset` state does not exist yet. Below is the design.
:::

A step can publish assets with `publish_assets`. An asset name is one or more parts joined by dots; each part starts with a lowercase letter and holds only lowercase letters, digits and `_`, and the whole name is at most 128 characters (`sales.daily_revenue`). Anything else is `name_invalid`. When a run succeeds, each asset its steps published is recorded for that environment and partition (an unpartitioned pipeline publishes the asset without a partition). A failed, timed-out or cancelled run publishes nothing.

- **`asset` trigger.** A pipeline with `triggers: [{kind: asset, asset: <name>}]` starts when another run publishes that asset, for the same partition. It needs a partitioned pipeline. The run shows as triggered by `asset` with the asset name, is not written to the audit log, and is skipped if the pipeline is paused, the partition is already running, or the pipeline is the one that published it. Staging never starts production.
- **`wait_asset` step.** `params: {asset, timeout_s, partition}` holds the run until that partition of the asset has been published in the same environment. `partition` is `same` (default) or `previous` (the day before). While it waits, the partition shows `waiting_asset` with the asset name. If the asset is not there when `timeout_s` ends (or the run's own time limit comes first) the step and the run end as `timed_out`; cancelling the run stops the wait.

## Notifications

:::warning Not available yet
A pipeline `notify` step is not run yet: starting a run of a pipeline that has one answers `400 kind_not_supported`. The audit events below are the design; platform `e8cfe0c5` writes `dbt.run.notify` only for a job's notifications.
:::

A `notify` step tells someone by email how the run ended: `params: {channel: email, to, message, when}`.

- **`to`** is the email address of a member of this workspace (any letter case), or that member's user id. An address that belongs to nobody with a role in this workspace is refused when the file is checked: the validate endpoint and the release both report `recipient_not_member` at `params.to`, and a pipeline with that finding cannot run (`pipeline_invalid`). A user of another workspace is never reachable. A domain allowlist for outside addresses is not available yet. The mail goes out through the workspace's SMTP settings, the same ones alerts use.
- **Limits.** At most 5 `notify` steps and 10 distinct recipients per pipeline, and a `message` of at most 2000 characters; over any of them is `limit_exceeded`. A person named by several steps (in any letter case) gets one mail per run, and their other steps show as `success`.
- **When it sends.** A notify step does not wait for its place in the file: it is settled once, when the run ends. `when: failure` (the default) sends if the run ended in `error` or `timed_out`, `when: always` also on `success`. A cancelled run tells nobody. Because a run stops at its first failed step, this is what lets a notify step report a failure.
- **What it shows.** The step is `success` when the mail was sent and `error` when it could not be (no SMTP settings, a recipient who left the workspace after the release, a refused address). A step that did not apply shows as `cancelled`. A failed notification never changes the run's own status.
- **Audit.** Each send is recorded as `dbt.run.notify` and each failure as `dbt.run.notify_failed`, with the pipeline and a fixed reason, `invalid_recipient` (the person is no longer a member), `smtp_unavailable` (no SMTP settings) or `send_failed`. The address and the mail server's own message are never written to the audit log or the server log.
- **Not covered.** The pipeline-level `notify.on_failure` list is stored but does not send yet.
