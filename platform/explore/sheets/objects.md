---
sidebar_position: 4.2
---

# Objects on a sheet

A **connected table** sits on a sheet, among your own cells, and shows the live rows of a source: a catalog table, a dataset, a
saved query or a SQL statement. Use it to put a title, notes and formulas around the data, or several tables on one sheet.
The rows stay read-only, and everyone who opens the workbook sees them under their own row filters and masks.

![A sheet with the title Orders to check and a note in rows 1 and 2, and the connected table Orders from A4: a caption with the filter Status is O, its source and 7,333 rows, then the columns Order, Status, Total sorted from the highest, Date and Priority](/img/platform/sheets/sheets-object-table-light.png)

:::note An administrator has to turn this on
Tables on a sheet need workbooks in format 2: the server setting
[`doc_schema`](../../reference/configuration-keys.md#sheets) (`EGRET_SHEETS__DOC_SCHEMA=2`). The default is `1`, and **Insert**
then has **Data table…**, which adds a data tab. Read [what changes](#turn-on) before you turn it on.
:::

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

## Fill the sheet with one table {#fill}

A table can take the whole sheet and work as a [data tab](./index.md): full-size grid, status bar, **Columns…** panel and
calculated columns.

1. Open the menu at the right end of the caption, or right-click the caption.
2. Choose **Fill the sheet**.

![The menu of the table Orders with Extract to cells, Explode table, Move or resize and Fill the sheet](/img/platform/sheets/sheets-object-actions-light.png)

The sheet must hold nothing else. If it does, the message above the grid says what is in the way.

To go back, choose **Data → Show as a table in the sheet**. The table returns to its place with the rows it had.

![The table Orders filling its sheet, with the Data menu open: Refresh, Refresh settings, Columns, Show as a table in the sheet, and items that are off here](/img/platform/sheets/sheets-object-filled-light.png)

On a filled sheet, **Insert** offers **Connected table on a new sheet…**, because there is no free cell.

## What changes when format 2 is turned on {#turn-on}

- A workbook is upgraded when it is next read or saved. Each data, pivot and chart tab becomes a sheet with that object on it. A
  data tab becomes a filled sheet and works as before.
- **New data tab…** adds a filled sheet. Undoing it takes two steps: the table, then the sheet.
- Deleting a data tab also deletes the pivots and charts that read it, as before. The sheets they stood on stay, empty.
- A change to a table that cannot be saved is taken back with a message. A data tab in format 1 keeps it as unsaved and tries
  again.
- Going back to `1` does not undo the upgrade.

:::warning Pivots and charts are not ready in format 2
In this release you cannot add a pivot table or a chart to a workbook in format 2, and charts it had are not shown. Do not turn it
on where people use them.
:::

## Limits and known issues

- A table shows at most 500 rows and 500 columns at a time; scroll inside it for the rest.
- A table wider than the screen has its menu button off the right edge. Right-click the caption instead.
- On a phone-size screen the caption has no menu.

## Further reading

- [Sheet tabs](./sheet-tabs.md)
- [Formulas and calculated columns](./formulas.md)
- [Editing and comments API: objects on a sheet](./collaboration-api.md#sheet-objects)
