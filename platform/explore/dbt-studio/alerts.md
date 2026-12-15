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
- `deadline` is only for `deadline_missed` and has `finish_by` (`HH:MM`, from `00:01` to `23:59`) and `timezone` (an IANA zone such as `Asia/Bangkok`). The kind only allows a `pipeline` scope; the dialog adds **Finish by** and **Time zone** fields and hides the threshold. A pipeline that is paused, a day with no schedule trigger firing before the deadline (or with an unreadable cron or time zone), and backfill runs do not count; a success that finishes late resolves the incident. The quiet period defaults to 4 hours. DST gaps move the local time one hour forward.
- A node, tag or pipeline that is not in the release the environment runs does not block saving. The response lists it in `warnings`, and the alert simply finds nothing until it exists.

![The New dbt alert dialog with "A pipeline misses its deadline" selected, showing the Finish by and Time zone fields](/img/platform/dbt-studio/dbt-alert-deadline-light.png)

*Screenshot captured from the Playwright mock API (not a live backend).*

## Defaults

| Setting | Default |
| --- | --- |
| Schedule | every 5 minutes (`*/5 * * * *`) when left empty |
| Quiet period (`grace_period_s`) | 14400 s (4 hours) |
| Send "resolved" | on |

An alert of this type takes no SQL, database, chart or dashboard.

## What the message says

The title is `[<environment>] <summary>`. The body lists up to 10 incidents, each with a link to the run or node in Egret, and "…and N more" when there are more. Email, Slack and webhook recipients work as for other alerts, including the check that refuses private network addresses. A webhook receives the incidents as `rows`.

- While incidents stay open, the quiet period stops the same message from repeating.
- When the incidents go from some to none, and **Send resolved** is on, one "resolved" message goes out. It does not start a quiet period. If no destination could be reached, the message counts as not sent, the run ends in `error`, and it is tried again once the quiet period has passed (not on every run). If the incidents come back first, the new "resolved" message is not held back. If some destinations were reached and others failed, it is not sent again.

## Who can create one

Creating or editing a dbt alert needs `alert:manage`, `dbt:read` and `dbt:run:read`. Without the dbt permissions the API answers 403, and the list hides the last state of dbt alerts from you.

The permissions of the alert's owner are checked again on **every run**. If the owner can no longer read the project, the run ends in `error` with *owner can no longer read this project* and nothing is sent. A deactivated owner counts as having lost access, so the alert stops sending until someone with access takes it over.

## Errors

| Status | Code | Meaning |
| --- | --- | --- |
| 404 | `project_not_found` | the project or environment is not in this workspace |
| 422 | `dbt_condition_required` | a `dbt_alert` without a condition |
| 422 | `dbt_condition_invalid` | an unknown scope for the kind, a bad `threshold_pct`, a missing or bad `deadline` (`finish_by`/`timezone`), or a condition on another alert type; exact messages are in the [Alerts and reports API](../../reference/rest-api/alerts.md#dbt-alert-condition) |

## Further reading

- [Health](./health)
- [Runs](./runs)
- [Pipelines](./pipelines)
