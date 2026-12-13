---
sidebar_position: 17
---

# Backfills

A backfill runs a [pipeline](./pipelines) for a range of days. It is how you fill days that are missing or failed, or rebuild a range after a change. Each day (a partition) is its own run, and at most **Max parallel** days run at the same time.

:::note
The server rules below are read from the platform code, not from a running stack. Without a configured dbt executor, starting a backfill answers `503 dbt_not_configured`. The screenshots are from the Playwright mock.
:::

## Permissions

| What you do | You need | Also |
|---|---|---|
| Preview and start a backfill | `pipeline:backfill` and `dbt:job:run` | Your place in the environment's access list |
| Pause, cancel | `pipeline:backfill` | Your place in the environment's access list |
| Resume, rerun a day, rerun every failed day | `pipeline:backfill` and `dbt:job:run` | Your place in the environment's access list |
| Choose the models to build yourself (`select_override`) | `pipeline:manage` as well | |
| Approve or reject | `dbt:deploy`, and allowed to approve in the environment's access list | Not the person who asked |

Resume and rerun start runs, so they also need `dbt:job:run`; pause and cancel do not. Only a missing `pipeline:backfill` turns the buttons off (the tooltip names it). **Resume**, **Rerun this day** and **Rerun all failed** stay on when you lack `dbt:job:run`: the server refuses them with `403` and the screen says **You do not have permission for this.** The same `403` comes when the environment's access list leaves you out. Approve and reject check `dbt:deploy` first, then the access list.

## Start a backfill

1. Open a pipeline that has a daily partition. On a day that is **Missing** or **Failed** in the partition grid, press **Backfill from here**, or press **Backfill** at the top.
2. Set **From** and **To**, then **Which days**: **Only missing and failed** or **All in range**.
3. Optional: **Models to build (optional)** limits the models; **Max parallel** is how many days run at once (a whole number, at most 8); **Full refresh** rebuilds every table from scratch.
4. Press **Preview**. Nothing runs yet.
5. Read the plan and press **Continue**.
6. In production, type the pipeline's name to confirm.
7. Press **Run backfill**. When the backfill needs an approval the button reads **Request backfill**.

![The Backfill dialog, step 1 of 3: Range](/img/platform/dbt-studio/backfill-range-light.png)

The server answers `201 Created` and the backfill page opens. The page polls every 3 seconds while the backfill is active.

### The plan

The plan counts days: **to build**, **skipped** (**Skipped, already built**: the day already succeeded on this release, only with **Only missing and failed**) and **blocked** (**Blocked, input not ready**: an upstream asset the pipeline waits for is not published; the plan names it). It also shows any warnings.

| The plan says | What it means |
|---|---|
| **The number of models and the time are not known yet.** | The plan has no model count (`models_count` is 0): the release the environment pins has no stored manifest yet, the manifest cannot answer the selector, or the pipeline selects no model |
| `N model runs, about … at M at a time (from the last runs)` | Models and time come from the last runs. Only appears when the server sends a time estimate; today it never does (`estimate_s` is `null`), so a plan with a model count shows the next line |
| `N model runs, no estimate yet (no earlier runs)` | The model count comes from the manifest of the release the environment pins; the server sends no time estimate yet |
| **Nothing to run in this range.** | Every day is skipped or blocked. **Continue** stays off |

![The dry run step for a range with nothing to run](/img/platform/dbt-studio/backfill-nothing-to-run-light.png)

When the plan has no model count (`models_count` is 0: the manifest was not read, or the pipeline selects no model), the line says **The number of models and the time are not known yet.** instead of `0 model runs`. It also applies to a range with nothing to run: the screenshot of the **Nothing to run** step above, with its `N model runs` line and **Models:** list, is how the screen looks when the server sends a model count:

![The dry run step when the number of models is not known yet](/img/platform/dbt-studio/backfill-not-known-yet-light.png)

A plan is valid for 15 minutes and only for the person who asked. Starting a backfill needs the plan of the same request.

![The dry run step: 4 to build, 4 skipped, 1 blocked](/img/platform/dbt-studio/backfill-dry-run-light.png)

### Approval

A production backfill that builds more than one day waits for an approval (**This backfill waits for an approval before it starts.**), as a deployment does. Nobody approves their own request.

![The Confirm step in production: type the pipeline name, Request backfill](/img/platform/dbt-studio/backfill-confirm-light.png)

## The backfill page

The header shows the range, environment, the **release** by name (hover for its id), who started it and the mode. The progress line counts partitions; on a cancelled backfill it also says how many days were **cancelled**.

![A backfill waiting for approval, with the release name in the header](/img/platform/dbt-studio/backfill-release-label-light.png)

## Manage a running backfill

The backfill page shows the range, environment, release, who started it, the mode, the progress and one cell per day.

| Button | What it does |
|---|---|
| **Pause** | Stops starting days; days already running finish. Pausing a paused backfill changes nothing |
| **Resume** | Starts handing out days again |
| **Cancel remaining** | Asks first. Cancels the days not started; days that are running finish. **Keep running** in the dialog leaves everything as it is. It also withdraws a backfill that waits for approval. See [Cancel remaining](#cancel-remaining) for stopping the running days too |
| **Rerun this day** | Queues one day again, also one cancelled before it started |
| **Rerun all failed** | Queues again every failed day and says how many. Shown only when a day failed; off while the backfill waits for an approval |
| **Approve**, **Reject** | Shown only while the backfill waits for an approval. See [Approve or reject](#approve-or-reject) |

![The backfill page, light](/img/platform/dbt-studio/backfill-detail-light.png)
![The backfill page, dark](/img/platform/dbt-studio/backfill-detail-dark.png)

A **Paused** backfill counts as active: it still blocks another backfill over the same days. If the environment moves to another release, the days not started are cancelled.

![A paused backfill, light](/img/platform/dbt-studio/backfill-paused-light.png)
![A paused backfill, dark](/img/platform/dbt-studio/backfill-paused-dark.png)

### Approve or reject

A backfill that waits for an approval shows **Approve** and **Reject**, and a note with how many approvals it needs and how many it has. No day runs until then.

- **Approve** needs `dbt:deploy`. Once the approvals needed are in, the backfill starts.
- **Reject** asks for a **Reason** of 1 to 1000 characters, counted after leading and trailing spaces are removed; **Reject backfill** stays off until there is one. The reason is stored with the decision. A rejected backfill runs nothing and shows **Rejected by NAME** with how long ago and **Reason:** followed by the text that was typed (`rejected_by`, `reject_reason`, `rejected_at` in the API). In the Runs list it is labelled **Rejected**, not **Failed**.
- Both buttons are off for the person who requested the backfill, because the server answers `403 self_approval` to either. The tooltip says so: **You requested this backfill, so someone else has to approve or reject it.** Without `dbt:deploy` the tooltip says **You need the dbt:deploy permission.**
- A backfill that is no longer waiting answers `409 backfill_not_awaiting_approval`.

A backfill that waits for an approval:

![A backfill that waits for an approval, with Approve and Reject, light](/img/platform/dbt-studio/backfill-approval-light.png)
![A backfill that waits for an approval, with Approve and Reject, dark](/img/platform/dbt-studio/backfill-approval-dark.png)

The **Reject this backfill?** dialog with a reason filled in:

![The Reject this backfill dialog, light](/img/platform/dbt-studio/backfill-reject-light.png)
![The Reject this backfill dialog, dark](/img/platform/dbt-studio/backfill-reject-dark.png)

The same backfill for the person who requested it: both buttons are off.

![Approve and Reject locked for the person who requested the backfill, light](/img/platform/dbt-studio/backfill-self-requested-light.png)
![Approve and Reject locked for the person who requested the backfill, dark](/img/platform/dbt-studio/backfill-self-requested-dark.png)

### Cancel remaining

**Cancel remaining** opens **Cancel the remaining days?** The days not started do not run. Days that are running finish. When at least one day is running, the dialog also offers **Also stop the N running days** (`include_running`); ticking it stops those days too. **Keep running** closes the dialog and changes nothing.

![The Cancel the remaining days dialog with Also stop the running day, light](/img/platform/dbt-studio/backfill-cancel-light.png)
![The Cancel the remaining days dialog with Also stop the running day, dark](/img/platform/dbt-studio/backfill-cancel-dark.png)

### Why a button is refused

| Answer | When |
|---|---|
| `409 partition_running` | Rerun of a day whose run is still going |
| `400` | Rerun of a day that was skipped or blocked: it has no run to repeat |
| `409 backfill_not_active` | The backfill is finished, cancelled (also when every day was cancelled because the environment moved to another release) or rejected |
| `409 backfill_awaiting_approval` | Pause, resume or rerun while it waits for an approval; only cancel is possible |
| `409 backfill_not_awaiting_approval` | Approve or reject a backfill that is not waiting |
| `409 conflict` | Approve a second time as the same person: the message says **you already decided on this backfill**. It has no code of its own |
| `403 self_approval` | Approve or reject by the person who requested the backfill. The screen locks both buttons first, and says so in words if the server still refuses |

## Errors and what the screen says

The screen never shows the code, only the sentence.

| Code | Status | Where | The screen says |
|---|---|---|---|
| `plan_stale` | 409 | Start | Partitions changed since the preview. Preview again. A **Back to preview** link goes back |
| `plan_token_used` | 409 | Start | This preview already started a backfill. Preview again to start another. **Back to preview** |
| `plan_expired` | 409 | Start | The preview expired. Preview again. **Back to preview** |
| `plan_mismatch` | 422 | Start | The settings changed after the preview. Preview again. **Back to preview** |
| `plan_token_invalid` | 422 | Start | The preview is no longer valid. Preview again. **Back to preview** |
| `nothing_to_build` | 422 | Start only | Every day in this range is already built or blocked, so no backfill was made. |
| `backfill_overlap` | 409 | Start | Another backfill of this pipeline already covers part of that range. (a paused backfill counts) |
| `partition_invalid` | 422 | Preview | That day is outside the range this pipeline can run. |
| `partition_invalid` | 422 | Partition grid | The first day is after the last day, so there are no partitions to show. |

Start error with **Back to preview**, from the mock answering `409 plan_stale`:

![The confirm step with the plan_stale error and Back to preview](/img/platform/dbt-studio/backfill-start-error-light.png)

- `nothing_to_build` is only an answer to starting a backfill. A preview of a range where every day is skipped or blocked is `200` with **Nothing to run in this range.**
- `max_parallel_exceeds_pool` (Max parallel is higher than the pool allows) is shown in words too. A max parallel below 1 is not refused: the server counts it as 1.
- `backfill_release_changed` (409, rerun only): the environment moved to another release since the plan. Nothing is reopened. It is only raised when the rerun would reopen at least one day. The screen shows the server's sentence.
- `select_override_invalid` (422): the screen shows the server's sentence.
- `range_too_large`: the server allows at most 366 days and the screen says **That range is too large.** (no number of days). The wizard stops this earlier: it says **A backfill covers at most 366 days.** and also refuses a **From** day before the pipeline's `start` (**This pipeline starts on DATE.**) and an end day after today, so the server answer is rarely seen.
- A `403` shows the server's sentence when it has one; otherwise **You do not have permission for this.** An error the screen does not know says **Could not preview this range.** or **Could not start the backfill.**

## Limits and known issues

- Backfills work on daily partitions only.
- The model count comes from the manifest stored for the release the environment pins, counted with the selector of the pipeline's build, run, seed and snapshot steps (a step with no `select` is every model; a `select_override` replaces the selectors). `models_count` is the number of models, and each `model_runs_*` figure is that number times the days to build, skip or block. Until that release has a stored manifest the plan sends `models_count: 0` and the screen says the number of models and the time are not known yet. The time estimate is not filled in yet (`estimate_basis` is `none`). The plan sends no model list yet, so the dry run step does not show the **Models:** line.

## Further reading

- [Pipelines](./pipelines)
- [Run now and rerun](./pipeline-run-now)
- [Backfill REST API](./backfills-api)
- [Environment access](./environment-access)
