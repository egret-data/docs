---
sidebar_position: 6
---

# Release notes

Changes in the platform that clients, pipeline authors and operators may need to react to, newest first.

## 2026-12-29 — Alerts and reports: fixed times once per local day across clock changes

- **One run per local day for fixed times.** A **Daily**, **Weekly** or **Monthly** schedule, or a custom expression with fixed hour and minute values (including lists and ranges), runs once per matching local day in its time zone. When clocks spring forward, a time that does not exist runs at the first local time after the gap (02:30 in `Europe/Berlin` runs at 03:00); when clocks fall back, a time that comes twice runs once, at the first one. Two listed times that fall in the same gap share one run. See [Schedules and limits](../explore/alerts-and-reports/schedules#timezone).
- **Every N minutes, hourly and every N hours run in real time.** The repeated hour runs twice and the skipped hour does not run, so an hourly item runs 23 times on the spring day and 25 times on the fall-back day.
- **The next run is the next matching whole minute after now.** At 09:22:38, **Every 5 minutes** next runs at 09:25 and **Every minute** at 09:23.

## 2026-12-29 — Egret Sheets scheduled refreshes without the workflow engine

- **Schedules run from `[automation] enabled`.** The workflow worker and scheduler settings no longer affect Sheets schedules; that setting is true by default. **Schedules that never ran because the workflow scheduler was off now start to run after the upgrade.** See [Scheduled refreshes](../explore/sheets/refresh) and [Configuration keys](configuration-keys.md#automation).
- **One run per local day across clock changes.** A daily or weekly schedule runs once on the spring-gap day and once on the repeated autumn hour (before, the gap day could be skipped and the repeated hour ran twice); an hourly schedule runs every real hour.
- **A late start after a restart.** A firing missed while the server was down may start up to 30 minutes late, once; a later one is skipped.
- **Retry without sleeping.** A timeout-only first attempt asks for one retry after 5 minutes and the first timeout sends no email; the retry checks the owner's access again.
- **Paused when the owner loses access.** An owner demoted to viewer, or denied the workbook or its folder, pauses the schedule with `owner_no_access` (audited `sheet.refresh_paused`), runs no query and sends no email. The banner says to restore access or duplicate the workbook.
- **Upgrade note.** The hidden `egret.sheets` workflow flows are removed and unfinished ones end as `KILLED`. The first repair pass at start creates the new schedule rows; a firing due between the migration and that pass is missed.

## 2026-12-29 — Folders: write access is named in the error

- **`403 folder_write_required`.** Creating an object in a folder, or moving one into it, without write access to that folder answers `403` with the code `folder_write_required` and *You need write access to this folder.* This now holds for Sheets, apps, alerts, Data API endpoints and flows too; charts, dashboards, datasets and saved queries already did so. A client that reads the general permission code should accept this one as well.

## 2026-12-16 — dbt pipelines: external assets and asset conditions (G2)

- **External assets and AND/OR asset conditions.** A project can declare `ext.` assets that no Egret step produces, publish their partitions through the API, use them in `wait_asset` with `all` / `any` conditions, and start pipelines from an `asset` trigger with `all` / `any` conditions. Publishing needs the new workspace permission `dbt:asset:publish` (`ws_admin` and `ws_editor` by default; a service account gets it only by explicit grant; the grant covers every environment of every project, production included). See [External assets and conditions](../explore/dbt-studio/pipelines#external-assets-and-conditions).
- **`kind: asset` trigger API change.** In `DbtPipelineTrigger`, `asset` is now optional (nullable) and a new optional `condition` holds an `AssetCondition` (a leaf, `all` or `any`). Existing requests and pipeline files that send `asset: <name>` stay valid: it is the single-leaf sugar form. A client reading a trigger must handle a missing or `null` `asset`: a `condition:` trigger has `asset: null` (or absent) and `condition` set; the two are mutually exclusive.
- **One run per partition.** Every asset trigger — a single `asset:` trigger included — starts a given pipeline at most once per partition, even if that run failed. Republishing a partition does not start downstream again; rerun or backfill the downstream pipeline for that partition. See [Start a pipeline from an asset condition](../explore/dbt-studio/pipelines#start-a-pipeline-from-an-asset-condition).
