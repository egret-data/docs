---
sidebar_position: 16
---

# Pipelines (preview)

A pipeline is a file, `pipelines/<name>.yml`, in the dbt repository. It lists steps (dbt commands, a wait for another pipeline's asset, a notification), when to start, and an optional daily partition. The copy that runs is the one stamped into the release an environment pins, never the branch.

:::warning Preview: read side only
Platform PR #1078 (depends on #1065) makes the read side real: list, open, validate, convert and step types. Run now, partitions, runs, backfills and pools still answer `501 not_implemented` after their permission check. Nothing here is verified against a running pipeline.
:::

## Permissions

| Permission | What it allows | Default roles |
|---|---|---|
| `dbt:read` | Read pipelines, partitions, backfills, pools and the workspace **Runs** list. The list of CI runs inside it also needs `dbt:cr:read` | `ws_admin`, `ws_editor` |
| `dbt:run:read` | Read run results of a pipeline | `ws_admin`, `ws_editor` |
| `dbt:develop` | Validate a pipeline file and convert it between the form and YAML | `ws_admin`, `ws_editor` |
| `pipeline:manage` | Run now, rerun, pause and resume a pipeline. Run now and rerun also need `dbt:job:run` | `ws_admin` |
| `pipeline:backfill` | Plan a backfill, start it, pause, resume, cancel and rerun its failed partitions. Approving or rejecting a backfill does not need it: that is decided by the environment's access list (**can approve**), as for a deployment | `ws_admin` |
| `dbt:manage` | Create, change and delete concurrency pools | `ws_admin` |

`pipeline:manage` and `pipeline:backfill` are granted to `ws_admin` only. To let another role use them, add them to a custom role under **Manage → Roles**.

Pausing a pipeline turns its triggers off in one environment. **Run now** and backfills still work while it is paused. Every permission change and every run, pause, backfill decision and pool change is written to the audit log.

## Limits and known issues

- The preview supports daily partitions only.
- Steps that do not depend on each other run one at a time for now.
- Backfill of a production environment from two partitions up waits for approval, as a deployment does.

## Further reading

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
- **Counts that are zero for now.** `summary` and `last_run` in the list stay empty until runs land.
- **Other workspaces.** A project of another workspace is `404`.

## Running a pipeline now

`POST /projects/{id}/environments/{env}/pipelines/{name}/runs` starts one run of the copy of the pipeline in the release that `env` pins, never the branch. It needs `pipeline:manage` and `dbt:job:run` (the Admin role). It answers `202` with the run (`kind: pipeline`, `status: queued`); the run then shows in the run list like a job run, with no job.

Body (all optional): `partition` (`YYYY-MM-DD`), `full_refresh`, `vars`, `confirm`.

| Status | Code | When |
|---|---|---|
| 404 | `pipeline_not_found` | No release of the project has this pipeline, or `env` is not the project's |
| 409 | `pipeline_not_deployed` | The environment pins no release, or the pinned release does not have it |
| 409 | `pipeline_invalid` | The stored copy has findings |
| 409 | `pipeline_overlap_skipped` | `on_overlap: skip` (the default), the run has no partition, and the pipeline already has a queued or running run in this environment |
| 409 | `partition_running` | That partition already has a queued or running run |
| 422 | `partition_required` / `partition_not_supported` | The pipeline has a partition and none was sent, or it has none and one was |
| 422 | `partition_invalid` | Not a `YYYY-MM-DD` date, before `start`, or after today in the pipeline's time zone |
| 422 | `confirmation_required` | `full_refresh` on production without `confirm` equal to the pipeline name |
| 422 | `invalid_vars` | Not an object, a key the pipeline does not declare in `inputs`, a value that is not of the declared type (`string`, `int`, `bool`), the reserved name `egret_partition`, or over 16 KB |
| 400 | `kind_not_supported` | The pipeline has a `notify` step on a channel other than `email` |

- **How it runs.** The steps run one at a time in dependency order, each as the dbt command of its type (`dbt.build` with `select: tag:daily` runs `dbt build --select tag:daily`). `full_refresh` adds `--full-refresh` to build, run, seed and snapshot steps.
- **Overlap.** A run with a partition is stopped only by another queued or running run of the *same* partition (`partition_running`); different partitions can run together and `on_overlap` does not apply to them. `on_overlap: skip` applies to runs without a partition.
- **Variables.** Each dbt step except `source freshness` gets one `--vars` argument: the declared defaults of `inputs`, then the `vars` of the request, then the partition key as `egret_partition` (read it with `var('egret_partition')`). Values are strings, integers or booleans, as the input declares; nothing nested. They are given to dbt as data in one argument, never through a shell, and white space inside a value is escaped so it cannot split the argument.
- **Quote what you use.** A variable is data, but a model that puts `var()` into SQL text is responsible for quoting it (for example replace `'` with `''` inside a string literal, or use `adapter.quote(var('table'))` for a name). Egret does not rewrite your SQL.
- **Audit.** Each run is recorded as `dbt.pipeline.run` with the pipeline, environment, partition and the *names* of the vars, never their values.
- **Who sees the values.** The run's detail (`inputs.vars`) and the `--vars` argument shown in a step's command carry the values only for someone who may run pipelines (`pipeline:manage` and `dbt:job:run`, the Admin role). Everyone else who can read runs sees the same names with `null` values, in the run detail, in the run lists and after a cancel. Values can be secrets, so do not rely on this for anything you would not give to an Admin: dbt itself may print a variable in its own log.

## Partitions, pause and resume

**Partition grid.** `GET /projects/{id}/pipelines/{name}/partitions?env=…&from=…&to=…` gives the latest state of each day of a partitioned pipeline in one environment: `ready`, `running`, `queued`, `failed` or `missing`. `to` is today in the pipeline's time zone and `from` is 13 days before it unless you send them. Days before the pipeline's `start` do not exist. A range of more than 400 days is `422 range_too_large`; a pipeline without a partition is `422 partition_not_supported`. The state follows the runs themselves (queued, started, finished, cancelled, timed out or swept), so a run started by Run now shows up at once. A `missing` day is one nothing has run for; it is not stored. A `failed` day carries a short `error_short`, at most 200 characters, without paths.

**Pause and resume.** `POST …/environments/{env}/pipelines/{name}/pause` (body `{}` or `{"reason": "…"}`, cut at 200 characters) and `…/resume` need `pipeline:manage` (the Admin role). Both answer `200` with `{paused, paused_by, paused_at}` and are idempotent: pausing a paused pipeline keeps who paused it and when, and is not audited again. `409 pipeline_not_deployed` when the environment's release does not have the file; `404` for a pipeline or environment the project does not have. A change is written to the audit log as `dbt.pipeline.pause` or `dbt.pipeline.resume`. Pausing one environment does not touch another, and Run now keeps working.

## Schedules

A `schedule` trigger starts the pipeline by itself. For each environment that pins a release with the file, Egret keeps one hidden flow (namespace `egret.dbt.pipeline`, `managed_by = release`) with a Schedule trigger per `schedule` entry and one task that starts the run and waits for it. You never write or see that flow: it is out of flow lists, search and export, and the workflow API answers `409 flow_system_managed` if you try to change it.

- **When it appears.** The flow follows the release the environment pins, so a deploy that adds, changes or removes a schedule changes the flow. Egret checks them against the pins every five minutes, so a deploy takes effect within that time. A file without a `schedule` trigger has no flow.
- **Pause really stops it.** Pausing a pipeline in an environment switches that environment's triggers off. A run that was already about to start when you paused is refused too (the task ends as a skip, "paused"). Resume switches them back on and never catches up on what was missed. Other environments are not touched.
- **What runs.** The same steps and release as Run now. A partitioned pipeline runs today's partition in the pipeline's own time zone. If that partition is already running, or `on_overlap: skip` and the pipeline is already running, the fire is skipped and nothing is recorded.
- **Who it is.** A scheduled run has no user. It shows as triggered by `schedule` and, like the job schedules, is not written to the audit log; pause and resume are.
- **Same name as a job.** If the environment pins a pipeline with the same name as a scheduled job, the pipeline replaces the job's schedule: the job's flow is switched off and a fire already on its way is skipped. The job is not changed and can still be run by hand.
- **Not yet.** A `notify` step on a channel other than `email` (a webhook, a chat) is refused when a run starts (`kind_not_supported`).

## Assets

A step can publish assets with `publish_assets`. An asset name is one or more parts joined by dots; each part starts with a lowercase letter and holds only lowercase letters, digits and `_`, and the whole name is at most 128 characters (`sales.daily_revenue`). Anything else is `name_invalid`. When a run succeeds, each asset its steps published is recorded for that environment and partition (an unpartitioned pipeline publishes the asset without a partition). A failed, timed-out or cancelled run publishes nothing.

- **`asset` trigger.** A pipeline with `triggers: [{kind: asset, asset: <name>}]` starts when another run publishes that asset, for the same partition. It needs a partitioned pipeline. The run shows as triggered by `asset` with the asset name, is not written to the audit log, and is skipped if the pipeline is paused, the partition is already running, or the pipeline is the one that published it. Staging never starts production.
- **`wait_asset` step.** `params: {asset, timeout_s, partition}` holds the run until that partition of the asset has been published in the same environment. `partition` is `same` (default) or `previous` (the day before). While it waits, the partition shows `waiting_asset` with the asset name. If the asset is not there when `timeout_s` ends (or the run's own time limit comes first) the step and the run end as `timed_out`; cancelling the run stops the wait.

## Planning a backfill

A plan tells you what a backfill of a date range would do, before anything runs. It changes nothing and creates no backfill. `POST /projects/{id}/pipelines/{name}/backfills/plan` takes the environment, `from`, `to` and a mode, and answers one line per day.

| Mode | What it does |
|---|---|
| `all` (default) | Builds every day of the range. A request without `mode` means `all` |
| `missing` | Builds only the days that need it |

In `missing` mode each day gets one action:

| Action | Reason | Meaning |
|---|---|---|
| `build` | none | The day has not been built on the release the environment pins, and everything it waits for is published |
| `skip` | `already_built` | The day already succeeded on this release |
| `blocked` | `asset_not_ready` | A `wait_asset` step needs an asset partition that is not published yet. The line names the asset and the partition (`blocked_by`) |

Rules:

- The range is at most 366 days. It cannot start before the pipeline's `start` or end after today in the pipeline's time zone.
- `max_parallel` is 1 to 8 (default 1).
- Production asks for confirmation, and from two partitions to build it needs approval.
- `select_override` (run other models than the pipeline's) also needs `pipeline:manage`.
- The plan needs `pipeline:backfill` and `dbt:job:run`, and the environment's access list must let you request a deployment there. Without them the answer is 403.
- The plan comes with a `plan_token`. It is good for 15 minutes and only for the same request by the same person. If a partition is built or published in between, creating the backfill with that token answers `plan_stale`: plan again.
- When every day is `skip` or `blocked`, creating the backfill answers 422 `nothing_to_build` and no empty backfill is made.

The plan does not yet list models or estimate time and cost.

## Starting, cancelling and approving a backfill

`POST /projects/{id}/pipelines/{name}/backfills` takes the same request as the plan plus its `plan_token`, and answers 201 with the backfill. It needs the same permissions as the plan.

- **Token.** A token of another request, an expired one or a stale one is refused (`plan_mismatch`, `plan_expired`, `plan_stale`). Plan again and send the new token.
- **Nothing to build.** If every day is `skip` or `blocked`, the answer is 422 `nothing_to_build` and nothing is created.
- **Production.** `confirm` must equal the pipeline name (`confirmation_required` otherwise). A backfill that builds two or more days waits as `awaiting_approval` and runs nothing until somebody other than you approves it. The approver needs `dbt:deploy` and **can approve** in the environment's access list; approving your own request answers 403 `self_approval`. Rejecting needs a reason of 1 to 1000 characters and cancels every day.
- **Overlap.** A second backfill of the same pipeline and environment with a day in common, while the first is unfinished, answers 409 `backfill_overlap`.

Each day that is built becomes one pipeline run, started by the job runner, at most `max_parallel` at a time. A day that is `skipped` or `blocked` gets no run; the backfill keeps its `reason` and, for `blocked`, the asset and partition it waits for (`blocked_by`). The backfill's status is derived from its runs: `queued`, `running`, `succeeded`, `partially_failed` or `failed`; the stored decisions are `awaiting_approval`, `cancelled` and `rejected`. `GET /projects/{id}/backfills/{backfill}` lists the days with their run, times and a short error; poll it every 3 seconds while it is active. `GET /projects/{id}/backfills` lists newest first, with `pipeline`, `env`, `status` and `include=partitions` filters and a cursor.

`POST …/backfills/{backfill}/cancel` cancels the days not started, and also withdraws a backfill that waits for approval. Days already running finish, unless the request has `include_running: true`. Cancelling a finished backfill answers 409 `backfill_not_active`. Cancelling needs the same permission as starting a backfill: `pipeline:backfill` and a place (**can request**) in the environment's access list, so in production someone outside the list gets 403.

If the environment is moved to another release while a backfill runs, the days not started are cancelled, so one backfill never mixes releases.

`select_override` is shown in a backfill only to someone who can manage pipelines and run jobs; others see `null`. Creating, cancelling, approving and rejecting are written to the audit log.

## Pausing, resuming and rerunning a backfill

- **Pause** (`POST …/backfills/{backfill}/pause`): the days under way finish, no further day starts. A paused backfill still counts as open for its range, so a second backfill over the same days is refused with `backfill_overlap`. It can be resumed or cancelled. Pausing a paused backfill changes nothing.
- **Resume** (`…/resume`): the next days start, up to `max_parallel`. Resuming a backfill that is not paused changes nothing.
- **Rerun one day** (`…/partitions/{key}/rerun`): queues the day again as a new run; the old run stays in the history. It works for a failed or finished day, and for one cancelled before it started. A day whose run is still going answers 409 `partition_running`. A `skipped` or `blocked` day has no run to repeat (400 `validation`).
- **Rerun failed** (`…/rerun-failed`): queues every failed day again and answers how many (`queued`, 0 when none failed). A finished backfill goes back to `running`.

While a backfill waits for approval none of these is possible (409 `backfill_awaiting_approval`), and once it is cancelled or rejected they answer 409 `backfill_not_active`. All four need `pipeline:backfill` and the right to request in the environment's access list; the two reruns also need `dbt:job:run`. Each is written to the audit log.

If the environment's access list leaves you out, planning or creating a backfill there answers 403 whether or not the pipeline is deployed to it.

## The backfill screen: approve, reject and cancel

Open a backfill from **Runs** or from the pipeline's **Backfill** wizard. The screen shows the range, the environment, the progress (`done/total partitions`) and one cell per day. It asks the server again every 3 seconds while the backfill is live.

A backfill that waits for approval shows **Approve** and **Reject** next to **Cancel remaining**:

![A backfill waiting for approval, light](/img/platform/dbt-studio/backfill-approval-light.png)
![A backfill waiting for approval, dark](/img/platform/dbt-studio/backfill-approval-dark.png)

- **Approve** needs `dbt:deploy`. It is locked, with the reason in its tooltip, for the person who requested the backfill: someone else has to approve it. **Reject** is locked for them too, because the server also answers `self_approval` to a reject by the requester. If the server refuses anyway (`self_approval`), the screen says so in words. Once the approvals needed are in, the backfill starts. A backfill that is no longer waiting answers `backfill_not_awaiting_approval`.
- **Reject** asks for a reason of 1 to 1000 characters and stays disabled until there is one. A rejected backfill shows who rejected it and runs nothing.

![Rejecting a backfill: the reason is filled in, so Reject backfill is enabled, light](/img/platform/dbt-studio/backfill-reject-light.png)
![Rejecting a backfill: the reason is filled in, so Reject backfill is enabled, dark](/img/platform/dbt-studio/backfill-reject-dark.png)

On a backfill you requested yourself, both buttons are locked:

![Approve and Reject locked for the person who requested the backfill, light](/img/platform/dbt-studio/backfill-self-requested-light.png)
![Approve and Reject locked for the person who requested the backfill, dark](/img/platform/dbt-studio/backfill-self-requested-dark.png)

**Cancel remaining** asks first. Days that are running finish unless you tick **Also stop the running days** (`include_running`), which is offered only while a day is running.

![Cancelling a backfill and stopping running days, light](/img/platform/dbt-studio/backfill-cancel-light.png)
![Cancelling a backfill and stopping running days, dark](/img/platform/dbt-studio/backfill-cancel-dark.png)

When the wizard's request finds nothing to build, it says "Every day in this range is already built or blocked, so no backfill was made" (`nothing_to_build`).

The screenshots come from the in-memory mock of the API used while the real routes were not yet served to the UI; they show layout, not a real server.

## Notifications

A `notify` step tells someone by email how the run ended: `params: {channel: email, to, message, when}`.

- **`to`** is the email address of a member of this workspace (any letter case), or that member's user id. An address that belongs to nobody with a role in this workspace is refused when the file is checked: the validate endpoint and the release both report `recipient_not_member` at `params.to`, and a pipeline with that finding cannot run (`pipeline_invalid`). A user of another workspace is never reachable. A domain allowlist for outside addresses is not available yet. The mail goes out through the workspace's SMTP settings, the same ones alerts use.
- **Limits.** At most 5 `notify` steps and 10 distinct recipients per pipeline, and a `message` of at most 2000 characters; over any of them is `limit_exceeded`. A person named by several steps (in any letter case) gets one mail per run, and their other steps show as `success`.
- **When it sends.** A notify step does not wait for its place in the file: it is settled once, when the run ends. `when: failure` (the default) sends if the run ended in `error` or `timed_out`, `when: always` also on `success`. A cancelled run tells nobody. Because a run stops at its first failed step, this is what lets a notify step report a failure.
- **What it shows.** The step is `success` when the mail was sent and `error` when it could not be (no SMTP settings, a recipient who left the workspace after the release, a refused address). A step that did not apply shows as `cancelled`. A failed notification never changes the run's own status.
- **Audit.** Each send is recorded as `dbt.run.notify` and each failure as `dbt.run.notify_failed`, with the pipeline and a fixed reason, `invalid_recipient` (the person is no longer a member), `smtp_unavailable` (no SMTP settings) or `send_failed`. The address and the mail server's own message are never written to the audit log or the server log.
- **Not covered.** The pipeline-level `notify.on_failure` list is stored but does not send yet.
