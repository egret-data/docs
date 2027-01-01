---
sidebar_position: 6
---

# Runs

A **run** is one execution of a job: its steps, their logs and the files it produced. The **Runs** tab lists the runs of a project; a run has its own page with the log of each step.

:::note
The screenshots come from the Playwright mock with sample data, not from a live stack, so they are placeholders until the live check.
:::

## The Runs tab

![The Runs tab, light](/img/platform/dbt-studio/runs-light.png)
![The Runs tab, dark](/img/platform/dbt-studio/runs-dark.png)

The tab is shown with `dbt:run:read`. Each row has the run's id, **Status** (**Queued**, **Running**, **Success**, **Error**, **Cancelled** or **Timed out**), the job, the environment, what started it (**Manual**, **Schedule** or **API**), when it was queued, how long it took and the git commit it ran. Press a row (or the run's id) to open the run. **Started by** says who started it: **Manual · you**, **Manual** with the first 8 characters of another user's id, **Schedule** or **API**.

![Run history of a job, light](/img/platform/dbt-studio/run-history-light.png)
![Run history of a job, dark](/img/platform/dbt-studio/run-history-dark.png)

### Run history of a job

On the **Jobs** tab, **Run history of …** on a job's row opens this tab already filtered to that job (`?tab=runs&job=<id>`); change the **Job** filter to widen it. It needs `dbt:run:read`.

Filter by **Job**, **Environment** and **Status**; the server applies the filters. The **Job** filter needs `dbt:job:read` and the **Environment** filter needs `dbt:environment:read`; without that permission the filter is not shown. **Load more** fetches the next page. While a run is queued or running, the list refreshes every 2 seconds.

## Runs across the workspace

:::warning Preview: part of the screenshots is a mock
`GET /api/ws/{workspace}/dbt/runs` is real on the server (platform #1128). The screenshots come from the Playwright mock with sample data that follows the same contract, not from a live stack.
:::

**Runs** in the sidebar lists the runs of every project of the workspace in one table, newest first: pipeline runs, job runs and backfills, and, if you ask for them, CI runs. It needs `dbt:run:read`.

![Runs across the workspace, light](/img/platform/dbt-studio/workspace-runs-light.png)
![Runs across the workspace, dark](/img/platform/dbt-studio/workspace-runs-dark.png)

Each row has the **Status**, the run (a failed run shows the first failing model and a short error under its name), **Env**, **Partition**, **Release**, **Triggered by** (who started it: **Manual · name**, **Schedule**, **API**, **Webhook**, **Backfill**, or **Asset sales.daily_revenue** with the name of the asset that published, when an asset started it), when it started and how long it took. A backfill is one row with its day range and `4 of 7 partitions · 1 failed`; open it to see its partitions.

![A backfill opened, light](/img/platform/dbt-studio/workspace-runs-backfill-light.png)
![A backfill opened, dark](/img/platform/dbt-studio/workspace-runs-backfill-dark.png)

- **Filters.** **Pipeline**, **Project**, **Environment** (once a project is chosen), **Status**, **Triggered by** (**Manual**, **Schedule**, **Asset**, **Backfill**, **API**, **Webhook**) and **Period** (the last 24 hours by default, 7 days, 30 days or all time). The filters are in the page address, so a link keeps them. **Load more** fetches the next page; while a run is queued or running the list refreshes every 15 seconds.
- **Status.** **Queued**, **Waiting**, **Running**, **Failed**, **Succeeded**, **Cancelled** and **Timed out**. **Waiting** is a run held back by a [concurrency pool](../../workspace-settings/concurrency-pools) or by an asset it needs; **Queued** is a run that has not started and is not held. Choosing **Waiting** in the filter asks the server for `status=waiting`. A CI run is shown with the status of its check (passed is **Succeeded**, failed or errored is **Failed**, superseded is **Cancelled**). A rejected backfill is shown as **Rejected** (not **Failed**: it never ran) with `Rejected: <reason>` under its name, or "Rejected before any day ran" when there is no reason; the row's API `status` is still `error`, and `raw_status` is `rejected` (for a backfill it is the backfill's own status: `awaiting_approval`, `active`, `cancelled` or `rejected`), which is how a screen tells it from a backfill whose days failed.
- **Progress of a running run.** A running row shows a line under its name, for example `build_marts, 4 of 14 models`: the step it is in and how many models have finished. The server counts finished models from the log of the step, and it does not know the total before the step has said it, so a run can show `dbt run, 3 models` with no "of N". The line is shown only while the run is **Running**.
- **Model.** The **Model** box shows the runs that built a model with that exact name (`fct_revenue`, not a `unique_id`). It finds a run that built the model, not only one that failed on it; for a backfill, a model built by any of its partition runs counts. CI runs are left out while a model is set. Press Enter or leave the box to apply it; **Clear filters** empties it.
- **Why a run waits.** A **Waiting** row says why under its name, for example `Waiting for pool lake_write, position 2 · waiting 12m`, or `Waiting for asset raw_sales (Dec 9) · waiting 8m`, and the run page shows the same note. The time is how long the run has waited so far.

![Runs filtered to Waiting, light theme](/img/platform/dbt-studio/runs-waiting-light.png)
![Runs filtered to Waiting, dark theme](/img/platform/dbt-studio/runs-waiting-dark.png)

![The workspace Runs list with a rejected backfill labelled Rejected, from the mock server](/img/platform/dbt-studio/runs-rejected-light.png)


![Runs filtered by a model](/img/platform/dbt-studio/workspace-runs-model.png)

- **CI.** CI runs are left out unless you switch on **Include CI**, which needs `dbt:cr:read`. While it is off, the page counts the CI runs the other filters would show (**1 hidden**). Without `dbt:cr:read` the switch is not shown. If a link asks for CI anyway (`?ci=1`), the server reports the CI source as `forbidden` and returns no CI row, and the page says **CI runs are not shown: you need the dbt:cr:read permission to see them.** The rest of the list is not refused.
- **Paging.** A page holds up to 25 runs (the server allows 1 to 100). **Load more** asks for the next page with the cursor the server returned; there is no next page when the server returns no cursor, and a page is never empty while more runs remain.
- **Sources.** The answer lists its sources (pipelines, jobs, backfills, and CI when it is asked for or left out) with a status. A source marked `forbidden` is CI without `dbt:cr:read`. A database error fails the whole request; the page does not show a partial list.
- **Access lists.** Reading is not narrowed by an environment's access list, as for the backfill list; the access list only limits who can request or approve.

## Start a run

On the **Jobs** tab press the play button on a row (**Run now**). It needs `dbt:job:run`; `dbt:job:manage` alone does not show it. The run starts with the job's own steps and git ref. If the job is set to skip overlapping runs and one is still going, the new run is not started and the message says so.

## A run's page

![A failed run with its log and artifact, dark](/img/platform/dbt-studio/run-dark.png)

The page shows the status, the trigger, when it was queued, the duration and the commit. Under **Steps** each dbt command has its own status. A failed step is open by default; otherwise the last step is. Open a step to read its log: it streams while the step runs and shows the whole log once it has finished. If the connection drops, the log resumes after the last line it received. A step keeps at most 10,000 lines and 10 MiB of log. When a step passes either limit, its log ends with an italic line starting `log truncated:` and the rest of that step's output is dropped.

An error reported by the server for the run is shown above the steps.

### Cancel a run

**Cancel run** is shown while a run is queued or running, and only with `dbt:job:run`. If the run finished in the meantime, the server's message is shown.

Cancelling a running run, or a run reaching its time limit, also cancels its query in the warehouse. Egret interrupts dbt, waits for it for up to 10 seconds, then stops it.

| Warehouse | What happens to the running query |
|---|---|
| Trino | dbt cancels its open queries: Trino shows them as failed with `USER_CANCELED`. |
| StarRocks | dbt sends no cancel to StarRocks, so Egret stops dbt after 1 second. StarRocks ends the query when the connection closes. |

- **The run shows Cancelled straight away**, while the query can still run for a few seconds. A statement that finishes in that time stays committed, and the run still says Cancelled.
- **Work that finished stays.** Models built before the cancel are not undone.
- **A StarRocks table can be missing until the next successful run.** By default dbt drops a table model on StarRocks before it builds it again, so a cancel or a time limit during the build leaves the table missing. With `on_table_exists: swap` on the model the old table stays.
- **Temporary objects can stay.** On Trino, a cancelled incremental model can leave its `<model>__dbt_tmp` view behind; the next run of that model succeeded with it in place. Incremental models on StarRocks were not checked for leftovers.
- **StarRocks behind a proxy or load balancer.** The query ends only when StarRocks sees the connection close. A proxy that keeps its own connection to StarRocks open can leave the query running until StarRocks' `query_timeout`. To check, run `SHOW FULL PROCESSLIST` as an administrator.

### Artifacts

Files the run produced (`manifest.json`, `run_results.json`, `catalog.json`, `sources.json` and, when the job generates docs, `index.html`) are listed under **Artifacts** with their size. **Download** saves the file.

### Docs and results viewers

On a run that kept the files, the **Artifacts** header has two links:

- **View results** (needs `run_results.json`) opens a table with one row per node: the node, its **Status** (failures first), the time it took, the rows affected and dbt's message. The total time is shown above it.

  ![run_results of a run, light](/img/platform/dbt-studio/run-results-light.png)
  ![run_results of a run, dark](/img/platform/dbt-studio/run-results-dark.png)

- **View docs** (needs `manifest.json` and `catalog.json`) opens a browser of the project: models, seeds, snapshots and sources, each with its description, tags, dependencies and columns (the column types come from `catalog.json`).

  ![The docs of a run, light](/img/platform/dbt-studio/run-docs-light.png)
  ![The docs of a run, dark](/img/platform/dbt-studio/run-docs-dark.png)

**Project docs** on the Runs tab opens the same viewer for the newest successful run that has a `catalog.json`; before there is one it says **No docs yet**. Both viewers need `dbt:run:read`: without it the page shows the shared **403 — Forbidden** panel naming the permission, not a missing-artifact message.

The viewer is built from the two JSON files and shows every value as plain text, so a description cannot run markup or script. When the run also stored dbt's own `index.html` site (a job with **Generate docs after the run**), a **dbt docs site** button switches to it. It opens in a frame that may run scripts but has no access to Egret: the frame has no same-origin rights, and the server sends the file with a Content-Security-Policy that blocks every request it would make. A run without `index.html` has no such button.

![The dbt docs site of a run, in its sandboxed frame](/img/platform/dbt-studio/docs-site-frame-light.png)
