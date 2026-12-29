---
sidebar_position: 3
---

# Run actions: pause, resume, restart, replay, kill, change state, edit labels and delete

:::note Legacy workflows are read-only
Legacy workflows are read-only in the UI and in the API: you can browse flows, their source, executions, triggers, namespaces, files and KV keys. Only **Kill**, **Unqueue**, trigger on/off switches, pausing, resuming or deleting a running backfill, and the read-only checks (`validate`, `graph`, `eval`, the flow export and source-replace previews, and the latest-execution lookup) remain. Every other write route answers `403` with code `legacy_workflows_read_only`, whatever permission the caller holds. Build new jobs as pipelines.
:::

> To act on many executions at once, see [Bulk actions](#bulk-actions).

The action pages below describe the API behaviour. Legacy workflows are read-only in the UI and in the API: only **Kill** and **Unqueue** are enabled (and **Unqueue** only for a queued execution). **Pause**, **Resume**, **Restart**, **Change status**, **Change state**, **Replay**, **Replay from this task**, **Edit labels** and **Delete** are disabled with the read-only reason, and **Force run** is not offered at all. Their API routes answer `403` with code `legacy_workflows_read_only` and change nothing, even for a caller holding `workflow:manage`; `workflow:read` was never enough. A button that does not apply is hidden, or disabled with the read-only reason.

| Action | API applied when | Result |
|---|---|---|
| **Pause** | The execution is **Running** (or **Restarted**) | Tasks that are running finish; nothing new starts until you resume. |
| **Resume** | The execution is **Paused** | The paused `Pause` tasks end successfully and the execution goes on. A `Pause` with `onResume` takes its inputs first. |
| **Restart** | The execution is **Failed** or **Paused** | The failed tasks run again in the same execution. On another version of the flow, a new execution does it. |
| **Change status** | The execution has ended, and was not killed | The execution gets the state you pick. Its task runs are not touched. |
| **Change state** (on a task run) | The execution has ended, and was not killed | The task run gets the state you pick and the execution continues or ends from it. |
| **Replay** | The execution has finished | A new execution from the start, on the version you pick, with the original's inputs or new ones. |
| **Replay from this task** | The execution has finished | A new execution that keeps the results of the tasks before the one you pick and runs it and the rest again. |
| **Kill** | The execution has not ended | The execution ends `KILLED`. |
| **Edit labels** | The execution has ended | The list sent replaces the execution's labels, the flow's included. |
| **Delete** | The execution has ended, and is not a loop iteration | The execution is removed with its task runs, logs, loop iterations and retries, and optionally its stored files. |

## Pause an execution by hand

**Refused by the API.** Legacy workflows are read-only, so the **Pause** button is disabled; the route answers `403` with code `legacy_workflows_read_only` and changes nothing. The details below are what the route checked before it was retired.

Use this to hold a running execution without changing the flow, for example while you fix a source or check a result. The execution waits until someone resumes it; with legacy workflows read-only there is no way to resume it, so it stays **Paused** until you kill it.

A pause by hand sets the execution to **Paused** with `paused_by_hand: true`; the page shows the **Paused by hand** note beside the **Paused** badge.

What happens:

- **Tasks that are running finish.** They record their results as usual.
- **Nothing new starts.** No task run is created or started until you resume, so the tasks that were waiting for a finished task stay waiting.
- **A loop keeps going where it already is.** Iterations of a `Loop` are separate executions and may still start under a paused loop.
- **Resume** sends the execution on: the tasks that were waiting start. A pause by hand has no `Pause` task, so it takes no inputs.

The route was `POST /api/ws/{workspace}/workflows/executions/{id}/pause`. It answered `200` with the execution, which had `paused_by_hand: true`.

```bash
curl -b cookies.txt -H "X-Egret-CSRF: $CSRF" \
  -X POST "http://egret.localtest.me:8080/api/ws/default/workflows/executions/$EXECUTION_ID/pause"
```

A pause is refused, and nothing changes, when:

- the execution is not **Running** or **Restarted** (`409`, `not_running`; the message names the state). A **Paused**, **Killing** or finished execution cannot be paused.
- a `Pause` or `LoopUntil` task is already waiting (`409`, `not_running`). Resume that task instead.
- the execution is a loop iteration (`400`). Pause its loop's execution; the message names it.

## Resume a paused execution

**Refused by the API.** Legacy workflows are read-only, so the **Resume** button is disabled; the route answers `403` with code `legacy_workflows_read_only` and changes nothing. The details below are what the route checked before it was retired.

Resuming ends the waiting `Pause` task successfully: the execution moves through `RESTARTED` and `RUNNING`, and the tasks after the pause run.

```yaml
id: approval-gate
namespace: docs.demo
tasks:
  - id: before
    type: io.kestra.plugin.core.log.Log
    message: Waiting for approval
  - id: gate
    type: io.kestra.plugin.core.flow.Pause
  - id: after
    type: io.kestra.plugin.core.log.Log
    message: Approved
```

Resuming releases every paused `Pause` task of the execution at once, whatever its `pauseDuration`. A `LoopUntil` waiting for its next check is not a `Pause` task and is not released by a resume.

### `onResume` inputs

A `Pause` task can declare `onResume` inputs, questions it asks whoever resumes it (see [Flow control: Pause](../flows/flow-control.md#pause)).

- **One value per input.** A required input must be sent or have a default. Send inputs as JSON, or as `multipart/form-data` with one part per input when an input is a `FILE`.
- **Values become the Pause's outputs.** The `Pause` run's outputs are `onResume` (the values) and `resumed`:

```json
{
  "onResume": { "reason": "checked by hand", "retries": 3 },
  "resumed": { "by": null, "on": "2026-11-16T09:30:00Z", "to": "SUCCESS" }
}
```

A later task reads a value as `{{ outputs.<pause>.onResume.<input> }}`.

- **Files are kept with the Pause run.** A `FILE` input is stored under the `Pause` run, and its value is the file's URI. A `SECRET` value reads `******`.
- **If several `Pause` tasks wait,** the first one in run order gets the inputs. The others end successfully with an empty `onResume`.
- **The values are not logged.** The audit event records the resume and whether inputs were given (yes or no), never the inputs.

On a flow that has an `egret.sql` task, which runs as the flow's creator, only its creator can resume a `Pause` that declares `onResume` (`400`). If the creator is disabled or no longer a member of the workspace, the `egret.sql` task itself fails with *egret.sql: the flow's creator is disabled or is no longer a member of this workspace* and no statement is sent.

### The API

The resume route was `POST /api/ws/{workspace}/workflows/executions/{id}/resume`; it took no body for a resume with no inputs, or inputs as JSON, or `multipart/form-data` with one part per input when an input is a `FILE`. It is retired with the read-only change and now answers `403` with code `legacy_workflows_read_only`. The `resume/validate` route below still works.

To check values without resuming, call `POST …/resume/validate` with the same body. It answers `200` with one entry for each `onResume` input of the waiting `Pause`: the value it would get, whether it is a default, and its errors. An empty body returns every input with its default. It stores nothing (a file is read and dropped) and writes no audit event. For a pause by hand, or a `Pause` without `onResume`, the list is empty. A `SECRET` value reads `******`.

```bash
curl -b cookies.txt -H "X-Egret-CSRF: $CSRF" -H "Content-Type: application/json" \
  -d '{"inputs": {"retries": "many"}}' \
  -X POST "http://egret.localtest.me:8080/api/ws/default/workflows/executions/$EXECUTION_ID/resume/validate"
```

A resume is refused, and nothing changes, in these cases. See also [Why an action is refused](#why-an-action-is-refused).

- A value is not valid for its input, or a key is not an `onResume` input of the `Pause` (`400`, the message names the input).
- An input is required, has no default, and the request sent none (`400`, the message names it).
- Inputs were sent but none apply: the execution is paused by hand, the waiting `Pause` has no `onResume`, or only a `LoopUntil` waits (`400`, `resume_inputs_unexpected`).
- The execution is not paused (`409`, `not_paused`).
- The execution changed between the moment it was read and the moment it was locked, for example someone else resumed it first (`409`). Read it again and resume again.

## Restart a failed execution

**Refused by the API.** Legacy workflows are read-only, so **Restart** is disabled; the route answers `403` with code `legacy_workflows_read_only` and changes nothing. The details below are what the route checked before it was retired.

Use restart when a task failed for a reason you have since fixed outside the flow (a source that was down, a file that arrived late) and you want the same execution to carry on.

The execution keeps its id. Every task run that failed or is paused runs again, together with the flow-control tasks that contain it; tasks that succeeded keep their results and are not run again. The history of a flow whose task fails on its first attempt reads `CREATED`, `RUNNING`, `FAILED`, `RESTARTED`, `RUNNING`, `SUCCESS`.

Things to know:

- **Same execution, not a new one.** Restart keeps the execution id, its logs and its successful results, and adds the label `system.restarted: true`. **Replay** starts a new execution from the beginning with a new id. Choose restart to carry on from the failure, replay to run everything again.
- **Attempts add up.** A restarted task gets a new attempt. Its `retry` setting counts all its attempts, so a task whose retries were already used does not retry again.
- **Earlier outputs of a re-run task are cleared** until it writes new ones.
- **Error and finally branches run again.** The `errors`, `finally` and `afterExecution` tasks of the flow and of its flow-control tasks are cleared and run again on the new outcome.
- **A `WorkingDirectory` block runs whole again**, in a new working directory.
- **A loop restarts at the failing iteration.** For a `Loop`, the last failed or paused iteration is restarted in place. An iteration cannot be restarted on its own: restart the loop's execution instead.
- **A failed subflow child is restarted in place** and the parent waits for it. A child that did not fail, a paused one included, is not run again: the `Subflow` task ends **Success** and keeps the child's outputs.
- **The flow must still be startable.** A restart is refused when the flow is in the trash or was deleted permanently (`404`), or is disabled (`409`), as for replay. If the flow has an `egret.sql` task, which runs as the flow's creator, only its creator can restart it (`400`).
- **Flow triggers fire again.** The restart adds the states `RESTARTED`, `RUNNING` and the new end state to the history, and each one is an event for a flow trigger.

The route was `POST /api/ws/{workspace}/workflows/executions/{id}/restart`. It answered `200` with the execution. The `source` query parameter picked the version to restart on; see [Restart on another version](#restart-on-another-version).

```bash
curl -b cookies.txt -H "X-Egret-CSRF: $CSRF" \
  -X POST "http://egret.localtest.me:8080/api/ws/default/workflows/executions/$EXECUTION_ID/restart"
```

## Change the state of a task run

**Refused by the API.** Legacy workflows are read-only, so the task-run action menu and **Change state** are gone; the route answers `403` with code `legacy_workflows_read_only` and changes nothing. The details below are what the route checked before it was retired.

Use this to tell the engine that a task's result should count differently, for example to mark a failed task as a success so that the tasks after it run. In Kestra this is "mark as".

The route accepts **Success**, **Warning**, **Failed** and **Cancelled**, without the state the task run is already in. Only the last attempt changes; no attempt is added. The execution then continues from the new state:

- A task run set to **Success** or **Warning** lets the tasks after it run. In a check on the demo stack, a task that failed was marked **Success** and the next task ran and the execution ended `SUCCESS`.
- Choosing **Cancelled** ends the execution as `CANCELLED` at once.
- The execution gets the label `system.restarted: true` and an extra attempt number, as for a restart, and the tasks of its `errors`, `finally` and `afterExecution` branches are cleared and run again. A task run inside one of those branches is cleared with them, so changing its state makes the branch run again rather than keeping the state you picked.
- The same flow checks as restart apply: the flow must not be in the trash or disabled, and on a flow with an `egret.sql` task only its creator can change a task run's state. **Change status** runs no task and has neither check.

The route was `POST /api/ws/{workspace}/workflows/executions/{id}/task-runs/{task_run_id}/state` with the body `{"state": "SUCCESS"}`.

## Change the status of an execution

**Refused by the API.** Legacy workflows are read-only, so **Change status** is disabled; the route answers `403` with code `legacy_workflows_read_only` and changes nothing. The details below are what the route checked before it was retired.

Use this to correct the end state of an execution without running anything, for example to mark a failed run that you handled by hand as a success or a warning. Only the state of the execution changes: its task runs keep theirs, and nothing runs again.

The route accepts **Success**, **Warning**, **Failed** and **Cancelled**, without the current state. A parent execution whose `Subflow` task has already ended does not follow a change of the child's status.

The route was `POST /api/ws/{workspace}/workflows/executions/{id}/status` with the body `{"state": "WARNING"}`. A body that was not valid was refused with `400`.

## Restart on another version

**Refused by the API.** Legacy workflows are read-only, so **Restart** is disabled; the route answers `403` with code `legacy_workflows_read_only` and changes nothing. The details below are what the route checked before it was retired.

Use this to run the failed tasks again on a fixed version of the flow, and to keep the failed run as it is. Instead of restarting in place, a restart can create a new execution on the version you pick. See [Choose the version](#choose-the-version).

With **This run's version**, Restart works as described above, in place. With another version, the new execution has its own id and the label `system.restarted: true`. The execution you restarted is not changed. The tasks that succeeded keep their results and outputs, so a later task can still read them.

The route was the same, with `source`: `POST …/executions/{id}/restart?source=current` or `?source=version:3`. It answered `200` for a restart in place and `201` with the new execution when the source was not `frozen`. `revision=3` was an alias of `source=version:3`.

## Replay from a task

**Refused by the API.** Legacy workflows are read-only, so the task-run action menu is gone; the route answers `403` with code `legacy_workflows_read_only` and changes nothing. The details below are what the route checked before it was retired.

Use this when the early tasks of a run were right and slow or costly, and you want to run again from a later task, for example after you updated the flow outside the UI.

The new execution copies the earlier task runs with their outputs and states, runs the chosen task and everything after it, and has a new id. It is labelled `system.replay: true` and shows **Replayed from** the original.

Things to know:

- **Outputs of the tasks before the replay point are kept.** A task after it can read them with `{{ outputs.<task>… }}`.
- **Error and finally runs are dropped and run again.** The `errors`, `finally` and `afterExecution` runs of the flow and of every flow-control task the chosen task sits in are removed from the copy and run again on the new outcome. Kestra keeps the `errors` runs in some of these cases, which leaves the chosen task unable to run.
- **A `Loop` that is reset runs its iterations again.** If the replay point is inside a `Loop`, or the `Loop` itself, the loop starts over in the new execution and every iteration runs again. A task inside a loop iteration is replayed from its `Loop`'s own run; the refusal names the `Loop` task to pick instead.
- **A `WorkingDirectory` block runs whole.** A task inside one cannot be picked on its own; pick the block.
- **A task that moved or is missing is refused.** On another version, every task the new execution keeps or runs again must exist in that version under the same parent. Otherwise nothing is created; see [Why an action is refused](#why-an-action-is-refused).

The route was `POST /api/ws/{workspace}/workflows/executions/{id}/replay?taskRunId={task_run_id}`.

```bash
curl -b cookies.txt -H "X-Egret-CSRF: $CSRF" -H "Content-Type: application/json" -d '{}' \
  -X POST "http://egret.localtest.me:8080/api/ws/default/workflows/executions/$EXECUTION_ID/replay?taskRunId=$TASK_RUN_ID&source=current"
```

## Choose the version

Replay and Restart chose which version of the flow the new execution runs on through the API `source` parameter:

| Option | The new execution runs | API `source` |
|---|---|---|
| **This run's version** | The flow's YAML as it was when this execution ran. This is the default. | `frozen` |
| **The flow's current version** | The flow as it is saved now. Use it to replay on a later revision of the flow. | `current` |
| **A published version** | The published version you pick. | `version:N` |

**The flow's current version** is unavailable when the execution's flow no longer exists, and **A published version** when the flow has no published versions. A chosen version whose own YAML says `disabled: true` is refused, as is a disabled flow. On a version other than the frozen one, `variables` come from that version.

## Change the inputs

A replay uses the original inputs unless the request changes them. Send `{}` for the original inputs, `{"inputs": {…}}` as JSON for new ones, or a multipart body when an input is a `FILE`.

- **Changing inputs replaces them all.** The new execution gets exactly the values sent.
- **A `FILE` input left out is reused.** Send a new file to replace it.
- **The inputs are checked as for a run.** A value the version refuses is refused and nothing starts.

## Why an action is refused

The API changes nothing and answers the refusal as a code.

| Code | Status | Meaning |
|---|---|---|
| `legacy_workflows_read_only` | 403 | Every write route on this page except **Kill** and **Unqueue** is refused before any check; nothing is written. The codes below are what the route answered before it was retired. |
| `not_running` | 409 | For **Pause**: the execution is not **Running** or **Restarted**, or a `Pause` or `LoopUntil` task is already waiting. |
| `not_paused` | 409 | For **Resume** and `resume/validate`: the execution is not **Paused**, or its pause ended before the resume reached it. |
| `resume_inputs_unexpected` | 400 | Inputs were sent to a resume that takes none: the execution is paused by hand, the waiting `Pause` declares no `onResume`, or no `Pause` waits. |
| `nothing_to_restart` | 409 | The execution has no failed or paused task to restart from. |
| `not_restartable` | 409 | For **Restart**: the execution is not **Failed** or **Paused**. For a state change: the execution has not ended, or it was killed. Refresh to see its latest state. |
| `after_execution_running` | 409 | The `afterExecution` tasks are still running. Try again once they have ended. |
| `files_pruned` | 409 | The execution's files were deleted after the retention period, so its tasks could not read their earlier outputs. Replay the whole execution instead. Applies to restart, to a task-run state change and to a replay from a task, not to a status change. |
| `state_unchanged` | 409 | The execution or task run is already in the state you picked. |
| `inside_working_directory` | 409 | The task run is inside a `WorkingDirectory` block, which cannot be changed or replayed one task at a time. Restart the execution, or replay from the block itself. |
| `invalid_source` | 400 | `source` is not `frozen`, `current` or `version:N` (N is 1 or more), `revision` is not a whole number of 1 or more, or both were given. |
| `replay_task_not_in_source` | 400 | A task the new execution keeps or runs again is missing from the chosen version, sits under another parent there, or is of another type. The message names the task. |
| `replay_breakpoints_unsupported` | 400 | `breakpoints` was given. Replay with breakpoints is not available. |
| `task_run_not_found` | 404 | `taskRunId` is not a task run of this execution, for example after a restart removed it. |
| `flow_version_not_found` | 404 | The flow has no published version N. |
| `not_terminated` | 409 | For **Delete** and **Edit labels**: the execution, a loop iteration or retry of it, or an `afterExecution` task has not ended. For **Delete**, also while its Flow triggers have not read its end; try again shortly. |
| `has_dependents` | 409 | For **Delete**: Subflow children, replays or restarts point at the execution. `details.executions` names up to 20 and `details.total` counts them. |
| `not_a_root` | 409 | For **Delete**: the execution is a loop iteration or a retry. `details.root` is the execution to delete. |
| `invalid_labels` | 400 | For **Edit labels**: a label is not valid or the list is too long, or it adds or changes a `system.*` label. The message names the label. |
| `delete_logs_required` | 400 | For **Delete**: `deleteLogs=false` was sent. |

Restart and a task-run state change also give the flow refusals replay gives: `404` when the flow is in the trash or was deleted permanently, `409` *Cannot execute flow: flow is disabled.*, and `400` *the flow contains an `egret.sql` task, which runs as the flow's creator, so only its creator can start it* when you are not the flow's creator.

Replay and restart on another version have refusals without a code. A chosen version whose own YAML says `disabled: true` answers `409`. A task run inside a `Loop` iteration answers `400` and names the `Loop` task to replay from. If the chosen version has an `egret.sql` task, which runs as the flow's creator, only the creator can run it (`400`): this is judged on the version that runs, so a version that adds an `egret.sql` task is refused to anyone else. `files_pruned`, `after_execution_running` and `inside_working_directory` apply to a replay from a task and to a restart on another version, and not to a replay of the whole execution.

A state outside **Success**, **Warning**, **Failed** and **Cancelled** is refused with `400`. An execution id from another workspace answers `404`.

## Permission and audit

**Pause**, **Resume**, **Restart**, **Replay**, **Change status**, **Change state**, **Edit labels**, **Delete** and **Delete logs** needed `workflow:manage`, and so did `resume/validate`; the read-only API now refuses them before any permission or state check. `resume/validate` remains available and still needs `workflow:manage`. **Download** of the logs needs `workflow:read`. Each one is written to the audit log: `workflow_execution:pause`, `workflow_execution:resume`, `workflow_execution:restart`, `workflow_execution:replay`, `workflow_execution:set_status`, `workflow_execution:set_task_run_state`, `workflow_execution:delete`, `workflow_execution:labels` and `workflow_execution:logs_delete`. The pause event carries the state it left (`from_state`). The resume event carries `from_state`, `by_hand`, `task_run_id` and `inputs_given`, a yes or no, never the values. Replay and restart events carry `task_run_id`, `source`, `inputs_replaced` and `replayed_from`. The delete event carries what the execution was, since the row is gone afterwards: its namespace, flow, state, whether stored files were deleted, and the number of executions, files and detached Flow-trigger executions. The labels event carries the label keys before and after, never the values. The logs event carries the filters and the number of lines. No event carries inputs or outputs.

## Replay an execution

**Refused by the API.** Legacy workflows are read-only, so **Replay** is disabled; the route answers `403` with code `legacy_workflows_read_only` and changes nothing. The details below are what the route checked before it was retired.

Use replay to run a failed execution again, or to repeat a successful one, as a new execution. To start from one task, see [Replay from a task](#replay-from-a-task).

With **This run's version**, the replay starts a new execution from this execution's frozen YAML and inputs. With another version it uses the version you pick, with this execution's inputs unless you change them. The new execution shows **Replayed from** the original and **Replay** in the **Trigger** column of the list, and has the label `system.replay: true`.

Things to know:

- **It starts from the beginning.** Replay at the top runs all tasks again. To start from a task, call [Replay from a task](#replay-from-a-task).
- **By default it uses the old text.** Pass `source=current` or `source=version:N` to use another version of the flow.
- **It is not available** for an execution that has not finished, for a loop iteration (replay the loop's own execution), or when the flow is disabled. A flow in the trash could not be replayed either; it had to be restored first, and restoring is refused now too. An execution of a flow that was deleted permanently cannot be replayed.

The route was `POST /api/ws/{workspace}/workflows/executions/{id}/replay`. The body was `{}`, `{"inputs": {…}}`, or multipart when an input is a `FILE`; the optional `source` and `taskRunId` parameters picked the version and the task to start from.

```bash
curl -b cookies.txt -H "X-Egret-CSRF: $CSRF" -H "Content-Type: application/json" -d '{}' \
  -X POST "http://egret.localtest.me:8080/api/ws/default/workflows/executions/$EXECUTION_ID/replay?source=current"
```

## Kill an execution

1. Open the execution and press **Kill**.
2. In the dialog **Kill this execution?**, choose whether to **Also kill subflow executions**. It is on by default: the loop iterations and subflow executions of this execution, and theirs, are killed too. If you clear it, they keep running.
3. Press **Kill**.

![The kill dialog on a running execution, with the Also kill subflow executions option](/img/platform/workflows/execution-kill.png)

What happens next depends on where the execution is:

| Where the execution is | Result |
|---|---|
| Paused, retrying, or not yet started | `KILLED` at once. Tasks that had not finished end `KILLED`. |
| A task is running | The execution becomes `KILLING` and a worker stops the running task, usually within the worker's kill check of 5 seconds (`workflow.kill_poll_ms`), then it ends `KILLED`. On the demo stack a `Sleep` of two minutes (`docs.ops/slow-export`) ended `KILLED` about 4 seconds after **Kill**. |

A killed execution cannot be resumed; replay it to run it again. Killing an execution that has already ended answers *The execution has already ended* and changes nothing.

## Edit the labels of an execution

**Refused by the API.** Legacy workflows are read-only, so **Edit labels** is disabled; the route answers `403` with code `legacy_workflows_read_only` and changes nothing. The details below are what the route checked before it was retired.

Use this to add a ticket number to a run, or to take off a label that does not belong, after the run has ended. The labels you send replace the execution's labels. The flow's own `labels:` count as part of that list, so a flow label you remove from the list stays removed on this execution only; the flow is not changed.

The body replaces the execution's labels, the flow's included. Labels set by egret (`system.*`) are kept. Sending an empty list removes every label except the `system.*` ones.

Things to know:

- **`system.*` labels are kept.** A body that adds or changes one is refused with `invalid_labels`.
- **A key is a lower-case letter followed by letters, digits, `.`, `_` or `-`.** A key the execution already shows, a flow's older key for example, may be sent back as it is. A key is at most 128 characters, a value is not empty and at most 1024, and a key appears once.
- **At most 50 labels.** The `Labels` task allows 100. An execution that has 51 to 100 labels from a `Labels` task cannot be sent as it is: send at most 50 labels, or the request is refused with `invalid_labels`.
- **Later reads use the new list.** Replay, restart, the `{{ labels }}` of a task that runs after a restart, and Flow triggers that match labels all read the saved list. A `Labels` task that runs later adds to it and does not bring back a label you removed.
- **Only an ended execution.** A running, paused or restarted execution, or one whose `afterExecution` tasks still run, is refused with `not_terminated`.

The API route is `POST /api/ws/{workspace}/workflows/executions/{id}/labels`. The body is the whole list, as a JSON array of `{"key", "value"}`. It answers `200` with the execution; `effective_labels` is the new list.

```bash
curl -b cookies.txt -H "X-Egret-CSRF: $CSRF" -H "Content-Type: application/json" \
  -d '[{"key": "team", "value": "docs"}, {"key": "ticket", "value": "OPS-42"}]' \
  -X POST "http://egret.localtest.me:8080/api/ws/default/workflows/executions/$EXECUTION_ID/labels"
```

## Delete an execution

**Refused by the API.** Legacy workflows are read-only, so **Delete** is disabled; the route answers `403` with code `legacy_workflows_read_only` and changes nothing. The details below are what the route checked before it was retired.

Use this to remove an execution you no longer need, for example a test run or one that holds files you must not keep. It cannot be undone.

The request deletes the execution with its task runs, logs, loop iterations and retries. **Delete stored files** defaults to `true`: it also deletes the files the tasks and inputs stored, including the working-directory snapshots. Set `deleteStorage=false` to keep the files.

What is refused, and what is kept:

- **Only an ended execution.** The execution, every loop iteration and retry of it, and their `afterExecution` tasks must have ended. Otherwise the call is refused with `not_terminated`: kill the execution first. The same code is given for a short time after the end while its Flow triggers read the end; try again shortly.
- **Only a root execution.** A loop iteration or a retry is deleted with the execution it belongs to. Deleting one answers `not_a_root` with the root's id in `details.root`.
- **Not while something points at it.** A `Subflow` child, or a replay or restart into a new execution, points at its original. The call answers `has_dependents` with the ids in `details.executions`, at most 20, and their count in `details.total`. Delete those first.
- **Flow-trigger executions are kept, detached.** An execution a `Flow` trigger started from this one is not a dependent. It stays, and loses its link to the deleted execution and its read access to that execution's files. This includes one that is still running: if it reads those files after the delete, it can fail.
- **Logs always go with it.** The logs are rows of the execution. The `deleteLogs` query parameter may be `true` or left out; `deleteLogs=false` is refused with `delete_logs_required` (`400`). `deleteMetrics` is accepted and ignored: Egret keeps no metrics.
- **A store failure keeps the execution.** Files are deleted before the rows. If the file store fails, the answer is `500` and no row is deleted; files already deleted before the failure stay deleted. Call it again to finish.
- **A flow in the trash does not matter.** You can delete the executions of a trashed or permanently deleted flow.

The API route is `DELETE /api/ws/{workspace}/workflows/executions/{id}`. It answers `204`. `deleteStorage` defaults to `true`.

```bash
curl -b cookies.txt -H "X-Egret-CSRF: $CSRF" \
  -X DELETE "http://egret.localtest.me:8080/api/ws/default/workflows/executions/$EXECUTION_ID?deleteStorage=false"
```

## Unqueue a queued execution

**Unqueue** takes an execution out of a flow's concurrency queue (see [Flow concurrency](../flows/concurrency.md)) and ends it without running it. Only a **`QUEUED`** execution can be unqueued; otherwise the call is refused with `409 not_queued`.

The target state defaults to `CANCELLED`. A `state` query parameter may set another **terminal** state (for example `FAILED`); a value that is not a terminal execution state — non-terminal, or not an execution state at all — is refused with `400 unqueue_state_not_terminal`. It needs `workflow:manage`.

The API route is `POST /api/ws/{workspace}/workflows/executions/{id}/unqueue`.

```bash
curl -b cookies.txt -H "X-Egret-CSRF: $CSRF" \
  -X POST "http://egret.localtest.me:8080/api/ws/default/workflows/executions/$EXECUTION_ID/unqueue?state=CANCELLED"
```

## Force-run a queued execution

**Refused by the API.** Legacy workflows are read-only, so **Force run** is not offered in the UI; the route answers `403` with code `legacy_workflows_read_only` and changes nothing. The details below are what the route checked before it was retired.

**Force run** starts a **`QUEUED`** execution now, **bypassing the flow's concurrency limit** — it runs even when the flow is already at its limit. Only a `QUEUED` execution can be force-run; otherwise `409 not_queued`. It needs `workflow:manage`.

The API route is `POST /api/ws/{workspace}/workflows/executions/{id}/force-run`.

```bash
curl -b cookies.txt -H "X-Egret-CSRF: $CSRF" \
  -X POST "http://egret.localtest.me:8080/api/ws/default/workflows/executions/$EXECUTION_ID/force-run"
```

## Bulk actions

Use bulk actions to apply one action to many executions at once, from the [executions list](./index.md#act-on-many-executions) or the API. There are ten: **restart**, **replay**, **change status**, **kill**, **pause**, **resume**, **edit labels**, **delete**, **unqueue** and **force-run**. Each needed `workflow:manage`. **Unqueue** and **force-run** act only on `QUEUED` executions. Legacy workflows are read-only in the UI and in the API, so the toolbar still lists all ten but only **kill** and **unqueue** are enabled; the other eight answer `403` with code `legacy_workflows_read_only`.

<!-- TODO: screenshot -->

Every action comes in two variants:

- **By ids** acts on the executions you list.
- **By query** acts on every execution that a filter matches, using the same filter parameters as the executions list (state, namespace, flow, time, child executions), in the query string. There is no id list.

| Action | By ids | By query | Payload |
|---|---|---|---|
| Restart | `POST .../restart/by-ids` | `POST .../restart/by-query` | As a single [restart](#restart-a-failed-execution). |
| Replay | `POST .../replay/by-ids` | `POST .../replay/by-query` | Each execution is replayed whole with its own inputs. `revision` or `latestRevision` apply to the whole batch. |
| Change status | `POST .../change-status/by-ids` | `POST .../change-status/by-query` | The target `state`. |
| Kill | `DELETE .../kill/by-ids` | `DELETE .../kill/by-query` | None. |
| Pause | `POST .../pause/by-ids` | `POST .../pause/by-query` | None. |
| Resume | `POST .../resume/by-ids` | `POST .../resume/by-query` | The `onResume` inputs, applied to every execution. |
| Edit labels | `POST .../labels/by-ids` | `POST .../labels/by-query` | The labels to set. |
| Delete | `DELETE .../by-ids` | `DELETE .../by-query` | `deleteStorage` and `deleteLogs` apply to the whole batch. `deleteLogs=false` is refused. |
| Unqueue | `POST .../unqueue/by-ids` | `POST .../unqueue/by-query` | The target terminal state: `state` (by-ids) or `target_state` (by-query); default `CANCELLED`. |
| Force-run | `POST .../force-run/by-ids` | `POST .../force-run/by-query` | None. Runs each queued execution, bypassing the limit. |

All routes live under `/api/ws/{workspace}/workflows/executions`. Delete uses the bare executions path, with no action name.

A by-ids body is `{ "ids": ["<uuid>", ...] }` plus the payload of the action:

```bash
curl -b cookies.txt -H "X-Egret-CSRF: $CSRF" -H "Content-Type: application/json" \
  -X POST "http://egret.localtest.me:8080/api/ws/default/workflows/executions/change-status/by-ids" \
  -d '{"ids": ["<uuid-1>", "<uuid-2>"], "state": "WARNING"}'
```

A by-query call has no id list; the filter goes in the query string:

```bash
curl -b cookies.txt -H "X-Egret-CSRF: $CSRF" \
  -X DELETE "http://egret.localtest.me:8080/api/ws/default/workflows/executions/kill/by-query?state=RUNNING&namespace=company.team"
```

### All or nothing

The server checks every target first. If any one is invalid, nothing is applied and the answer is `400`:

```json
{
  "message": "Some executions cannot be changed",
  "invalids": [
    { "id": "<uuid>", "reason": "..." }
  ]
}
```

An execution is invalid when it is not found, is in a state the action does not accept, or is not permitted. An execution of another workspace, or one you may not see, is reported as not found, so the answer never shows that it exists. When every target is valid, the answer is `200` with `{ "count": N }`.

### The limit

A bulk call acts on at most 1000 executions: the length of the id list, or the number of executions the filter matches. Above that the call is refused with `400`. Narrow the filter, or split the ids, and call again.

## Limits and known issues

- Bulk operations cover ten actions, including **unqueue** and **force-run** (see [Bulk actions](#bulk-actions)).
- Replay with breakpoints (stopping before chosen tasks) is not available: it is refused with `replay_breakpoints_unsupported`.
- A pause by hand is refused while a `Pause` or `LoopUntil` task waits, and **Resume** takes inputs only for the first waiting `Pause`.
- A restart cannot be started on a loop iteration, on an execution whose `afterExecution` tasks are still running, or after the pruner deleted its files.
- **Change state** is not offered for a task run inside a `WorkingDirectory` block. A task-run state change is refused with `after_execution_running` while a task run of the ended execution is still **Paused**.
- A `Subflow` inside a `LoopUntil` is matched to its earlier child by position only, so a restarted iteration starts a new child. A restarted `Subflow` whose child is still running waits for it.
- Restart and the status change of an execution also have a [bulk version](#bulk-actions); the state change of a single task run does not.
- A replay or a restart on another version is refused when the retention pruner deleted the files of the execution, or of one it was replayed from, with `files_pruned`. The check follows the replay chain only: a source whose files were deleted behind a retry's parent link is not refused.
- A task run inside a `Loop` iteration cannot be picked: replay from the `Loop` task.
- **Delete** is refused until the whole execution has ended, and it does not kill anything. It cannot be used on a loop iteration or a retry, only on the root. To delete many at once, use the [bulk delete](#bulk-actions).
- A delete detaches the executions that a Flow trigger started from the deleted one, a running one included. It loses read access to the deleted execution's files, which the retention pruner would have kept while it ran.
- A delete runs its file-store calls while it holds the rows' locks and sets no timeout, so a slow store can hold back writers to those rows, the execution's log writers among them.
- **Edit labels** saves at most 50 labels, while the `Labels` task allows 100. An execution with 51 to 100 labels cannot be saved without removing some.
- Logs: see [Download and delete logs](./detail.md#download-and-delete-logs) for the limits of the log download and of **Delete logs**.

## Further reading

- [Execution details](./detail.md)
- [Flow control: Pause](../flows/flow-control.md#pause)
- [Runtime and operations](../runtime.md)
