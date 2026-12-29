---
sidebar_position: 1
---

# Alerts & reports

**Alerts & Reports** runs work on a schedule and tells people about the result. There are three kinds of scheduled item, all in one list:

| Kind | What it does | Where you create it |
|---|---|---|
| **Alert** | Runs a SQL query on a schedule and notifies you when the first value it returns meets a condition. | **+ Alert** on the **Alerts** tab |
| **dbt alert** | Watches a dbt project: a failing model or test, late data, a failing pipeline or a slow build. | **Alert me** in the dbt [Catalog](../dbt-studio/catalog.md) and [Health](../dbt-studio/health.md) |
| **Data API alert** | Watches the traffic of a [Data API](../data-api/overview) endpoint (error rate, call count, latency) and notifies you when a measurement crosses a threshold. | **+ Data API alert** |
| **Report** | Delivers a dashboard or a chart to a list of recipients on a schedule, as an image, PDF, CSV or text. | **+ Report** on the **Reports** tab |

![The Alerts tab listing eight alerts, two of them Data API alerts and one a dbt alert, with their last scheduled result](/img/platform/alerts/alerts-list.png)

## The list

Open **Explore → Alerts & Reports**. The page has two tabs, **Alerts** (which also lists Data API alerts, marked with a **Data API** tag) and **Reports**.

| Column | What it shows |
|---|---|
| **Name** | The name, a star to bookmark it, and its description. |
| **Active** | A switch. Turn it off to pause the schedule without deleting it; a paused item shows **Paused** and keeps its history. |
| **Last run** | The result of the last run, scheduled or **Run now**: **Success**, **Working**, **Error**, **Not triggered** or **On grace**. A run whose message did not reach every destination is **Error**. **Never run** until it has run once. See [Run history](./alerts-and-reports/run-history). |
| **Schedule** | A plain-language form of the cron schedule, with the timezone, for example `Every day at 08:00 Asia/Ho_Chi_Minh`. Hover for the raw cron expression. Hourly, weekday-range, monthly and yearly schedules are worded too (`Every hour at minute 0`, `Every Monday to Friday at 08:30`); an expression with no plain wording is shown as written. See [How a schedule is shown](./alerts-and-reports/schedules#how-a-schedule-is-shown). |
| **Next run** | When the scheduler will run it next, for example `in 9 hours`. |
| **Owners** | The people whose permissions the query runs with. |

Above the table: **Search** by name, description or owner; **Last run** filters by state (including **Never run**); the counters show how many are total, **active** and **paused**, and a **failing** shortcut appears when at least one item's last run was **Error** (for example "6 reports · 5 active · 1 paused · 1 failing"). The toolbar buttons are **Bookmarks**, **Bulk select**, **Trash** and **New folder**. Folders group items on the page. Deleting a folder asks first (*Delete folder?*: "Everything in it moves to Uncategorized; nothing is deleted."; a folder can hold both alerts and reports, so no count is given). Renaming or deleting a folder needs write access to that folder (`alert:manage`), and moving an alert or report into a folder needs write access to the target folder; a person blocked on the folder gets `403` (`folder_write_required`). A folder that still has an active **Blocked** grant cannot be deleted until those grants are removed (`409 folder_has_blocks`). With **Bulk select**, **Move *n* to Trash** also asks first ("2 reports move to the Trash. You can restore them from there.").

### Row actions

The **⋯** menu on a row:

![The row menu with Run log, Run now, Edit, Move to new folder, Share and Move to Trash](/img/platform/alerts/row-menu.png)

| Action | What it does |
|---|---|
| **Run log** | Opens the history of runs for this item. |
| **Run now** | Runs it once immediately and shows the result in a message such as *Ran now: Success*. A manual run follows the same rules as a scheduled one, including the grace period. |
| **Edit…** | Opens the editor. |
| **Move to new folder…** | Puts it in a folder. |
| **Move to Trash** | Asks first (*Move to Trash?*), then soft-deletes it so the scheduler stops running it. **Trash** offers **Restore** and **Delete permanently**; permanently deleting also removes the run history and recipients. |

## Permissions

Creating, editing and deleting alerts and reports needs the `alert:manage` permission, which the built-in **ws_editor** and **ws_admin** roles hold. Viewing the list needs only workspace membership. A single permission covers alerts, Data API alerts and reports.

Without `alert:manage`, `/alerts/new` redirects to the list and an alert or report page opens read-only, with a note *Read-only — you need the alert:manage permission to edit this alert.* (or *report*): there is no **Save**, owner removal, active toggle or **Run now**. A write the server refuses with 403 says *You don't have permission to change this alert.* (or *report*) rather than a bare *forbidden*.

![An alert opened by a workspace viewer: a Read-only banner, a read-only owner chip and no Save button](/img/platform/alerts/alert-readonly-1440.png)

An alert **runs as its owner**. The query is executed with the owner's permissions, so row filters and column masks that apply to the owner apply to the alert. Leave **Owners** empty and you become the owner. When an item has several owners, it runs as **one** of them: the first by email address.

An owner who is disabled, or who is no longer a member of the workspace, runs nothing, on any connection: no query, no rendering and no delivery (a platform administrator needs no membership). The run ends in **Error** with *schedule has no owner to run as*. The schedule is kept, and it runs again once that owner is back or you change the owners. Naming several owners does not by itself keep it running: if the first by email is disabled or removed from the workspace, remove that owner. Alerts and reports of an archived workspace do not run either.

On a connection that impersonates users without per-user delegation, the engine is given the owner's email address, as in SQL Lab and dashboards.

## What the pages cover

| Page | Covers |
|---|---|
| [Create an alert](./alerts-and-reports/create-an-alert) | The General and Condition tabs, and a worked example. |
| [Reports](./alerts-and-reports/reports) | Delivering a dashboard or chart. |
| [Schedules and limits](./alerts-and-reports/schedules) | Cron, repeat options, timezone, grace period, timeouts and retention. |
| [Notifications](./alerts-and-reports/notifications) | Email, Slack and webhook destinations; message text; attachments. |
| [Run history](./alerts-and-reports/run-history) | Run states, the run log, and why a notification did not arrive. |
| [Data API alerts](./alerts-and-reports/data-api-alerts) | Watching endpoint traffic. |
| [dbt alerts](./alerts-and-reports/dbt-alerts) | Watching a dbt project. |

:::note
Egret needs somewhere to send the message. Email needs workspace SMTP and Slack needs a workspace Slack app, both set under [Workspace settings → Notifications](../workspace-settings/notifications). Without them the alert still runs, but it tells nobody and the run is an **Error**; the run log shows `email: smtp is not configured for this workspace` or `slack #channel: no slack bot token is configured for this destination`. On the Docker demo stack SMTP points at Mailpit, so every email lands in the inbox at `http://localhost:8025`.
:::

## Limits and known issues

- PNG and PDF reports need the rendering service, and each object of a report must render within its time limit (30 seconds per object, plus 30); see [Reports](./alerts-and-reports/reports#png-and-pdf-need-the-renderer).

## Further reading

- [Workspace settings → Notifications](../workspace-settings/notifications)
- [Data API activity](../data-api/activity)
