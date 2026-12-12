---
sidebar_position: 16
---

# Pipelines (preview)

A pipeline is a file, `pipelines/<name>.yml`, in the dbt repository. It lists steps (dbt commands, a wait for another pipeline's asset, a notification), when to start, and an optional daily partition. The copy that runs is the one stamped into the release an environment pins, never the branch.

:::warning Preview
Platform PR #1078 (depends on #1065) makes the read side real: list, open, validate, convert and step types. Run now, rerun, partitions and backfills are described in [Run now and rerun](./pipeline-run-now) and [Backfills](./backfills). On a server where `dbt.job_executor = none` they answer `503 dbt_not_configured` after their permission check, and the screens say that dbt is not switched on. Only **pools** (list, create, change, delete), the workspace **Runs** list and the editor's selector count (`selector-preview`) still answer `501 not_implemented`. The Runs list screen below is shown on a mock for that reason; the screenshots are not from a live stack. The partition grid (days that are Missing, Failed or Done) reads from a real route and is described under [Start a backfill](./backfills#start-a-backfill); a pipeline's own list of runs has no page of its own yet. Nothing here is verified against a running pipeline.
:::

## Permissions

| Permission | What it allows | Default roles |
|---|---|---|
| `dbt:read` | Read pipelines and pools. Every dbt permission below also needs it | `ws_admin`, `ws_editor` |
| `dbt:run:read` | Read the workspace **Runs** list, a pipeline's partitions, backfills and run results (each also needs `dbt:read`). CI runs inside the list also need `dbt:cr:read`; without it they are left out, not refused | `ws_admin`, `ws_editor` |
| `dbt:develop` | Validate a pipeline file and convert it between the form and YAML | `ws_admin`, `ws_editor` |
| `pipeline:manage` | Run now, rerun, pause and resume a pipeline. Run now and rerun also need `dbt:job:run` | `ws_admin` |
| `pipeline:backfill` | Plan a backfill, start it, pause, resume, cancel and rerun its failed partitions. Approving or rejecting a backfill does not need it: it needs `dbt:deploy` and a place in the environment's access list (**can approve**), as for a deployment | `ws_admin` |
| `dbt:manage` | Create, change and delete concurrency pools | `ws_admin` |

`pipeline:manage` and `pipeline:backfill` are granted to `ws_admin` only. To let another role use them, add them to a custom role under **Manage → Roles**.

Pausing a pipeline turns its triggers off in one environment. **Run now** and backfills still work while it is paused. Every permission change and every run, pause, backfill decision and pool change is written to the audit log.

## Runs

**Runs** in the DBT section of the sidebar lists the runs of every project in the workspace: pipelines, jobs and backfills, newest queued first. It shows the last 24 hours until you pick another period. This is a different screen from the **Runs** tab of one project, described in [Runs](./runs), which lists the runs of a single job.

:::warning Preview
The route behind this list still answers `501 not_implemented` after its `dbt:run:read` check, so on a real server the screen says "Runs are not available on this server yet." and shows no rows. The screenshots below come from the Playwright mock with sample data.
:::

![Runs list, light](/img/platform/dbt-studio/runs-list-light.png)
![Runs list, dark](/img/platform/dbt-studio/runs-list-dark.png)

- **Status.** A run that is queued and waiting for a pool or an asset shows **Waiting**, with the reason and its place in the queue under the name. A failed run shows the model that failed and a short error.
- **Backfills.** A backfill row says how many partitions are done and how many failed. Open the arrow to see its partitions.
- **Filters.** Model, pipeline, project, environment, status, who started it and period. **Environment** shows only when one project is in view (you picked it, or the workspace has only one) and you have `dbt:environment:read`; without that permission the filter is not shown. They are kept in the address, so you can share the link. **Clear filters** resets them.
- **CI runs** are hidden by default. Switch on **Include CI** to see them; the switch shows how many are hidden. It appears only if you have `dbt:cr:read`. A CI row opens its change request.
- **If one source fails,** the rows of the others stay, and a message says which source could not be loaded, with a **Retry** button.

On a narrow screen the environment, release and trigger move under the run name.

![Runs list on a narrow screen, with a backfill and CI runs open](/img/platform/dbt-studio/runs-list-narrow.png)

## A pipeline run

Click a pipeline run in **Runs** to open it. A job run opens the same page without the pipeline parts. **Back to runs** returns to the list with the filters you had, and **Runs** stays lit in the sidebar. The run page reads the project's run routes, which are real; the screenshots below still come from the Playwright mock with sample data, and the workspace **Runs** list that leads here still answers `501` (see above).

![A failed pipeline run, light](/img/platform/dbt-studio/run-detail-failed-light.png)
![A failed pipeline run, dark](/img/platform/dbt-studio/run-detail-failed-dark.png)

- **A failed run opens on the error.** The banner names the model or test that failed, the first line of the dbt error, the step, the file and line, and when. If the pipeline has failed since an earlier release, it says since which one.
- **Rerun.** **Rerun from start** and **Rerun from failed model** are described in [Run now and rerun](./pipeline-run-now#rerun); they need `pipeline:manage` and `dbt:job:run`. Without them the buttons stay on the page but are off, and the page says which permission is missing; they are also off, with the reason, when the environment has moved to another release or the results were deleted. **Rerun from failed model** is shown only when the run failed on a model or a test; for any other failure only **Rerun from start** is offered. A rerun opens as a new run that links back to this one, and shows in **Runs** when you go back.
- **A queued run is not an error.** It says what it waits for, a pool (with its place in the queue) or an asset, and starts by itself.
- **Steps** show each step of the pipeline and its log. The failed step opens first; a queued run opens none.
- **Models** lists the models, seeds and tests of the run, failures first, with their time and row count. Before the run starts it says "Models appear when the run starts."
- **Inputs** show the partition, whether it was a full refresh, the variables and the account the run ran as.

![Model results, inputs and artifacts of a run](/img/platform/dbt-studio/run-detail-models-light.png)

On a narrow screen the sidebar shrinks to icons and the page uses the full width.

![A run waiting for a pool, on a narrow screen](/img/platform/dbt-studio/run-detail-waiting-narrow.png)

## Edit a pipeline

There are two ways in. On a pipeline's page, **Edit** opens the editor. On the page of a pipeline run, **Open pipeline** (shown with `dbt:read`) opens it too. The **Open pipeline** button on a backfill page goes to the pipeline's own page, not to the editor. The address of the editor is `/explore/<workspace>/dbt/<project>/pipelines/<name>/edit`. The tab and the step you are on are in the address, so a reload or a shared link opens the same place. You need `dbt:read` to look at it and `dbt:develop` to change it. Without `dbt:develop` the editor is read-only and says so, and the check (**Valid** or **problem**) does not run, because checking a pipeline needs `dbt:develop`.

![The pipeline editor, Design tab](/img/platform/dbt-studio/editor-design-light.png)

- **Design** lists the steps in order. Steps that do not wait for each other sit in one row, and the rows follow the order the pipeline runs (a step with nothing ticked in **Runs after** is in the first row). For now steps still run one at a time, also those in one row. Pick a step to change it on the right: its name, its command, and the fields that command needs. A dbt step has **Select** and **Exclude**, and says how many models the selector matches ("Matches 4 models"). A wait step has the **Asset** and how many minutes to wait (from 1 to 2880, which is 48 hours). An empty **Asset** is a problem: "Choose the asset to wait for." A notify step has the **Channel**. **Runs after** ticks the steps this one waits for. **Add step** adds one (up to 30; at 30 the page says so), **Remove step** deletes it. If you change a step to a command that cannot keep what you filled in, the page asks first. Switching between dbt commands keeps **Select** and **Exclude**.
- **Triggers and partition** shows the schedule, the asset trigger, the partition and the pool. This card is read-only: change them in **Code**.
- **Code** shows the YAML. Edit it and go back to Design: the form reads your change. If the YAML has a syntax error you stay in Code and the page says so. If the server cannot read it for another reason, the page says that instead and you also stay in Code. Going from Design to Code works the same way: if the form cannot be turned into code, you stay in Design and are told.
- **Full refresh** cannot be set in the file. Choose it when you run the pipeline.

The badge next to the name checks the pipeline after every change: **Valid**, or **1 problem**. If the check itself fails (the server is down, does not have it yet, or refuses you), the badge says **Could not check**, the page tells you why and has **Try again**; the pipeline is not shown as valid. The list under the editor names each problem and where it is, a step or a line; click one to jump there. A problem under a step is also shown in its form. While there is a problem, or the check did not run, **Copy YAML** is off and the page says why. If the form cannot be turned into YAML, nothing is copied and you are told.

![A problem under a step and in the list](/img/platform/dbt-studio/editor-problem-light.png)

If the file has comments, the form would drop them, so Design is locked and the page says "Change it in Code".

![The Code tab](/img/platform/dbt-studio/editor-code-light.png)

On a narrow screen the step form moves down, under the **Triggers and partition** card.

![The editor on a narrow screen](/img/platform/dbt-studio/editor-design-narrow.png)

Your edits are only on this page. Closing or reloading the tab asks you first; leaving through a link in Egret does not, so copy the YAML before you go. The editor does not save yet. Copy the YAML into `pipelines/<name>.yml` in Studio and open a change request as usual.

:::note
Open, check and convert are real routes on the server. Only the model count of a selector (`selector-preview`) still answers `501 not_implemented`; the editor then says "The server cannot count the models yet." under **Select** and **Exclude**, and everything else keeps working. If a pipeline cannot be opened because that route answers 501, the editor says "Pipelines are not available on this server yet." The screenshots are shot on a mock of the API, with the count working, and the editor has not been tried against a running server.
:::

## Limits and known issues

- The preview supports daily partitions only.
- The editor does not save or open a change request yet; copy the YAML into Studio.
- The editor cannot change triggers, partition or pool: they are shown only, and changed in **Code**.
- Selectors are not counted yet: the server answers `501` for the model count.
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
