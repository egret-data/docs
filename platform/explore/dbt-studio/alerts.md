---
sidebar_position: 19
---

# dbt alerts

A **dbt alert** watches one dbt environment and sends a message when something breaks: a node fails, a source is late, a pipeline fails, a pipeline misses its deadline, or today's build is slower than usual. It is an ordinary alert of the **Alerts** page with the type `dbt_alert`, so it shares schedules, recipients, the run log and the quiet period with the other alert types.

It reads only what dbt already recorded (runs, node state, source freshness). It never starts a run.

## What it can watch

| Kind | Fires when | Scope you can pick |
| --- | --- | --- |
| `node_failed` | a node has a failing build or test | project, node, tag, pipeline |
| `freshness_error` | a source is past its `error_after` | project, node, tag |
| `freshness_warn` | a source is past its `warn_after` but not its `error_after` | project, node, tag |
| `pipeline_failed` | the newest run of a pipeline had a failed step | project, pipeline |
| `build_time_above` | today's build time is above the median of the previous 14 days by more than `threshold_pct` | project |
| `deadline_missed` | today's run of a pipeline has not succeeded (without a backfill) by the configured local deadline | pipeline |

- The value of the alert is the number of open incidents. The default condition is "more than 0".
- `threshold_pct` is only for `build_time_above` and must be between 10 and 1000. Build time is summed per UTC day. With no earlier days to compare, the alert does not fire.
- `deadline` is only for `deadline_missed` and has `finish_by` (`HH:MM`, from `00:01` to `23:59`) and `timezone` (an IANA zone such as `Asia/Bangkok`). The kind only allows a `pipeline` scope; the dialog adds **Finish by** and **Time zone** fields and hides the threshold. A pipeline that is paused, a day with no schedule trigger firing before the deadline (or with an unreadable cron or time zone), and backfill runs do not count; a success that finishes late resolves the incident, with the summary `resolved: pipeline(s) past their deadline`. The quiet period defaults to 4 hours (`grace_period_s` 14400), in the dialog and in the API when you leave it out. DST gaps move the local time one hour forward.
- A node, tag or pipeline that is not in the release the environment runs does not block saving. The response lists it in `warnings`, and the alert simply finds nothing until it exists.

![The New dbt alert dialog with "A pipeline misses its deadline" selected, showing the Finish by and Time zone fields](/img/platform/dbt-studio/dbt-alert-deadline-light.png)

*Screenshot captured from the Playwright mock API (not a live backend).*

## Defaults

The dialog starts with these values:

| Setting | Default in the dialog |
| --- | --- |
| Schedule | every 5 minutes (`*/5 * * * *`) when left empty |
| Quiet period (`grace_period_s`) | 14400 s (4 hours), in the dialog and when the API body leaves it out |
| Send "resolved" | on |

An alert of this type takes no SQL, database, chart or dashboard.

## What the message says

The title is `[<environment>] <summary>`. While incidents are open the summary is `<n> <what>`, for example `2 pipeline(s) past their deadline`; when they close it is `resolved: <what>`, so a resolved missed deadline reads `resolved: pipeline(s) past their deadline`. The body lists up to 10 incidents, each with a link to the run or node in Egret, and "…and N more" when there are more. Email, Slack and webhook recipients work as for other alerts, including the check that refuses private network addresses. A webhook receives the incidents as `rows`.

- While incidents stay open, the quiet period stops the same message from repeating.
- When the incidents go from some to none, and **Send resolved** is on, one "resolved" message goes out. It does not start a quiet period. If no destination could be reached, the message counts as not sent, the run ends in `error`, and it is tried again once the quiet period has passed (not on every run). If the incidents come back first, the new "resolved" message is not held back. If some destinations were reached and others failed, it is not sent again.

## Who can create one

Creating or editing a dbt alert needs `alert:manage`, `dbt:read` and `dbt:run:read`. Without the dbt permissions the API answers 403, and the list hides the last state of dbt alerts from you.

The permissions of the alert's owner are checked again on **every run**. If the owner can no longer read the project, the run ends in `error` with *owner can no longer read this project* and nothing is sent. An owner who is disabled, or no longer a member of the workspace, ends the run in `error` with *schedule has no owner to run as*; the alert stops sending until that owner is back or someone else takes it over.

## Errors

| Status | Code | Meaning |
| --- | --- | --- |
| 404 | `project_not_found` | the project or environment is not in this workspace |
| 422 | `dbt_condition_required` | a `dbt_alert` without a condition |
| 422 | `dbt_condition_invalid` | an unknown scope for the kind, a bad `threshold_pct`, a missing or bad `deadline` (`finish_by`/`timezone`), or a condition on another alert type; exact messages are in [dbt alert condition](#dbt-alert-condition) |

## dbt alert condition

A `dbt_alert` schedule carries `dbt_condition` (`DbtAlertCondition`): `kind`, `project_id`, `environment_id`, `scope`, optional `threshold_pct`, optional `deadline`, and `send_resolved`. The kinds are `node_failed`, `freshness_error`, `freshness_warn`, `pipeline_failed`, `build_time_above` and `deadline_missed`.

`deadline` is only for `deadline_missed`, and `deadline_missed` only watches one `pipeline` (`scope: { "kind": "pipeline", "value": "daily_sales" }`). `DbtAlertDeadline` has two required fields:

| Field | Type | Required | Description |
|---|---|---|---|
| `finish_by` | string | yes | Local wall-clock time, `HH:MM`, from `00:01` to `23:59` (two digits each). |
| `timezone` | string | yes | IANA time zone, for example `Asia/Bangkok`. |

Example condition:

```json
{
  "kind": "deadline_missed",
  "project_id": "…",
  "environment_id": "…",
  "scope": { "kind": "pipeline", "value": "daily_sales" },
  "deadline": { "finish_by": "06:00", "timezone": "Asia/Bangkok" },
  "send_resolved": true
}
```

The condition is validated on create and update. A refusal is 422 `dbt_condition_invalid` with one of these messages, verbatim:

| Case | Message |
|---|---|
| `deadline_missed` with a scope other than `pipeline` | `scope project does not fit this kind of alert` (lowercased kind) |
| `deadline_missed` without `deadline` | `deadline is required for deadline_missed` |
| `deadline` on any other kind | `deadline is only for deadline_missed` |
| `finish_by` not `HH:MM` (two digits each), hour > 23, minute > 59, or `00:00` | `deadline.finish_by must be a time from 00:01 to 23:59 (HH:MM)` |
| `timezone` not parsed by `chrono_tz::Tz` | `deadline.timezone is not a known time zone` |
| `threshold_pct` on `deadline_missed` | `threshold_pct is only for build_time_above` |

A successful create returns **200** with the created `ScheduleDetailDto` (not `201`).

## Further reading

- [Health](./health)
- [Runs](./runs)
- [Pipelines](./pipelines)
