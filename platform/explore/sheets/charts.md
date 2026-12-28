---
sidebar_position: 7
---

# Charts

A **chart tab** draws a data tab, a pivot or a range of a sheet tab with the same chart types and the same editor as
[Explore charts](../charts/index.md). It stays linked to its source: **Reload** redraws it with the new data. A chart can
also become a tile on a [dashboard](../dashboards/cards.md#sheet-chart-cards), where it still runs as the person looking
at it.

![A bar chart built on a pivot, with the chart editor in the side panel on the right](/img/platform/sheets/sheets-s3-chart-pivot-light.png)

You need `sheet:write` to add or change a chart. Charts on data tabs and pivots need **Trino**; a range chart reads the
sheet's values and needs no engine.

## Insert a chart

Choose **Insert → Chart** in the menu bar, or press **Insert chart** on the toolbar. The chart tab opens with its editor in
the [side panel](./index.md#side-panel); close it with **×** to see the chart at full width. To reopen it, press
**Edit** in the row above the chart (shown only if you can change the workbook), double-click that row, or choose
**View → Pivot or chart editor**. Where the chart reads from depends on where you are:

| You are on | The chart reads |
|---|---|
| A data tab | That tab's rows |
| A pivot tab | The pivot: you can pick only its row and column fields and its values, and the pivot's filters and date grouping apply |
| A sheet tab with cells selected | The selected range (**Chart (range)**). With no selection the item is greyed out |

The **Source** picker at the top of the editor can switch between a data tab, a pivot and a range afterwards.

![Chart 1 with the editor closed: the bar chart fills the tab, with Save to dashboard and Edit in the row above it](/img/platform/sheets/sheets-chart-result-header-light.png)

## Chart types

Bar, row, line, area, scatter, combo, pie, number, trend, progress, gauge, funnel, waterfall, box plot and Sankey. The
gallery does not offer **Table**, **Pivot Table**, **Object detail** or **Map**: use a pivot tab for a pivot, and
[Explore](../charts/index.md) for the rest. Pick the type, then fill the editor (X-axis, y-axes, series, settings) as in
[The chart editor](../charts/the-chart-editor.md).

Only fields the source offers can be chosen. On a data tab they are the columns and **Sum of …**, **Count of rows** and so
on; on a pivot, the pivot's own fields.

## Range charts

A range chart reads values from the cells you selected on a sheet tab, as **you** see them (a formula shows your own
total). The first row of the range is the header row; a blank header becomes *Column B*. A column whose values are all
numbers (blanks allowed) is a number, anything else is text. A range can hold up to **10,000 cells**. Cells with a formula
error are left out, with a warning that counts them.

![A chart of the Plan and Actual columns of a sheet tab, by month](/img/platform/sheets/sheets-s3-chart-range-light.png)

A range chart has **no date grouping**: use a text or number column for the X-axis, or build the chart on a data tab if you
need months or weeks.

On a chart that stands on a sheet, or has a sheet of its own, the range follows your edits as a formula does:

- Rows or columns inserted **before** the range move it; inserted **inside** it, they become part of it. Rows added right
  below the range are not part of it.
- Deleted rows and columns leave the range. Cells you cut and paste elsewhere take the range with them when you move all of
  it.
- When **all** its cells are deleted, or other cells are pasted over all of them with cut and paste, the chart says *The
  cells this chart uses were deleted. Pick another source.* Its tile on a dashboard says the same. Undo brings the cells and
  the chart back.
- An insert that would make the range larger than 10,000 cells is refused, with the name of the chart. Give the chart a
  smaller range first.
- The copy of a sheet has charts over its own cells.

## Empty categories

On a chart built on a data tab or a pivot, rows whose X-axis value is empty are not lost. When the X-axis is a **text**
field, the empty group is drawn as its own bar labelled **(blank)**, the same word a pivot uses, and the dashboard tile
draws it the same way. When the X-axis is a **date** or a **number** field, rows with an empty value are left out,
because an empty value has no place on a time or number axis. Charts in [Explore](../charts/index.md) are not changed by this.

## Save to dashboard

1. Open the chart tab and press **Save to dashboard**.
2. Pick a dashboard from the list. It shows only dashboards you can manage. (You also need read access to the workbook.)
3. Press **Save**. The dialog links to the new tile.

![The Save to dashboard dialog listing the dashboards the person may manage](/img/platform/sheets/sheets-s3-save-to-dashboard-light.png)

The tile is added below the last card, 6 columns wide and 4 rows high; move and resize it like any card. Only a **chart
tab** can be saved, not a pivot. The tile always runs the **current** version of the workbook: change the chart and the
tile follows. **Open in Sheets** on the tile opens the workbook on that chart. See [Sheet chart cards](../dashboards/cards.md#sheet-chart-cards) for what people who look at the dashboard see.

Before you move a workbook to the Trash or delete a chart tab, Egret tells you on which dashboards the chart is used
(*Revenue chart is on 2 dashboards: Sales and Ops*). Deleting it anyway leaves the tile saying the chart was deleted.

## Running and errors

A chart runs and fails like a pivot: the same **Cancel** after a second, 60-second limit, 10,000 rows, and the same plain
messages for a missing field, a deleted source or no access. See [Pivot tables](./pivots.md#running-warnings-and-errors).

If the engine runs out of memory, the chart tab says *This chart needs more memory than the engine allows. Remove a count
distinct or add a filter.* (the API answers `422 viz_too_heavy`).

## Further reading

- [Pivot tables](./pivots.md)
- [Sheet chart cards on a dashboard](../dashboards/cards.md#sheet-chart-cards)
- [Pivots and charts by role](./roles.md)
- [Known limitations](../../known-limitations.md#egret-sheets-pivots-and-charts)
