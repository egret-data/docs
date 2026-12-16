---
sidebar_position: 4
---

# Backfill

:::note Legacy workflows are read-only
Legacy workflows are read-only in the UI and in the API: you can browse flows, their source, executions, triggers, namespaces, files and KV keys. Only **Kill**, **Unqueue**, trigger on/off switches, pausing, resuming or deleting a running backfill, and the read-only checks (`validate`, `graph`, `eval`, the flow export and source-replace previews, and the latest-execution lookup) remain. Every other write route answers `403` with code `legacy_workflows_read_only`, whatever permission the caller holds. Build new jobs as pipelines.
:::

A backfill runs a schedule for ticks in the past: the nights the scheduler was off, or a window you want to reprocess. You give a start, an optional end and optional labels, and the engine fires one execution for every tick between them.

## Start a backfill (disabled in the UI and the API)

Legacy workflows are read-only in the UI and in the API. The **Backfill** button on a schedule is disabled with *Legacy workflows are read-only. Build new jobs as pipelines.*, the backfill dialog can no longer be opened from the page, and `POST …/triggers/{id}/backfill` answers `403` with code `legacy_workflows_read_only`, so a new backfill cannot be started. An existing backfill can still be paused, resumed or deleted, in the UI and through the API.

## What happens

On the Docker demo stack, a backfill of the last five days on `docs.demo.sales/daily-revenue` (schedule `every_morning`, `0 6 * * *` in `Asia/Ho_Chi_Minh`) created five executions, one per morning, within about five seconds. Each is a **Schedule** execution, labelled with the backfill's labels (`reason: docs-demo-backfill`), and its **Overview** shows a **Backfill** badge and the trigger variables of its own tick.

![A backfilled execution: the Trigger section with the Backfill badge and the tick's date](/img/platform/workflows/execution-scheduled.png)

During a backfill the schedule's `when` and `lateMaximumDelay` are ignored: every tick in the window fires. The trigger's own `labels` are added before the backfill's labels.

While the backfill runs, the schedule's regular ticks wait. When it ends the schedule resumes from where it was, and the missed-run rule of `recoverMissedSchedules` applies to what fell due.

| State | Where you see it |
|---|---|
| Running, with progress (ticks done of total) | The **Backfill** column and the trigger's drawer (**Current tick**, regular runs resume time). |
| Paused | The same, labelled **Paused**. |

A trigger can have only one backfill at a time.

## Pause, resume or delete

On the **Triggers** page or a flow's **Triggers** tab, select the schedule's row and use **Pause backfills**, **Resume backfills** or **Delete backfills** above the table. Deleting a backfill stops creating new executions; ones already created stay. These controls, and their API routes, remain available while legacy workflows are read-only.

## Limits and known issues

- Only schedules can be backfilled (*Only schedules can be backfilled*). A schedule that is off the queue because of an invalid cron says *Off the queue: …*.
- The end must not be in the future.
- Executions fire about one tick per second, so a large window takes time.
- Each backfilled run uses the flow's saved draft at the moment it fires, not a version. A broken draft fails its runs and cannot be fixed in the read-only legacy UI.

## Further reading

- [Schedule triggers](./schedule.md)
- [Executions](../executions/index.md)
