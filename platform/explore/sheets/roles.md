---
sidebar_position: 8
---

# Pivots and charts by role

What pivots, charts and dashboard tiles mean for each kind of person. Each section is short; the full steps are in
[Pivot tables](./pivots.md) and [Charts](./charts.md).

## Business user

- Open a workbook shared with you. A pivot or chart tab shows **your** numbers: the totals follow the rows you are allowed
  to see, so they may differ from a colleague's. That is by design.
- With only read access you can look at a pivot and double-click is not offered, because a drill adds a tab. The
  workbook says **View only**.
- A chart on a dashboard is a normal tile. **Open in Sheets** takes you to the workbook if you may read it. If you may
  not, the tile still draws, with a neutral title (*Chart from Sheets*) and no link.
- Dashboard filters do **not** change a sheet tile (its menu says *Not linked to dashboard filters*).

## Data analyst

- Build a pivot with **Insert → Pivot table**, add a chart on top of it with **Insert → Chart**, and use **Save to
  dashboard** to publish it. Use a calculated column on the data tab for any custom measure: a pivot has no formulas of its
  own.
- Check a figure by double-clicking it: the new data tab holds the rows behind it.
- A pivot reads every row you may read; use its **Filters** zone to narrow it. It ignores the grid's filters.
- Plan for the [known limitations](../../known-limitations.md#egret-sheets-pivots-and-charts): 10,000 result rows,
  UTC date buckets, error rows left out.

## Data governance

- Every read runs as the viewer through the engine, so **row filters and column masks apply per person** in pivots,
  charts and dashboard tiles alike. A masked field shows masked labels and a *masked for you* line.
- The workbook document stores the pivot or chart **definition** only, never a result. Results are cached in memory for
  60 seconds per viewer and never shared between people (see the limitation on policy changes).
- A dashboard tile reads as the person looking at the dashboard, never as the chart's author. Someone with dashboard
  access but no read on the workbook sees the chart drawn from their own rows, without the workbook name and link. A **range**
  chart needs workbook read: for anyone else the tile says they have no access.
- Audit events: `sheet.open` (also for dashboard tile runs, with the dashboard), `sheet.dashboard_add`, `sheet.drill`.

## Workspace admin

- The workspace limit `viz_max_rows` (100 to 10,000, default 10,000) caps a pivot or chart result.
  See [Settings and limits](./settings.md#limits).
- `EGRET_SHEETS__VIZ_CACHE_MB` (default 64) sizes the server's result cache; see
  [Configuration keys](../../reference/configuration-keys.md#sheets).
- Pivots and charts need Trino. Turn Egret Sheets off for the workspace and pivots, charts and their tiles answer
  `sheets_not_enabled`.
- The endpoints are in the [Egret Sheets API](../../reference/rest-api/sheets.md) and
  [Dashboards API](../../reference/rest-api/dashboards.md).
