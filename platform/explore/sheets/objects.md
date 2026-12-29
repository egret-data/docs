---
sidebar_position: 4.2
---

# Objects on a sheet

A **connected table** sits on a sheet, among your own cells, and shows the live rows of a source: a catalog table, a dataset, a
saved query or a SQL statement. Use it to put a title, notes and formulas around the data, or several tables on one sheet.
The rows stay read-only, and everyone who opens the workbook sees them under their own row filters and masks.

![A sheet with the title Orders to check and a note in rows 1 and 2, and the connected table Orders from A4: a caption with the filter Status is O, its source and 7,333 rows, then the columns Order, Status, Total sorted from the highest, Date and Priority](/img/platform/sheets/sheets-object-table-light.png)

Workbooks from before this release get tables, pivots and charts on sheets by themselves; see
[what changes](#turn-on). An administrator can hold that back with [`doc_schema`](../../reference/configuration-keys.md#sheets).

## Insert a connected table {#insert}

You need a workbook you can change and read access to the source. A SQL source also needs `query:run`.

1. Select the cell where the top left corner goes.
2. Go to **Insert → Connected table…**.
3. Pick the source as in [Create a workbook](./index.md#create-a-workbook). Change the **Table name** if you want.
4. Press **Insert**.

![The dialog Insert a connected table with the source type Table, the database Warehouse, tpch, tiny, orders and the table name orders](/img/platform/sheets/sheets-object-insert-light.png)

The table starts with 15 rows and one sheet column for each column of the source, up to 500. Its first line is the caption (name,
filters, source, row count) and the second the column headers. Scroll inside it to reach the other rows. **Undo** takes it
out again.

A name follows the [rules for tab names](./sheet-tabs.md#tab-names) and is unique among the tabs and tables of the workbook.
Formulas use it: `=SUM(Orders[Total])`.

### When the table cannot go there

The dialog stays open with what you filled in, and says why. Nothing is added.

![The same dialog for the table customer at A10, with the message That would overlap the table "Orders" (A4:E15). Move the table or pick another place.](/img/platform/sheets/sheets-object-insert-refused-light.png)

| Message | What to do |
|---|---|
| *That would overlap the table “…”* | Close the dialog, select a free cell and insert again. Filled and merged cells are in the way too |
| *You do not have access to …* | Follow **Access requests** to ask for the source |
| *You need permission to run queries to add a SQL table.* | Ask a workspace admin for `query:run`, or use a dataset or saved query |
| *… is editing this workbook.* | Wait, or ask for control. See [Work together in a workbook](./working-together.md) |
| *The workbook was changed elsewhere, …* | The latest version is loaded. Check the sheet, then press **Insert** again |
| *The connection was lost before the server answered. …* | Press **Insert** again. The table is added only once |

## Sort and filter {#sort-and-filter}

Right-click a column header, or press its arrow, for the column's menu. From the keyboard, press Shift+F10 on a cell of the
column; if you can comment, that opens the row's menu, where **Column …** leads to it.

![The menu of the column Total of the table Orders: Sort A to Z, Sort Z to A, Filter, Hide column, Freeze up to this column, Rename and Format](/img/platform/sheets/sheets-object-column-menu-light.png)

| Item | What it does |
|---|---|
| **Sort A → Z**, **Sort Z → A**, **Clear sort** | Sorts all rows of the source by this column. A table has one sort column |
| **Filter…** | Keeps the rows that match. One filter per column; a new one replaces the old |
| **Hide column** | Takes the column out of the table |
| **Freeze up to this column** | Keeps the columns up to this one in view when you scroll sideways in the table |
| **Rename…** | Changes the header, not the source |
| **Format** | The number or date format of the column |

Each filter is a chip in the caption. Press **×** on it to remove the filter. When they do not all fit, **+2** lists all of them.

Each change is one undo step and is for everyone who opens the workbook. It touches this table only, also when two tables read
the same source. After a sort or filter the table starts at its first row.

If a column's type has no order, the sort is taken back, the menu says so, and **Sort** is off for that column.

## Table options {#options}

The side pane **Table options** has the settings of one table in one place. Open it from the menu at the right end of the caption, or
select the table and choose **Data → Table options…**. When you select another table, the pane follows. If you can only view the
workbook, you can read the pane but not change anything.

![The sheet with the table Orders selected and the pane Table options beside it: the name Orders with Rename, the source tpch.tiny.orders with Change source, and the list of columns](/img/platform/sheets/sheets-object-options-light.png)

| Section | What you can do |
|---|---|
| The table's name | Type a new name and press **Rename**. Formulas that use the old name follow |
| **Source** | **Change source…** reads another table, dataset, saved query or SQL statement in the same place |
| **Columns** | Open a column to sort, hide, move, freeze, label, format or filter it |
| **Filters** | See all filters and remove them |
| **Refresh** | See when the workbook gets new data, and refresh it now |

### Change the source

The table keeps its place, its size and its column settings. If the new source lacks a column that the table sorts, filters, formats or
calculates with, the dialog names it first. Press **Change anyway** to go on: what used that column stops working until you change it.
The columns of a saved query or a SQL statement are not known before it runs, so the dialog lists what the table uses instead.

### Refresh the data {#refresh}

The refresh applies to every table in the workbook, not to this one only.

![The Refresh section: Daily at 08:00 (Asia/Bangkok), the next run, the time of the data, the last run Succeeded, and the buttons Refresh now and Refresh settings](/img/platform/sheets/sheets-object-refresh-light.png)

- **Refresh now** gets new data, then opens the tables and the sheet again, so formulas over a table use the new rows.
- **Next run** is on the clock of the schedule's time zone.
- If a run fails, **Last run** names each table that could not be read and why. The workbook keeps the data it had.
- **Refresh settings…** changes when new data comes. Only the owner of the workbook can set or change a schedule.

## Find a table and read its figures {#find}

With a table selected, the name box shows the table's name and the status bar is about the table: its rows, the time of its data and,
when you select cells in one column, their count, sum, average, minimum and maximum. The figures cover all the rows you selected, also
those not on screen. They need a Trino source.

![The table Orders with three cells of Total selected; the name box shows Orders and the status bar shows 15,000 rows, Go to row, Count 3 with Sum, Avg, Min and Max](/img/platform/sheets/sheets-object-status-light.png)

- **Go to a table:** type its name in the name box and press Enter. Capitals do not matter. The arrow beside the box lists all tables
  and sheets.
- A table named like a cell, such as `Q1`, is reached from that list: typing `Q1` goes to the cell.
- **Go to a row of the table:** press Ctrl+G, or **Go to row** in the status bar.

## Fill the sheet with one table {#fill}

A table can take the whole sheet and work as a [data tab](./index.md): full-size grid, status bar, **Columns…** panel and
calculated columns.

1. Open the menu at the right end of the caption, or right-click the caption.
2. Choose **Fill the sheet**.

![The menu of the table Orders with Extract to cells, Explode table, Move or resize, Table options, Download as CSV, Download as Excel, Pivot table, Fill the sheet and Delete table](/img/platform/sheets/sheets-object-actions-light.png)

The sheet must hold nothing else. If it does, the message above the grid says what is in the way.

To go back, choose **Data → Show as a table in the sheet**. The table returns to its place with the rows it had.

![The table Orders filling its sheet, with the Data menu open: Refresh, Refresh settings, Columns, Show as a table in the sheet, Table options, and items that are off here](/img/platform/sheets/sheets-object-filled-light.png)

On a filled sheet, **Insert** offers **Connected table on a new sheet…**, because there is no free cell.

## Put a pivot on a sheet {#pivots}

A pivot summarises a connected table in cells of a sheet. Formulas can read those cells, but nobody can type in them. Everyone sees
the totals of the rows they may read.

1. Go to **Insert → Pivot table**, or choose **Pivot table…** in the table's own menu.
2. Pick the **Table**.
3. Choose **New sheet**, or **Selected cell** to put it among your own cells.
4. Press **Insert**, then add fields in the panel **Pivot table**. The [fields and zones](./pivots.md#fields-and-zones) are on their own page.

![The dialog Insert a pivot table: the table Orders, and the choice between New sheet and Selected cell (G4)](/img/platform/sheets/sheets-object-pivot-insert-light.png)

If the selected cell is taken, the dialog stays open and says what is in the way.

The panel opens when you select a cell of the pivot and closes when you leave it. After you close it with **×**, **View → Pivot or
chart editor** opens it again. Changes you make quickly one after the other are saved together and are one undo step.

![A sheet with a pivot of orders by priority with their count and total, one value selected, and the panel Pivot table with the fields of Orders](/img/platform/sheets/sheets-object-pivot-light.png)

### Format a pivot

Bold, colours, alignment and number formats apply to a part of the pivot, not to one cell. The button's tooltip says which part, for
example *Applies to all Sum of Total values in this pivot*. The parts are the headers, the row labels, the values of one field, the
subtotals and the grand totals. The look stays when the pivot grows or shrinks. Cells of a pivot cannot be merged or have borders.

### See the rows behind a value

Double-click a value or a total, or select it and press Enter. A new sheet opens with the rows it was calculated from. You need
`sheet:write`, because this adds a sheet to the workbook.

If someone changed the workbook after the pivot was drawn, nothing opens and Egret says so. The sheet is read again; then try once more.
While a pivot is calculated, wait until its values are back.

### Delete a table or a pivot

- **A table:** choose **Delete table…** in its menu. The dialog names the pivots and charts that read it, and they are deleted with it.
- **A pivot:** select one of its cells, then press **Delete pivot…** at the end of the panel.

![The question Delete Orders? with the line Also delete Pivot 1? and the buttons Cancel and Delete table and pivot](/img/platform/sheets/sheets-object-delete-light.png)

One **Undo** brings all of it back.

## Workbooks from before this release {#turn-on}

In earlier releases a table, a pivot or a chart had a tab of its own. Now they stand on sheets. Nothing has to be converted by hand:

- **Opening** such a workbook shows it in the new form and stores nothing. The first **save** by someone who may edit it stores it so.
  People who only read never change it.
- Each data, pivot and chart tab is a sheet with that table, pivot or chart on it. Its settings, comments, formulas and refresh
  schedule stay, and dashboards go on showing its charts. A data tab is a [filled sheet](#fill) and works as before.
- An upgraded chart is 640 × 360 pixels, at cell B2. **Move to own sheet** in its menu makes it fill the screen again.
- A name that a sheet cannot have is changed: *Hours/region* becomes *Hours_region*, and of two tabs called *Orders* the second is
  *Orders (2)*.
- **New data tab…** adds a filled sheet. Undoing it takes two steps: the table, then the sheet.
- Deleting a data tab also deletes the pivots and charts that read it, as before. The sheets they stood on stay, empty.
- A change to a table that cannot be saved is taken back with a message.

If the workbook was open in your browser during the upgrade, go on working. Reload the page when it suits you, to get the new screen.
If a save is refused in that moment, Egret says so and keeps what you typed, for you to copy or enter again.

For administrators: [Upgrades](../../deploy-operate/upgrade.md#sheets-format-2) says how to hold this back
and what the way back is.

## Limits and known issues

- A table shows at most 500 rows and 500 columns at a time; scroll inside it for the rest.
- A table wider than the screen has its menu button off the right edge. Right-click the caption instead.
- On a phone-size screen (narrower than 640 px) the caption has no menu, and a pivot can be read and its rows opened, but not inserted or
  changed.
- A number without a number format drops decimals until it fits its column: 411522.630333333 can show as 411522.63. A number with a format,
  a date, and a number whose whole part does not fit show as `###`. The value itself is unchanged: the formula bar and a copy have all of it. Drag the
  edge of the column header, or double-click it to fit the column.
- A pivot from before this release heads its values with a short code, such as `sum:amount`, until you change it once in the
  panel.

## Further reading

- [Sheet tabs](./sheet-tabs.md)
- [Formulas and calculated columns](./formulas.md)
- [Editing and comments API: objects on a sheet](./collaboration-api.md#sheet-objects)
