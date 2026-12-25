---
sidebar_position: 6
---

# Pivot tables

A **pivot tab** summarises a data tab without leaving the workbook: drag fields into **Rows**, **Columns** and **Values**,
and Egret shows totals, subtotals and percentages. The numbers are computed by the query engine over **all the rows you
may read**, not over the rows already loaded in the grid, and they run as **you**: two people who open the same workbook
see the totals of their own rows, with their own column masks.

![A pivot of Amount by month and region, shown as a percentage of the grand total, with a Grand totals row; the pivot editor is open in the side panel on the right](/img/platform/sheets/sheets-s3-pivot-light.png)

You need `sheet:write` to add or change a pivot and `sheet:read` to look at one. Pivots work on **Trino** databases, like
data tabs with [calculated columns](./formulas.md). On another engine the pivot answers *Pivots and charts need a Trino
connection.*

## Insert a pivot

1. Open a workbook and select the **data tab** you want to summarise.
2. Choose **Insert → Pivot table** in the menu bar, or press **Insert pivot table** on the toolbar. A new tab, *Pivot 1*,
   opens next to the data tab, with the pivot editor in the [side panel](./index.md#side-panel) on the right.
3. Add fields to the zones (see below). The result redraws after every change.

**Insert** (or its toolbar buttons) is the one place that adds a pivot or a chart. The **+** at the start of the tab strip
adds only a sheet tab or a data tab.

The pivot table fills the tab; the editor sits beside it. Closing the panel (**×**) keeps the pivot as it is. A row
above the result shows the pivot's name and, while the editor is closed, an **Edit** button: press it, or double-click
the row, to open the editor again. **View → Pivot or chart editor** does the same. Opening a pivot tab opens its editor
by itself. Without `sheet:write` (see [Roles](./roles.md)) the row shows only the name: **Edit** is hidden and a
double-click does nothing, because a viewer cannot change the pivot.

![Pivot 1 with the editor closed: the pivot fills the tab, with the tab name and an Edit button in the row above it](/img/platform/sheets/sheets-pivot-result-header-light.png)

## Fields and zones

The **Fields** list at the top of the editor holds the columns of the source tab as you see them, calculated columns included, with a
type icon. **Search fields…** narrows the list. A column hidden in the data tab is still listed (hiding is a display
choice).

| Zone | What goes there | Most fields |
|---|---|---|
| **Rows** | Fields listed down the side. The first is the outermost group | 4 |
| **Columns** | Fields spread across the top | 3 |
| **Values** | What to calculate in each cell | 10 |
| **Filters** | Fields that limit the rows the pivot reads | 10 |

Drag a field from the list into a zone, drag chips to reorder them (the order is the nesting order), and press **×** on a
chip to remove it. A field can sit in one of Rows and Columns, not both.

![A field being dragged into the Values zone, which is highlighted](/img/platform/sheets/sheets-s3-pivot-drag-light.png)

**Keyboard.** Every field has a **⋯** menu with **Add to Rows**, **Add to Columns**, **Add to Values** and **Add to
Filters**. On a chip, Delete removes it from its zone. Nothing needs a mouse.

### Values: aggregates

The kind of calculation depends on the field:

| Field type | Aggregates offered |
|---|---|
| Number | Sum, Average, Min, Max, Count, Count distinct |
| Text, yes/no | Count, Count distinct |
| Date, timestamp | Count, Count distinct, Min, Max |

**Count of rows** is always offered. A value reads like *Sum of Amount* or *Count of rows*. Open a value chip's menu to
change its aggregate.

![The value menu open on Sum of Amount, with the aggregate and Show as choices](/img/platform/sheets/sheets-s3-pivot-value-menu-open-light.png)

### Show values as

The same menu has **Show … as**. It changes how the numbers read, not what is calculated:

| Choice | Each cell shows |
|---|---|
| **Value** | The number itself (default) |
| **% of grand total** | The cell divided by the grand total |
| **% of row total** | The cell divided by the total of its row |
| **% of column total** | The cell divided by the total of its column |

A percentage has one decimal. When the total it divides by is zero or empty, the cell shows **—**. The same choice is
available in Explore's own [Pivot Table](../charts/pivot-table.md#show-values-as).

### Group dates

A date or timestamp field in Rows or Columns has a menu next to its name: **Day**, **Week**, **Month** (the default),
**Quarter** or **Year**. Buckets are named as a person would say them (*January 2026*, *Q1 2026*). A week starts on
Monday and quarters start in January, April, July and October. Buckets are cut in **UTC** (see
[known limitations](../../known-limitations.md#egret-sheets-pivots-and-charts)).

### Filters

Fields in **Filters** limit the rows the pivot reads, with the same operators as the grid's column filters. A pivot does
**not** follow the filters or sort of the data tab it reads: it always starts from every row you may read, then applies its own
Filters. Someone filtering the grid never changes a shared pivot.

## Totals

Press **Totals** above the table to choose **Show row totals** and **Show column totals**, and, with two or more row
fields, a **Subtotals for** switch per row field except the last. A group can be collapsed with the **–** beside its
heading and opened with **+**.

![The Totals popover with the Show row totals, Show column totals and Condense duplicate totals switches](/img/platform/sheets/sheets-s3-pivot-totals-light.png)

Totals come from the database (`GROUPING SETS`), not from adding up what is on screen, so they are exact, even when a
value is a decimal.

## Open the rows behind a cell (drill-through)

Double-click a value or a total, or focus it and press **Enter**. Egret adds a new **data tab** with exactly the rows
that make up the cell: same source, same calculated columns, the pivot's filters plus one filter per row and column group of
the cell. A date bucket becomes a range (*from the first day, before the next bucket*). The new tab's row count equals the
cell's **Count of rows**. A total drills on the groups it keeps and ignores the ones it rolls up. The **(blank)** group of a source column
drills with the filter operator `is_null`; the **(blank)** group of a calculated column also holds the rows where the formula
returns an error, so it drills with `is_blank` (empty **or** error), an operator of the Sheets API.

If the data tab a pivot or chart reads has been deleted, opening the pivot or chart answers `400 viz_source_missing` and the
tab says so; pick another source or delete it.

Drilling needs `sheet:write`, because it adds a tab. It is recorded in the audit log as `sheet.drill` with the number of
fields, never the values.

## Running, warnings and errors

- A pivot that takes more than a second shows how long it has been running and a **Cancel** button. The earlier result stays
  on screen, dimmed, until the new one arrives. A run that takes more than **60 seconds** stops with *This pivot took
  more than 60 seconds. Add a filter or remove a field.*
- **Too heavy.** If the engine needs more memory than it allows (typically a count distinct on a large table), the run
  stops with *This pivot needs more memory than the engine allows. Remove a count distinct or add a filter.* The API
  answers `422 viz_too_heavy`. On a chart tab the sentence reads *This chart needs more memory than the engine
  allows. Remove a count distinct or add a filter.*
- A pivot holds at most **10,000 result rows** (a workspace can lower this, see
  [Settings and limits](./settings.md#limits)). Past it the table is cut and a bar says *This pivot has more than
  10,000 rows. Add a filter or remove a field.*
- **Errors left out.** If a calculated column has error cells, the pivot leaves those rows out of the aggregate and says
  how many: *12 rows of Net have errors and are left out*.
- **Masked.** When a policy masks a field for you, the pivot says so once: *Some values are masked for you.* Masked
  dimensions show their masked labels.
- **Waiting for the save.** A pivot or chart runs against the saved workbook. While its tab is not in the saved
  workbook yet (a slow or failed autosave), the pane says *Waiting for the workbook to save…* instead of staying empty.
- A field that left the source: *This pivot uses Region, which is no longer in Sales. Remove it or pick another field.*
- Sum or average on a text field: *Sum works on numbers; Region is text. Use Count or Count distinct.*
- The source tab was deleted: *The data tab this chart uses was deleted.* On a pivot: *The data tab this pivot uses was
  deleted. Delete this pivot or pick another source.* The same message shows in the side panel, where the editor would be.
- No access to the source: the usual *You do not have access to …* panel with a link to [Access requests](../../workspace-settings/access-requests.md).
- Four pivots or charts can run at once per person; a fifth waits with *Too many pivots are calculating at once. Try again in a
  moment.* Sheet chart cards on dashboards use at most three of the four: further cards wait for their turn, so one place
  stays free for the pivot or chart you are editing.

## Data freshness and Reload

A pivot uses the **session** of its data tab, so the grid, the pivot and every chart on it show one snapshot (the **Data
as of** chip). **Reload** reads the source again and redraws the pivot and the charts that depend on it. It reopens only
the data tab those use, not every tab of the workbook.

Deleting a data tab that a pivot or chart uses asks *Also delete Revenue by region and Revenue chart?* and deletes them
together in one undoable step. If a chart is on a dashboard, the dialog says so. Undo, Redo and **Version history** cover pivots and charts like
any other edit.

## Phone and narrow screens

At 768 px and narrower the side panel is a bottom sheet: the editor takes the lower part of the screen (at most 45% of its height) and the result stays visible above it. At 390 px a pivot is **readable**: you can scroll the result and open a cell's rows. The field list and the zones are laid out for a wider screen, but nothing at this width turns editing off: a pivot is view only for you usually when you lack `sheet:write` (see [Roles](./roles.md)), or when the server refuses a save.

![The pivot at 768 px: the table with its header row and the tab strip on top, the pivot editor with Fields and Rows in a bottom sheet below](/img/platform/sheets/sheets-s3-pivot-768.png)

At 390 px the result header and the first rows show above the sheet; close it with **×**, or scroll, to read more. The
table scrolls sideways inside its own box; the page itself does not.

![The pivot tab at 390 px: Pivot 1 and its first rows above, the pivot editor in a bottom sheet below](/img/platform/sheets/sheets-s3-pivot-result-390.png)

The chart editor is a bottom sheet in the same way, with the chart above it, and a dashboard tile fits the narrow column:

![A Sheets chart at 390 px: Chart 1 with Save to dashboard and the top of the bars above, the chart editor in a bottom sheet below](/img/platform/sheets/sheets-s3-chart-390.png)
![A Sheets chart tile on a dashboard at 390 px](/img/platform/sheets/sheets-s3-dashboard-tile-390.png)

## Limits

See [Known limitations](../../known-limitations.md#egret-sheets-pivots-and-charts).

## Further reading

- [Charts in Sheets](./charts.md)
- [Pivot Table in Explore](../charts/pivot-table.md)
- [Settings and limits](./settings.md)
- [Pivots and charts by role](./roles.md)
