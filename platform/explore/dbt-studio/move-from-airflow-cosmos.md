---
sidebar_position: 21
---

# Move from Airflow + Cosmos

This guide is for a data engineer moving a dbt project that runs on Airflow with Cosmos onto Egret. You replace each Cosmos DAG with a pipeline file, keep developing and reviewing the dbt project in dbt Studio, and run schedules, backfills and alerts from Egret.

After the move, one Airflow DAG is one Egret pipeline. The project comes from Git, models build as the environment's service account, and each run shows its steps, logs, models and artifacts in Egret. Some Airflow features are not supported; the [concept mapping](#concept-mapping) marks them **Not yet** with the gap and a temporary option. A dbt-only DAG can move as it is. SQL operators and sensors map to Egret steps, and Python operators run only through `script.container`; a DAG with other non-dbt operators, retries, pools or a deadline alert needs the workaround in the table, or stays in Airflow.

There is no automatic Cosmos converter (gap G0). You write the pipeline file by hand from the mapping below and validate it in the editor.

## Concept mapping

Every row has one status: **Available** means the feature is available in Egret, as described in the pages linked under **Where**; **Not yet** names the gap and the temporary option.

The G0 to G16 labels are gap codes for differences from Airflow + Cosmos that Egret tracks; the [Not yet supported](#not-yet-supported) table lists the open gaps.

| Airflow + Cosmos | In Egret | Status | Where / gap and temporary option |
|---|---|---|---|
| `DbtDag`, dbt-only `DbtTaskGroup` | One pipeline file, `pipelines/<name>.yml`, with `dbt.*` steps | Available | [Pipelines](./pipelines#edit-a-pipeline) |
| `DbtTaskGroup` inside a larger DAG with non-dbt operators | `sql.query`, `wait.sql`, `wait.http`, `wait.object`, `script.container`, `http.request` and `wait.time` steps alongside dbt steps in one pipeline | Available | [Step kinds that are not dbt](./pipelines#step-kinds-that-are-not-dbt). These steps need the environment's Workflows engine runtime (`engine_runtime` on); `sql.query` and `wait.sql` also need `query:run`, and `script.container` needs a container runner and `pipeline:script`. |
| Parallel tasks and dynamic task mapping (`.expand()`, `>>` fan-out) | `after` orders steps, but steps run one at a time | Not yet | G10. `after` works for dependencies; parallel layers and mapping do not run in parallel yet. Temporary: split independent work into separate pipelines, or set `--threads` (1 to 16) in a job command; see [Environments and jobs](./environments-and-jobs#jobs). |
| `ProjectConfig` (repo path, branch, subdirectory) | A dbt project binds a Git repository, default branch, optional subdirectory, engine and development catalog | Available | [Create a project](./index.md#create-a-project) |
| `ProfileConfig` connection/profile on Trino | Project engine plus environment target catalog and schema; credentials live in Egret engine/catalog/database secrets; jobs run as the environment's service account | Available | [Create a project](./index.md#create-a-project), [Environments and jobs](./environments-and-jobs#give-the-run-as-account-access-to-data), [Secrets](../../control-plane/secrets) |
| `ProfileConfig` on StarRocks | A project binds a StarRocks connection; CI, preview and data diff run on it. Studio sessions and safe publish stay Trino-only | Available | [Create a project](./index.md#create-a-project), [StarRocks as the dbt engine](./starrocks-engine) |
| `ProfileConfig` on other adapters, and dbt version choice | Projects support Trino (Ranger) and StarRocks connections, and dbt 1.10 only | Not yet | G7 ([#1127](https://github.com/egret-data/platform/issues/1127)). Temporary: keep projects on other adapters in Airflow. |
| `ProfileConfig` `env_var()` secrets | Environment variables are plain, non-secret values; names ending in `_TOKEN`, `_SECRET`, `_PASSWORD` or starting with `DBT_ENV_SECRET_` are refused | Not yet | G16. Use Egret's engine, catalog and database secrets for credentials, and environment variables only for non-secret settings. A pipeline `http.request` step can read a workspace secret with `{{ secret('NAME') }}` in headers or body (not in the URL), on an environment with **Run scheduled pipelines on the Workflows engine** on; see [Pipelines](./pipelines#step-kinds-that-are-not-dbt). |
| `RenderConfig.select` / `exclude`, selectors | `params.select` and `params.exclude` on dbt steps, with the same dbt selector syntax; `dbt.build` or `dbt.run` plus `dbt.test` | Available | [Pipelines](./pipelines#edit-a-pipeline), [Selector preview](./pipelines#selector-preview) |
| `TestBehavior` | Run tests inside `dbt.build`, or as a separate `dbt.test` step with `after` | Available | [Pipelines](./pipelines#edit-a-pipeline) |
| `operator_args.vars` | Pipeline `inputs` (string, int or bool with optional default) passed to Run now, plus the partition key as `egret_partition`; each dbt step gets one `--vars` argument | Available | [Pipelines](./pipelines#running-a-pipeline-now), [Run now and rerun](./pipeline-run-now#run-now) |
| `operator_args.full_refresh` | **Full refresh** is chosen when a run or backfill starts; `full_refresh: true` in the file is refused; production Run now asks you to type the pipeline name | Available | [Run now and rerun](./pipeline-run-now#run-now), [Backfills](./backfills#start-a-backfill) |
| Run-context Jinja variables (`{{ ds }}`, `{{ data_interval_start }}`, `{{ params.x }}`) and templated params | Only declared `inputs`, request `vars` and `egret_partition` are passed to dbt | Not yet | G16. Temporary: declare a pipeline input for each runtime value and read `var('egret_partition')` or `var('input_name')` in models; no data-interval macros or templated step params. |
| DAG `schedule` (cron and time zone) | Pipeline `triggers` with `kind: schedule`, five-field `cron` and IANA `timezone`; up to five triggers; **Pause schedule** / **Resume schedule** | Available | [Pipelines](./pipelines#schedules), [The pipeline page](./pipelines#partitions-pause-and-resume) |
| Timetables, business-day calendars, hourly or monthly partitions | Daily partitions only; no calendar or holiday rules | Not yet | G9. Temporary: use a five-field cron for the schedule and daily partitions; a non-daily partition or business-day calendar needs an external trigger/workaround. |
| Airflow Datasets / Assets from dbt (`outlets`) | `publish_assets` on a step, an `asset` trigger on a partitioned pipeline, and a `wait_asset` step | Available | [Pipelines](./pipelines#assets) |
| Airflow Datasets / Assets from non-dbt tasks or REST, and AND/OR asset conditions | External assets (`ext.`) declared per project and published through the API, a `wait_asset` step with a `condition`, and an `asset` trigger with a `condition` (`&` maps to `all`, Airflow's OR maps to `any`) | Available | G2. [External assets and conditions](./pipelines#external-assets-and-conditions), [Assets](./pipelines#assets) |
| Pools, slots, `priority_weight` | No shared pool limit | Not yet | G6 ([#1132](https://github.com/egret-data/platform/issues/1132)); the pools routes answer `501` and [Concurrency pools](../../workspace-settings/concurrency-pools) says it is not turned on. Temporary: use `on_overlap: skip` per pipeline and **Max parallel** on a backfill; there is no cross-pipeline slot limit. |
| Retries, `retry_delay`, exponential backoff | No automatic step retries | Not yet | G4. Temporary: rerun the run with **Rerun from failed model** (`dbt retry`) or **Rerun from start**; see [Run now and rerun](./pipeline-run-now#rerun). |
| SLA / deadline alerts | No deadline alert; only `node_failed`, `pipeline_failed`, freshness and `build_time_above` alerts | Not yet | G5. Temporary: use a `pipeline_failed` alert and check the run in **Runs**; there is no "must finish by 06:00" alert. |
| Sensors (SQL, S3/file, HTTP, external task) | `wait.sql`, `wait.http` and `wait.object` for SQL, HTTP and object/file sensors; `wait_asset` for an external-task sensor | Available | [`wait.sql` and `wait.http`](./pipelines#waitsql-and-waithttp), [`wait.object`](./pipelines#waitobject). `wait.sql` and `wait.http` need the Workflows engine runtime; `wait.object` needs platform `storage:read` on the run-as service account (see [Storage permissions for `wait.object`](./pipelines#storage-permissions-for-waitobject)). |
| `DbtRunOperationOperator` | A `dbt.run_operation` step; the macro must be listed in `run_operations` of `egret.yml` | Available | [`dbt.run_operation`](./pipelines#dbtrun_operation). Writing the file needs `pipeline:run_operation`. |
| Email callbacks and notifiers | A `notify` step with `channel: email`, `to`, `message` and `when: failure` or `always` | Available | [Pipelines](./pipelines#notifications). The recipient must be a member of the workspace. |
| Slack / webhook callbacks on a pipeline step | A `notify` step on `channel: email`, `channel: slack` or `channel: webhook`, with `to` or `url` and an optional `secret` signing name | Available | [Notifications](./pipelines#notifications). |
| Backfill (`airflow dags backfill`) | Backfill wizard and API: plan, only missing/failed or all days, **Max parallel** up to 8, approval for production ranges over one day, pause, resume, cancel, rerun failed days | Available | [Backfills](./backfills#start-a-backfill), [Backfills API](./backfills-api). Daily partitions only (G9). |
| Grid view and task logs | Workspace **Runs** list, run page with step logs, per-model results, logs and downloadable artifacts; **Rerun from failed model** | Available | [Pipelines](./pipelines#runs), [Runs](./runs#runs-across-the-workspace) |
| Models × runs grid and per-model retry or clear | Results of one run are listed per model, but there is no models × runs grid or single-model clear | Not yet | G11. Temporary: use **View results** and **Rerun from failed model** on the run page. |
| OpenLineage events and artifact export to S3 | No OpenLineage emission and no push to an external bucket; artifacts stay in Egret and can be downloaded | Not yet | G13. Temporary: download `manifest.json`, `run_results.json`, `catalog.json` and `sources.json` from **Artifacts** on the run page; see [Runs](./runs). |
| Iceberg table maintenance | No first-class maintenance job | Not yet | G14. Temporary: run maintenance SQL with a `sql.query` step or a project macro with a `dbt.run_operation` step; see [Step kinds that are not dbt](./pipelines#step-kinds-that-are-not-dbt) and [`dbt.run_operation`](./pipelines#dbtrun_operation). |

## Move a project

### 1. Prepare the dbt repository

1. Keep the dbt models, macros, seeds, tests and `dbt_project.yml` in your Git repository. Egret writes the profile for the environment; remove connection secrets and `profiles.yml` credentials from the repository.
2. Make the project work on Trino with dbt 1.10. Check tags, paths and other selectors used by Cosmos `RenderConfig`; they must resolve against the project's manifest.
3. Decide where the project lives. A project can set a **Subdirectory**, but pipeline files are always read from `pipelines/<name>.yml` at the repository root (up to 200 files, 64 KB each), not from the dbt project subdirectory.
4. Add `pipelines/<name>.yml` on a branch, commit it in dbt Studio, open a change request and merge it through the usual reviews and merge gate. Keep the Airflow DAG files in the repository until the cutover is complete.

### 2. Create secrets, the project and an environment

1. Create the secrets the project needs. An engine, catalog or database credential belongs in **Control Plane → Infrastructure → Secrets**. A private Git repository needs a workspace Git credential: in the project form, use **Add git secret** (token or deploy key), or pick an existing one. A workflow `http.request` step can read a workspace secret by name with `{{ secret('NAME') }}`; the release author, approver and environment run-as account need `workflow:use_secrets`.
2. Open the **Pipelines** app and press **+ Project**. Enter the repository URL, default branch, optional **Subdirectory**, the Trino engine and the development catalog, attach the Git credential if the repository is private, press **Test connection**, then save. See [Create a project](./index.md#create-a-project).
3. Open the project's **Environments** tab and press **+ Environment**. Set the name, type (**staging** or **production**), Git ref, target catalog, target schema, dbt version `1.10`, and non-secret environment variables. The environment's **Run as** service account is created for you; grant it **Read**, **Write**, **Create** and **Build** on the target schema in **Governance → Grants** (or with the **Grant access** link on the environment form). Do not give it **Manage**. See [Environments and jobs](./environments-and-jobs#give-the-run-as-account-access-to-data).
4. Create a release from the commit on the default branch that contains the pipeline file, and deploy it to the environment. A pipeline runs the copy stamped into the release the environment pins, never the branch. See [Releases and deployments](./releases-and-deployments#create-a-release) and [Deploy a release](./releases-and-deployments#deploy-a-release).

### 3. Write the pipeline for one DAG

One Airflow DAG becomes one `pipelines/<name>.yml` file. A dbt step runs the matching dbt command; chain steps with `after`; choose models with `select` and `exclude`; publish results with `publish_assets`; notify by email with a `notify` step. The file below is a full example matching the pipeline schema:

```yaml
name: daily_sales
description: Daily sales pipeline moved from the Airflow DAG daily_sales
partition:
  kind: daily
  timezone: Asia/Ho_Chi_Minh
  start: 2026-01-01
triggers:
  - kind: schedule
    cron: "0 2 * * *"
    timezone: Asia/Ho_Chi_Minh
inputs:
  - name: region
    type: string
    default: all
on_overlap: skip
steps:
  - id: seeds
    type: dbt.seed
    params:
      select: tag:seed
  - id: staging
    type: dbt.build
    after: [seeds]
    params:
      select: tag:staging
  - id: marts
    type: dbt.build
    after: [staging]
    params:
      select: tag:marts
      exclude: tag:legacy
    publish_assets:
      - mart.daily_sales
  - id: freshness
    type: dbt.source_freshness
    after: [marts]
    params:
      select: source:raw_orders
  - id: notify_failed
    type: notify
    after: [freshness]
    params:
      channel: email
      to: data-team@example.com
      when: failure
      message: "The daily_sales pipeline failed. Open the run page in Egret."
```

- The email `notify` recipient must be a member of the workspace; an address that belongs to nobody in the workspace is reported as `recipient_not_member` on `params.to` by validate and the release, and the pipeline cannot run. See [Notifications](./pipelines#notifications).
- The pipeline `name` must match the file name. A partitioned pipeline receives a day at Run now or from its schedule; every dbt step except `source freshness` gets `var('egret_partition')` as the partition key.
- `inputs` are the Airflow runtime parameters: declare their type and optional default, then set them in **Run now**. Read them in models with `var('region')`. Do not put secrets in inputs; values are visible to admins in the run detail and may appear in dbt logs.
- `full_refresh` is not written in the file. Choose **Full refresh** when starting a run or backfill; in production you must type the pipeline name to confirm.
- A pipeline that should start when another finishes publishing an asset, or when a condition over several assets becomes true, needs a daily `partition` and an `asset` trigger (`asset: <name>` or `condition: ...`). A step that must wait for another pipeline's asset (or an external asset) uses a `wait_asset` step with `asset` or `condition`, `timeout_s` and `partition: same` or `previous`; see [Assets](./pipelines#assets) and [External assets and conditions](./pipelines#external-assets-and-conditions).
- `triggers` accepts up to five schedule and asset triggers. A schedule runs today's partition in the pipeline's time zone. **Pause schedule** stops triggers in one environment; **Run now** and backfills ignore the pause.
- Steps that depend on each other still run one at a time. Write dependencies in `after` so the order is right.

#### Assets from systems outside Egret (G2)

An Airflow Dataset that an ingest job or another team's system produces becomes an **external asset**. You declare it once per project, the outside system publishes a partition of it through the API, and pipelines wait for it or start from it like any other asset. The name must start with `ext.` and use lower-case letters, digits, `_` and `.` (for example `ext.sales_raw`). Declare the asset before anything publishes it: a publish to a name that is not declared answers `404 asset_unknown`. See [External assets and conditions](./pipelines#external-assets-and-conditions).

Declare it (needs `dbt:manage`):

```bash
curl -X POST "$EGRET/api/ws/$WS/dbt/projects/$PROJECT/external-assets" \
  -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{"name": "ext.sales_raw", "description": "Daily sales extract from the ingest job"}'
```

Publish a partition from the outside system. It needs `dbt:read` and `dbt:asset:publish`. `ws_admin` and `ws_editor` hold it by default; a service account gets it only by an explicit role grant. The grant is workspace-wide: it covers every environment of every project, production included, so give it to a dedicated service account. Publishing the same partition again is safe: it answers `202` again, keeps one row and moves `published_by` to the latest publisher. It does not start a pipeline a second time (see the rule below).

```bash
curl -X POST "$EGRET/api/ws/$WS/dbt/projects/$PROJECT/environments/$ENV/assets/ext.sales_raw/publish" \
  -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{"partition_key": "2026-12-16"}'
# 202 {"asset": "ext.sales_raw", "partition_key": "2026-12-16", "published_at": "…", "started_runs": []}
```

An Airflow Dataset schedule maps to an Egret `condition` over the same assets. `&` (AND) is `all`; `|` (OR, `DatasetAny`) is `any`; a single Dataset is one leaf. The single-asset `asset: <name>` trigger stays valid as shorthand for a one-leaf condition.

- Airflow `schedule=[Dataset("sales_raw")]` → Egret `asset: ext.sales_raw` or `condition: {asset: ext.sales_raw}`.
- Airflow `schedule=[Dataset("orders") & Dataset("sales_raw")]` → `condition: {all: [{asset: marts.orders}, {asset: ext.sales_raw}]}`.
- Airflow `schedule=[Dataset("a") | Dataset("b")]` → `condition: {any: [{asset: ext.a}, {asset: ext.b}]}`.

Use it in `pipelines/<name>.yml` with a full pipeline file. With `all` this pipeline starts when both assets are published for the day; replace `all` with `any` for `|`:

```yaml
name: daily_sales
partition:
  kind: daily
  timezone: Asia/Ho_Chi_Minh
  start: 2026-01-01
triggers:
  - kind: asset
    condition:
      all:
        - asset: ext.sales_raw        # Airflow Dataset("sales_raw"), published by the ingest job through the API
        - asset: marts.orders         # Airflow Dataset("orders"), published by the upstream Egret pipeline
steps:
  - id: wait_inputs
    type: wait_asset
    params:
      timeout_s: 7200
      condition:
        all:
          - asset: ext.sales_raw
          - asset: marts.orders
  - id: build
    type: dbt.build
    after: [wait_inputs]
    params:
      select: tag:marts
```

Every `asset` trigger — `condition:` and the single `asset: <name>` form alike — starts the pipeline at most once per partition, the first time the condition is true. A partition triggers a given pipeline at most once, even if that run failed: publishing the partition again does not start it again. To run it again after you fix the data, use **Rerun** or a **Backfill** of that partition of the downstream pipeline. The single-asset form `asset: <name>` is shorthand for a condition with one asset and follows the same once-per-partition rule.

Errors the API returns: `403` without the permission, `404` for a project or environment that is not in your workspace or an asset that is not declared (`asset_unknown`), `409 asset_not_external` for a name without the `ext.` prefix (a dbt step publishes those), and `422` for a name that does not match `ext.` plus up to 127 lower-case letters, digits, `_` or `.` (131 characters at most), or a partition key over 200 characters or with a control character. Without a partition key the asset has no partitions. The publish history of an asset (`GET .../environments/{env}/assets/{name}/partitions`) needs `dbt:run:read`. See the [dbt API reference](../../reference/rest-api/dbt).

### 4. Run now and compare the results

1. Open **Pipelines → Operate → Pipelines**, pick the pipeline and the environment, and press **Run now**. Choose the day to run and the inputs; use **Full refresh** only when you mean to rebuild every table. In production, a full refresh asks you to type the pipeline name.
2. Follow the run on its run page: each step has its own log, the **Models** section lists model and test results, and **Artifacts** lets you download `manifest.json`, `run_results.json`, `catalog.json` and `sources.json`. **View results** shows one row per node; **View docs** opens the project docs. If a model fails, use **Rerun from failed model** to run `dbt retry` on the remaining models.
3. Compare the Egret run with the Airflow run: row counts and checksums for the tables the DAG writes, test results, and the published asset. Check **Operate → Health** for failures, freshness and slow models, and **Operate → Assets & catalog** for the release's model status.
4. Test one backfill range with **Backfill**: preview the plan, start it, and check skipped and blocked days. In production a backfill covering more than one day waits for approval from someone else; see [Backfills](./backfills#start-a-backfill).

Run the Airflow DAG and the Egret pipeline side by side for as many days as your team needs before switching off Airflow.

### 5. Turn off the Airflow DAG

Pause the Airflow DAG schedule first and leave the DAG and its files in place for the rollback window. When the Egret pipeline has the same results for the agreed number of days, disable or delete the Airflow DAG schedule and remove its deployment if no other DAG uses it. To roll back, pause the Egret pipeline schedule and re-enable the Airflow DAG; the Egret pipeline and Airflow DAG should not both build the same tables at the same time.

## Checklist before turning off Airflow

- [ ] Every Airflow DAG has an equivalent `pipelines/<name>.yml` merged, released and deployed to its environment.
- [ ] Every schedule's cron expression, time zone and partition start date are checked, including daylight-saving changes.
- [ ] Every `select` / `exclude` matches the intended models; the selector count in the pipeline editor agrees with Cosmos, and dbt tests run.
- [ ] Every Cosmos runtime parameter is a typed pipeline `input` with a default, and models use `egret_partition` where they used a run date. Any remaining `{{ ds }}` or `env_var()` secret dependency is listed as a G16 blocker.
- [ ] The engine and dbt version are supported (Trino, dbt 1.10), credentials are stored in Egret secrets, and environment variables hold no secrets.
- [ ] The environment's run-as service account has Read, Write, Create and Build on its target schema (plus Read on source schemas), and the first run built the target schema.
- [ ] Every asset producer publishes through `publish_assets` or the external publish API (`ext.` assets declared in the project); every consumer uses an `asset` trigger or `wait_asset`, with `condition: all` / `any` where the DAG combined Datasets with `&` / `|`.
- [ ] At least one production backfill range was previewed and run, and the approval flow is understood.
- [ ] Failure alerts are in place: a `pipeline_failed` dbt alert (email, Slack or webhook) and/or a `notify` step on email, Slack or webhook, with workspace SMTP configured and `notify` recipients who are workspace members.
- [ ] Gaps that affect this project (G4, G5, G6, G9, G10, G11, G13, G14, G16) are accepted with a written manual procedure, or those parts stay in Airflow.
- [ ] Side-by-side runs match on row counts, checksums and test results for the agreed number of days; **Health** shows no failing pipeline or failed partition.
- [ ] The Airflow DAG is paused and kept for rollback; no other DAG, sensor or report still calls it; credentials that only Airflow used are rotated or removed.

## Not yet supported

These parts of Airflow + Cosmos are not supported in Egret. The mapping table above gives the temporary option for each.

| Gap | What is not supported | What to do now |
|---|---|---|
| G0 | Automatic Cosmos DAG conversion | Write pipelines by hand with this guide |
| G4 | Automatic step retries | Rerun manually, or **Rerun from failed model** |
| G5 | Deadline (SLA) alerts | Use a `pipeline_failed` alert and check runs |
| G6 | Pools and shared concurrency slots | `on_overlap: skip` per pipeline and backfill **Max parallel** |
| G7 | Other adapters, dbt version choice (StarRocks is available for CI, preview and data diff) | Stay on Trino with dbt 1.10 for other adapters |
| G9 | Calendars, timetables, hourly or monthly partitions | Daily partitions and cron only |
| G10 | Parallel steps and dynamic task mapping | Split into separate pipelines, or set `--threads` in a job command |
| G11 | Models × runs grid and single-model clear | Use **View results** and **Rerun from failed model** |
| G13 | OpenLineage events and artifact export to an external bucket | Download artifacts from the run page |
| G14 | Iceberg table maintenance as a feature | Run maintenance SQL with a `sql.query` step or a macro with a `dbt.run_operation` step |
| G16 | Run-context Jinja variables, templated params and secret environment variables | Use typed pipeline inputs, `egret_partition`, and Egret engine/catalog/database secrets |

## Further reading

- [Pipelines](./pipelines)
- [Run now and rerun](./pipeline-run-now)
- [Backfills](./backfills)
- [Runs](./runs)
- [dbt alerts](./alerts)
- [Environments and jobs](./environments-and-jobs)
- [Releases and deployments](./releases-and-deployments)
- [Concurrency pools](../../workspace-settings/concurrency-pools)
- [Secrets](../../control-plane/secrets)

Written from the platform code and tests, not checked against a running stack.
