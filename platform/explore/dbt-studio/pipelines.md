---
sidebar_position: 16
---

# Pipelines (preview)

A pipeline is a file, `pipelines/<name>.yml`, in the dbt repository. It lists steps (dbt commands including a run-operation macro, a wait for another pipeline's asset, a notification), when to start, and an optional daily partition. The copy that runs is the one stamped into the release an environment pins, never the branch.

:::warning Preview
The read side is real: list, open, validate, convert and step types. Run now, rerun, partitions and backfills are described in [Run now and rerun](./pipeline-run-now) and [Backfills](./backfills). On a server where `dbt.job_executor = none` they answer `503 dbt_not_configured` after their permission check, and the screens say that dbt is not switched on. Schedules, assets (`publish_assets`, the `asset` trigger, `wait_asset`), pause and resume, and `notify` steps (email, Slack and webhook) are real. The workspace **Runs** list is a real route. The editor's selector count (`selector-preview`) answers `409 manifest_unavailable` when the project has no manifest to count against. Concurrency pools are described in [Concurrency pools](../../workspace-settings/concurrency-pools). The Runs list screenshots below are shot on a mock that follows the real contract. The partition grid (days that are Missing, Failed or Done) reads from a real route and is described under [Start a backfill](./backfills#start-a-backfill); a pipeline's own list of runs has no page of its own yet. Written from the platform code and tests, not checked against a running stack.
:::

## Permissions

| Permission | What it allows | Default roles |
|---|---|---|
| `dbt:read` | Read pipelines and pools. Every dbt permission below also needs it | `ws_admin`, `ws_editor` |
| `dbt:run:read` | Read the workspace **Runs** list, a pipeline's partitions, backfills and run results (each also needs `dbt:read`). CI runs inside the list also need `dbt:cr:read`; without it they are left out, not refused | `ws_admin`, `ws_editor` |
| `dbt:develop` | Validate a pipeline file and convert it between the form and YAML. With `workflow:read` also: the [report of your workflows](#move-your-workflows-to-pipelines) and exporting one as a draft | `ws_admin`, `ws_editor` |
| `pipeline:manage` | Run now, rerun, pause and resume a pipeline. Run now and rerun also need `dbt:job:run` | `ws_admin` |
| `pipeline:backfill` | Plan a backfill, start it, pause, resume, cancel and rerun its failed partitions. Approving or rejecting a backfill does not need it: it needs `dbt:deploy` and a place in the environment's access list (**can approve**), as for a deployment | `ws_admin` |
| `pipeline:script` | Write or release a pipeline file that has a `script.container` step. Without it the file is refused with `script_disabled` when it is checked and when it is released | `ws_admin` |
| `pipeline:run_operation` | Write, validate and release pipelines with `dbt.run_operation` steps. It is needed only to create or edit such a file; running one saved by someone else does not need it | `ws_admin` |
| `dbt:asset:publish` | Publish a partition of an external asset through the API (also needs `dbt:read`). Workspace-wide: it covers every environment of every project, production included. A service account gets it only by explicit grant | `ws_admin`, `ws_editor` |
| `dbt:manage` | Create, change and delete dbt projects, declare and delete external assets, and attach a git credential or a git host connection to a project. It also creates, changes and deletes concurrency pools. | `ws_admin` |

`pipeline:manage`, `pipeline:backfill`, `pipeline:script` and `pipeline:run_operation` are granted to `ws_admin` only. `dbt:asset:publish` is held by `ws_admin` and `ws_editor` by default; a service account gets it only by an explicit role grant, and the grant is workspace-wide (every environment of every project, production included). To let another role use them, add them to a custom role under **Manage → Roles**. Creating or editing a file with a `dbt.run_operation` step is audited as `pipeline.save` with the macro name, never the argument values. Declaring or deleting an external asset needs `dbt:manage`; its publish history needs `dbt:run:read`.

Pausing a pipeline switches its schedule triggers off in one environment (see [Schedules](#schedules)). **Run now** and backfills still work while it is paused. Every permission change and every run, pause, backfill decision is written to the audit log.

## Runs

**Runs** in the **Operate** group of the [Pipelines app](./pipelines-app) sidebar lists the runs of every project in the workspace: pipelines, jobs and backfills, newest queued first. It shows the last 24 hours until you pick another period. This is a different screen from the **Runs** tab of one project, described in [Runs](./runs), which lists the runs of a single job.

:::warning Preview
The list is real on the server: see [Runs across the workspace](./runs#runs-across-the-workspace) for its filters, progress line and limits. The screenshots below come from the Playwright mock with sample data.
:::

![Runs list, light](/img/platform/dbt-studio/runs-list-light.png)
![Runs list, dark](/img/platform/dbt-studio/runs-list-dark.png)

- **Status.** A run that waits for a pool or an asset is **Waiting**, with the reason under its name (see [Runs across the workspace](./runs#runs-across-the-workspace)). A failed or timed-out run shows the model that failed and a short error.
- **Backfills.** A backfill row says how many partitions are done and how many failed. Open the arrow to see its partitions.
- **Filters.** Model, pipeline, project, environment, status, who started it and period. **Environment** shows only when one project is in view (you picked it, or the workspace has only one) and you have `dbt:environment:read`; without that permission the filter is not shown. They are kept in the address, so you can share the link. **Clear filters** resets them.
- **CI runs** are hidden by default. Switch on **Include CI** to see them; the switch shows how many are hidden. It appears only if you have `dbt:cr:read`. A CI row opens its change request.
- **If the list cannot load,** the page says **Could not load runs.** and shows no rows. Inside an opened backfill, a partition list that cannot load says **Could not load the partitions.** with a **Retry** link.

On a narrow screen the environment, release and trigger move under the run name.

![Runs list on a narrow screen, with a backfill open](/img/platform/dbt-studio/runs-list-narrow.png)

At 390 px, the width of a phone, the filters stack in one column and the table scrolls sideways inside its own frame; the page itself does not.

![Runs list at 390 px](/img/platform/dbt-studio/runs-list-390-light.png)

## A pipeline run

Click a pipeline run in **Runs** to open it. A job run opens the same page without the pipeline parts. **Back to runs** returns to the list with the filters you had, and **Runs** stays lit in the sidebar. The run page reads the project's run routes, which are real; the screenshots below still come from the Playwright mock with sample data. The workspace **Runs** list that leads here is real too.

![A failed pipeline run, light](/img/platform/dbt-studio/run-detail-failed-light.png)
![A failed pipeline run, dark](/img/platform/dbt-studio/run-detail-failed-dark.png)

- **A failed run opens on the error.** The banner names the model or test that failed, the first line of the dbt error, the step, the file and line, and when. If the pipeline has failed since an earlier release, it says since which one.
- **Rerun.** **Rerun from start** and **Rerun from failed model** are described in [Run now and rerun](./pipeline-run-now#rerun); they need `pipeline:manage` and `dbt:job:run`. Without them the buttons stay on the page but are off, and the page says which permission is missing; they are also off, with the reason, when the environment has moved to another release or the results were deleted. **Rerun from failed model** is shown only when the run failed on a model or a test; for any other failure only **Rerun from start** is offered. A rerun opens as a new run that links back to this one, and shows in **Runs** when you go back.
- **A queued or waiting run is not an error.** It starts or goes on by itself. A **Waiting** run is held by a full [concurrency pool](../../workspace-settings/concurrency-pools) or by an asset a `wait_asset` step needs; the page says which one, the place in the queue for a pool, and since when. A **Queued** run is held by neither, so the page shows no reason: the server has not picked it up yet, an earlier run of the same job is still going (`on_overlap: queue`), or the workspace already has as many runs going as it may ([`max_concurrent_runs_per_workspace`](../../reference/configuration-keys), 4 by default).
- **Steps** show each step of the pipeline and its log. The failed step opens first; a queued run opens none.
- **Skipped steps.** A wait step that times out with `soft_fail: true` ends **Skipped** instead of **Timed out**, and every step after it in its `after` chain ends **Skipped** too. The run itself is not failed: if the remaining steps succeed it ends **Success**. The **Steps** heading says how many steps were skipped ("2 steps skipped"). Skipped is a step status only; the run status and the **Runs** status filter have no **Skipped** value.
- **Models** lists the models, seeds and tests of the run, failures first, with their time and row count. Before the run starts it says "Models appear when the run starts."
- **Inputs** show the partition, whether it was a full refresh, the variables and the account the run ran as.

![A successful run with two skipped steps, light](/img/platform/dbt-studio/run-skipped-light.png)
![A successful run with two skipped steps, dark](/img/platform/dbt-studio/run-skipped-dark.png)

![Model results, inputs and artifacts of a run](/img/platform/dbt-studio/run-detail-models-light.png)

On a narrow screen the sidebar shrinks to icons and the page uses the full width.

![A run that waits for a pool, on a narrow screen](/img/platform/dbt-studio/run-detail-waiting-narrow.png)

## Edit a pipeline

There are two ways in. On a pipeline's page, **Edit** opens the editor. On the page of a pipeline run, **Open pipeline** (shown with `dbt:read`) opens it too. The **Open pipeline** button on a backfill page goes to the pipeline's own page, not to the editor. The address of the editor is `/explore/<workspace>/dbt/<project>/pipelines/<name>/edit`. The tab and the step you are on are in the address, so a reload or a shared link opens the same place. You need `dbt:read` to look at it and `dbt:develop` to change it. Without `dbt:develop` the editor is read-only and says so, and the check (**Valid** or **problem**) does not run, because checking a pipeline needs `dbt:develop`.

![The pipeline editor, Design tab](/img/platform/dbt-studio/editor-design-light.png)

- **Design** lists the steps in order. Steps that do not wait for each other sit in one row, and the rows follow the order the pipeline runs (a step with nothing ticked in **Runs after** is in the first row). For now steps still run one at a time, also those in one row. Pick a step to change it on the right: its name, its command, and the fields that command needs. A dbt step has **Select** and **Exclude**, and says how many models the selector matches ("Matches 4 models"). A `dbt.run_operation` step has **Macro** and **Args** instead (described below); without `pipeline:run_operation` its command is not offered in **Add step** or **Command**, though an existing step stays readable. A wait step has the **Asset** and how many minutes to wait (from 1 to 2880, which is 48 hours). An empty **Asset** is a problem: "Choose the asset to wait for." A notify step has **Channel** (Email, Slack, Webhook). Email shows **To**; Slack shows **Slack channel** (placeholder `#data-alerts`); Webhook shows **URL** (placeholder `https://hooks.example.com/…`) and **Signing secret** (None or a workspace secret name, or a text box for the name when the secret list cannot be read). Every notify step has **When** (On failure, On success, Always; default On failure) and **Message** (up to 2000 characters, with a counter). Changing **Channel** drops the old channel's `to`, `url` and `secret` and keeps `message` and `when`. A problem or warning on a param is shown under its field. **Runs after** ticks the steps this one waits for. **Add step** adds one (up to 30; at 30 the page says so), **Remove step** deletes it. If you change a step to a command that cannot keep what you filled in, the page asks first. Switching between dbt commands keeps **Select** and **Exclude**.
- **Triggers and partition** shows the schedule, the asset trigger, the partition, the dbt variable that carries the partition day (`var('egret_partition')` unless the pipeline sets `partition_var`) and the pool. This card is read-only: change them in **Code**.
- **Variables you can use in text fields** opens under the step form of every step kind (dbt `select` and `exclude`, `asset` of a wait, `message` of a notification, and the text fields of the other kinds). It lists `{{ ds }}`, `{{ partition }}`, `{{ logical_date }}`, `{{ data_interval_start }}`, `{{ data_interval_end }}`, `{{ params.<name> }}` and `{{ outputs.<step>.<key> }}` (see [Variables in step parameters](./pipeline-run-now#variables-in-step-parameters)). A template the server refuses (`param_invalid`) is shown in red under its own field, and in the problems list. In the `sql` of `sql.query` and `wait.sql` a variable is accepted only where a value goes: it is bound as a prepared-statement parameter, never pasted into the text (see [`sql.query`](#sqlquery)).
- **Code** shows the YAML. Edit it and go back to Design: the form reads your change. If the YAML has a syntax error you stay in Code and the page says so. If the server cannot read it for another reason, the page says that instead and you also stay in Code. Going from Design to Code works the same way: if the form cannot be turned into code, you stay in Design and are told.
- **Full refresh** cannot be set in the file. Choose it when you run the pipeline.

![The step form with the variable help, the partition variable and a template error, light](/img/platform/dbt-studio/editor-template-help-light.png)

The badge next to the name checks the pipeline after every change: **Valid**, or **1 problem**. If the check itself fails (the server is down, does not have it yet, or refuses you), the badge says **Could not check**, the page tells you why and has **Try again**; the pipeline is not shown as valid. The list under the editor names each problem and where it is, a step or a line; click one to jump there. A problem under a step is also shown in its form. While there is a problem, or the check did not run, **Copy YAML** is off and the page says why. If the form cannot be turned into YAML, nothing is copied and you are told.

![A problem under a step and in the list](/img/platform/dbt-studio/editor-problem-light.png)

If the file has comments, the form would drop them, so Design is locked and the page says "Change it in Code".

![The Code tab](/img/platform/dbt-studio/editor-code-light.png)

On a narrow screen the step form moves down, under the **Triggers and partition** card.

![The editor on a narrow screen](/img/platform/dbt-studio/editor-design-narrow.png)

### Steps of other kinds

**Add step** and the **Command** box of a step list every step type, grouped by kind: dbt, SQL, HTTP, Wait, Script, Notify and Asset. A type the server cannot run yet is shown in its group with the reason under its name ("Not available on this server yet") and cannot be picked; it is not hidden. The groups come from the step types list, so a server that does not send it shows the eight older types.

![The step types, grouped by kind; the types that do not run yet say why](/img/platform/dbt-studio/step-kinds-picker-light.png)
![The step types, grouped by kind, dark](/img/platform/dbt-studio/step-kinds-picker-dark.png)

Each step in the list and each step of a run carries a small badge with its kind (an icon and the name, such as SQL or HTTP).

The form of a SQL, HTTP, wait or script step is drawn from the type's `params_schema`, so it shows the fields the server describes, required ones first and the time limit last:

- **Time limit (seconds)** (`timeout_s`) starts at the type's default: 300 for SQL (at most 3600), 60 for HTTP (600), 3600 for waits (172800, which is 48 hours) and 600 for a container script (3600). The box tells you the default and the maximum. A number above the maximum is not accepted: the box says "At most 3600 seconds (1 h)." and the step keeps the last good value.
- **Lists and maps** (commands, headers, environment, accepted status codes) are typed one entry per line: `Name: value` for headers, `NAME=value` for the environment, numbers separated by commas for status codes.
- A choice with fixed values (the HTTP method) is a drop-down.
- A SQL step has **Connection**, **Catalog** (letters, digits, `_` or `-`), **SQL** and the time limit. A template in the statement such as `{{ params.x }}` or `{{ ds }}` stands where a value goes and is sent as a prepared-statement parameter, never pasted into the text; a template in a string, a comment or a name is refused. Write it so that a retry can run it again; cancelling the run does not stop a statement already on the engine. No rows are kept.

![A SQL step whose time limit is above the maximum](/img/platform/dbt-studio/step-kinds-sql-limit-light.png)
![A SQL step whose time limit is above the maximum, dark](/img/platform/dbt-studio/step-kinds-sql-limit-dark.png)

On a narrow screen the form is under the step list, like the others.

![A SQL step on a narrow screen](/img/platform/dbt-studio/step-kinds-sql-narrow.png)

The check names a problem of these steps in words, at the field it is about and in the list under the editor. A missing `timeout_s` is "Set a time limit in seconds." A step type the server cannot run is "This kind of step cannot run on this server yet. Pick another type, or ask an administrator." under **Command**. The codes that the server reserves for later (`connection_unknown`, `connection_not_permitted`, `host_not_allowed`, `script_disabled`, `image_not_allowed`) also have a sentence each, for the field they point at (the connection, the address, the image).

![Problems of steps that cannot run yet, light](/img/platform/dbt-studio/step-kinds-problems-light.png)
![Problems of steps that cannot run yet, dark](/img/platform/dbt-studio/step-kinds-problems-dark.png)

On a run's page, a step of these kinds shows its kind next to its status, and **Attempt N** when it was tried more than once (a step tried once shows nothing). **Run now**, the rerun buttons and a backfill that meet `409 engine_runtime_required` say that the pipeline has steps that run only on the Workflows engine and that the environment does not use it yet, and that the switch is in the environment's settings.

![A run with a SQL, an HTTP and a wait step; the HTTP step took three attempts](/img/platform/dbt-studio/step-kinds-run-light.png)
![A run with a SQL, an HTTP and a wait step, dark](/img/platform/dbt-studio/step-kinds-run-dark.png)

These screens are shot on a mock of the API in which the six types are enabled (or not, where the picture says so); no server runs them yet, so none of this has been tried against a running stack.

Your edits are only on this page. Closing or reloading the tab asks you first; leaving through a link in Egret does not, so copy the YAML before you go. The editor does not save yet. Copy the YAML into `pipelines/<name>.yml` in Studio and open a change request as usual.

:::note
Open, check and convert are real routes on the server. The model count of a selector (`selector-preview`) is real too: it counts in a stored manifest and answers `409 manifest_unavailable` while the release has none, and then the count is missing but everything else in the editor keeps working. The screenshots are shot on a mock of the API, with the count working, and the editor has not been tried against a running server.
:::

## The pipeline page

Open **Pipelines → Operate → Pipelines** and pick a pipeline. The page shows:

- the **Environment** menu, which picks the environment you are looking at, and the release it runs (**Release**, and the **Source** it was read from);
- **Partitions, last 30 days**, a grid with one cell per day (a pipeline without a partition says "Not partitioned.");
- **Triggers**, with **Pause schedule** or **Resume schedule**;
- **Latest runs**, the newest runs of this pipeline in this environment;
- the buttons **Run now**, **Backfill** and **Edit**.

![Pipeline page, light](/img/platform/dbt-studio/pipeline-detail-light.png)
![Pipeline page on a narrow screen](/img/platform/dbt-studio/pipeline-detail-narrow.png)

Each day is ready, running, queued, failed, missing, or waiting for data. Pick a day to see its run or to start a backfill from it. What the grid and the buttons call is described in [Partitions, pause and resume](#partitions-pause-and-resume); this page does not repeat it. **Pause schedule** and **Resume schedule** stop and restart the schedule only; a run that already started carries on, and **Run now** and backfills ignore the pause.

The grid with a ready, running, queued, failed, missing and waiting day, one of each, from the mock:

![The partition grid with every state](/img/platform/dbt-studio/pipeline-partition-grid-light.png)

How to start a run, with the screen and its errors, is in [Run now and rerun](./pipeline-run-now). Backfills (the three-step dialog, the backfill page, approval, cancel) are in [Backfills](./backfills).

:::note
The screenshots on this page are shot on a mock of the API, and the page was written from the platform code, not tried against a running stack. The page has no **Pool** section yet. Pools are managed in [Concurrency pools](../../workspace-settings/concurrency-pools).
:::

Buttons you may not use stay visible but disabled; hover for the permission needed (`pipeline:manage`, `pipeline:backfill`, `dbt:job:run`).

:::warning Known issues on main (`ba654c46`)
Two defects found by the audit in egret-data/platform#1144 are being fixed in egret-data/platform#1145. The **Pipelines** list, the partition grid and the Home cards call the server with the environment kind instead of its id and show **Could not load pipelines**. And **Run now**, **Backfill**, **Edit**, **Pause** and **Cancel** stay disabled for everyone, including `ws_admin`, because the page does not receive `pipeline:manage` and `pipeline:backfill`. Until then, start runs and backfills through the API ([Run now and rerun](./pipeline-run-now), [Backfills API](./backfills-api)).
:::

## The Pipelines list

**Pipelines** in the **Operate** group of the sidebar lists every pipeline of every project you can see, for one environment at a time (**Production** or **Staging**; with more than one project, also a **Project** filter). Each row shows its status (OK, Failing, Running, Paused, Not deployed, Invalid file), its stage, its triggers, the last run, the last 14 days as small cells, and the pool its file names (or —); a name that is not a pool in the workspace has no effect. A project that cannot list shows its own error line and the others still list.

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

A pipeline names its concurrency pool in its file; see [Concurrency pools](../../workspace-settings/concurrency-pools).

## Pools

Pools cap how many runs of several pipelines go at once, and a run that finds its pool full is **Waiting**. See [Concurrency pools](../../workspace-settings/concurrency-pools) for creating pools, slots and queues. `dbt:manage` creates, changes and deletes pools (and dbt projects).

## Limits and known issues

- The preview supports daily partitions only.
- The editor does not save or open a change request yet; copy the YAML into Studio.
- The editor cannot change triggers, partition or pool: they are shown only, and changed in **Code**.
- Selector counts are not part of validate: it does not count (see `selector_matches` above). Use [`selector-preview`](#selector-preview) to count the models of a selector.
- A pool named in a pipeline file is not checked when the file is saved.
- Selectors are counted only in a stored manifest: until the release has one, the model count answers `409 manifest_unavailable`.
- Steps that do not depend on each other run one at a time for now.
- The Pipelines list and Home cards in the screenshots are shot on a mock of the API, not on a running stack. A pool shown in a row only comes from the pipeline's own file: the pool limit is not shown by the mock.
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
| `GET /projects/{id}/pipelines/selector-preview` | `dbt:read` | How many models a dbt selector matches: see [Selector preview](#selector-preview) |

- **Which copy is read.** Only `ref=release:<n>` is supported. With `env`, the release that environment pins; without either, the newest release. A pipeline in a release the environment does not pin is `not_deployed`. A `branch:` ref is `400` for now.
- **Findings.** Errors make a pipeline `invalid`: `name_invalid`, `name_mismatch` (name differs from the file), `step_id_duplicate`, `step_id_unknown_after`, `cycle`, `trigger_invalid_cron`, `timezone_invalid`, `partition_required_for_asset_trigger`, `full_refresh_in_code`, `selector_invalid`, `limit_exceeded` (over 30 steps, 5 triggers or a `dbt.run_operation` limit), `macro_not_allowed` (a `dbt.run_operation` macro not in `run_operations` of `egret.yml`, at `params.macro`), the condition findings `asset_condition_empty`, `asset_condition_too_deep`, `asset_condition_too_large`, `asset_condition_ambiguous` and `asset_unknown`, `asset_trigger_empty` for an asset trigger with neither `asset` nor `condition` (see [Conditions over assets](#conditions-over-assets)), and `param_invalid` for a bad `dbt.run_operation` macro or arg. The list applies the same `run_operations` check as validate at request time against the project's stored policy, so a macro not listed there marks the pipeline `invalid` with `macro_not_allowed` in `error` (and the `status=invalid` filter finds it) without a new release; listing the macro later makes the same release `ok` again. Steps run one at a time in dependency order, so `steps_serialized` is a warning when a graph could have run in parallel. Validate does not count selectors, so a step with `select` gets a `manifest_unavailable` warning and `selector_matches` is `null`; to count the models of a selector use [`selector-preview`](#selector-preview).
- **Not checked yet.** That a named pool or a dbt-published asset exists. An `ext.` leaf is checked against the project's declared external assets (`asset_unknown` when it is not declared).
- **Notify recipients.** A `notify` step by email whose `to` is not a member of the workspace gets the error `recipient_not_member` (on `params.to`). Only callers with `workspace:manage_members` get this finding; for anyone else the recipient is not checked.
- **Counts that are always zero.** In `summary`, `failing`, `running` and `backfills_running` are always `0`; `paused` and `missing_partitions_7d` are counted. `last_run` is the newest run of the pipeline in the requested `env` (queued and running runs included), and `null` when no `env` is given, when the pipeline is not deployed in that `env` (even if it ran there before), when it has no run there, or when the caller lacks `dbt:run:read` (the list itself needs only `dbt:read`). The newest run counts even if it belongs to a release that was rolled back since.
- **Other workspaces.** A project of another workspace is `404`.

## Running a pipeline now

How to start a run by hand, the screen, the errors and the rerun are in [Run now and rerun](./pipeline-run-now). What follows is only what the API adds.

`POST /projects/{id}/environments/{env}/pipelines/{name}/runs` needs `pipeline:manage` and `dbt:job:run` and answers `202` with the run (`kind: pipeline`, `status: queued`). On a server with no job executor it answers `503 dbt_not_configured`, after the checks. Only an unknown `channel` on a `notify` step is refused with `400 kind_not_supported`; `wait_asset` and `notify` steps on email, Slack or webhook run.

- **How it runs.** The steps run one at a time in dependency order, each as the dbt command of its type (`dbt.build` with `select: tag:daily` runs `dbt build --select tag:daily`). `full_refresh` adds `--full-refresh` to build, run, seed and snapshot steps.
- **Overlap.** A run with a partition is stopped only by another queued or running run of the *same* partition (`partition_running`); different partitions can run together and `on_overlap` does not apply to them. `on_overlap: skip` applies to runs without a partition.
- **Variables.** Each dbt step except `source freshness` gets one `--vars` argument: the declared defaults of `inputs`, then the `vars` of the request, then the partition key as `egret_partition` (read it with `var('egret_partition')`). Values are strings, integers or booleans, as the input declares; nothing nested. They are given to dbt as data in one argument, never through a shell, and white space inside a value is escaped so it cannot split the argument.
- **Quote what you use.** A variable is data, but a model that puts `var()` into SQL text is responsible for quoting it (for example replace `'` with `''` inside a string literal, or use `adapter.quote(var('table'))` for a name). Egret does not rewrite your SQL.
- **Audit.** Each run is recorded as `dbt.pipeline.run` with the pipeline, environment, partition and the *names* of the vars, never their values.
- **Who sees the values.** The run's detail (`inputs.vars`) and the `--vars` argument shown in a step's command carry the values only for someone who may run pipelines (`pipeline:manage` and `dbt:job:run`, the Admin role). Everyone else who can read runs sees the same names with `null` values, in the run detail, in the run lists and after a cancel. Values can be secrets, so do not rely on this for anything you would not give to an Admin: dbt itself may print a variable in its own log.

## Partitions, pause and resume

On the pipeline's page the partition grid shows the last 30 days of the chosen environment, and the **Pause schedule** / **Resume schedule** button sits under **Triggers**. Both use the routes below (platform #1088). Pausing and resuming act on the pipeline's [schedules](#schedules). **Run now** and backfills ignore the pause by design.

**Pause schedule** while the schedule runs, and **Resume schedule** once it is paused (the badge next to the name then says **Paused**):

![Triggers with Pause schedule](/img/platform/dbt-studio/pipeline-pause-schedule-light.png)

![Triggers with Resume schedule, the pipeline paused](/img/platform/dbt-studio/pipeline-resume-schedule-light.png)

**Partition grid.** On the page each day is a small box (✓ Ready, … Running, · Queued, ✕ Failed, – Missing, ? Waiting for data) with a legend below. Pick a day to see its status, the short error of a failed day, when it finished and how long it took, then **Open run** or, on a Missing or Failed day, **Backfill from here** (see [Start a backfill](./backfills#start-a-backfill)). A pipeline without a partition says "Not partitioned.", and a pipeline with no runs says "No runs yet." instead of the grid. When the grid cannot load it says why: `422 partition_invalid` (the first day is after the last day) shows **The first day is after the last day, so there are no partitions to show.**; other errors show the server's reason when it sent plain text, the name of the missing permission on `403`, **This is not available on the server yet.** on `501`, or the sentence of a known code; **Could not load the partitions.** appears only when there is none of these. Through the API: `GET /projects/{id}/pipelines/{name}/partitions?env=…&from=…&to=…` gives the latest state of each day of a partitioned pipeline in one environment. It needs `dbt:run:read`. `env` (an environment id) is required; `from` and `to` are `YYYY-MM-DD`. `to` is today in the pipeline's time zone and `from` is 13 days before `to` unless you send them; `from` earlier than the pipeline's `start` is moved up to `start`, so days before `start` do not exist (a range wholly before `start` gives an empty list).

![A pipeline page whose partition grid could not load because the first day is after the last day](/img/platform/dbt-studio/pipeline-grid-partition-invalid.png)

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

- **`status`** is `ready` (the last run succeeded), `running`, `queued`, `failed` or `missing`. `failed` covers every run that did not succeed: error, cancelled, timed out or swept. `waiting_asset` (shown as Waiting for data) is set while a `wait_asset` step is waiting. A `missing` day is one nothing has run for; it is generated and not stored.
- **Where it comes from.** A database trigger on the run table keeps one row per partition from the runs themselves, so a run started by Run now or by a backfill shows up at once, and a cancel, a timeout or the sweeper updates it too. An older run that is touched again never replaces what a newer run wrote. Runs without a partition do not appear.
- **`error_short`** is set on a `failed` day: at most 200 characters of the run's error. `duration_s` is the run's start to finish. `backfill_id` is set when a backfill started the run.
- **Errors.** `400` when `env` is missing or `env`, `from` or `to` is malformed; `404` when the environment is not the project's or its release does not have the pipeline; `422 partition_not_supported` for a pipeline without a partition; `422 partition_invalid` when `from` is after `to`; `422 range_too_large` for more than 400 days (400 days is allowed, 401 is not).

**Pause and resume.** The button calls `POST /projects/{id}/environments/{env}/pipelines/{name}/pause` and `…/resume` need `pipeline:manage` (the Admin role). The pause body is `{}` or `{"reason": "…"}` (trimmed, cut at 200 characters, kept in the database but not returned); resume takes no body. Both answer `200` with the state of that one pipeline in that environment:

```json
{"paused": true, "paused_by": {"id": "…", "display_name": "Ada"}, "paused_at": "2026-12-12T03:00:00Z"}
```

After a resume the answer is `{"paused": false, "paused_by": null, "paused_at": null}`.

- **Idempotent.** Pausing a paused pipeline changes nothing: who and when stay as they were, and nothing is audited again. Resuming one that is not paused is also a no-op.
- **Audit.** A real change is written as `dbt.pipeline.pause` or `dbt.pipeline.resume`, with the pipeline name and the environment id.
- **One environment.** Pausing in one environment does not touch another. The pipeline's page shows the state as **Paused** and in the label of the button.
- **Errors.** `404` when the environment is not the project's, or the project has never had a pipeline of that name; `409 pipeline_not_deployed` when the project has the file in some release but the environment's pinned release does not.

## Schedules

A `schedule` trigger starts the pipeline by itself. For each environment that pins a release with the file, Egret keeps one hidden flow (namespace `egret.dbt.pipeline`, `managed_by = release`) with a Schedule trigger per `schedule` entry and one task that starts the run and waits for it. You never write or see that flow: it is out of flow lists, search and export, and the workflow API answers `409 flow_system_managed` if you try to change it.

- **When it appears.** The flow follows the release the environment pins, so a deploy that adds, changes or removes a schedule changes the flow. Egret checks them against the pins every five minutes, so a deploy takes effect within that time. A file without a `schedule` trigger has no flow.
- **Pause stops it.** Pausing a pipeline in an environment switches that environment's triggers off. A run that was already about to start when you paused is refused too (the task ends as a skip, "paused"). Resume switches them back on and never catches up on what was missed. Other environments are not touched.
- **What runs.** The same steps and release as Run now. A server with no job executor (`dbt.job_executor = none`) does not start scheduled runs. A partitioned pipeline runs today's partition in the pipeline's own time zone. If that partition is already running, or `on_overlap: skip` and the pipeline is already running, the fire is skipped and nothing is recorded.
- **Who it is.** A scheduled run has no user. It shows as triggered by `schedule` and, like the job schedules, is not written to the audit log; pause and resume are.
- **Same name as a job.** If the environment pins a pipeline with the same name as a scheduled job, the pipeline replaces the job's schedule: the job's flow is switched off and a fire already on its way is skipped. The job is not changed and can still be run by hand.

## Run scheduled pipelines on the Workflows engine

Each environment has an `engine_runtime` setting. **Off** (the default) means scheduled runs behave as described above: the job runner executes the whole pipeline. **On** means a scheduled run is driven by the Workflows engine: the hidden flow starts the run, runs the steps one after another in a single dbt session, and then settles the run, so the engine's own timeout and kill apply to each step.

- **Turn it on or off.** In the web app, open **Environments** on the project and use the switch **Run scheduled pipelines on the Workflows engine** under the environment's name. It needs `dbt:environment:manage`; without it the row shows the current state as text and has no switch. A toast confirms the change was saved; it does not start anything at once. Over the API: `PATCH /api/ws/{workspace}/dbt/projects/{id}/environments/{env}` with `{"engine_runtime": true}` (or `false`). A change is audited: the `dbt_environment:update` entry lists `engine_runtime` under `changed`. The environment's hidden flows follow within the reconciler's period (about five minutes), the same as a schedule change. The current value is `engine_runtime` on the environment.
- **Turning it off** returns the environment to the previous behaviour for the next scheduled run. A run already started finishes the way it started.
- **What you see.** The run is in the pipeline's runs like any other, with its steps and their logs. If a step fails, the run shows that step's error; if the step timed out, the run ends `timed_out`. Killing the flow's execution cancels the running step and the run ends `cancelled`. A step marked `on_failure: continue` that fails still shows as failed (`error`), but the run goes on and ends `success` if no other step fails; the run shows the first failure of a step that stops the pipeline. This is the same on both runtimes. Cancelling the run from the API or the Runs page also stops a step that is still starting (no command is started and the pod is removed) and kills the flow's execution, so the execution ends `KILLED` rather than `FAILED` while the run is `cancelled`.
- **Run now, reruns, backfills and asset runs.** With the switch on, these run on the Workflows engine too, not only scheduled runs. Egret creates the run and its steps first, marked as run by the engine (`executor` is `engine`) and in the `queued` state; the job runner never picks such a run up. It then starts the pipeline's hidden flow with the run, and the flow's first task moves the run to `running`. A pipeline with no schedule gets its hidden flow as soon as the switch is on, so a pipeline that is only run by hand or by an asset also works. A rerun from the failed step runs only the steps that did not succeed; the others are skipped by the flow. Cancelling the run works as described above.
- **If the start fails.** If Egret cannot start the flow's execution, the run ends `error` with the message "the run could not be started on the Workflows engine".
- **A run stuck in `queued`.** An engine run that is still `queued` with no execution after 5 minutes (for example Egret stopped between creating the run and starting the flow) is ended `error` by the reaper. Turning the switch off does not move such a run to the job runner: a run that is still `queued` on the engine when you switch off ends `error` after the same 5 minutes, unless the flow's execution binds it first. A run that already started finishes on the engine.
- **A safety net.** If an execution ends without settling its run (a worker died, or a kill arrived while the run was being settled), Egret settles the run itself about 30 seconds later, and records `dbt.run.swept` in the audit log.

![The Workflows engine switch on the Environments tab](/img/platform/dbt-studio/engine-runtime-switch.png)

Not supported through the engine yet, so these still use the job runner whatever the setting is:

- **`on_overlap: queue`**: a scheduled run through the engine starts at once, so it does not queue behind a running one. `skip` works as before.
- Steps that run in parallel (`after`): the steps run in the order written.

## Retry a step

A failed step can wait and try again. Set `retry` on the pipeline as the default for every step, or on a step to replace that default:

```yaml
retry:                 # pipeline default, optional
  attempts: 2
  delay_s: 60
steps:
  - id: build
    type: dbt.build
    retry:             # replaces the pipeline default for this step
      attempts: 3
      delay_s: 30
      backoff: exponential
      max_delay_s: 600
  - id: notify_team
    type: notify
    retry: { attempts: 0 }   # this step never retries
```

| Key | Type | Default | Bounds | Meaning |
| --- | --- | --- | --- | --- |
| `attempts` | integer | (required) | 0..=5 | Retries **after** the first try. 0 means no retry. |
| `delay_s` | integer | 60 | 1..=3600 | Wait before the first retry. |
| `backoff` | `constant` \| `exponential` | `constant` | – | `exponential` doubles the wait each time. |
| `max_delay_s` | integer | none | `delay_s`..=86400 | Cap on the wait. Only with `exponential`, where it is required. |

Unknown keys inside `retry` are refused. A step's own `retry` replaces the pipeline default whole, so `attempts: 0` turns retry off for that step. Retry works for every step type, and a dbt step reruns its whole command when it retries (so a failed model is built again; `dbt retry` that reruns only failed and skipped nodes is not here yet). A step with `on_failure: continue` retries first, and later steps continue after its last attempt fails.

**Retries need the Workflows engine.** The environment's **Run scheduled pipelines on the Workflows engine** switch must be on (see [Run scheduled pipelines on the Workflows engine](#run-scheduled-pipelines-on-the-workflows-engine)). With the switch off, the old job runner ignores `retry` and a failed step still fails the run.

In the pipeline editor, the step form has a **Retry** group for every step type: **Retries** (0–5; empty means use the pipeline default), **Wait (seconds)**, **Grow wait** (sets `backoff: exponential`), and **Longest wait (seconds)** when **Grow wait** is ticked. The pipeline-level default is set in YAML only, like `on_overlap`.

![The Retry group in the pipeline step form, light](/img/platform/dbt-studio/pipeline-step-retry-light.png)

On a run's page, a step that was tried more than once shows **Attempt N** next to its status; see [Steps of other kinds](#steps-of-other-kinds).

## Assets

A step can publish assets with `publish_assets`. An asset name is one or more parts joined by dots; each part starts with a lowercase letter and holds only lowercase letters, digits and `_`, and the whole name is at most 128 characters (`sales.daily_revenue`). Anything else is `name_invalid`. When a run succeeds, each asset its steps published is recorded for that environment and partition (an unpartitioned pipeline publishes the asset without a partition). A failed, timed-out or cancelled run publishes nothing.

- **`asset` trigger.** A pipeline with `triggers: [{kind: asset, asset: <name>}]` or `triggers: [{kind: asset, condition: ...}]` starts when another run publishes that asset, or when the condition over one or more assets becomes true, for the same partition. It needs a partitioned pipeline. The run shows as triggered by `asset` with the asset name, is not written to the audit log, and is skipped if the pipeline is paused, the partition is already running, or the pipeline is the one that published it. Any asset trigger, the single `asset:` form included, starts a pipeline at most once per partition, even if that run failed; to run it again, use **Rerun** or **Backfill** for that partition. Staging never starts production. See [External assets and conditions](#external-assets-and-conditions).
- **`wait_asset` step.** `params: {asset | condition, timeout_s, partition}` holds the run until that partition of the asset (or its condition) has been published in the same environment. `partition` is `same` (default) or `previous` (the day before). While it waits, the partition shows `waiting_asset` with the asset name or the condition's assets. If the asset is not there when `timeout_s` ends (or the run's own time limit comes first) the step and the run end as `timed_out`; cancelling the run stops the wait. A `condition` uses `all` and `any` over several assets; see [External assets and conditions](#external-assets-and-conditions).

## External assets and conditions

An **external asset** is an asset that no Egret step produces: an ingest job, webhook or another team's system makes it. It is declared once per project, then the outside system publishes partitions of it through the API. Pipelines wait for it with a `wait_asset` step or start from it with an `asset` trigger, alone or combined with `all` (AND) and `any` (OR) conditions. Declarations and publish history are per project and environment; another project declares its own asset with the same name.

### Declare, list and delete external assets

An external asset name starts with `ext.` and continues with lower-case letters, digits, `_` and `.` (the first of those is not a dot), so the whole name is 5 to 131 characters (`ext.sales_raw`). Any other name is refused with `422 asset_name_invalid`; `ext.` alone is not a name; a dbt pipeline's own `publish_assets` uses names without the `ext.` prefix.

Declaring is `POST /api/ws/{workspace}/dbt/projects/{id}/external-assets` and needs `dbt:manage`. The description is optional and at most 500 characters. A name already declared in the project is `409 asset_exists`. Declare an asset before publishing it: a publish to a name that is not declared answers `404 asset_unknown`.

```bash
curl -X POST "$EGRET/api/ws/$WS/dbt/projects/$PROJECT/external-assets" \
  -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{"name": "ext.sales_raw", "description": "Daily sales extract from the ingest job"}'
```

`GET .../external-assets` lists the declared assets (needs `dbt:read`); `last_published_at` is the newest publication in any environment of the project, or `null`. `DELETE .../external-assets/{name}` needs `dbt:manage` and removes the declaration and the partitions published for it in every environment of the project; a pipeline that still names it fails `validate` and its next release with `asset_unknown` at the leaf.

### Publish a partition

The outside system posts the partition to `POST /api/ws/{workspace}/dbt/projects/{id}/environments/{env}/assets/{name}/publish` with a token holding `dbt:read` and `dbt:asset:publish`:

```bash
curl -X POST \
  "$EGRET/api/ws/$WS/dbt/projects/$PROJECT/environments/$ENV/assets/ext.sales_raw/publish" \
  -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{"partition_key": "2026-12-16"}'
```

The answer is `202` with the recorded partition and the runs this publication started from asset triggers:

```json
{"asset": "ext.sales_raw", "partition_key": "2026-12-16",
 "published_at": "2026-12-16T02:10:00Z", "started_runs": ["…"]}
```

- **Permission.** Publishing needs `dbt:read` and `dbt:asset:publish`. `ws_admin` and `ws_editor` hold `dbt:asset:publish` by default; a service account gets it only by an explicit grant. The grant is workspace-wide: it covers every environment of every project, production included, so give it to a dedicated service account. Declaring and deleting are `dbt:manage`; the publish history needs `dbt:run:read`.
- **Partition key.** `partition_key` is at most 200 characters and has no control characters (`422 partition_key_invalid` otherwise). Send `{}` (or omit it, or send `""`) for an asset without partitions: the stored and returned key is `""`. An empty key records the partition-less row and starts no asset-triggered pipeline, because an asset trigger needs a real partition day; `started_runs` is `[]`.
- **Errors.** `404` plain (no `asset_unknown`) when the project or environment is not in this workspace, including another workspace's (`dbt project` or `environment` in the body); `404 asset_unknown` for a name that is not declared; `409 asset_not_external` for a name without the `ext.` prefix (a pipeline step publishes those); `422 partition_key_invalid` for a bad key; `403` without `dbt:read` or `dbt:asset:publish`.
- **Idempotent.** Publishing the same partition again updates `published_at` and `published_by`, keeps one row, starts no pipeline again, and answers `202` too. Publishing a partition that an existing pipeline step already published for the same environment and key updates the same row.
- **`started_runs`.** The run ids this publication started. It is empty when no condition became true, when the listening pipeline is paused, when that partition already has an active (queued or running) run, or when that partition already started a run of the pipeline before. A pipeline is never started by an asset it published itself.
- **Trigger evaluation failure.** The partition is recorded before triggers are evaluated. If a listener fails, the publish still answers `202`, and `started_runs` still lists the runs the other listeners started; it is `[]` only when none did. The failure is logged with the environment, asset and partition. Republish the same partition if needed: republishing re-runs evaluation, and the once-per-partition dedupe keeps it safe.
- **History.** `GET .../environments/{env}/assets/{name}/partitions` lists publications newest first, with `partition_key`, `published_at`, `published_by` (the user or service account for an external publish, `null` for a pipeline run) and `run_id` (`null` for an external publish). Query `limit` is 1 to 500 (default 50). It works for an external asset and for one a pipeline publishes, and needs `dbt:read` and `dbt:run:read`.

The project's **Assets** tab lists the declared external assets and, for the selected environment and asset, its publish history. There is no create or delete form in this release: declare and delete through the API.

![The Assets tab with external assets and publish history, light](/img/platform/dbt-studio/g2-assets-light.png)
![The Assets tab with external assets and publish history, dark](/img/platform/dbt-studio/g2-assets-dark.png)

*Screenshots captured from the Playwright mock API (not a live backend).*

### Conditions over assets

A condition is one node: either one asset (`asset: <name>`), `all: [nodes]` (every child true), or `any: [nodes]` (at least one child true). Children can be nested. The single `asset` form stays valid and is shorthand for a one-leaf condition. `ext.` names must be declared in the project; other names are dbt-published assets.

```yaml
steps:
  - id: wait_inputs
    type: wait_asset
    params:
      timeout_s: 7200
      condition:
        all:
          - asset: marts.orders          # published by a dbt step with publish_assets
          - any:
              - asset: ext.sales_raw     # external, declared in the project
              - asset: ext.sales_backfill
```

- **`wait_asset`.** `params` holds `timeout_s` (60 to 172800 seconds) and either `condition` or the single `asset` sugar form, never both (`asset_condition_ambiguous`). `params.asset` or `condition` is required (`asset_unknown` when both are missing). `partition` is `same` (default) or `previous` (the day before); `partition: previous` applies to every leaf of the condition, and on an unpartitioned pipeline the wait is for the partition-less `""` key. The step polls until the condition is true, then continues; at `timeout_s` it ends `timed_out`, with `soft_fail: true` it ends `skipped` and its dependants are skipped, and cancelling the run ends it `cancelled`. While it waits the partition shows `waiting_asset`.
- **Condition findings.** Validation and the release report the stable codes: `asset_condition_empty` for an `all` or `any` with no children; `asset_condition_too_deep` when a condition nests more than 4 levels deep; `asset_condition_too_large` when it has more than 32 leaves; `asset_condition_ambiguous` when one node names more than one of `asset`, `all` and `any`, when both `params.asset` and `params.condition` are set, or when a trigger has both `asset` and `condition`; `asset_unknown` for an empty leaf name or an `ext.` name that is not declared in the project; and `asset_trigger_empty` for an asset trigger with neither `asset` nor `condition`. A malformed node (an unknown key or a wrong type) is refused as well (`param_invalid` on a `wait_asset` condition).
- **Evaluation.** A leaf is satisfied when the environment has that asset for the partition the step waits for (the run's partition with `same`, the day before with `previous`): either an external publish or a successful pipeline run that published it. Duplicate leaves count once in `satisfied` and `missing` and evaluate once, though each occurrence counts toward the 32-leaf limit.
- **Status on the run page.** Each `wait_asset` step's DTO carries `condition_status: {satisfied: [...], missing: [...]}` for that step's resolved partition (`same`, default run partition, or `previous`), both lists sorted and each leaf once. It is present for the single `asset` form too. The run page shows the leaves as **Satisfied** and **Missing** chips under the step.

![The run step with satisfied and missing condition chips, light](/img/platform/dbt-studio/g2-condition-chips-light.png)
![The run step with satisfied and missing condition chips, dark](/img/platform/dbt-studio/g2-condition-chips-dark.png)

*Screenshots captured from the Playwright mock API (not a live backend).*

### Start a pipeline from an asset condition

An `asset` trigger uses the same condition syntax in `triggers[i].condition`; `triggers: [{kind: asset, asset: <name>}]` is the one-leaf sugar form. A trigger with both `asset` and `condition` is `asset_condition_ambiguous` at `triggers[i].condition`; one with neither is `asset_trigger_empty`. An asset trigger needs a partitioned pipeline (`partition_required_for_asset_trigger`). An undeclared `ext.` leaf in either form is `asset_unknown` (at `triggers[i].asset` for the sugar form, at the leaf path for a condition), so the file cannot be released until the asset is declared.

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
        - asset: marts.orders
        - any:
            - asset: ext.sales_raw
            - asset: ext.sales_backfill
steps:
  - id: wait_inputs
    type: wait_asset
    params:
      timeout_s: 7200
      condition:
        all:
          - asset: marts.orders
          - any:
              - asset: ext.sales_raw
              - asset: ext.sales_backfill
  - id: build
    type: dbt.build
    after: [wait_inputs]
    params:
      select: tag:marts
```

When any leaf asset is published for a partition, Egret evaluates the condition for that partition. When it is true, the pipeline starts once for that partition, unless it is paused, that partition already has an active run, or that partition already started a run of the pipeline before. The run shows as triggered by `asset` with the leaf that completed the condition, is not written to the audit log, and records the satisfied leaves in `triggered_condition`. A pipeline is never triggered by an asset it published itself. Staging publishes never start production: each environment listens only to its own publications.

- **Paused.** A paused pipeline is not started. After you resume it, publish the partition again (or rerun/backfill the partition): the publish contract re-evaluates the condition, and dedupe keeps an already-started partition to one run.
- **Two projects in one workspace.** External assets are declared and published per project. Two projects can each declare `ext.sales_raw` and listen to it in their own environment; publishing in each project's environment starts that project's listener once per partition. Publishing the same partition twice in one environment never starts a second run.
- **Empty partition key.** A publish with `{}` or `""` (no partitions) is recorded as `""` and starts no asset-triggered pipeline.

:::warning Behaviour change: a partition starts each pipeline at most once
Every `asset` trigger — a `condition:` trigger and the single `asset:` sugar form alike — starts a given pipeline at most once for a given partition, even if that run failed or was cancelled. In earlier releases a single-asset trigger could start again when the asset was published again; it now follows the same once-per-partition rule as a condition trigger. Publishing the same partition again does not start the pipeline again: republishing upstream does not re-run downstream. To run it again after you fix the data, use **Rerun** or a **Backfill** of that partition of the downstream pipeline, not a republish of the upstream asset.
:::

## Notifications

A `notify` step tells a person or a service how the run ended. Its `params` object chooses one channel: `email`, `slack` or `webhook`.

| Key | Email | Slack | Webhook | Rule |
|---|---|---|---|---|
| `channel` | `"email"` | `"slack"` | `"webhook"` | required, exactly one of the three |
| `to` | required | required | refused | email: address or member user id; Slack: `#name` or channel id |
| `url` | refused | refused | required | `https://…`, at most 2048 characters, no user name or password, no `{{` |
| `secret` | refused | refused | optional | name of a workspace secret that signs the body; 1 to 128 characters, no whitespace or `{ } ' "` |
| `message` | optional | optional | optional | at most 2000 characters; rendered with `{{ }}` variables when the run is planned; no `secret()` |
| `when` | optional | optional | optional | `failure` (default) or `success` or `always` |

A key from another channel is refused: `url` or `secret` on email or Slack, and `to` on a webhook, are `param_invalid`. Switching the channel in the editor removes the old channel's `to`, `url` and `secret`; `message` and `when` are kept.

```yaml
steps:
  - id: build
    type: dbt.build
  - id: tell_slack
    type: notify
    after: [build]
    params:
      channel: slack
      to: "#data-alerts"
      message: "daily_sales for {{ ds }}"
      when: failure
  - id: tell_pager
    type: notify
    after: [build]
    params:
      channel: webhook
      url: https://hooks.example.com/egret/daily
      secret: PAGER_SIGNING_KEY
      when: always
```

The same step as JSON in `DbtPipelineStepDto.params`:

```json
{ "channel": "webhook", "url": "https://hooks.example.com/egret/daily",
  "secret": "PAGER_SIGNING_KEY", "when": "always" }
```

The editor with a Slack step and with a webhook step selected, in light and dark themes (screenshots captured from the Playwright mock API, not a live backend):

![The notify form for a Slack step, light](/img/platform/dbt-studio/pipeline-notify-slack-light.png)
![The notify form for a Slack step, dark](/img/platform/dbt-studio/pipeline-notify-slack-dark.png)
![The notify form for a webhook step, light](/img/platform/dbt-studio/pipeline-notify-webhook-light.png)
![The notify form for a webhook step, dark](/img/platform/dbt-studio/pipeline-notify-webhook-dark.png)

*Screenshots captured from the Playwright mock API (not a live backend).*

:::warning
The webhook URL is stored in the pipeline file in git. Do not put a URL that is itself a credential there, such as a Slack incoming webhook URL or a Teams or Discord webhook URL, or a URL with a token in its path or query: anyone who can read the repository can read it. Use `channel: slack` for Slack through the workspace app, and sign a webhook with a `secret` name instead.
:::

### Email

- **`to`** is the email address of a member of this workspace (any letter case), or that member's user id. An address that belongs to nobody with a role in this workspace is refused when the file is checked: the validate endpoint and the release both report `recipient_not_member` at `params.to`, and a pipeline with that finding cannot run (`pipeline_invalid`). A user of another workspace is never reachable. A domain allowlist for outside addresses is not supported. The mail goes out through the workspace's SMTP settings, the same ones alerts use.
- One mail per address per run (any letter case): a person named by several steps gets one mail, and their other steps show as `success`.

### Slack

- A Slack step posts through the **workspace Slack app** configured in **Workspace settings → Workspace → Notifications** (see [Notifications](../../workspace-settings/notifications)), to the fixed Slack endpoint. The file names only a channel; a legacy per-recipient Slack token on an alert schedule is never used by a pipeline.
- **`to`** is a channel name such as `#data-alerts` (the `#` is optional; lowercase letters, digits, `.`, `_` and `-`, up to 80 characters) or a channel id such as `C0123456789`. The bot must be in the channel.
- The Slack text is the email body: `dbt pipeline: <name>`, `status: <status>`, `run: <run id>`, then the message line when there is one and `error: …` when the run failed. One message goes out per channel per run (case-insensitive); a later step naming the same channel is `success` without sending again.
- If the workspace has no Slack app yet, validate returns a **warning** `slack_not_configured` on `steps[i].params.to`: `this workspace has no Slack app yet; the step will fail until an administrator sets one up`. It is a warning, not an error: an administrator may set the app up later; until then the run ends the step with `slack_unavailable`. The warning is on validate only, not at release.

### Webhook

- **`url`** must be `https://`, at most 2048 characters, with no user name or password, and no `{{`. The request uses the egress guard: public addresses or the operator's allowlist (`automation.webhook_allow_hosts`), pinned addresses, no proxy, **no redirects**, and a 10 s timeout. A host the guard refuses is the validation error `host_not_allowed` on `params.url` (`the host is not allowed: …`) and the run code `host_not_allowed` (the guard runs again at send time).
- **`secret`** is optional and holds the **name** of a workspace secret, never its value. When set, the request carries `X-Egret-Signature`: the hex HMAC-SHA256 of the exact body bytes, using the secret's value. The author needs `workflow:use_secrets` at validate and release, and the permission is checked again when the step sends. Without it, validation and the release report `secret_not_permitted` on `params.secret` (`calling secret() needs workflow:use_secrets`), and the run ends the step with `secret_not_permitted` before reading the secret. A name that is not in the workspace fails the run with `secret_not_found`.
- **The body** is a fixed JSON object with exactly these seven fields (the names are a contract for receivers):

```json
{
  "event": "dbt.pipeline.finished",
  "pipeline": "daily_sales",
  "step": "tell_pager",
  "run_id": "6f3c…",
  "status": "success",
  "message": "daily_sales for 2026-12-15",
  "error": null
}
```

`status` is `success`, `error` or `timed_out`. `message` is the rendered message or `null`; `error` is the run's one-line error (already scrubbed, as in email) or `null`. The header is `Content-Type: application/json`.

To verify `X-Egret-Signature` on the receiver side, compute the HMAC over the raw request body, not over parsed JSON:

```python
import hashlib, hmac

expected = hmac.new(secret.encode(), raw_body, hashlib.sha256).hexdigest()
if not hmac.compare_digest(expected, request.headers.get("X-Egret-Signature", "")):
    return "bad signature", 401
```

- One message goes out per exact URL per run; a later step naming the same URL is `success` without sending again. A receiver answering anything but 2xx (3xx included, because redirects are not followed) fails the step with `webhook_status`; anything else, including the 20 s `NOTIFY_TIMEOUT`, is `send_failed`.

### When it sends

A notify step does not wait for its place in the file: it is settled once, when the run ends. `when: failure` (the default) sends if the run ended in `error` or `timed_out`, `when: success` sends only when the run ended in `success`, and `when: always` sends on all three. A cancelled run tells nobody. Because a run stops at its first failed step, this is what lets a notify step report a failure. A notification never changes the run's own status.

### Limits and what it shows

- At most 5 `notify` steps and 10 distinct email recipients per pipeline, and a `message` of at most 2000 characters; over any of them is `limit_exceeded`. A `to`, `url` or `secret` containing `{{` is `param_invalid` (`write where the message goes as it is: no variable or secret here`); a `message` with a `secret()` call is `param_invalid` (`a notify message cannot hold a secret`).
- The step is `success` when the message was sent and `error` when it could not be; a step that did not apply shows as `cancelled`. A failed notification never changes the run's own status.

| Code (`job_run_steps.error`) | When |
|---|---|
| `invalid_recipient` | email: the person is no longer a member |
| `smtp_unavailable` | email: no SMTP settings |
| `slack_unavailable` | no workspace Slack app, or its token cannot be read |
| `slack_rejected` | Slack answered non-2xx or `{"ok": false}` |
| `host_not_allowed` | the egress guard refused the webhook host at send time |
| `webhook_status` | the receiver answered anything but 2xx (3xx included) |
| `secret_not_permitted` | the sender lacks `workflow:use_secrets`, or no access checker is wired |
| `secret_not_found` | the named secret is not in the workspace |
| `send_failed` | anything else, including the 20 s `NOTIFY_TIMEOUT` |

### Audit and what is never logged

Each send is recorded as `dbt.run.notify` and each failure as `dbt.run.notify_failed`, with the pipeline, the channel as `kind`, and the status or fixed error code. The server log records `tracing::warn!(run, kind, error = <code>)`.

Never written to the audit log, the server log, a step error or a stored parameter:

- the webhook URL (its path or query may be a credential) and the Slack channel;
- the secret's value: `job_run_steps.params` holds the secret **name** only, and a `Debug` print of the destination redacts the signing key;
- the Slack token: only the workspace Slack configuration resolves it, and only the Slack transport uses it;
- the Slack API's error text, the receiver's response body and reqwest's error text: they are mapped to the fixed codes above and never stored.

### Not covered

- The pipeline-level `notify.on_failure` list is stored but is not supported; use a `notify` step with `when: failure` instead.

## `dbt.run_operation`

A `dbt.run_operation` step runs a macro from the project in the dbt job pod, as `dbt run-operation <macro> --args <json>`. It runs like `dbt.run`: in the dbt job pod, including on a pipeline whose other steps run on the Workflows engine, and it needs no `engine_runtime`. It does not take **Select**, **Exclude** or a time limit; its `params` are only `macro` and `args`.

```yaml
- id: iceberg_maintenance
  type: dbt.run_operation
  params:
    macro: iceberg_maintenance
    args:
      retention_days: 7
      tables: [orders, customers]
      dry_run: false
      day: "{{ partition }}"
```

**Params**

| Field | Rule |
|---|---|
| `macro` | Required string matching `^[a-z_][a-z0-9_]{0,63}$`: lowercase letters, digits and `_`, with no `.` (no package prefix), `-`, space, uppercase or template. It must be listed in `run_operations` in `egret.yml`. |
| `args` | Optional object, default `{}`. At most 32 keys; each key matches `^[A-Za-z_][A-Za-z0-9_]{0,63}$`. |
| An arg value | A string of at most 1024 characters, a 64-bit integer, a boolean, or an array of at most 100 of those. A float, `null`, a nested object and a list inside a list are refused. |
| String values | After templates are rendered, no `{` or `}`, no control character. A leading `-` is allowed: the value is inside JSON, never a bare argument. String values may use the same `{{ ... }}` templates as other step fields. |
| `secret()` | Refused anywhere in `macro` or `args`. |
| Whole `args` | At most 16 KiB after encoding. |
| Other keys | Refused, including `select`, `exclude` and `timeout_s`. |

The command is `run-operation <macro> --args <json>`, or `run-operation <macro>` when there are no args. The JSON is compact, with sorted keys and every whitespace or control character escaped, so it is one argv element and never passes through a shell or through YAML or Jinja written by a person. The run's own variables (`--vars`) still reach dbt as for other dbt steps.

**Limits**

| What | Limit |
|---|---|
| Macro name | 1 to 64 characters, matching `^[a-z_][a-z0-9_]{0,63}$` |
| `args` keys | 32 |
| An arg string | 1024 characters after rendering |
| An arg list | 100 items |
| Encoded `args` | 16 KiB |
| `run_operations` in `egret.yml` | 100 entries, each a valid macro name, no duplicates and no empty entry |

**Allowlist in `egret.yml`**

The project lists the macros a pipeline may call under `run_operations` in `egret.yml`:

```yaml
run_operations:
  - iceberg_maintenance
  - rebuild_branch_orders
```

- `run_operations` is read from `egret.yml` at the project root. Only a reload of the project's default branch changes the allowlist; a change request's base commit never does, so opening or reopening an old request cannot bring back a macro that was removed. The reload is manual: after a change to `run_operations` is merged, an administrator with `dbt:policy:manage` must run `POST /api/ws/{workspace}/dbt/projects/{id}/policy/reload` before the new list takes effect. It is the only path that updates the allowlist (it does not run on a push or on a merge); until it runs the previous list stays in force, so a newly listed macro is still refused with `macro_not_allowed`. The file is a protected path, so adding a macro goes through a change request and the merge gate; a pipeline file cannot add to the list. An absent key is an empty list, and every `dbt.run_operation` is refused. An invalid entry makes the whole file invalid, and the last valid policy and its list stay in force.
- The allowlist is checked **three times**: when a pipeline is validated or saved, when a run is planned (Run now, schedule, backfill), and again by the runner right before the pod step starts. A macro allowed in another project or workspace does not count. A macro removed from `egret.yml` after a run was planned fails that step with `macro_not_allowed` without starting the pod command.
- A macro is listed by its bare name; a package prefix such as `pkg.macro` is not allowed, and neither is a wildcard.

**In the editor**

**dbt run-operation** appears in **Add step** and **Command** only for someone with `pipeline:run_operation`; an existing step stays readable without it. **Macro** is a text box with the macros of `run_operations` as suggestions. Free text is allowed; when a valid macro is not in `run_operations`, the form shows the yellow note `macro is not listed in run_operations of egret.yml` before saving (validate reports the same as the error code `macro_not_allowed`). **Args** is a list of rows: a name, a type (**Text**, **Integer**, **Boolean** or **List**) and a value. A list is one item per line; a boolean is picked as `true` or `false`. **Add arg** adds a row (up to 32) and the bin removes it. A value the form cannot draw (a nested object, a float, `null` or a list in a list) stays as it is, shown as its JSON, with "The form cannot draw this value. Change it in Code." The field messages are the server's words. An empty **Args** means the macro runs with its defaults.

![The form of a dbt.run_operation step with typed args and a macro not listed in egret.yml, light](/img/platform/dbt-studio/pipeline-run-operation-light.png)
![The form of a dbt.run_operation step with typed args and a macro not listed in egret.yml, dark](/img/platform/dbt-studio/pipeline-run-operation-dark.png)

*Screenshots captured from the Playwright mock API (not a live backend); the macro shown is not in the mock policy's `run_operations`.*

**When it runs**

Run now, schedule and backfill plan it as a pod step; a backfill can pass a partition variable in a string arg. A refused plan makes no run. When the macro itself fails, the step ends failed with dbt's exit message, `outputs` is empty (the macro's output is only in the pod log) and `on_failure` works as for other steps. A cancelled run does not run the step.

**Errors and audit**

Validation and save report these issues (a create or edit needs `pipeline:run_operation` in addition to `dbt:develop`; without it validate returns `permission_denied` in the same shape as `pipeline:script`):

| When | Path | Code | Message |
|---|---|---|---|
| `macro` missing or not a string | `params.macro` | `param_invalid` | `macro is required` |
| `macro` does not match the name rule | `params.macro` | `param_invalid` | `macro must be a plain macro name: lowercase letters, digits and _ (no package prefix)` |
| `macro` is not in `run_operations` | `params.macro` | `macro_not_allowed` | `macro is not listed in run_operations of egret.yml` |
| An unknown key | `params.<k>` | `param_invalid` | `<k> is not a parameter of dbt.run_operation` |
| `args` is not an object | `params.args` | `param_invalid` | `args must be an object` |
| More than 32 keys | `params.args` | `param_invalid` | `args has at most 32 keys` |
| A bad key | `params.args` | `param_invalid` | `an args name must be letters, digits and _` |
| A bad value type | `params.args.<k>` | `param_invalid` | `an args value must be a string, an integer, a boolean or a list of those` |
| `{` or `}` in a string | `params.args.<k>` | `param_invalid` | `an args value cannot hold { or }` |
| A control character in a string | `params.args.<k>` | `param_invalid` | `an args value cannot hold a control character` |
| A string over 1024 characters | `params.args.<k>` | `param_invalid` | `an args string is at most 1024 characters` |
| `secret()` in `macro` or an arg | `params.macro` or `params.args.<k>` | `param_invalid` | `secret() cannot be used in a run_operation` |
| `args` over 16 KiB | `params.args` | `param_invalid` | `args are over 16 KiB` |

- **A macro not allowed when a run starts.** Run now and backfill refuse the plan with `422 macro_not_allowed` and make no run. A run already planned fails the step with `macro_not_allowed` before starting the pod command; `on_failure` applies as for any step. A run does not need `pipeline:run_operation` from its caller when the file was saved by someone who had it: the permission is on authoring, as for `pipeline:script`.
- **Audit.** Creating or editing a pipeline file with this step is audited as `pipeline.save`, with the macro name and never the argument values.
- **Never in a log or an error.** Error messages name the field and the rule, never the value. Logs and errors carry the macro name and arg **names**, not values. `secret()` is refused in both `macro` and `args`, so no secret can reach the arguments. The pod log is dbt's own. The macro regex is checked in Rust and again by the pod, and the arguments are one typed JSON argv element, never a shell word.
- **Scope.** The allowlist is the one of the run's own project in the run's workspace; a macro allowed in another workspace's project is not allowed here.

## Step kinds that are not dbt

The editor already draws them; see [Steps of other kinds](#steps-of-other-kinds).

Besides the dbt steps, `wait_asset` and `notify`, a pipeline can have steps of these types. All of them run. On a server without a container runner `script.container` is shown as not enabled, and a file that uses it is refused with `script_disabled`.

| Type | Kind | What it does | Runs |
| --- | --- | --- | --- |
| `http.request` | `http` | Sends one request to a public host. | Yes |
| `wait.time` | `wait` | Waits for a fixed time, or until a time of day. | Yes |
| `wait.object` | `wait` | Waits until an object, or any object under a prefix, exists in a storage connection of the workspace. See [`wait.object`](#waitobject). | Yes |
| `sql.query` | `sql` | Runs one statement through a database connection, as the environment's run-as principal. | Yes |
| `wait.sql` | `wait` | Waits until a query returns a row with a true first cell. Needs `query:run`. | Yes |
| `wait.http` | `wait` | Waits until a URL answers as expected. | Yes |
| `script.container` | `script` | Runs a container of an allowed image with no network. Needs the `pipeline:script` permission. See [The `script.container` step](#the-scriptcontainer-step). | Yes |

- **`timeout_s` is required** on these types; a step without it is `timeout_required`, and a value above the maximum for its type is `limit_exceeded`. The default and the maximum are 60 and 600 seconds for `http.request`, and 3600 and 172800 (48 hours) for `wait.time` and `wait.object`. `GET .../pipelines/step-types` returns them in `params_schema`.
- **They need the engine runtime.** These steps run only in an environment with `engine_runtime` turned on (see [Run scheduled pipelines on the Workflows engine](#run-scheduled-pipelines-on-the-workflows-engine)). Starting a run that has one in an environment where it is off is `409 engine_runtime_required`.
- **They run as the environment's run-as principal**, not as whoever wrote the file, and each attempt is a row in the run's steps with its `kind`, `attempts` and `outputs`. `outputs` is at most 64 KiB and never holds a response body or rows.
- **Failure reasons are short.** The reason of a failed step is one line of at most 1000 characters; a longer engine message is cut with `…`.
- **Validate warns about the runtime.** A file with one of these steps gets the warning `engine_runtime_required` on each such step when no environment of the project has `engine_runtime` turned on. It is a warning, not an error, because the switch is per environment and may be turned on later; starting the run is still `409 engine_runtime_required` where it is off.
- **Failing softly.** Set `on_failure: continue` on the step to go on with the next steps when it fails. The step still shows as failed (`error`), but the run goes on and ends `success` if no other step fails. The same holds on both runtimes (the job runner and the Workflows engine).
- **Skipping on a timeout (`soft_fail`).** The four wait sensors (`wait.sql`, `wait.http`, `wait.object` and `wait_asset`) take `soft_fail: true` (optional boolean, default `false`). On a **timeout only**, the step ends `skipped` with reason `wait_timed_out`, and every step that has it in its `after` chain also ends `skipped` (reason `upstream_skipped`). A step that does not depend on it runs as usual. The run is not failed: if the other steps succeed it ends `success`. A skipped `publish_assets` is not published, and a `notify` with `when: success` still sends. A probe that fails for another reason stays an `error`; a cancel is `cancelled`, never `skipped`; a timeout caused by the run's own budget (not `timeout_s`) ends `timed_out` even with `soft_fail`. With retries, `soft_fail` applies to the last attempt only. `soft_fail` must be a boolean; any other value is `param_invalid` with `soft_fail is true or false`.

### `http.request`

```yaml
steps:
  - id: ping
    type: http.request
    params:
      method: POST
      url: https://hooks.example.com/pipeline-done
      headers:
        Authorization: "Bearer {{ secret('hook_token') }}"
      body: '{"pipeline": "nightly"}'
      expect: [200, 202]
      timeout_s: 30
```

| Parameter | Meaning |
| --- | --- |
| `method` | `GET`, `POST`, `PUT`, `PATCH` or `DELETE`. |
| `url` | An `http` or `https` URL. The scheme, host and port are written out in the file; a variable such as `{{ params.id }}` or `{{ ds }}` is allowed in the path and the query only. It cannot hold a secret. |
| `headers` | Text values, at most 32. A header takes no variable, only `{{ secret('NAME') }}`. `Host`, `Content-Length` and `Proxy-*` cannot be set. |
| `body` | Text, at most 256 KiB. |
| `expect` | The status codes that count as success. Default: any `2xx`. |
| `timeout_s` | Required, 1 to 600. The whole call, redirects included. |

- **Only public hosts.** The request goes through the same egress guard as webhooks: the host must resolve to public addresses (or be on the operator's allowlist, `automation.webhook_allow_hosts`), the vetted address is the one dialled, no proxy is used, and every redirect is checked again (at most 5). A refused host fails the step with a reason starting `host_not_allowed`, and the file is checked for it too (`host_not_allowed`) when its host is written out.
- **Redirects and secrets.** A redirect is followed at most 5 times. When it leads to **another origin** (another scheme, host or port), the next request carries **no body and none of the headers you set**, whatever they are called; only a redirect to the same origin keeps them. This holds even for a `307` or `308`, which otherwise repeat the method and body. Do not rely on a redirect to deliver a body or a header to another host: call the final URL directly. A `secret()` is rendered into the request you send to the host you wrote, so write only a host you trust with it.
- **Secrets.** `{{ secret('NAME') }}` in a header value or in the body is replaced by the value of the workspace secret `NAME`. It is not allowed in the URL, and no other template is evaluated there. Whoever validates or releases the file needs the `workflow:use_secrets` permission, otherwise the finding is `secret_not_permitted`. **The check is made again when the step runs**: the person who made the release, the person who promoted it to the environment (if any) and the environment's run-as service account (the one listed under Service accounts) must all still hold `workflow:use_secrets` in the workspace at that moment. A right taken back after the release, a deleted author, or a run-as account of another workspace stops the run. The step then fails with a reason starting `secret_not_permitted`, no secret is read and nothing is sent. Give the right to the run-as account before you run a pipeline that calls `secret()`. A missing secret fails the step and names the secret, never its value. The value is not written to `outputs`, to the failure reason, to the audit log or to a log.
- **What is kept.** `outputs` is `{status, duration_ms}`. The response body and headers are not read or stored. A status outside `expect` fails the step with `unexpected status <code>`.
- **Retries run the request again.** Make the endpoint idempotent, or leave the step without retries.
- **Audit.** Each attempt is recorded as `dbt.pipeline.step.http` with the step, its type and its status; the URL, headers and body are not.

### `wait.time`

```yaml
steps:
  - id: settle
    type: wait.time
    params:
      until: "06:30"
      timezone: Asia/Ho_Chi_Minh
      timeout_s: 86400
```

Give exactly one of `duration_s` (whole seconds, at least 1) and `until` (`HH:MM`, the next time that clock shows in `timezone`, default `UTC`). A `duration_s` longer than `timeout_s` is refused when the file is checked (`param_invalid`); an `until` whose next occurrence is farther than `timeout_s` ends as `timed_out`. Cancelling the run ends the wait at once.

:::note v1 limit
The wait holds a worker for its whole length (up to 48 hours). Rescheduling a wait instead of holding it is planned.
:::

- **Step types list.** Each item of `GET /api/ws/{workspace}/dbt/pipelines/step-types` also carries `kind` (`dbt`, `sql`, `http`, `wait`, `script`, `notify` or `asset`), `params_schema`, `requires` (what the type needs, such as `engine_runtime`), `enabled` and, when it is not enabled, `disabled_reason`. A step in a run's detail carries `kind` and `attempts`.
- **Finding codes.** `kind_not_supported` (a step type that does not run), `timeout_required` and `limit_exceeded` (`timeout_s` missing, or above the maximum), `param_invalid` (a parameter is missing, not valid, or not one the step type has: `retries` on an `http.request` is named at `steps[0].params.retries`), `host_not_allowed` and `secret_not_permitted` (`http.request`, `wait.http` and a `notify` webhook), and `connection_unknown` and `connection_not_permitted` (`sql.query` and `wait.sql`); `script_disabled` and `image_not_allowed` are returned for `script.container`; `engine_runtime_required` is the 409 above. For `wait.object`, `validate` and `release` also report `location_unknown`, `location_not_permitted` and `key_invalid`; see [`wait.object`](#waitobject). `template_not_rendered_here` (at `params.headers.<name>`) is returned for a variable such as `{{ params.region }}` in a header, which does not take variables: only `{{ secret('NAME') }}` is allowed in a header, a variable goes in the `body` or in the path or the query of the `url`. The same rule holds for every other param that is a list or an object, such as `expect` or `json_equals`: a variable is filled in only in a top-level text value of the step, in a line of `commands` and in a value of `env` of `script.container`, and inside any other list or map only `{{ secret('NAME') }}` is allowed. `http_url_origin_templated` (at `params.url`) is returned for an `http.request` whose scheme, host or port holds a variable, such as `https://{{ params.host }}/x`; a run input can never change where the request goes, and a value that holds `@`, `//`, `\`, `#` or `?` stays inside the path or the query.

### `sql.query`

Runs one SQL statement on a connection of the workspace.

```yaml
partition:
  kind: daily
  timezone: UTC
  start: 2026-01-01
inputs:
  - name: region
    type: string
    default: eu
  - name: min_total
    type: int
    default: 100
steps:
  - id: purge_old
    type: sql.query
    params:
      connection: warehouse
      catalog: hive
      sql: DELETE FROM sales.orders WHERE region = {{ params.region }} AND total < {{ params.min_total }} AND day < {{ ds }}
      timeout_s: 300
```

The statement the engine receives is `DELETE FROM sales.orders WHERE region = ? AND total < ? AND day < ?`; the three values travel apart from it (`eu` as text, `100` as an integer, the run's day as a `DATE`).

| Param | Meaning |
|---|---|
| `connection` | Name of a connection of the workspace. A Trino connection runs the statement; a StarRocks connection is refused by its statement gate (`refusing a statement egret did not build`). |
| `catalog` | The catalog the statement runs in (letters, digits, `_` or `-`). |
| `sql` | One statement, at most 20000 bytes. A template such as `{{ params.x }}` or `{{ ds }}` stands where one value goes and is bound as a parameter (see below). One closing `;` is fine; any other `;` is `param_invalid`, **even inside a string literal** (`select 'a;b'`) **or a comment** (`-- a;b`): egret does not parse SQL, so write the text another way (`chr(59)`, or split the work into two steps). |
| `timeout_s` | Required. 1 to 3600 (the default and maximum are in `params_schema`). |

- **Who runs it.** The environment's run-as principal, never the author of the file. The statement runs where that principal has access.
- **Who may use it.** The step needs the engine runtime (see above). When a file is checked or a release is created, the user doing it must hold `query:run` on the workspace; without it each `sql.query` step is `connection_not_permitted`. A name that is no connection of the workspace is `connection_unknown`. `connection` is a name as written: `{{ }}` in it is `param_invalid` ("templating is not supported"), not `connection_unknown`.
- **The statement must be idempotent.** A step is not retried by default, but a rerun or a retry sends the same text again, so write it so that running it twice is safe (`CREATE TABLE IF NOT EXISTS`, a `DELETE` with a `WHERE` that matches the same rows, `INSERT OVERWRITE`).
- **Templates are bound, never pasted.** `{{ params.<name> }}`, `{{ ds }}`, `{{ partition }}`, `{{ logical_date }}`, `{{ data_interval_start }}` and `{{ data_interval_end }}` stand where one value goes. `{{ ds }}`, `{{ partition }}`, `{{ logical_date }}`, `{{ data_interval_start }}` and `{{ data_interval_end }}` need a partitioned pipeline: without a `partition` block validate refuses with `` `ds` needs a partitioned pipeline ``. When the run is planned the text becomes a statement with one `?` for each template and the values become typed binds (`sql_binds` in the plan; at most 32). A bind is one of these types: text, int, float, bool, null, date or timestamp. `params.<name>` keeps the input's type (an input is declared string, int or bool, so float and null cannot come from an input), `{{ ds }}` and `{{ partition }}` bind as a date, `{{ logical_date }}`, `{{ data_interval_start }}` and `{{ data_interval_end }}` as a timestamp. An integer larger than i64 has no bind: it is refused with "`params.x` is too large for a bound number". The engine gets the statement and the values apart; nothing a value holds is ever read as SQL. A statement without a template is sent as written. A template is accepted only where a value may stand; everything else is `param_invalid` at `steps[i].params.sql`:
  - Inside a string literal (`'…'`, `"…"`), a quoted name (`` `…` ``), or a comment (`--`, `#`, `/* … */`), glued to another word (`a{{ ds }}`, `{{ ds }}b`, or two templates side by side), after a name keyword (`FROM`, `JOIN`, `INTO`, `TABLE`, `VIEW`, `SCHEMA`, `CATALOG`, `DATABASE`, `UPDATE`, `INSERT`, `DELETE`, `MERGE`, `TRUNCATE`, `ALTER`, `DROP`, `CREATE`, `RENAME`, `AS`) or as part of a dotted name (`t.{{ params.c }}`): "a template in `sql` must stand where a value goes: not in a string, a quoted name or a comment, not as a table, column or alias name, and not next to another word".
  - A string literal, quoted name or comment that is not closed: "`sql` has a string, a quoted name or a comment that is not closed".
  - Another template syntax (`{% … %}`): "`sql` takes `{{ params.x }}` or another run variable for a value, no other template syntax".
  - `{{ secret('…') }}`: "`secret()` cannot be used in `sql`: a statement binds values, it never opens a secret".
  - An unknown name, such as `{{ vars.x }}`: "unknown variable `vars.x`". `{{ outputs.<step>.<key> }}` passes validate, and a run refuses it with "… is not available: step outputs are not supported yet".
  - A list or map value cannot be bound: "`params.x` has no value" (`param_invalid`), raised when the plan is made (Run now), not at validate; validate accepts the step. A Run now request whose `vars` gives a value of another JSON type than the input declares is `invalid_vars` before the plan. A bound number that is not finite, or a bound text with a NUL, fails the step before the statement is sent.
  - A `?` written next to a template: "`sql` cannot hold a `?` next to a template: write a template for each value". More than 32 templates: "`sql` binds at most 32 values".
  - The reserved name `__egret_bind_` anywhere in the statement: "`sql` cannot hold the reserved name `__egret_bind_`".
  - A key named `sql_binds` written in the file's `params`: `param_invalid` at `steps[i].params.sql_binds` with "`sql_binds` is set by the plan, not by the file".
- **Trino.** The statement with `?` goes in the `X-Trino-Prepared-Statement` header (`egret_bind=<percent-encoded statement>`) and the request body is `EXECUTE egret_bind USING <typed literals>`. A text is a `'…'` literal with `'` doubled; numbers and booleans are spelled from the typed value (`TRUE`, `FALSE`, an integer, `DOUBLE '…'`); a date is `DATE 'YYYY-MM-DD'`, a timestamp `TIMESTAMP 'YYYY-MM-DD HH:MM:SS… +zz:zz'`, and null becomes `NULL`. A bound value never appears in the statement; a statement without a template is sent as written.
- **StarRocks.** `sql.query` does not run on a StarRocks connection: its statement gate accepts only the WAP housekeeping statements egret builds itself, so the step fails with `refusing a statement egret did not build` (bound or not). Use [`wait.sql`](#waitsql-and-waithttp) on StarRocks for a bound probe, or run the statement on a Trino connection.
- **Cancel does not stop the statement.** Cancelling the run, or a timeout, ends the step in egret; a statement the engine already started may keep running there.
- **Engine errors.** A failed statement shows the engine's first line (at most 300 characters). Where the engine echoes the statement, or a line of it, that copy is replaced with `<sql>` before the reason is stored. A table or column name the engine names on its own stays, so a reason can still tell you what to fix.
- **Nothing is kept from the result.** The step's `outputs` holds a short hash of the statement and the elapsed time, no rows and no SQL. The audit event `dbt.pipeline.step.sql` holds the step id, type and status only, and the run log shows `sql.query <connection>`, not the text.

### `wait.sql` and `wait.http`

Sensors. They ask the same question every `interval_s` seconds until the answer is yes, and end as `timed_out` when `timeout_s` runs out first. Cancelling the run stops them at once.

```yaml
partition:
  kind: daily
  timezone: UTC
  start: 2026-01-01
inputs:
  - name: region
    type: string
    default: eu
steps:
  - id: landed
    type: wait.sql
    params:
      connection: warehouse
      catalog: lake
      sql: SELECT count(*) > 0 FROM raw.orders WHERE region = {{ params.region }} AND day = {{ ds }}
      interval_s: 60
      timeout_s: 7200
  - id: partner_ready
    type: wait.http
    after: [landed]
    params:
      url: https://api.example.com/status
      headers:
        Authorization: "Bearer {{ secret('partner_token') }}"
      expect: [200]
      json_path: data.state
      json_equals: ready
      interval_s: 120
      timeout_s: 86400
```

On a StarRocks connection (`warehouse` above is a placeholder name from your workspace) the probe sends `SELECT count(*) > 0 FROM raw.orders WHERE region = ? AND day = ?` and its two values through the MySQL binary protocol on every poll; on a Trino connection the same statement goes as a prepared statement with `EXECUTE … USING` on every poll. No value is pasted into the text.

| Param | Applies to | Meaning |
| --- | --- | --- |
| `connection`, `catalog`, `sql` | `wait.sql` | As in [`sql.query`](#sqlquery): one statement, meant as a read-only probe (egret checks only that it is one statement, not that it is read-only); a template stands where a value goes and is bound as a parameter on every poll, never pasted into the text. Works on Trino and StarRocks connections. |
| `url`, `headers` | `wait.http` | As in [`http.request`](#httprequest). The call is always a `GET`. |
| `expect` | `wait.http` | Statuses that count as yes. Default: any `2xx`. |
| `json_path` | `wait.http` | Names and `[n]` indexes joined by dots (`data.items[0].state`, an optional `$.` in front), at most 200 characters, read from a JSON body of at most 256 KiB. |
| `json_equals` | `wait.http` | A text, number, boolean or null the value at `json_path` must equal. Without it the value must exist and be true as defined below. |
| `interval_s` | both | Required, 30 to 86400, and not longer than `timeout_s` (otherwise `param_invalid`). |
| `timeout_s` | both | Required, up to 172800 (48 hours). The step's own limit, inside the run's. |

- **What counts as yes.** `wait.sql`: the first cell of the first row is true, which means it is not null, `false`, `0`, an empty text, `"0"` or `"false"`. No row is no. `wait.http`: the status is in `expect` and, if `json_path` is given, the body matches.
- **Failed probes.** A probe that cannot be answered (the engine or the host is down, a bad body) is tried again at the next interval. Three in a row fail the step with the last reason. A refused host or a missing connection fails it at once.
- **Same rules as the steps they reuse.** `wait.sql` runs as the run-as principal, needs `query:run` of whoever validates or releases the file, and has the findings `connection_unknown` and `connection_not_permitted`. A template in its `sql` has the same rules and findings as in `sql.query`, and every poll sends the same text and the same values apart. `wait.http` goes through the egress guard (`host_not_allowed`), and `secret('NAME')` in a header needs `workflow:use_secrets` (`secret_not_permitted`).
- **Nothing is kept.** `outputs` is `{polls, waited_s}`; no rows, body or SQL. Each attempt is audited as `dbt.pipeline.step.wait` with the step, its type and its status.

:::note v1 limit
A sensor holds a worker for its whole wait (up to 48 hours), like `wait.time`. Rescheduling a sensor instead of holding it is planned.
:::

### `wait.object`

```yaml
steps:
  - id: landing_ready
    type: wait.object
    params:
      location: raw-landing
      key: "orders/{{ ds }}/_SUCCESS"
      interval_s: 60
      timeout_s: 14400
      soft_fail: true
  - id: build
    type: dbt.build
    after: [landing_ready]
```

A `wait.object` step checks one object (HEAD) or a prefix (a listing of at most two keys) in a storage connection of the workspace. It is the Egret step for Airflow's `S3KeySensor` / file sensor: `poke_interval` maps to `interval_s`, `timeout` to `timeout_s`, and `soft_fail` to `soft_fail`.

| Parameter | Meaning |
| --- | --- |
| `location` | Required. The `name` of a storage connection of the workspace: 1–128 characters, written as it is (no `{{ }}` variable or secret). See [Storage permissions](#storage-permissions-for-waitobject). |
| `key` | Required. Object key relative to the connection's Key prefix, at most 1024 characters. A key ending in `/` is a prefix and is done when at least one object lies under it. May hold run variables such as `{{ ds }}`; never `secret()`. |
| `min_size_bytes` | Optional, 1 to 1099511627776 (1 TiB). Objects only: done when the object is at least this large. Refused when `key` ends in `/`. Default: any size, including 0. |
| `interval_s` | Required, 30 to 86400, at most `timeout_s`. Seconds between two probes. |
| `timeout_s` | Required, 1 to 172800 (48 hours). The step's own wait budget. |
| `soft_fail` | Optional boolean, default `false`. When the wait times out, skip this step and the steps after it instead of failing the run. |

- **Done.** The step succeeds when the object exists and is at least `min_size_bytes` (when given), or when a key ending in `/` has any object under it (`head` for one object, `list` with at most two keys for a prefix). `outputs` is `{polls, waited_s}` only; no key, bucket, endpoint, size or listing is kept.
- **Key rules.** The key goes through the same rules as the Storage browser, relative to the connection's Key prefix: no `.` or `..` segment, no empty segment (a leading `/` or `//`), no backslash and no control character, including after percent-decoding. The rules are checked with each `{{ … }}` replaced by `x` before plan time, after rendering at plan time, and again on each probe. A key in a prefix the platform keeps for its own data (stored query results, Data App sources, workflow files) is refused with `location_not_permitted`.
- **Time limit.** Three numbers bound a wait: the step's `timeout_s`, what is left of the run's budget, and 60 seconds for one probe; the smallest wins, and the last probe is not started after the deadline. `interval_s` is cut to what is left, so the last sleep does not overshoot. When `timeout_s` passes the step ends `timed_out` (reason none), or with `soft_fail: true` it ends `skipped` with reason `wait_timed_out` and `outputs` `{soft_failed: true, polls, waited_s}`. Cancelling the run stops the wait at once and ends the step `cancelled`.
- **Errors.** A store failure that may pass (unreachable, 5xx) is tried three times in a row and then ends the step `error` with `storage_unavailable`. These end the step at once with `error`: `location_unknown` (the connection was deleted, renamed, or is not bound to a warehouse of this workspace), `location_not_permitted` (the run-as account may no longer read storage, or the key is in a platform system prefix), and `key_invalid` (the rendered key breaks the key rules). Nothing the store says (bucket, endpoint, key text, error text) leaves the probe or appears in the step error, outputs, log or audit.
- **Checking and release.** `validate` and `release` report `location_unknown` (`no storage connection of this workspace has this name` at `params.location`), `location_not_permitted` (`you may not read this workspace's storage` at `params.location`, or `this key is in a prefix the platform keeps for its own data` at `params.key`), and `key_invalid` (`key is a plain object key: no .. or empty segment, no backslash` at `params.key`). A missing or malformed parameter is `param_invalid`; a key over 1024 characters is `limit_exceeded` (`key is at most 1024 characters`).
- **Time zone and DST.** `{{ ds }}` in `key` is the partition day in the pipeline's partition time zone, the same value a `dbt.build` step gets. The key is rendered once when the run is planned and does not change mid-wait, even past midnight; on a 23-hour or 25-hour DST day the day is still the date of the partition.
- **One probe at a time.** A waiting step never has more than one probe in flight.

#### Storage permissions for `wait.object`

Storage connections are global, and a workspace may probe only a connection bound to one of its own warehouses. A connection of another workspace, or one no warehouse of this workspace uses, is `location_unknown`.

The permission is **platform-scope `storage:read`**, not a workspace role:

- At **validate and release**, the person doing it must hold `storage:read`; otherwise the finding is `location_not_permitted` at `params.location`.
- At **run time**, the environment's run-as service account (a workspace service account of this workspace) must hold platform `storage:read`, for example through the platform role `data_steward` (or `platform_admin`). Workspace roles such as `ws_admin` and `ws_editor` do **not** include `storage:read`, so giving the service account `ws_admin` is not enough. The check runs again on every probe: a right taken back stops a running wait with `location_not_permitted`.
- A pipeline's service account is never a platform admin, so the platform's own prefixes in the platform bucket are never probeable by `wait.object`.

The probe is read only: one `head` or one `list` of at most two keys, and never `get` or a write. Each attempt is recorded with the existing `dbt.pipeline.step.wait` audit entry carrying the step, its type and its status.

On a run that fails with `location_not_permitted`, `location_unknown`, `key_invalid` or `storage_unavailable`, the run page shows a plain sentence instead of the raw code and keeps the code in small text for support. `location_not_permitted` reads **The run-as service account of this environment lacks the platform storage:read permission. A platform admin must grant it (for example the data_steward role).** and links to [Storage permissions for `wait.object`](#storage-permissions-for-waitobject). Any other code is shown as the server sent it.

![A wait.object run that failed with location_not_permitted: the sentence, the raw code for support and this section's link, light](/img/platform/dbt-studio/wait-object-run-error-light.png)
![The same failed wait.object run, dark](/img/platform/dbt-studio/wait-object-run-error-dark.png)

#### `wait.object` in the pipeline editor

`wait.object` is in the **Wait** group with the label **Wait for a file**, and its step summary is `<location> / <key>`. The form offers **Storage location** as a picker of the platform's storage connections (connections not attached to one of this workspace's warehouses are refused at validation; free text when the list cannot be read, and a stored name that is no longer listed is kept and flagged), **Object key or prefix (ends with /)**, optional **Minimum size (bytes)** (hidden for a prefix key), **Check every (seconds)**, **Time limit (seconds)** and the **Skip the rest if this times out** checkbox. The same `soft_fail` checkbox is on `wait.sql`, `wait.http` and `wait_asset`.

![The wait.object form with the soft_fail checkbox, light](/img/platform/dbt-studio/wait-object-light.png)
![The wait.object form with the soft_fail checkbox, dark](/img/platform/dbt-studio/wait-object-dark.png)

## The `script.container` step

A `script.container` step runs shell commands in a container and succeeds when the commands exit with 0.

```yaml
steps:
  - id: load
    type: script.container
    params:
      image: python:3.12-slim
      timeout_s: 900
      commands:
        - python load.py
      env:
        API_TOKEN: "{{ secret('load_token') }}"
```

- **`image`** (required, no template), **`commands`** (1 to 50 lines, 64 KiB in all) and **`env`** (up to 32 names, 8 KiB a value). **`timeout_s`** goes in `params` and is required: 1 to 3600 seconds (the editor fills in 600). Without it the file is `timeout_required`.
- **Variables.** A line of `commands` and a value of `env` may use the run's variables (`{{ ds }}`, `{{ params.day }}`, see above). Nothing deeper is rendered, and neither is `image` or any other key: a variable there is `template_not_rendered_here` (or, for `image`, `param_invalid`). A value pasted into a command must be one shell word: only ASCII letters, digits and `_ . : + @ / = , % -`, not empty, and **not starting with `-`** (so a value can never be read as an option, such as `--config=/x`); any other value (a space, a quote, `;`, `$`, `*`, `?`, `~`, `&`, `(`, a newline, a letter outside ASCII such as `é`) refuses the run with `param_invalid` before the container starts. A value may hold `..` or `/`: it is not checked as a path, so a command that uses it as a file name must check it itself. Values in `env` are not shell text, so they may hold any character except `{` and `}`. `secret('name')` is opened in `env` only: in a line of `commands` it is refused with `param_invalid` when the pipeline is checked (put the secret in `env` and read it from the environment in the command).
- **Who may write it.** The author needs `pipeline:script` (`ws_admin` only). A file without it is `script_disabled`, both in the editor check and in a release.
- **Where it runs.** The workspace feature `workflow_containers` must be on and the image must match the allowlist `workflow.plugin_configurations` (`allowed-images`; empty allows no image). Otherwise the file is `script_disabled` or `image_not_allowed`. The check is made again when the step starts.
- **No network.** The container starts with `--network none` and is always deleted when it ends. Only the Docker runner can enforce this. On Kubernetes the step is refused rather than run with network.
- **No credentials by default.** The container gets neither the environment's warehouse credential nor the run-as principal's token. The only secrets it sees are `secret('name')` calls the author wrote in `env`, which need `workflow:use_secrets` (otherwise `secret_not_permitted`). Secret values are masked in the log tail kept with the step.
- **Result.** The step's outputs are `exit_code`, `lines` and `log_tail` (the last lines, at most 4 KiB). A non-zero exit fails the step with the exit code and the last line.
- **Cancel and timeout.** Cancelling the run, or the step's timeout, stops and removes the container.
- **Limit.** If the server dies while a container runs, nothing removes it: the workflow sweeper only looks at containers of workflow runs. Remove it by hand (`docker ps` shows the run id in its name).

## Move your workflows to pipelines

The report lists the workflows people wrote in the workspace and says, for each, whether it can become a pipeline. A workflow that can is exported as a **draft** `pipelines/<name>.yml`; one that cannot is listed with the reasons. Egret's own hidden schedule flows and trashed workflows are not listed.

- **Read-only.** Nothing is stored. The workflow is not changed, disabled or deleted, and no trigger is added: the draft carries only the workflow's own schedules. To use it, commit the file to the project and deploy it like any pipeline (`pipeline:manage`).
- **Who.** `GET /api/ws/{workspace}/dbt/projects/{id}/pipelines/legacy-flows` (the report) and `POST .../pipelines/legacy-flows/{flow}/export` need **both** `dbt:develop` and `workflow:read`: the draft shows the workflow's source. A secret appears only as the reference `{{ secret('NAME') }}`, never its value. Each export is audited as `dbt.pipeline.legacy_flow_export` (ids and names, never the source). The project only says where the draft will live; the report is of the whole workspace.
- **One reason is enough.** A workflow maps only if everything in it has an equivalent, otherwise the draft would silently drop behaviour. A not-mappable export answers `mappable: false` with every reason and no draft.
- **The draft is a start.** Steps run one after another in the order of the tasks. `errors` and `warnings` are what **Validate** says about the draft. An `egret.sql` task has no `catalog`, so the draft leaves it empty and Validate reports `param_invalid` until you pick one.

| Workflow | Pipeline |
|---|---|
| `egret.sql` (`fetchType: NONE`, plain SQL) | `sql.query`; `database` becomes the connection name |
| `flow.Sleep` | `wait.time` (`timeout_s` = duration + 60 s) |
| `http.Request` (GET, POST, PUT, PATCH, DELETE) | `http.request`; `uri` is `url`, `contentType` a `Content-Type` header |
| `scripts.shell.Commands` / `egret.container` | `script.container` |
| `dbt.cli.DbtCLI` (`dbt build`, `run`, `test`, `seed`, `snapshot`, `source freshness` with `--select`/`--exclude`) | the matching `dbt.*` step |
| `Schedule` trigger (`cron`, `timezone`) | `schedule` trigger (a disabled one is left out, with a note) |
| `allowFailure: true` | `on_failure: continue` |
| `timeout` | `timeout_s` |
| `disabled: true` task | left out, with a note |

| Reason `code` | Meaning |
|---|---|
| `source_invalid` | Not valid YAML, or not a flow |
| `flow_property_unsupported` | A flow key with no equivalent: `inputs`, `outputs`, `concurrency`, `sla`, `pluginDefaults`, … |
| `error_handlers_unsupported` | `errors`, `finally` or `afterExecution`. Use `on_failure` on a step |
| `trigger_unsupported` | A trigger that is not a schedule (webhook, flow, polling) |
| `trigger_option_unsupported` | A schedule option with no field (`backfill`, `recoverMissedSchedules`, …) |
| `task_type_unsupported` | A task type with no step type (`Log`, `Return`, `Fail`, Python scripts, Data API, reports, other plugins) |
| `flowable_unsupported` | `Parallel`, `If`, `Switch`, `Dag`, loops, `Subflow`, `Pause`, … Steps run one after another only |
| `property_unsupported` | A task key with no equivalent (`runIf`, `taskRunner`, `options`, …) |
| `retry_unsupported` | `retry:` on a task. Pipeline steps have no retries |
| `template_unsupported` | `{{ }}` in SQL, a URL, a command or an `env` value, or anything but a whole `{{ secret('NAME') }}` in an HTTP header or body |
| `value_unsupported` | A value the step does not accept: a method, a duration (ISO 8601, at least one second, a wait of at most 48 hours), a missing image, a dbt option other than `--select`/`--exclude` |
| `sql_rows_unsupported` | `egret.sql` keeps rows (`fetchType` other than `NONE`); `sql.query` keeps none |
| `connection_unknown` | The `database` is no connection of the workspace |

The report lists at most 1000 workflows, newest first, and says when it cut the list (`truncated`).

## Selector preview

:::note Preview
Platform issue #1124. The route and the editor's count are checked against an in-memory mock of the API and by the route's own tests; the count has not been seen against a real project with a stored manifest.
:::

`GET /api/ws/{workspace}/dbt/projects/{id}/pipelines/selector-preview` counts the models, seeds and snapshots a dbt selector matches. It reads a manifest that is already stored and never compiles, so it is quick and changes nothing. It needs `dbt:read` (`ws_admin`, `ws_editor`); without it, or when dbt Studio is switched off for the workspace, the answer is `403`.

| Query | Meaning |
|---|---|
| `select` | The dbt selector. Empty means every model. |
| `exclude` | A selector to take away from the result. |
| `ref` | `release:<n>` (a positive number) or `branch:<name>`. `branch:` works for the project's default branch only. |
| `env` | An environment id. Used when `ref` is not given. |

**Which manifest is read.** The `ref` if given. Else, with `env`, the release that environment pins; an environment with no pin uses the manifest of its own newest successful run. Else the project's newest release. A release's manifest is compiled lazily, so a release nobody has opened or built may have none yet.

```json
{
  "count": 4,
  "models": [{"unique_id": "model.shop.fct_revenue", "name": "fct_revenue", "path": "models/marts/fct_revenue.sql"}],
  "truncated": false,
  "source": {"ref": "release:12", "sha": "9f3c2a1d0e…"}
}
```

`count` is every match, `models` holds the first 50 and `truncated` is true when there are more than 50. `source.ref` is `release:<n>` or `branch:<default branch>` and `source.sha` is the commit the manifest came from.

**What a selector can say.** Names and globs (`stg_*`), `tag:`, `path:` and `name:`; the graph operators `+x`, `x+`, `N+x`, `x+N` (N up to 20) and `@x`; a space for union and a comma for intersection. A bare value with a `/` is read as a path. `exclude` takes the same syntax. Only letters, digits and `_ . : + @ * / ,` `-` and spaces are allowed, and nothing may start with `-`. A selector has at most 100 comma-separated parts, 50 space-separated terms and 500 characters; the limits apply to `select` and `exclude` each on its own. A bare value is a name, so a directory or package name such as `staging` matches 0 models: write `path:staging`.

**Answers**

| Status | Code | When |
|---|---|---|
| 400 | | `ref` is not `release:<n>` or `branch:<name>`, or `env` is not an id |
| 403 | | No `dbt:read`, or dbt Studio is switched off for the workspace |
| 404 | | The project, the release in `ref` or the environment is not in this workspace |
| 409 | `manifest_unavailable` | There is no manifest to read: the release has none yet, a branch other than the default was asked for, an environment without a pin has no successful run with a manifest (or that run recorded no commit), the manifest is over 32 MiB or cannot be read, or it has no dependency graph and the selector uses `+` or `@`. Build or release first |
| 422 | `selector_invalid` | The selector is malformed or over a limit, or the preview does not count it: any method other than `tag:`, `path:` and `name:` (`source:`, `config:`, `state:`, `result:`, `resource_type:`), or a bare value with a `.` (a package, a fqn or a file name) |

The `422` message is the server's own and starts with `invalid selector: ` or `not supported in the preview: `. When it is about one box it names it, for example ``invalid selector: exclude has more than 50 terms``.

### The count in the pipeline editor

Select a dbt step in the editor (dbt build, run, test and the other dbt commands) and a line under **Select** says how many models the step matches, for example **Matches 4 models.**, with the first 6 names below it, and **+N more** when it matches more than 6. The editor asks for the newest release; it passes no `ref` or `env`. It counts again about half a second after you stop typing in **Select** or **Exclude**.

![The Select box of a dbt step with its match count and the first model names](/img/platform/dbt-studio/selector-count-light.png)

| The line says | Why |
|---|---|
| **Counting…** | The answer is on its way. |
| **Matches 1 model.** / **Matches 4 models.** | The count. With more than 50 matches it adds *(showing the first 50)*. |
| **There is no manifest to count against yet. Build or deploy this project first, then the count appears here.** | `409 manifest_unavailable`. |
| The server's reason, in red under **Select** or **Exclude** | `422 selector_invalid` that names the box it refused (for example `exclude has more than 50 terms`). A reason that names neither box is shown on the count line. |
| **The release, branch or environment this count looks at is not valid.** | `400`. |
| **Fix the select to see the count.** / **Fix the exclude to see the count.** | The box named in the sentence has the problem; the reason is shown under that box. |

The count needs `dbt:read`; for someone without it the line stays on **Counting…** and the rest of the editor works. The count is a hint: **Valid** on the page comes from the pipeline check, and the run itself decides what the selector matches.
