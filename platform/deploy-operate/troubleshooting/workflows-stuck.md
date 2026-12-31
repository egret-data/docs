---
sidebar_position: 4
---

# Scheduled runs stuck

A dbt job or pipeline never starts on its schedule, or a run stays in *Running* and never finishes. Scheduled work is run
by the workflow engine inside Egret.

## A schedule never fires

| Cause | Check and fix |
|---|---|
| The scheduler is off (`workflow.scheduler_enabled`, default `false`) | Set `EGRET_WORKFLOW__SCHEDULER_ENABLED=true` (Helm: `workflow.schedulerEnabled=true`) and restart. |
| The scheduler is on but the worker is off (`workflow.worker_enabled`, default `false`) | Executions are created and never run. The server logs a warning at start. Turn both on. |
| The job is not enabled, or the pipeline is paused in that environment | Enable the job, or resume the pipeline. |
| **dbt Studio** is off for the workspace, or the workspace is suspended | Its schedules are frozen. Turn it on again; the missed ticks run, one per scheduler pass. |
| A pipeline schedule was just released | Egret compares schedules with the pinned releases every five minutes. |

## A run stays in *Running*

A worker claims a task with a lease. If the replica dies mid-task, the **reaper** hands it back once the lease is older than
`workflow.working_timeout_s` (3600 seconds). Until then the run looks stuck. Cancel it from the **Runs** page if you do not
want to wait.

If the server log says `workflow worker disabled by config; no claim loop, no reaper`, nothing advances executions:
set `EGRET_WORKFLOW__WORKER_ENABLED=true`. Executions created while the worker was off are claimed once it starts.

## Further reading

- [Pipelines](../../explore/dbt-studio/pipelines)
- [Configuration keys](../../reference/configuration-keys#workflow)
