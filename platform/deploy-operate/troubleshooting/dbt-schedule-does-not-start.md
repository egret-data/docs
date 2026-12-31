---
sidebar_position: 4
---

# A dbt schedule does not start

A pipeline or job has a schedule, the time passes, and **Runs** shows nothing new. There are three places to look, in
this order.

## The worker or the scheduler is off

Schedules need both, and **both are off by default**. The server says so once, at start:

```text
workflow worker disabled by config; no claim loop, no reaper
workflow scheduler disabled by config; no trigger loop
```

Turn both on and restart:

```bash
EGRET_WORKFLOW__WORKER_ENABLED=true
EGRET_WORKFLOW__SCHEDULER_ENABLED=true
```

In the Helm chart, set `workflow.workerEnabled=true` and `workflow.schedulerEnabled=true`.

## dbt Studio is off for the workspace

Schedules follow the workspace's **dbt Studio** switch. A platform admin turns it on under **Control Plane →
Workspaces → \<workspace\> → Features**. A suspended workspace runs no schedules either.

Times missed while a schedule was off (dbt Studio off, workspace suspended, pipeline paused, job not enabled) are not
caught up, and neither are times missed while the server was down. The next run is the next time of the cron.

## The schedule fired and started no run

The server log says why, with the workspace and the job, or the environment and pipeline:

| Log line | Level | Meaning |
|---|---|---|
| `dbt flow started no run` | `info` | Egret chose not to start one. `reason` says why, for example the pipeline or job is already running and it skips on overlap, or it is paused. |
| `dbt flow could not start a run` | `warn` | Starting failed. `reason` holds the error. |

Also check:

- The environment pins a release that holds the schedule. A deploy that adds or changes a schedule takes effect within
  about five minutes.
- The pipeline is not paused in that environment.
- The server has a job executor (`dbt.job_executor` is not `none`).

## A script step is refused

A `script.container` step needs `workflow.container_runner` set to `docker` (development) or `kubernetes`, the
workspace's **Script steps** switch, and an image allowed by `workflow.plugin_configurations`. See
[The `script.container` step](../../explore/dbt-studio/pipelines#the-scriptcontainer-step).

## A run stays in *Running*

A worker claims a task with a lease. If the replica dies mid-task, the **reaper** hands it back once the lease is older than
`workflow.working_timeout_s` (3600 seconds). Until then the run looks stuck. Cancel it from the **Runs** page if you do not
want to wait.

If the server log says `workflow worker disabled by config; no claim loop, no reaper`, nothing advances runs:
set `EGRET_WORKFLOW__WORKER_ENABLED=true`. Runs created while the worker was off are claimed once it starts.

## Further reading

- [Pipelines](../../explore/dbt-studio/pipelines)
- [Configuration keys](../../reference/configuration-keys#workflow)
