---
sidebar_position: 19
---

# Backfills API

The backfill routes let a script or another tool do what the **Backfill** wizard and the backfill page do: preview a range of days, start it, follow it, and pause, cancel, approve or rerun it. For the screens, see [Backfills](./backfills).

:::note
Read from the platform routes and `openapi.json`, not from a running stack.
:::

All routes are under `/api/ws/{workspace}/dbt/projects/{id}`, where `{id}` is the project. Bodies and answers are JSON. An error answers `{"code": "…", "message": "…"}`; the `code` is stable, the message is not.

## Routes

| Route | What it does | Answers |
|---|---|---|
| `POST /pipelines/{name}/backfills/plan` | Previews a range. Nothing runs and nothing is stored | `200` |
| `POST /pipelines/{name}/backfills` | Starts a backfill from a plan | `201` |
| `GET /backfills` | Lists the project's backfills, newest first | `200` |
| `GET /backfills/{backfill}` | One backfill with all its days | `200` |
| `POST /backfills/{backfill}/pause` | Stops starting days | `200` with the backfill |
| `POST /backfills/{backfill}/resume` | Starts handing out days again | `200` with the backfill |
| `POST /backfills/{backfill}/cancel` | Cancels the days not started | `200` with the backfill |
| `POST /backfills/{backfill}/approve` | Gives the approval a backfill waits for | `200` with the backfill |
| `POST /backfills/{backfill}/reject` | Refuses it, with a reason | `200` with the backfill |
| `POST /backfills/{backfill}/partitions/{key}/rerun` | Queues one day again | `200` with the backfill |
| `POST /backfills/{backfill}/rerun-failed` | Queues every failed day again | `200` with `{"queued": n}` |

`{key}` is the day as `YYYY-MM-DD`. A backfill, a day or a project that does not exist (or belongs to another workspace) is `404`. Creating, cancelling, pausing, resuming, approving, rejecting and rerunning are written to the audit log.

## Permissions and access list

Every route needs `dbt:read` and the permission in the table. The first column names the check that decides the `403`.

| Route | Permissions | Environment access list |
|---|---|---|
| plan, create | `pipeline:backfill` and `dbt:job:run`; `select_override` also needs `pipeline:manage` | **Can request**, checked before the pipeline is looked up, so a person left out gets `403` whether or not the pipeline is deployed there |
| list, get | `dbt:run:read` | Not checked |
| pause, cancel | `pipeline:backfill` | **Can request** |
| resume, rerun a day, rerun failed | `pipeline:backfill` and `dbt:job:run` | **Can request** |
| approve, reject | `dbt:deploy` | **Can approve** |

The `403` message names the permission that is missing. An access-list refusal is also `403`. `approve` and `reject` answer `403 self_approval` to the person who started the backfill.

Runs of a backfill are made with the permissions of the person who created it. The person who approves it does not change that. A run made by `rerun` or `rerun-failed` is made with the permissions of the person who pressed rerun (`rerun_by`), not the creator; the audit entry names both (`run_as` and `backfill_created_by`). `list` and `get` need only `dbt:run:read`: no access-list check.

The `select_override` of a backfill is shown only to someone who has both `pipeline:manage` and `dbt:job:run`; for everyone else it is `null`.

## Plan a backfill

```bash
curl -X POST "$EGRET/api/ws/$WS/dbt/projects/$PROJECT/pipelines/daily_sales/backfills/plan" \
  -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{"env": "'$ENV_ID'", "from": "2026-12-01", "to": "2026-12-07", "mode": "missing", "max_parallel": 2}'
```

| Field | Required | Meaning |
|---|---|---|
| `env` | yes | The environment id |
| `from`, `to` | yes | First and last day, `YYYY-MM-DD`, both included |
| `mode` | no | `all` (default) builds every day. `missing` builds only the days that need it |
| `select_override` | no | Models to build instead of the pipeline's own. Needs `pipeline:manage`. Refused with `422 select_override_invalid` when it is empty, longer than 500 characters, uses a character other than letters, digits and `_ . : + @ * / ,` `-` and spaces, or has a word that starts with `-` |
| `full_refresh` | no | Rebuild every table from scratch. Default `false` |
| `max_parallel` | no | Days run at once, 1 to 8. Default 1. A value below 1 counts as 1; above 8 is `422 max_parallel_exceeds_pool` |

A range is valid when `from` is not after `to`, not before the pipeline's `start`, not after today in the pipeline's time zone, and at most 366 days. The pipeline must have a partition and be deployed, and valid, in the release the environment pins.

The answer has one line per day in `partitions`:

| `action` | `reason` | Meaning |
|---|---|---|
| `build` | none | The day will run |
| `skip` | `already_built` | Only with `mode: missing`: the day already succeeded on this release |
| `blocked` | `asset_not_ready` | Only with `mode: missing`: a `wait_asset` step needs an asset partition that is not published. `blocked_by` names the asset and the partition |

It also carries `summary` (day counts and `max_parallel`), `needs_approval` (production and more than one day to build), `confirm_required` (production) and `warnings`: `prod_write` for production and `full_refresh` when set. `models_count` is counted in the manifest of the release the environment pins (`0` while that release has no stored manifest), and the `model_runs_*` counts are it times the days. `estimate_s` is `null` and `estimate_basis` is `none`: there is no time estimate yet. `models` is empty and `pool` is `null`.

### Plan token

The answer holds `plan_token` and `expires_at`. The token is signed by the server and is needed to start the backfill.

- It is good for **15 minutes**.
- It is bound to the **person** and the **project** that asked, and to the whole request: the pipeline, environment, release, `from`, `to`, `mode` (a missing one is already `all`), `select_override`, `full_refresh` and `max_parallel`.
- It also covers what the plan decided for each day. If a day is built or an asset is published in between, the token no longer fits.

Starting a backfill checks the token in this order:

| Code | Status | When |
|---|---|---|
| `plan_token_invalid` | 422 | Not a token this server signed, or one made for another person or project |
| `plan_expired` | 409 | Older than 15 minutes |
| `plan_mismatch` | 422 | The request differs from the one that was planned |
| `plan_stale` | 409 | The request is the same but the days are no longer as they were |
| `plan_token_used` | 409 | The token already started a backfill (see [Start a backfill](#start-a-backfill)) |

For each of them, plan again and send the new token.

## Start a backfill

`POST /pipelines/{name}/backfills` takes the plan's fields plus `plan_token` and, in production, `confirm`. It answers `201` with the backfill.

- **Production.** `confirm` must equal the pipeline name, or the answer is `422 confirmation_required`.
- **Approval.** In production a backfill with more than one day to build is created as `awaiting_approval` and starts nothing until someone other than the requester approves it. Otherwise it is queued and the runner starts its days.
- **Nothing to build.** When every day is `skip` or `blocked`, the answer is `422 nothing_to_build` and no backfill is made.
- **One start per plan.** A plan token starts one backfill, even after that backfill has finished. A second start with the same token is `409 plan_token_used`, checked before the overlap rule. To run again, preview again and use the new token.
- **Overlap.** A second backfill of the same pipeline and environment with a day in common, while the first is not finished, is `409 backfill_overlap`. A paused backfill counts as not finished.
- **Releases.** If the environment moves to another release, the days not started are cancelled, so one backfill never mixes releases.

It shares its refusals with the plan: `403`, `404 pipeline_not_found`, `409 pipeline_not_deployed` and `pipeline_invalid`, and `422 range_too_large`, `partition_invalid`, `partition_not_supported`, `select_override_invalid` and `max_parallel_exceeds_pool` (above 8). A `max_parallel` below 1 is not refused: it counts as 1.

:::note `dbt_not_configured`
When the server has no job runner, starting a backfill answers `503 dbt_not_configured`, after the permission and range checks and before the token is read.
:::

## Statuses

A backfill has one status:

| Status | Meaning |
|---|---|
| `awaiting_approval` | Waits for an approval; nothing runs |
| `queued` | Created; no day has a result yet |
| `running` | At least one day is running, or some finished and others wait |
| `paused` | No new day starts; days already running finish |
| `succeeded` | Every built day succeeded (skipped and blocked days do not count against it) |
| `partially_failed` | Some days succeeded and some failed |
| `failed` | Days failed and none succeeded |
| `cancelled` | Cancelled; also the status when every day was cancelled because the environment moved to another release |
| `rejected` | Refused by an approver; `approval.rejected_by` says who, `approval.reject_reason` why and `approval.rejected_at` when |

`awaiting_approval`, `paused`, `cancelled` and `rejected` are decisions that are stored. The others are worked out from the days. `approval` holds `required`, `needed` and `approved`; on a rejected backfill it also holds `rejected_by`, `reject_reason` and `rejected_at` (`null` before that).

A day (`partitions[]`) has one status, with `run_id`, `started_at`, `finished_at`, `duration_s` and a short `error_short`:

| Status | Meaning |
|---|---|
| `queued` | Waits for its turn, or for a free slot (`max_parallel`) |
| `running` | Its run is running. A day is only `running` when it has a run |
| `success` | Its run succeeded |
| `error` | Its run failed or timed out |
| `cancelled` | Cancelled, or its run was cancelled |
| `skipped` | The plan said `skip`; it has no run |
| `blocked` | The plan said `blocked`; it has no run. `reason` and `blocked_by` are kept |

`progress` counts `total`, `done`, `failed`, `running`, `queued`, `skipped` and `blocked`. A backfill has no stream: poll `GET /backfills/{backfill}` every 3 seconds while it is `awaiting_approval`, `queued`, `running` or `paused`.

## List and get

`GET /backfills` takes these query parameters, all optional:

| Parameter | Meaning |
|---|---|
| `pipeline` | Pipeline name |
| `env` | Environment id |
| `status` | A backfill status; repeat it for several |
| `include` | `partitions` puts the days in each item. Without it `partitions` is `null` |
| `limit` | 1 to 100, default 25 |
| `cursor` | The `next_cursor` of the previous page. A bad one is `400 invalid_cursor` |

An unknown `status`, a `limit` out of range or an `env` that is not an id is `400 validation`.

## Manage a backfill

| Route | Rule |
|---|---|
| `pause` | Works on `queued`, `running` and `paused`. Pausing a paused backfill changes nothing |
| `resume` | Same states. Resuming one that is not paused changes nothing |
| `cancel` | Works on `awaiting_approval`, `queued`, `running` and `paused`; it withdraws one that waits for approval. Days not started are cancelled. Running days finish unless the body is `{"include_running": true}`. To use the default, leave out both the body and the `Content-Type` header: a `Content-Type: application/json` header with an empty body is `400` |
| `partitions/{key}/rerun` | Queues the day as a new run (the old run stays in the history). Works for a failed or finished day and for one cancelled before it started. A finished backfill goes back to `running` |
| `rerun-failed` | Queues every `error` day again and answers how many in `queued` (0 when none failed) |
| `approve` | One approval; the backfill starts when the approvals it needs are in. Approving twice is `409` with the general code `conflict` (the message says you already decided); there is no code of its own |
| `reject` | Body `{"reason": "…"}`, 1 to 1000 characters once trimmed. Cancels every day |

### Why a route is refused

| Code | Status | When |
|---|---|---|
| `backfill_awaiting_approval` | 409 | Pause, resume or rerun while it waits for an approval. Only cancel works |
| `backfill_not_active` | 409 | Pause, resume or cancel on a finished, cancelled or rejected backfill. Rerun of a day or of the failed days on a `cancelled` or `rejected` one, including a backfill whose every day was cancelled because the environment moved to another release |
| `backfill_not_awaiting_approval` | 409 | Approve or reject a backfill that is not waiting |
| `backfill_release_changed` | 409 | Rerun of a day or of the failed days after the environment moved to another release since the plan. Nothing is reopened and the failed days stay as they are. Plan a new backfill. It is raised only when the rerun would reopen at least one day: when no day is reopened (for example `rerun-failed` with no failed day, or a `queued` day that already waits), there is no error and the answer is `200` |
| `partition_running` | 409 | Rerun of a day whose run is queued or running |
| `validation` | 400 | Rerun of a `skipped` or `blocked` day, which has no run to repeat; a missing or too long `reason` on reject |
| `self_approval` | 403 | Approve or reject by the person who started the backfill |

Rerunning a day that is `queued` with no run changes nothing: it already waits for its turn.

## Status codes at a glance

| Route | Success | Refusals |
|---|---|---|
| plan | 200 | 400, 401, 403, 404, 409, 422 |
| create | 201 | 400, 401, 403, 404, 409, 422, 503 |
| list | 200 | 400, 401, 403, 404 |
| get | 200 | 401, 403, 404 |
| pause, resume | 200 | 401, 403, 404, 409 |
| cancel | 200 | 400, 401, 403, 404, 409 |
| approve | 200 | 401, 403, 404, 409 |
| reject | 200 | 400, 401, 403, 404, 409 |
| rerun a day | 200 | 400, 401, 403, 404, 409 |
| rerun-failed | 200 | 401, 403, 404, 409 |

## Limits and known issues

- Backfills work on pipelines with a daily partition only.
- Model counts in the plan are `0` until the pinned release has a stored manifest. The plan has no time estimate.
- `GET /runs` (the workspace run list) is real: see [Runs across the workspace](./runs#runs-across-the-workspace). The backfills of a project are listed with `GET /backfills`.

## Further reading

- [Backfills](./backfills)
- [Run now and rerun](./pipeline-run-now)
- [Environment access](./environment-access)
