---
sidebar_position: 6
---

# Runtime and operations

This page is for the person who runs the platform: which switches make workflows run, how the engine behaves when something goes wrong, what it keeps and for how long, and who may do what. Settings are environment variables named `EGRET_WORKFLOW__<KEY>` (two underscores) or keys in the `[workflow]` section of `egret.toml`.

## Switches

| Setting | What it does | Default |
|---|---|---|
| `worker_enabled` | Starts the claim loop and the lease reaper. Without it an execution is created and then waits in *Running* for ever; the pages say so (see below). | `false` |
| `scheduler_enabled` | Starts the trigger loop that fires schedules and flow triggers. Independent of the worker. | `false` |
| `webhooks_enabled` | Mounts the unauthenticated webhook routes. In the Helm chart, `workflow.webhooksEnabled=true` also routes only `/workflows/v1/` on the ingress and frontend nginx. Off, they answer 404. | `false` |
| `container_runner` | `none`, `docker` or `kubernetes`. Needed for script tasks and the plugin host. | `none` |

Run the worker and the scheduler together unless you want a replica that only serves. A scheduler without a worker creates executions nobody advances, and the **Triggers** page says so.

When the worker is off, the flow page, the **Executions** list and an execution that has not ended show the notice *The workflow worker is off on this server, so executions are created but do not run. An administrator turns it on with workflow.workerEnabled (EGRET_WORKFLOW__WORKER_ENABLED=true).* The **Triggers** page uses the same sentence. The API carries the same information as `worker_enabled` on a flow, on the executions list and on an execution.

## What runs on the Docker demo stack

The Docker demo stack (`just demo-up`) sets `EGRET_WORKFLOW__WORKER_ENABLED=true` and `EGRET_WORKFLOW__SCHEDULER_ENABLED=true` and leaves the other switches at their defaults. Each item below was tried on it.

| What | On the demo stack |
|---|---|
| Core tasks: log, outputs, variables, labels, assert, fail, exit, sleep, storage files, namespace files, KV | Run. |
| Flow control: `If`, `Switch`, `Parallel`, `Sequential`, `Dag`, `Loop`, `LoopUntil`, `AllowFailure`, `Subflow`, `Pause` | Run. A loop and a subflow create child executions. |
| Retries, timeouts, `errors:` handlers | Run. Flow-level `finally:` and `afterExecution:` do not run anywhere (see [Retries, errors and timeouts](./flows/error-handling.md)). |
| Pause, resume (with `onResume` inputs), restart, change state, kill, replay, edit labels, delete, log download and delete | Work. A kill of a sleeping task ended `KILLED` about 4 seconds later. |
| Schedule triggers, backfills, flow triggers | Fire. |
| Webhook triggers | Not reachable on the demo stack: webhooks are off (the routes answer 404), and the Helm chart's opt-in `/workflows/v1/` proxy does not apply to the compose stack. |
| Script tasks (`scripts.shell.*`, `scripts.python.*`) and `WorkingDirectory` with them | Refused before they start: no container runner is configured. Egret reaches Docker only through a socket proxy that is used to start engines. |
| Kestra plugin tasks (JDBC MySQL, PostgreSQL, Trino) | Refused: they need the container runner and the plugin host. The Trino engine `trino-demo` cannot be queried from a flow. |
| `egret.sql` | Runs on a connection of the workspace, as the flow's creator. |
| `egret.dataapi.call`, `egret.dataset.refresh`, `egret.report.send`, `core.http`, `core.slack` | Refused on every deployment: *this egret deployment has no handler for …*. |
| Notifications by mail | There is no mail task. The workspace SMTP setting that sends alerts and reports to Mailpit is not used by workflows. |

## Tuning

| Setting | Meaning | Default |
|---|---|---|
| `tick_interval_secs` | Seconds between claim ticks: the floor on how soon a ready task starts. | 1 |
| `batch` | Task runs one tick may claim. | 8 |
| `max_concurrent_runs` | Claimed task runs one replica runs at the same time. A tick claims at most the free slots (and at most `batch`), so a slow task holds one slot, not the replica; a ready run beyond the bound stays unclaimed for another replica or a later tick. `0` is refused at start. Environment variable `EGRET_WORKFLOW__MAX_CONCURRENT_RUNS`. | 8 |
| `trigger_interval_secs` | Seconds between trigger evaluations. | 1 |
| `reaper_interval_secs` | Seconds between passes that hand back abandoned task runs. | 60 |
| `working_timeout_s` | How long a task run may hold its lease before the reaper takes it back. | 3600 |
| `kill_poll_ms` | How often a running task checks whether it was killed. | 5000 |
| `container_default_timeout_s` | Timeout for a script task with no `timeout:`. | 3600 |
| `log_retention_days` | Days to keep log lines (0 keeps them). | 30 |
| `storage_retention_days` | Days to keep execution files after the run ends (0 keeps them). | 30 |
| `kept_container_retention_days` | Days a kept task container outlives its run. | 7 |
| `log_run_max_lines`, `log_run_max_bytes` | Caps on the log one task run may write. | 10 000 lines, 10 MiB |
| `storage.max_file_bytes`, `max_task_bytes`, `max_read_bytes`, `max_namespace_files` | File caps. | 1 GiB, 5 GiB, 10 MiB, 10 000 |
| `python_index_url` | The pip index a Python script task's `dependencies` are installed from. Must be an `http`/`https` URL with no credentials. | `https://pypi.org/simple` |
| `docker.max_resources.{cpus,memory,memory_swap,memory_reservation,shm_size}` | Ceilings for the Docker runner's resource knobs; a task value above a ceiling is lowered to it. See [Script task runners](./flows/script-task-runners.md#operator-resource-caps). | unset (unbounded) |

## Behaviour when something goes wrong

- **A task type the deployment cannot run is refused up front.** The editor reports `task_type_not_served` and **Run** is disabled. An execution that slips through (started on an older build) is failed with a log line that says the deployment, not the flow, is at fault. It does not wait for ever.
- **A dead worker.** A task run whose worker stopped is handed back by the reaper after `working_timeout_s` and run again.
- **Retries and timeouts** are described in [Retries, errors and timeouts](./flows/error-handling.md).
- **Kill** stops a running task within `kill_poll_ms`; see [Run actions](./executions/actions.md).
- **Execution state is frozen.** An execution keeps its own YAML, so editing or deleting a flow does not change runs that already started.

## Workspace features

A workspace can switch workflow capabilities on or off under **Control Plane → Workspaces** (the workspace's Features tab).

| Feature | Default | Effect |
|---|---|---|
| **Workflows** | On | The Workflows pages and API. Off hides them and stops the workspace's schedules. |
| **Workflow containers** | Off | Allows script tasks. Requires **Workflows**. |
| **Workflow Kestra plugins** | Off | Allows Kestra plugin tasks (the JDBC plugins). Requires **Workflow containers**. |

Script and plugin tasks also need a `container_runner`, and the image on the platform's allowed-images list. The plugin host image is set under `workflow.plugin_host` (`image`, `jvm_max_heap` of 384m by default, `kill_grace_s` of 15). The Docker demo stack has none of this, so those parts are documented from the source.

A plugin task running in the host can read and write the namespace [KV store](./namespaces/kv-store.md#from-a-plugin-task): it writes to its flow's own namespace and reads any namespace in the workspace, and a write applies only when the task succeeds. The other Kestra run-context features egret does not provide — a local scratch path, encryption, namespace ACLs, the SDK and the application context — are refused with a message that names the alternative.

A plugin task's property expressions are pre-rendered by Egret before the task starts, as they are for every task. The plugin host also carries a Kestra renderer, so a plugin that renders at run time — a template evaluated per row, or with extra variables — resolves it against the same execution variables. `secret()` is resolved during Egret's pre-render and is not placed in the snapshot the host renders over; SECRET input values are masked there, so a host render that reaches for one yields `******`, never the clear value.

The host runs **runnable** plugin tasks only. The packaged plugins are the seven JDBC dialects listed in the [task catalogue](./flows/task-catalogue.md#8-kestra-plugin-tasks). A **flowable or dynamic-result** plugin task (one that spawns sub-tasks) and a plugin **trigger** type are refused when you save the flow, each naming the egret feature that covers it (native flowables for the former); Egret runs flowables natively rather than in the host.

## Permissions

| Permission | Allows |
|---|---|
| `workflow:read` | See flows, versions, executions, logs, namespaces, files, KV keys and triggers. |
| `workflow:manage` | Create, edit, version, run and delete flows, restore them from the trash or delete them permanently; pause, resume, restart, replay and kill executions, change the state of an execution or a task run, edit an execution's labels, delete an ended execution, and delete log lines; edit namespace files and KV; switch triggers and start backfills. Granted to workspace editors and admins. |
| `workflow:use_secrets` | Save or publish a flow that calls `secret()`. Granted to workspace admins only. |

`workflow:read` is not enough for any action. A person with only read access sees read-only editors and disabled buttons with the reason beside them. The **Pipelines → Legacy workflows** section of Workspace settings needs `workflow:manage`: without it the item is hidden, and opened by its address it says *The workflow engine needs the workflow:manage permission.* Inside it, Flows, Executions, Namespaces and Triggers show *You don't have access to this page.* with *Workflows need the workflow:read permission in this workspace.*

## Limits and known issues

- Flow `checks:` are evaluated once when an execution starts (API, webhook, schedule, flow trigger and subflow). A check passes when its `when` expression renders truthy. If any check fails, the strongest `behavior` wins: `BLOCK_EXECUTION` refuses the start (the API and webhook answer 400 with the messages; a schedule or flow trigger logs the message and skips that start), `FAIL_EXECUTION` creates the execution already `FAILED` with the message, and `CREATE_EXECUTION` creates it normally and logs the message. A `when` that fails to render, or is missing, counts as a failed check and blocks. `message` is rendered with secret inputs masked. Checks are not re-run on replay or restart. A manual replay or an automatic `NEW_EXECUTION` retry does not re-evaluate checks; it reuses the flow revision of the original execution.
- Flow `quotas:` is accepted and not enforced. Flow `concurrency:` is enforced with `behavior: QUEUE` only; see [Flow concurrency](./flows/concurrency.md).
- Flow-level `finally:` and `afterExecution:` do not run.
- A flow in the trash keeps its namespace and id reserved until it is restored or deleted permanently (see [Flows](./flows/index.md#trash)).
- A replica runs at most `max_concurrent_runs` task runs at once (8 by default). With that many long tasks running, further ready tasks wait for a free slot or another replica.
- Restarting Egret while a long task runs can leave the run in *Running* until the reaper takes it back after `working_timeout_s`, an hour by default (KI-237).
- The webhook URL is served by the backend under `/workflows/v1/`. The Helm chart forwards **only** that prefix (on the ingress and the frontend nginx) when `workflow.webhooksEnabled` is true, never `/workflows/` broadly, and adds no authentication (the key in the URL is the only credential). With the value off, neither edge routes it; for a proxy of your own, route `/workflows/v1/` before you switch webhooks on. See [Flow and webhook triggers](./triggers/flow-and-webhook.md#webhook-triggers).
- Deleting an execution detaches the executions its Flow triggers started from it; one that is still running loses read access to the deleted execution's files. See [Run actions](./executions/actions.md#limits-and-known-issues).
- A plugin that renders at run time evaluates against a secret-masked snapshot of the execution variables. `secret()` is not available to such a host render: a plugin that calls it there is refused by the plugin host (`the plugin host refused the task: secret(): a plugin host render has no secret source; egret resolves secret() in its pre-render`), never a leak. A value Egret has already rendered that still holds a literal `{{`, `{%` or `{#` is rendered again in the host, and a per-row template placed inside a property is pre-rendered away before it reaches the host raw; the JDBC plugins egret ships hit neither (KI-370).
- Script tasks, plugin tasks and webhook calls were not run on the Docker demo stack; see the table above.

## Further reading

- [Workflow concepts](./concepts.md)
- [Configuration](../deploy-operate/configuration.md)
- [Troubleshooting](../deploy-operate/troubleshooting/index.md)
