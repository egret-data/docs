---
sidebar_position: 18
---

# Run now and rerun

**Run now** starts a [pipeline](./pipelines) in one environment by hand. **Rerun** repeats a pipeline run that failed or timed out. Both run the copy stamped into the release the environment pins, never the branch.

:::warning Draft: depends on the server side
Read from the routes of the `q44/7-backfill-control` stack (`adf1b1b7`) and the P4.4 UI, not from a running stack. A server without a dbt executor answers `503 dbt_not_configured` (`501 not_implemented` on servers before platform #1116). The screenshots are from the Playwright mock.
:::

## Permissions

Run now and rerun need `pipeline:manage` **and** `dbt:job:run`. Without them **Run now** is shown off and its tooltip names the missing permission; on a run's page the rerun buttons are off with **You need the pipeline:manage and dbt:job:run permissions to rerun.**

## Run now

1. Open the pipeline and pick the environment.
2. Press **Run now**. A pipeline without partitions or inputs asks `Run NAME in ENVIRONMENT now?`
3. Otherwise set **Day to run** (it starts on the latest day that is missing or failed), the pipeline's inputs and, if needed, **Full refresh**.
4. In production, a full refresh asks you to type the pipeline name to confirm.
5. Press **Start**. The run page opens.

![The Run now popover with Day to run and Full refresh](/img/platform/dbt-studio/run-now-light.png)

The **Day to run** error, in red under the field. The popover stays open. The mock answers `422 partition_invalid`, because the form itself already keeps you inside the allowed days:

![The Run now popover with the Day to run error](/img/platform/dbt-studio/run-now-day-error-light.png)

If a run is already going and the pipeline does not allow an overlap, or the day is already running, the message links to it with **Open it**.

## Rerun

![A failed run with Rerun from failed model and Rerun from start](/img/platform/dbt-studio/run-detail-failed-light.png)

On a failed or timed-out run, **Rerun from failed model** keeps the models that finished and runs only the rest, on the release that ran them. **Rerun from start** runs every step of the release the environment pins now. When the server cannot continue from the failed model (`retry_unavailable`: a newer release is pinned, results were deleted) the page says **This run cannot continue from the failed model. You can rerun it from the start.** and only **Rerun from start** stays on. **Rerun from failed model** is shown only when the run failed on a model or a test; for any other kind of failure the page offers **Rerun from start** alone. The rest of the run page is described in [A pipeline run](./pipelines#a-pipeline-run).

A rerun repeats the same environment, day and inputs. A full refresh is not inherited. Through the API, a rerun with full refresh on production is refused (`confirmation_required`), because the rerun request has no field for the pipeline name. The screen only sends where to start (`from`), so you cannot hit this from the UI; use **Run now** with the name typed.

## Errors and what the screen says

| Code | Status | Where | The screen says |
|---|---|---|---|
| `partition_invalid` | 422 | Run now | That day is outside the range this pipeline can run. Shown under **Day to run**, the popover stays open |
| `partition_invalid` | 422 | Rerun | The message the server sent; the screen has no sentence of its own for it here, so an empty message gives **Could not rerun.** |
| `kind_not_supported` | 400 | Run now, rerun | This kind of run cannot be rerun from here. |
| `dbt_not_configured` | 503 | Run now, rerun | dbt Studio is not switched on for this server. An administrator needs to configure the part that runs dbt sessions. |

:::note `dbt_not_configured` needs #1116
A server with no executor answers `503 dbt_not_configured`; servers before platform #1116 answer `501 not_implemented`. For the `501` Run now says **This is not available on the server yet.** and Rerun says **This part of dbt Studio is not available on this server yet.**
:::

Other answers shown as sentences: `partition_running` (That day is already running.), `pipeline_overlap_skipped` (A run is already in progress.), `confirmation_required` (Type the pipeline name to confirm.), `pipeline_not_deployed` and `invalid_vars`. A code the screen does not know gives a general sentence, never the code.

## Limits and known issues


## Further reading

- [Backfills](./backfills)
- [Runs](./runs)
