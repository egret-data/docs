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

The tab is shown with `dbt:run:read`. Each row has the run's id, **Status** (**Queued**, **Running**, **Success**, **Error**, **Cancelled** or **Timed out**), the job, the environment, what started it (**Manual**, **Schedule** or **API**), when it was queued, how long it took and the git commit it ran. Press the run's id to open it.

Filter by **Job**, **Environment** and **Status**; the server applies the filters. The **Job** filter needs `dbt:job:read` and the **Environment** filter needs `dbt:environment:read`; without that permission the filter is not shown. **Load more** fetches the next page. While a run is queued or running, the list refreshes every 2 seconds.

## Start a run

On the **Jobs** tab press the play button on a row (**Run now**). It needs `dbt:job:run`; `dbt:job:manage` alone does not show it. The run starts with the job's own steps and git ref. If the job is set to skip overlapping runs and one is still going, the new run is not started and the message says so.

## A run's page

![A failed run with its log and artifact, dark](/img/platform/dbt-studio/run-dark.png)

The page shows the status, the trigger, when it was queued, the duration and the commit. Under **Steps** each dbt command has its own status. A failed step is open by default; otherwise the last step is. Open a step to read its log: it streams while the step runs and shows the whole log once it has finished. If the connection drops, the log resumes after the last line it received. A step keeps at most 10,000 lines and 10 MiB of log. When a step passes either limit, its log ends with an italic line starting `log truncated:` and the rest of that step's output is dropped.

An error reported by the server for the run is shown above the steps.

### Cancel a run

**Cancel run** is shown while a run is queued or running, and only with `dbt:job:run`. If the run finished in the meantime, the server's message is shown.

### Artifacts

Files the run produced (for example `run_results.json` or `manifest.json`) are listed under **Artifacts** with their size. **Download** saves the file.
