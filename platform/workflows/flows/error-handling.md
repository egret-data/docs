---
sidebar_position: 7
---

# Retries, errors and timeouts

:::note Legacy workflows are read-only
Legacy workflows are read-only in the UI and in the API: you can browse flows, their source, executions, triggers, namespaces, files and KV keys. Only **Kill**, **Unqueue**, trigger on/off switches, pausing, resuming or deleting a running backfill, and the read-only checks (`validate`, `graph`, `eval`, the flow export and source-replace previews, and the latest-execution lookup) remain. Every other write route answers `403` with code `legacy_workflows_read_only`, whatever permission the caller holds. Build new jobs as pipelines.
:::

Tasks fail: a source is down, a query times out, a value is missing. This page shows how to retry a task, stop one that takes too long, run a handler when something fails, and let a flow carry on after a failure. Every example was run on a demo instance and the results below are what the **Logs** and **Gantt** tabs showed. The `flaky-import`, `error-blocks`, `allow-failure-block` and `timeout-and-runif` flows were run again on the Docker demo stack and ended the same way (**Failed**, **Failed**, **Warning**, **Warning**).

## How a failure moves through a flow

1. A task ends `FAILED` (after its retries, if any).
2. The tasks after it in the same block are skipped.
3. The `errors:` list of the enclosing flowable task runs, if it has one. Then the flow-level `errors:` runs.
4. The execution ends `FAILED`. An `errors` handler reports or cleans up, but it does not turn the failure into a success.

Use `allowFailure` when you want the flow to continue.

## Retry a task

Add `retry:` to any task. The task runs again after a delay until it succeeds or the attempts run out.

```yaml
id: flaky-import
namespace: docs.demo
tasks:
  - id: import_rows
    type: io.kestra.plugin.core.execution.Fail
    errorMessage: "Source system returned 503"
    retry:
      type: constant
      interval: PT1S
      maxAttempts: 3
```

The task above fails three times, one second apart. The **Gantt** tab draws each attempt on the task's bar and shows the retry count, and the **Logs** tab numbers the lines `Attempt 1`, `Attempt 2` and `Attempt 3`. The task's history reads `FAILED`, `RETRYING`, `RUNNING`, `FAILED`, … and ends `FAILED`.

![The Gantt tab with three attempts of import_rows, then the handler](/img/platform/workflows/execution-gantt.png)

The three retry types, and `behavior`, are in the [YAML reference](./yaml-reference.md#task-retry). Set `warningOnRetry: true` under a task's `retry:` to end a task that failed and then succeeded on a later attempt in the **Warning** state rather than **Success**.

A `retry:` on a flowable task (a `Sequential`, a `Loop`, a `Parallel`, an `AllowFailure` and so on) is inherited by the tasks inside it; inside a `Loop`, by the tasks of each iteration. The nearest policy wins: the task's own, then its ancestors', then the flow's. See [Loop retry](./flow-control.md#loop-retry). When a task fails for good under such a policy, its parent now ends `FAILED`; before this release it stayed `RUNNING` forever. On an `AllowFailure` block the parent does not fail — a still-failed child after the retries becomes a **Warning**. See [AllowFailure](./flow-control.md#allowfailure).

### Retry the whole flow

A flow-level `retry:` starts a new execution when the flow fails:

```yaml
retry:
  type: constant
  interval: PT2S
  maxAttempts: 3
  behavior: CREATE_NEW_EXECUTION
```

An always-failing flow with this policy produced three executions: two ended `RETRIED` and the last `FAILED`, each linked to the one before.

## Stop a task that takes too long

`timeout:` takes an ISO-8601 duration. When it passes the task is stopped and fails.

```yaml
- id: slow_call
  type: io.kestra.plugin.core.flow.Sleep
  duration: PT30S
  timeout: PT3S
  allowFailure: true
```

The run logs `Timeout after 00:00:03.000` as an error on `slow_call` and moves on, because of `allowFailure`. Without it the execution would fail. Script tasks in containers get a default timeout from `workflow.container_default_timeout_s` (3 600 seconds) when no `timeout:` is set.

## Run a handler on failure

`errors:` is a list of tasks that run when something fails. Put it at the top level of the flow to handle any failure, or inside a flowable task (`Sequential`, `Parallel`, `If`, `Switch`, `Dag`, `AllowFailure`) to handle failures in that block.

```yaml
tasks:
  - id: guarded
    type: io.kestra.plugin.core.flow.Sequential
    tasks:
      - id: risky
        type: io.kestra.plugin.core.execution.Fail
        errorMessage: step failed
    errors:
      - id: handle_block_error
        type: io.kestra.plugin.core.log.Log
        level: WARN
        message: handled inside the block
errors:
  - id: flow_error
    type: io.kestra.plugin.core.log.Log
    level: ERROR
    message: "Run {{ execution.id }} failed in {{ flow.id }}"
```

In this run `risky` failed, `handle_block_error` logged its warning, the block ended `FAILED`, and `flow_error` ran last. The execution topology draws error tasks on their own branch, labelled **On error**.

![The topology of a failed run: the error handler ran, the finally task did not](/img/platform/workflows/execution-topology-failed.png)

:::warning errorLogs() is not available
Kestra flows often write `{{ errorLogs() }}` in an error handler. It fails here with *The 'errorLogs' function is not implemented yet*, and the handler task fails with it. Use `{{ execution.id }}`, `{{ flow.id }}` and `{{ task.id }}` in the message and read the details in the **Logs** tab.
:::

## Continue after a failure

There are two ways to let a flow survive a failed step.

- **`allowFailure: true`** on a task. If the task fails the run goes on and the execution ends `WARNING`. A timed-out task with `allowFailure` is a warning too.
- **`AllowFailure`** around a block of tasks. If any child fails, the rest of the block is skipped, the block ends in a warning and the next task after the block runs. See [Flow control](./flow-control.md#allowfailure).

## Skip or disable a task

| Key | Effect |
|---|---|
| `runIf: "{{ expression }}"` | The task runs only when the expression is true. Otherwise it ends `SKIPPED` and the flow continues. |
| `disabled: true` | The task is never run and has no task run at all. |

```yaml
- id: only_on_prod
  type: io.kestra.plugin.core.log.Log
  message: Skipped when runIf is false
  runIf: "{{ vars.env == 'prod' }}"
```

## Clean up with finally

`finally:` is the list of tasks that always runs at the end, whether the work succeeded or not.

- **Inside an `AllowFailure` block**, `finally:` works: its tasks ran after the failed child and before the next task.
- **At the top level of a flow**, and on every flowable except `AllowFailure` and a `Pause` with a `tasks:` body, `finally:` is accepted when you save and **never runs**. The execution's topology marks the tasks *Finally · Not run*.
- **On a `Pause` with a `tasks:` body**, `finally:` works: its tasks run after the body, once the pause has resumed. A `Pause` with a `finally:` but no `tasks:` is refused when you save. See [Pause](./flow-control.md#pause).
- **`afterExecution:`** at the top level is accepted and never runs.

Do your cleanup in the `errors:` list for now, or in a task placed after an `AllowFailure` block.

:::warning No warning on save
The editor does not warn about a top-level `finally:` or `afterExecution:`. If a flow depends on a cleanup step, check the topology of its first run.
:::

## Service-level agreements (SLA)

A flow's `sla:` list sets expectations for a run. Each entry has an `id`, a `type`, a required
`behavior` and optional `labels`.

```yaml
id: nightly-load
namespace: docs.demo
sla:
  - id: must-finish-in-an-hour
    type: MAX_DURATION
    duration: PT1H
    behavior: FAIL
tasks:
  - id: load
    type: io.kestra.plugin.core.flow.Sleep
    duration: PT2H
```

A **`MAX_DURATION`** entry gives the execution a deadline (`duration`, an ISO-8601 duration,
measured from when the execution was created). If the run is still going when the deadline passes,
its `behavior` decides what happens:

| `behavior` | When the deadline passes |
|---|---|
| `FAIL` | The execution ends **Failed**. |
| `CANCEL` | The execution ends **Cancelled**. |
| `NONE` | The breach is noted in the logs; the execution keeps running. |

An **`EXECUTION_ASSERTION`** entry instead evaluates its `assert:` expression when the run ends and
applies the same `behavior` if the expression is false.

The `duration` must be a valid duration. One that egret cannot enforce precisely — shorter than a
second, longer than 366 days, or signed — is accepted and left unenforced rather than refused, so
a flow that Kestra accepts is never rejected. A missing `behavior`, a missing `duration` on a
`MAX_DURATION`, or a `duration` that is not a duration at all is refused when you save
(`sla_behavior_required`, `sla_duration_required`, `sla_duration_invalid`).

:::note Several MAX_DURATION SLAs
Each `MAX_DURATION` SLA fires at its own limit. A breach with `behavior: NONE` is noted in the
logs and the next, longer SLA still applies. If two are already past their limit at the same
moment, a `FAIL` or `CANCEL` one is applied before a `NONE` one, shortest first.
:::

## Kill, resume and replay

A running execution can be paused or killed, a paused one resumed and a finished one replayed. See [Run actions](../executions/actions.md).

## Limits and known issues

- Flow-level `finally:` and `afterExecution:` do not run, and the editor does not warn about them.
- `errorLogs()` and `render()` do not work yet, and `warningOnRetry` has no effect. See [Expressions](./expressions.md).
- `Pause` runs `errors:` and `finally:` for its `tasks:` body, as an `AllowFailure` does. A `Pause` with a `finally:` but no `tasks:` is still refused when you save. See [Pause](./flow-control.md#pause).
- A `MAX_DURATION` SLA with `behavior: NONE` only notes the breach in the logs; it does not change the state. See [Service-level agreements](#service-level-agreements-sla).
- `concurrency:` can queue a second run (`behavior: QUEUE`), but `CANCEL` and `FAIL` are not enforced yet. See [Flow concurrency](./concurrency.md).

## Further reading

- [Flow YAML reference](./yaml-reference.md)
- [Flow control](./flow-control.md)
- [Execution details](../executions/detail.md)
