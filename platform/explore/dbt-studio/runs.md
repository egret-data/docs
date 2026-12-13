---
sidebar_position: 6
---

# Runs

A **run** is one execution of a job: its steps, their logs and the files it produced. The **Runs** tab lists the runs of a project; a run has its own page with the log of each step.

:::warning Draft: depends on the server side
The tab needs the run routes from platform PR #1021, and it sits next to the **Jobs** tab from PR #1019. Merge this page after both. The screenshots come from the Playwright mock with sample data, not from a live stack, so they are placeholders until the live check.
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
- **Status.** **Queued**, **Running**, **Failed**, **Succeeded**, **Cancelled** and **Timed out**. There is no *waiting* status: a run that waits for a pool or an asset is **Queued**, and asking the server for `status=waiting` is `400`. A CI run is shown with the status of its check (passed is **Succeeded**, failed or errored is **Failed**, superseded is **Cancelled**).
- **Progress of a running run.** A running row shows a line under its name, for example `build_marts, 4 of 14 models`: the step it is in and how many models have finished. The server counts finished models from the log of the step, and it does not know the total before the step has said it, so a run can show `dbt run, 3 models` with no "of N". The line is shown only while the run is **Running**.
- **Model.** The **Model** box shows the runs that built a model with that name (a full `unique_id` works too, its last part is used). It finds a run that built the model, not only one that failed on it. Press Enter or leave the box to apply it; **Clear filters** empties it.
- **Why a queued run waits.** The server does not say whether a queued run waits for a pool or an asset, so a waiting run is simply **Queued** and has no reason under its name. `status=waiting` is refused with `400`.
![Runs filtered by a model](/img/platform/dbt-studio/workspace-runs-model.png)

- **CI.** CI runs are left out unless you switch on **Include CI**, which needs `dbt:cr:read`. While it is off, the page counts the CI runs the other filters would show (**1 hidden**). Without `dbt:cr:read` the switch is not shown. If a link asks for CI anyway (`?ci=1`), the server reports the CI source as `forbidden` and returns no CI row, and the page says **CI runs are not shown: you need the dbt:cr:read permission to see them.** The rest of the list is not refused.
- **An empty page that is not the end.** The server looks at a limited stretch of history for each request, so a page can come back with no run while there is more to search. Then the table is replaced by "No run matched in the part the server has searched so far…" with **Load more** to keep searching. **No run matches these filters** is shown only when the page is empty and the server has nothing left to search.
- **A source that fails.** The list is read from four sources (pipelines, jobs, backfills, CI) on their own. If one cannot be read the page still answers, shows the rows of the others and says, for example, **Backfill runs could not be loaded. The rows below are the rest.** with **Retry**; it never fails as a whole for one source.
- **Access lists.** Reading is not narrowed by an environment's access list, as for the backfill list; the access list only limits who can request or approve.

## Start a run

On the **Jobs** tab press the play button on a row (**Run now**). It needs `dbt:job:run`; `dbt:job:manage` alone does not show it. The run starts with the job's own steps and git ref. If the job is set to skip overlapping runs and one is still going, the new run is not started and the message says so.

## A run's page

![A failed run with its log and artifact, dark](/img/platform/dbt-studio/run-dark.png)

The page shows the status, the trigger, when it was queued, the duration and the commit. Under **Steps** each dbt command has its own status. A failed step is open by default; otherwise the last step is. Open a step to read its log: it streams while the step runs and shows the whole log once it has finished. If the connection drops, the log resumes after the last line it received. A step keeps at most 10,000 lines and 10 MiB of log. When a step passes either limit, its log ends with an italic line starting `log truncated:` and the rest of that step's output is dropped.

An error reported by the server for the run is shown above the steps.

### Cancel a run

**Cancel run** is shown while a run is queued or running, and only with `dbt:job:run`. If the run finished in the meantime, the server's message is shown.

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

**Project docs** on the Runs tab opens the same viewer for the newest successful run that has a `catalog.json`; before there is one it says **No docs yet**.

The viewer is built from the two JSON files and shows every value as plain text, so a description cannot run markup or script. When the run also stored dbt's own `index.html` site (a job with **Generate docs after the run**), a **dbt docs site** button switches to it. It opens in a frame that may run scripts but has no access to Egret: the frame has no same-origin rights, and the server sends the file with a Content-Security-Policy that blocks every request it would make. A run without `index.html` has no such button.

![The dbt docs site of a run, in its sandboxed frame](/img/platform/dbt-studio/docs-site-frame-light.png)
