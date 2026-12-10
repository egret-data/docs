---
sidebar_position: 16
---

# Pipelines (preview)

A pipeline is a file, `pipelines/<name>.yml`, in the dbt repository. It lists steps (dbt commands, a wait for another pipeline's asset, a notification), when to start, and an optional daily partition. The copy that runs is the one stamped into the release an environment pins, never the branch.

:::warning Preview: API contract only
Platform PR "P4.4 pipelines API contract" declares the endpoints and the permissions below. Every pipeline endpoint answers `501 not_implemented` after its permission check, and only the **Runs** list, the run page, the editor, the pipeline page, Run now and backfills have a screen so far (shown on a mock, since the endpoint is still a stub). This page grows as the screens and the engine land. Nothing here is verified against a running pipeline.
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
- **Filters.** Model, pipeline, project, environment (when one project is in view), status, who started it and period. They are kept in the address, so you can share the link. **Clear filters** resets them.
- **CI runs** are hidden by default. Switch on **Include CI** to see them; the switch shows how many are hidden. It appears only if you have `dbt:cr:read`. A CI row opens its change request.
- **If one source fails,** the rows of the others stay, and a message says which source could not be loaded, with a **Retry** button.

On a narrow screen the environment, release and trigger move under the run name.

![Runs list on a narrow screen, with a backfill and CI runs open](/img/platform/dbt-studio/runs-list-narrow.png)

## A pipeline run

Click a pipeline run in **Runs** to open it. A job run opens the same page without the pipeline parts. **Back to runs** returns to the list with the filters you had, and **Runs** stays lit in the sidebar.

![A failed pipeline run, light](/img/platform/dbt-studio/run-detail-failed-light.png)
![A failed pipeline run, dark](/img/platform/dbt-studio/run-detail-failed-dark.png)

- **A failed run opens on the error.** The banner names the model or test that failed, the first line of the dbt error, the step, the file and line, and when. If the pipeline has failed since an earlier release, it says since which one.
- **Rerun from failed model** continues the run and keeps the models that already finished. **Rerun from start** runs it all again. Both need `pipeline:manage` and `dbt:job:run`. Without them the buttons stay on the page but are off, and the page says which permission is missing. They are also off, with the reason, when the environment has moved to another release, when the results were deleted, or when the run is still going. If the server refuses to continue from the failed model when you click, the page says so and **Rerun from start** is the one left. A rerun opens as a new run that links back to this one, and shows in **Runs** when you go back.
- **A queued run is not an error.** It says what it waits for, a pool (with its place in the queue) or an asset, and starts by itself.
- **Steps** show each step of the pipeline and its log. The failed step opens first; a queued run opens none.
- **Models** lists the models, seeds and tests of the run, failures first, with their time and row count. Before the run starts it says "Models appear when the run starts."
- **Inputs** show the partition, whether it was a full refresh, the variables and the account the run ran as.

![Model results, inputs and artifacts of a run](/img/platform/dbt-studio/run-detail-models-light.png)

On a narrow screen the sidebar shrinks to icons and the page uses the full width.

![A run waiting for a pool, on a narrow screen](/img/platform/dbt-studio/run-detail-waiting-narrow.png)

## Edit a pipeline

Open a pipeline from its run: on the run page click **Open pipeline**. The address is `/dbt/<project>/pipelines/<name>/edit`. The tab and the step you are on are in the address, so a reload or a shared link opens the same place. You need `dbt:read` to look at it and `dbt:develop` to change it. Without `dbt:develop` the editor is read-only and says so.

![The pipeline editor, Design tab](/img/platform/dbt-studio/editor-design-light.png)

- **Design** lists the steps in order. Steps that do not wait for each other sit in one row, and the rows follow the order the pipeline runs (a step with nothing ticked in **Runs after** is in the first row). For now steps still run one at a time, also those in one row. Pick a step to change it on the right: its name, its command, and the fields that command needs. A dbt step has **Select** and **Exclude**, and says how many models the selector matches ("Matches 4 models"). A wait step has the **Asset** and how many minutes to wait (from 1 to 2880, which is 48 hours). An empty **Asset** is a problem: "Choose the asset to wait for." A notify step has the **Channel**. **Runs after** ticks the steps this one waits for. **Add step** adds one (up to 30; at 30 the page says so), **Remove step** deletes it. If you change a step to a command that cannot keep what you filled in, the page asks first. Switching between dbt commands keeps **Select** and **Exclude**.
- **Triggers and partition** shows the schedule, the asset trigger, the partition and the pool. Change them in **Code** for now.
- **Code** shows the YAML. Edit it and go back to Design: the form reads your change. If the YAML has a syntax error you stay in Code and the page says so. If the server cannot read it for another reason, the page says that instead and you also stay in Code. Going from Design to Code works the same way: if the form cannot be turned into code, you stay in Design and are told.
- **Full refresh** cannot be set in the file. Choose it when you run the pipeline.

The badge next to the name checks the pipeline after every change: **Valid**, or **1 problem**. If the check itself fails (the server is down, does not have it yet, or refuses you), the badge says **Could not check**, the page tells you why and has **Try again**; the pipeline is not shown as valid. The list under the editor names each problem and where it is, a step or a line; click one to jump there. A problem under a step is also shown in its form. While there is a problem, or the check did not run, **Copy YAML** is off and the page says why. If the form cannot be turned into YAML, nothing is copied and you are told.

![A problem under a step and in the list](/img/platform/dbt-studio/editor-problem-light.png)

If the file has comments, the form would drop them, so Design is locked and the page says "Change it in Code".

![The Code tab](/img/platform/dbt-studio/editor-code-light.png)

On a narrow screen the step form moves under the step list.

![The editor on a narrow screen](/img/platform/dbt-studio/editor-design-narrow.png)

Your edits are only on this page. Closing or reloading the tab asks you first; leaving through a link in Egret does not, so copy the YAML before you go. The editor does not save yet. Copy the YAML into `pipelines/<name>.yml` in Studio and open a change request as usual.

:::note
The pipeline routes (open, check, convert, selector count) are not on the server yet: they answer 501. Until they are, the editor says "Pipelines are not available on this server yet." Everything above is shown on a mock of the API and has not been tried against the real server.
:::

## Open a pipeline, run it now, backfill it

Open **Explore → dbt Studio → Pipelines** and pick a pipeline. The page shows the environment you are looking at (the **Environment** menu), the release it runs, the last 30 days as a grid, its triggers, the concurrency pool it uses and the latest runs.

![Pipeline page, light](/img/platform/dbt-studio/pipeline-detail-light.png)
![Pipeline page on a narrow screen](/img/platform/dbt-studio/pipeline-detail-narrow.png)

Each day is one cell: ready, missing, failed, running, or waiting for an asset. Pick a cell to see its run or to start a backfill from that day. **Pause schedule** and **Resume schedule** stop and restart the schedule only; runs already started carry on.

### Run now

**Run now** starts one run. For a partitioned pipeline, choose the day (it starts on the latest missing or failed one). **Full refresh** rebuilds from scratch; in a production environment you must type the pipeline name to confirm. When the run starts you land on its run page. If the pipeline is already running, the message links to that run.

![Run now](/img/platform/dbt-studio/run-now-light.png)

### Backfill

**Backfill** opens a three-step dialog; nothing starts until the last step.

1. **Range**: first and last day (at most 366 days), which days to build (all, only missing, only failed), an optional selector override, how many run at once, and **Full refresh**.
2. **Dry run**: how many partitions would build, skip or be blocked, with an estimate. The plan has no side effects and is valid for a short time; if the data changed or the plan expired, go back to the preview.
3. **Confirm**: a summary and any warnings. In production, type the pipeline name. A production backfill of two or more partitions asks for approval first (**Request backfill**).

![Backfill range](/img/platform/dbt-studio/backfill-range-light.png)
![Backfill dry run](/img/platform/dbt-studio/backfill-dry-run-light.png)
![Backfill confirm](/img/platform/dbt-studio/backfill-confirm-light.png)

The backfill page shows progress and one cell per day, and refreshes every 3 seconds while it is active. You can **Pause**, **Resume**, **Cancel remaining** (running days finish), **Rerun all failed** or rerun one day.

![Backfill page, light](/img/platform/dbt-studio/backfill-detail-light.png)
![Backfill page, dark](/img/platform/dbt-studio/backfill-detail-dark.png)

Buttons you may not use stay visible but disabled; hover for the permission needed (`pipeline:manage`, `pipeline:backfill`, `dbt:job:run`).

## The Pipelines list

**Pipelines** in the DBT section of the sidebar lists every pipeline of every project you can see, for one environment at a time (**Production** or **Staging**; with more than one project, also a **Project** filter). Each row shows its status (OK, Failing, Running, Paused, Not deployed, Invalid file), its triggers, the last run, the last 14 days as small cells, and its pool. A project that cannot list shows its own error line and the others still list.

![Pipelines list](/img/platform/dbt-studio/pipelines-list-light.png)
![Pipelines list, dark](/img/platform/dbt-studio/pipelines-list-dark.png)

Each row has three actions:

- **Run** opens the pipeline's page with the Run now form ready. The page holds the inputs and the day to pick.
- **Backfill** opens the pipeline's page with the backfill dialog open. A pipeline without a partition cannot backfill; the button says so.
- **Pause schedule** (or **Resume schedule**) acts in place and only shows for a pipeline with a schedule.

Locked buttons stay visible; hover for the permission (`pipeline:manage`, `dbt:job:run`, `pipeline:backfill`). A pipeline not yet deployed to the environment is locked too.

## DBT Home health cards

DBT **Home** starts with three cards: **Pipelines failing** (the last run in production failed), **Partitions missing** and **Backfills running**. Each opens the matching list. If the pipelines endpoint is not available, a card says *Not available* and the rest of Home still loads.

![Home health cards](/img/platform/dbt-studio/home-cards-light.png)

Pools that limit how many runs go at once are managed in [Concurrency pools](../../workspace-settings/concurrency-pools).

## Limits and known issues

- The preview supports daily partitions only.
- The editor does not save or open a change request yet; copy the YAML into Studio.
- Steps that do not depend on each other run one at a time for now.
- The Pipelines list, Home cards and pools are shown on a mock while the pipelines endpoints are stubs.
- Backfill of a production environment from two partitions up waits for approval, as a deployment does.

## Further reading

- [Runs](./runs)
- [Releases and deployments](./releases-and-deployments)
- [Permissions reference](../../reference/permissions)
