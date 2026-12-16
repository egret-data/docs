---
sidebar_position: 2
---

# Schedule triggers

:::note Legacy workflows are read-only
Legacy workflows are read-only in the UI and in the API: you can browse flows, their source, executions, triggers, namespaces, files and KV keys. Only **Kill**, **Unqueue**, trigger on/off switches, pausing, resuming or deleting a running backfill, and the read-only checks (`validate`, `graph`, `eval`, the flow export and source-replace previews, and the latest-execution lookup) remain. Every other write route answers `403` with code `legacy_workflows_read_only`, whatever permission the caller holds. Build new jobs as pipelines.
:::

A schedule trigger starts a flow at times given by a cron expression: every 15 minutes, weekdays at 9:00, the first of the month. The scheduler (`EGRET_WORKFLOW__SCHEDULER_ENABLED`) evaluates every schedule and creates an execution for each tick that is due.

## Schedule YAML

A schedule trigger is declared under `triggers:` as `io.kestra.plugin.core.trigger.Schedule`. Legacy workflows are read-only, so it is not added or saved from the UI.

```yaml
id: nightly-heartbeat
namespace: docs.demo
description: Logs a heartbeat on a schedule.
tasks:
  - id: beat
    type: io.kestra.plugin.core.log.Log
    message: "Heartbeat from {{ flow.id }} at {{ now() | date('HH:mm:ss') }}"
triggers:
  - id: every_minute
    type: io.kestra.plugin.core.trigger.Schedule
    description: Fires once a minute (UTC)
    cron: "* * * * *"
    timezone: UTC
```

Within a minute the **Triggers** page shows the trigger with its **Next run**, and each tick creates an execution whose **Trigger** is **Schedule**. This flow logged `Heartbeat from nightly-heartbeat at 16:30:00` on every tick.

![A scheduled execution: the Trigger section names the trigger, marks a backfill and lists the tick's date, next and previous](/img/platform/workflows/execution-scheduled.png)

The screenshot is a run of `docs.demo.sales/daily-revenue`, whose `every_morning` schedule fires at 06:00 in `Asia/Ho_Chi_Minh`; its `date` variable carries the zone's offset (`+07:00`).

## Properties

| Property | What it does | Default |
|---|---|---|
| `id` | The trigger's name, unique in the flow. Changing it starts a new schedule from now. | required |
| `cron` | A cron expression: five fields (minute, hour, day of month, month, day of week). | required |
| `withSeconds` | `true` to read a sixth, leading field with seconds precision. | `false` |
| `timezone` | An IANA zone such as `Asia/Ho_Chi_Minh`. | `UTC` |
| `when` | A condition rendered for each candidate tick; only ticks where it is truthy fire. See [Fire only on some ticks](#fire-only-on-some-ticks-when). | none |
| `lateMaximumDelay` | An ISO-8601 duration; a tick that is already later than this is skipped. See [Skip late ticks](#skip-late-ticks-latemaximumdelay). | none |
| `recoverMissedSchedules` | What to do with ticks missed while the scheduler was down or the schedule was off: `ALL`, `LAST` or `NONE`. See [Recover missed ticks](#recover-missed-ticks-recovermissedschedules). | `ALL` |
| `labels` | Labels added to every execution the trigger fires. See [Labels](#labels). | none |
| `stopAfter` | End states that switch the trigger off. See [Stop after a failure](#stop-after-a-failure-stopafter). | none |
| `allowConcurrent` | `false` serialises the trigger's executions; `true` allows a new run to start while the previous one is still running. See [Serialise executions](#serialise-executions-allowconcurrent). | `false` |
| `inputs` | Input values for each run, as a map of plain values. | none |
| `description` | Free text. | none |
| `disabled` | `true` switches the trigger off in the YAML. | `false` |

Accepted but inert: `failOnTriggerError` is accepted and not acted on — the engine consults it only for polling triggers, which a schedule is not (validation warns `not_honoured`).

### Fire only on some ticks (`when`)

`when` is a condition evaluated for each candidate tick. Only ticks where it renders truthy fire; the others are walked past and the scheduler moves on to the next tick. It is rendered with the candidate's `{{ trigger.date }}`, `{{ trigger.next }}` and `{{ trigger.previous }}` (also available as `schedule.*`), and the date helpers `isWeekend`, `isLastWorkingDay` and `isDayWeekInMonth` are available.

```yaml
triggers:
  - id: month_end
    type: io.kestra.plugin.core.trigger.Schedule
    cron: "0 18 * * *"
    when: "{{ isLastWorkingDay(trigger.date) }}"
```

A `when` that fails to render does not fire the tick, and the error is recorded on the trigger (the **Last error** in the drawer).

:::note
During a [backfill](./backfill.md) `when` is ignored: every tick in the backfill window fires, whatever `when` says.
:::

### Skip late ticks (`lateMaximumDelay`)

`lateMaximumDelay` is an ISO-8601 duration. A tick whose scheduled date plus this delay is already in the past is skipped, and the scheduler advances to the first tick still within its delay. Use it so that a scheduler that was down does not fire a stale tick hours late. It is bypassed during a backfill.

```yaml
triggers:
  - id: hourly
    type: io.kestra.plugin.core.trigger.Schedule
    cron: "0 * * * *"
    lateMaximumDelay: PT1H
```

The accepted form is `P[nD][T[nH][nM][nS]]`: whole numbers only (no fractional seconds), no sign, and at most 366 days. Any other value is refused.

### Recover missed ticks (`recoverMissedSchedules`)

When the scheduler starts, a schedule whose next tick was missed during the downtime is recovered once, as `recoverMissedSchedules` says:

| Value | What happens |
|---|---|
| `ALL` | Every missed tick runs. This is the default. |
| `LAST` | Only the most recent missed tick runs. |
| `NONE` | No missed tick runs; the schedule resumes at the next future tick. |

```yaml
triggers:
  - id: nightly
    type: io.kestra.plugin.core.trigger.Schedule
    cron: "0 2 * * *"
    recoverMissedSchedules: NONE
```

### Labels

The trigger's own `labels` are added to every execution it fires. Values are rendered with `{{ trigger.* }}`. They come before any labels given to a [backfill](./backfill.md), and the flow's own labels are not affected.

```yaml
triggers:
  - id: nightly
    type: io.kestra.plugin.core.trigger.Schedule
    cron: "0 2 * * *"
    labels:
      - key: tier
        value: gold
      - key: firedAt
        value: "{{ trigger.date }}"
```

### Stop after a failure (`stopAfter`)

`stopAfter` is a list of execution end states. When an execution started by this trigger ends in one of them, the trigger is switched off and fires no more until you switch it on again. The valid states are `SUCCESS`, `FAILED`, `WARNING`, `KILLED` and `CANCELLED`.

```yaml
triggers:
  - id: nightly
    type: io.kestra.plugin.core.trigger.Schedule
    cron: "0 2 * * *"
    stopAfter: [FAILED, WARNING]
```

### Serialise executions (`allowConcurrent`)

By default a schedule does **not** overlap its own executions: `allowConcurrent` defaults to `false`, so when a tick comes due while the trigger's previous execution is still running, that tick is **held** — it is not dropped, and it fires once the running execution reaches a terminal state. A long run therefore delays, but never skips, the next tick.

Set `allowConcurrent: true` to lift the hold and let a new execution start while the previous one is still running.

```yaml
triggers:
  - id: poll
    type: io.kestra.plugin.core.trigger.Schedule
    cron: "*/5 * * * *"
    allowConcurrent: false   # the default — ticks never overlap
```

The hold is derived from live execution state, so a restart of the engine never leaves a trigger stuck.

### Cron expressions

The expressions below were accepted and their next run was computed by a demo instance on 19 October 2026 at about 17:03 UTC.

| Expression | Meaning | Next run |
|---|---|---|
| `*/15 * * * *` | Every 15 minutes | 17:15 |
| `0 9 * * MON-FRI` | 9:00 on weekdays | 20 October 09:00 |
| `30 2 1 * *` | 02:30 on the first of the month | 1 November 02:30 |
| `0 0 * * 0` | Midnight on Sundays | 25 October 00:00 |
| `@hourly`, `@daily` | Macros | next hour, next midnight |
| `*/10 * * * * *` with `withSeconds: true` | Every 10 seconds | the next tenth second |

A bad expression is reported by validation as `schedule_not_resolvable`, *trigger 'every_minute' will never fire: invalid cron: …*. The same check covers an unknown time zone and an invalid `lateMaximumDelay`. The trigger goes off the queue and the **Triggers** drawer shows the **Last error**, for `cron: "60 * * * *"` `invalid cron: minutes: value 60 not in range [0, 59]`. Legacy workflows cannot be edited here to fix it.

### Time zones

`timezone` decides what "9:00" means. `0 9 * * *` with `timezone: Asia/Ho_Chi_Minh` ran next at 02:00 UTC. The drawer shows the next run in the trigger's zone and in yours. A few old three-letter zone ids (such as `PST` or `IST`) are refused.

![The details drawer of the every_morning schedule: cron, time zone, next run in both zones and the last execution](/img/platform/workflows/trigger-details.png)

### Inputs

`inputs:` takes plain values only. A value with `{{ }}` or `{% %}` in it is not rendered. Validation warns (`schedule_input_templated`, *trigger 'nightly': inputs.stamp contains template syntax, which a scheduled execution cannot render; every tick of this schedule will be refused*), and each tick is refused with the error *inputs.stamp contains template syntax, which a scheduled execution cannot render*. Inputs the flow declares and the schedule leaves out use their `defaults:`.

```yaml
triggers:
  - id: nightly
    type: io.kestra.plugin.core.trigger.Schedule
    cron: "0 2 * * *"
    inputs:
      label: scheduled
```

A schedule that omits an input with no default fails validation with `schedule_missing_inputs`.

## Fire on an explicit date list (ScheduleOnDates)

When you want a flow to run on specific dates rather than a recurring cron, use `io.kestra.plugin.core.trigger.ScheduleOnDates`. It fires once at each date in its `dates` list, in time order; once the last date has passed it goes off the queue and fires no more.

```yaml
triggers:
  - id: on_dates
    type: io.kestra.plugin.core.trigger.ScheduleOnDates
    timezone: UTC
    dates:
      - "2026-12-01T09:00:00Z"
      - "2026-12-24T09:00:00Z"
      - "2027-01-01T09:00:00Z"
    inputs:
      run_kind: holiday
```

- The list is sorted, so the dates need not be in order. A date whose time has arrived fires; the next evaluation moves to the first date strictly after it.
- `timezone`, `inputs`, `labels`, `when`, `stopAfter`, `allowConcurrent` and `recoverMissedSchedules` all work exactly as they do for a cron [Schedule](#properties).
- It is managed like a Schedule on the **Triggers** page: you can switch it off and on, and the next date shows as **Next evaluation**. Backfill does not apply (there is no cron window to replay).
- **Divergence from Kestra:** when the list is exhausted egret takes the trigger off the queue (no next evaluation); upstream Kestra schedules a placeholder a year out.

## Switch a schedule off and on

Use the **Enabled** switch on the [Triggers](./index.md) page or a flow's **Triggers** tab. While a schedule is off its **Missed ticks** count grows, up to 1 000 (*1000+*).

### Switch a schedule on again

Switching a schedule on after it missed runs opens **Enable trigger**:

![The Enable trigger dialog with Skip missed runs and Recover missed runs](/img/platform/workflows/trigger-enable.png)

| Choice | What happens |
|---|---|
| **Skip missed runs; start at the next tick** | Nothing runs for the gap. The schedule resumes at the next tick. This is selected. |
| **Recover missed runs (7 missed)** | Follows the trigger's `recoverMissedSchedules`: `ALL` runs every missed tick, one per scheduler pass; `LAST` runs only the latest; `NONE` runs none. |

The dialog appears only when the schedule was switched off and its next tick has passed. A schedule that is already on, or has missed nothing, switches without asking.

## Triggers fire from the saved draft

A schedule fires from the flow's saved draft, with or without a version. A flow that was saved without a version still starts its first execution at the next minute. Creating a version does not change what the scheduler runs.

## Limits and known issues

- The scheduler fires with up to a second of delay. **Last evaluated** is the tick that was processed, which can be earlier than when the execution started.
- Only one execution per tick is created. By default (`allowConcurrent: false`) a tick is held while the trigger's previous execution is still running; set `allowConcurrent: true` to let a slow run overlap the next tick.
- `when` and `lateMaximumDelay` do not apply to backfilled ticks.

## Further reading

- [Backfill](./backfill.md)
- [The `trigger` variable in task expressions](../flows/expressions.md#the-trigger-variable)
- [Triggers](./index.md)
- [Runtime and operations](../runtime.md)
