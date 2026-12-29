---
sidebar_position: 4
---

# Schedules and limits

The **Schedule** tab of the alert or report editor says when the item runs and how it behaves around that moment: how long it stays quiet after firing, how long a stuck run may hold, and how long history is kept. Alerts, Data API alerts and reports share this tab.

![The Schedule tab with the Repeat options, timezone and limits](/img/platform/alerts/editor-schedule.png)

## When it runs

### Repeat

Choose how often the item runs. The form builds a cron expression from your choice.

| Repeat | Extra choices | Cron it builds |
|---|---|---|
| **Every N minutes** | **Every**: 1, 2, 5, 10, 15, 20 or 30 minutes. | `*/15 * * * *` |
| **Hourly** | **Every**: 1, 2, 3, 4, 6, 8 or 12 hours, and **At** a minute past the hour (00, 05, 10 … 55). | `30 * * * *` for every hour, `30 */4 * * *` for every four hours |
| **Daily** | **At**: an hour (00 to 23) and a minute (in steps of five). | `0 9 * * *` |
| **Weekly** | **On**: a weekday, and **At** an hour and minute. | `0 8 * * 1` |
| **Monthly** | **On day**: a day from 1 to 28, and **At** an hour and minute. | `0 8 1 * *` |

An N-hour schedule counts from midnight, so every four hours runs at 00:30, 04:30, 08:30 and so on. Monthly stops at day 28 so the schedule exists in every month.

A new item defaults to **Daily** at `09:00`. The line under the form shows what you chose in words, with the cron expression beside them and the timezone, for example *Runs every day at 09:00 (`0 9 * * *`) in Asia/Saigon.*, and a link **Write the cron expression instead**.

### Cron expression

The link switches to a **Cron expression** box. It takes five fields, as in crontab: minute, hour, day-of-month, month, day-of-week. Use it for a schedule the form cannot express, such as every weekday at 08:30 (`30 8 * * 1-5`). An invalid expression is refused when you save: `invalid crontab: Invalid pattern: Pattern must have between 5 and 7 fields.` An existing item that was saved with a custom expression opens in this box. While the expression is one Egret can put into words, the line under the box says it, for example *Runs every Monday to Friday at 08:30 (`30 8 * * 1-5`) in Asia/Ho_Chi_Minh.*

### How a schedule is shown

The list, the item's page header (**Runs**) and the editor's line describe a schedule with the same words:

| Cron | Shown as |
|---|---|
| `*/15 * * * *` | *Every 15 minutes* |
| `0 * * * *` | *Every hour at minute 0* |
| `15 */6 * * *` | *Every 6 hours, at minute 15* |
| `0 8 * * *` | *Every day at 08:00* |
| `30 8 * * 1-5` | *Every Monday to Friday at 08:30* |
| `0 8 * * 1,3,5` | *Every Monday, Wednesday, and Friday at 08:00* |
| `0 9 1 * *` | *Every month on day 1 at 09:00* |
| `0 8 1 1 *` | *Every year on 1 January at 08:00* |

An expression that has no plain wording is shown as written, for example a list of minutes or hours (`0,30 * * * *`), a day of the month together with a weekday, or a range in the day-of-month field. The words never guess: when in doubt, you see the cron itself. In the list, hover the schedule for the raw expression; the list also shows each item's **Next run**.

:::note
The scheduler checks for due items on a fixed interval, 30 seconds by default (`automation.tick_interval_secs`). An item runs at its next tick after it becomes due, so a run can start up to one interval late. Items that fall due together run side by side, up to four at a time, so a slow PNG or PDF render no longer holds up the other alerts: on the demo stack five items due at 02:37:00 were picked up together, the three quick ones finished within half a second and the two PDFs after 28.7 and 36.9 seconds. Sending the mail does not count towards those four: each workspace sends up to four mails at once on its own, and a mail server that does not answer within 30 seconds fails that delivery (see [Run history](./run-history.md)). A tick picks up at most 20 due items; the rest wait for the next tick. While an item runs or waits its turn the list shows **Working**.
:::

### Timezone

Runs are scheduled in this zone, so "daily at 09:00" stays at 09:00 local time across daylight-saving changes. The timezone also renders the `{{date}}` and `{{time}}` placeholders in the email subject. New items default to the browser's zone. An unknown zone is refused: `unknown timezone: Mars/Base`.

#### Clock-change days

A fixed time — **Daily**, **Weekly** or **Monthly**, or a custom expression with fixed hour and minute values (including lists and ranges) — runs once per matching local day. If the clocks spring forward and the time does not exist that day, it runs at the first local time that does exist after the gap: 02:30 in `Europe/Berlin` runs at 03:00. If the clocks fall back and the time comes twice, it runs once, at the first one. If several listed times fall in the gap, they all move to that first valid time and run once.

A repeating schedule — **Every N minutes**, **Hourly** (every 1, 2, 3, 4, 6, 8 or 12 hours), or a custom expression whose minute or hour is `*` or a step like `*/5` — follows the local clock in real time. The skipped hour has no run, and the repeated hour runs through both times: an hourly item runs 23 times on the spring day and 25 times on the fall-back day.

The next run is the next matching whole minute strictly after now. At 09:22:38, **Every 5 minutes** next runs at 09:25 and **Every minute** at 09:23; a daily 09:00 time that has passed waits for its next day.

| Schedule in `Europe/Berlin` | 28 March 2027 (02:00 → 03:00) | 31 October 2027 (02:00–03:00 comes twice) |
|---|---|---|
| **Daily** at 02:30 | Once, at 03:00 | Once, at the first 02:30 |
| **Hourly** at minute 15 | 23 runs, every real hour (00:15, 01:15, 03:15 … 23:15) | 25 runs, every real hour (02:15 runs twice) |
| **Every 2 hours** at minute 0 | 11 runs (00:00, 04:00 … 22:00; no 02:00) | 13 runs (00:00, 02:00, 02:00, 04:00 … 22:00) |
| **Every 15 minutes** | 92 runs, every 15 real minutes | 100 runs, every 15 real minutes |

## Limits

### Grace period (seconds)

After an alert fires, it stays quiet for this long so a condition that stays true does not send a message on every run. Any earlier firing inside the window counts, not only a repeat of the same one. During the grace period the run still happens and is recorded as **On grace**; only delivery is skipped.

The default in the editor is 14,400 seconds (four hours). Set `0` to notify on every run that meets the condition. Reports ignore the grace period.

The grace period starts from the last run that reached at least one destination. A run whose every destination failed starts none, so the next run tries again; a run that reached some destinations and failed on others starts it, so the recipients who got the message are not sent it again on every run. Both are recorded as **Error**; see [Notifications](./notifications#when-delivery-fails).

### Working timeout (seconds)

How long a run can go quiet before it is reclaimed, in case the worker running it died. Default 3,600 seconds. A run older than this is released and can be picked up again.

### Run log retention (days)

How long a finished run stays in the [run log](./run-history). Default 90 days.

## What a manual run does

**Run now** in the list runs the item immediately through the same code the scheduler uses. It is subject to the same condition test and the same grace period. Its result updates **Last run** and the status badge, but not **Next run**.

## Limits and known issues

- The schedule is evaluated by the Egret server's scheduler; if the scheduler is disabled (`automation.enabled = false`), nothing runs and **Next run** keeps counting down.
- Items run no more often than the scheduler tick.

## Further reading

- [Notifications](./notifications)
- [Run history](./run-history)
