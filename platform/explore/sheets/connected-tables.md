---
sidebar_position: 4.3
---

# Tables, pivots and charts on a sheet

A sheet tab can hold **connected tables**, **pivots** and **charts** beside the cells you type. A connected table shows live rows of its
source in a window on the sheet: put your notes and formulas next to it, move it, or copy its rows into cells.

To put a table on a sheet, sort it, filter it or change its settings, see [Objects on a sheet](./objects.md). The same page says how to
add and change a pivot, and what happens to [workbooks from before this release](./objects.md#turn-on).

## Read a table {#read}

The first line of a table shows its name, its source and its number of rows. The column names follow, then the rows.

![A sheet with the Orders table from cell A3: a line with its name, source and 48,210 rows, the column names and eight rows, and typed notes beside it](/img/platform/sheets/sheets-table-on-sheet-light.png)

- **Scroll:** the wheel over the table scrolls its rows. At the first or last row it scrolls the sheet.
- **Read-only:** typing, Delete and paste change nothing in a table; the formula bar says *Table cells are read-only.*
- **Toolbar and menus:** while a table is selected, the format and clipboard items are off. Press a cell to use them.
- **Your own rows:** you see the rows and masked columns you may read. If you may not read the source, the table names it, with a
  link to **Access requests**; the rest of the sheet still works.

:::note
A table that begins in frozen columns and reaches past them no longer lines up with the column letters after you scroll the
sheet sideways.
:::

## Move with the keyboard {#keyboard}

The arrow keys go from the cells into a table and out on the other side, so you can cross a sheet without the mouse.

| Keys in a table | Action |
|---|---|
| Arrow keys | Move from cell to cell. At the first row and at the outer columns they leave the table; at the last row on screen ↓ scrolls on |
| Enter / Shift+Enter | One row down / up |
| Tab / Shift+Tab | Leave to the right / left |
| Esc | Leave to the cell below the table |
| Ctrl+↓ / Ctrl+↑ (⌘ on macOS) | Jump to the edge of the data in this column. Trino sources only |
| Ctrl+C (⌘+C) | Copy the selected cells |
| Shift+F10 or the context-menu key | Open the menu of the row |

In the cells of the sheet, a range that you drag and a Ctrl+Arrow jump stop in front of a table.

## Use a table in a formula {#formula}

While you type a formula on the same sheet, click a column name of the table. Egret writes the reference for you, for example
`Orders[total]`. It stands for the whole column, not only for the rows on screen.

![The formula =SUM(Orders[total] typed in F4 after a click on the column name total of the Orders table](/img/platform/sheets/sheets-connected-formula-light.png)

See [Formulas](./formulas.md) for what you can do with such a reference.

## Copy {#copy}

Select cells in the table and press Ctrl+C (⌘+C). One copy holds at most 100,000 cells. For more rows, or to keep a link to the
table, use [Extract to cells](#extract).

A range of sheet cells that lies across a table is copied without it, and Egret says so: *Table "Orders" was not copied. Select
inside it to copy its rows.*

## Edit cells near a table {#near}

An edit that would write under a table is refused, and nothing is changed: *That would overlap the table "Orders" (A3:D12). Move
the table or pick another place.* This holds for paste, fill and moved cells, and for rows and columns inserted or deleted through the table.
Text you typed is kept in a list above the grid; see [Unsaved changes](./working-together.md#unsaved-changes). Later edits are
saved as usual.

Rows inserted above a table, or columns to its left, move it.

## Move or resize a table {#move}

You need write access to the workbook. The table keeps all its rows and columns; its size is how much of them the sheet shows at once.

- **Drag** its first line to move it. The green outline shows the first cell and the size it will get, in rows and columns. Esc cancels.
- **Drag** the right edge, the bottom edge or the corner to resize it.
- **Without dragging:** choose **Move or resize…** in the table's menu (**⋮**), or **Data → Move or resize table…**. Type the
  **First cell**, **Rows shown** and **Columns shown**.

![The Orders table while it is dragged: a green outline from C6, labelled C6 · 8 × 4](/img/platform/sheets/sheets-connected-move-light.png)

If something is in the way, the table stays where it was and Egret says what it is. Ctrl+Z puts a moved table back.

## Copy a table into cells {#extract}

**Extract** turns the rows of a table into ordinary cells that you can edit.

:::warning Everyone who opens the workbook sees the copied values
The rows are read as you, with your row filters. Once they are cells, other people see them without their own filters, even if they
cannot open the table. Undo removes the cells, but the version history keeps the values.
:::

You need write access to the workbook, `sheet:export` and read access to the table. The table must come from a Trino connection,
and the workspace must allow it ([`paste_from_data`](./settings.md#limits)). The dialogs do not open on a phone.

1. Open the table's menu (**⋮**) and choose **Extract to cells…**, or use the **Data** menu.
2. Type the **First cell**. The cells from there must be empty.
3. Select **Keep a link so I can update it** if you want to read the table again later.
4. Check the number of rows and columns. Columns masked for you are left out. If Egret cannot tell whether a column is masked, select
   the box to include it.
5. Press **Extract**.

![The dialog Extract Orders to cells: First cell F3, column names in the first row, 4,821 rows and 4 columns, and the box for columns that Egret cannot tell about](/img/platform/sheets/sheets-connected-extract-light.png)

One extract holds up to 100,000 cells, the column names included.

**Update.** Select a cell in a block you extracted with a link and choose **Data → Update extract…**. The whole block is read again:
changes you made inside it are replaced. The block keeps its columns and their places. A column that is now masked for you, or
that the table no longer has, becomes empty; new columns do not join.

**Explode.** **Explode table…** puts the rows where the table is and removes the table. It no longer refreshes. The dialog lists
what uses the table and will stop working.

## Pivots in cells {#pivots}

A pivot on a sheet shows its result as cells. Formulas can read them like any other cell.

![A pivot from cell A3 with regions as rows, order status as columns and totals; the formula bar says Pivot table (read-only), and a formula in G4 works out the share of North](/img/platform/sheets/sheets-connected-pivot-light.png)

- **Read-only:** the formula bar says *Pivot table (read-only)*. Typing in a pivot changes nothing.
- **Your own result:** it is calculated with your row filters and masks, so other people can see other numbers and another size.
- **Groups:** press the arrow before a row label to close or open its group. It is saved for everyone, so you need write access to the workbook.
- **While it is calculated:** the pivot says *Calculating…*, and formulas that read it show `#N/A`.
- **When it cannot be shown:** it says why at its first cell, for example that filled cells are in the way. Clear or move them, or
  press **Calculate again**.

To add a pivot, change its fields or open the rows behind a value, see [Put a pivot on a sheet](./objects.md#pivots). How results are calculated, and the limits, are under
[Pivot output in cells](./collaboration-api.md#pivot-cells). For a pivot on a tab of its own, see [Pivot tables](./pivots.md).

## Charts on a sheet {#charts}

A chart floats over the cells, next to the numbers it shows. It never covers up a value for good: move it, and the cells are
there.

**Add one.** Select a table, a cell of a pivot, or a range of at least two cells whose first row holds the names. Choose
**Insert → Chart**. The chart appears beside the selection with its editor open. On a sheet that one table fills, it gets a new sheet.

A chart over typed cells starts with the first text or date column on the X-axis and the sum of the first number column on the
Y-axis. Its categories keep the order of the cells (*January, February, March*). A chart over
cells saved before this release can stay sorted by name on a dashboard until you edit it.

![The chart Open orders by region beside the Orders table it reads, with its editor: Title, Source, Chart type, X-axis and Y-axis](/img/platform/sheets/sheets-connected-chart-light.png)

- **Edit:** double-click the chart, press Enter on it, or choose **Edit chart** in its menu (**⋮**). Each change shows at once and is
  saved when you pause; Ctrl+Z takes it back. Selecting a cell closes the editor.
- **Find one:** type its name in the **Name box**, or pick it under **Charts** in the list beside the box. The sheet scrolls to the chart and
  selects it, on any sheet of the workbook.
- **Another source:** the chart keeps the fields that the new source has too. The editor names the ones it took out.
- **Move and resize:** drag the chart to move it from cell to cell. Drag a side or a corner to resize it. Rows and columns that you
  insert, delete or resize under it change its place and size with them.
- **More:** its menu has **Bring to front**, **Send to back**, **Show data**, **Duplicate**, **Delete** and, with `dashboard:manage`, **Save to dashboard**.
- **New numbers:** a chart over cells draws again half a second after the last edit in its range. **Data → Refresh** draws the charts of
  the sheet's tables again. When someone else edits the cells, the chart follows on your screen, also when their sheet is not open.

You need write access to the workbook to add or change a chart. On a phone-size screen no chart is wider than the screen, a tap
opens one over all of it, and **Edit chart** in its menu opens the editor at the bottom. Everyone sees a chart with their own
row filters and masks. If you may not read its source, the chart says so and shows no old numbers. A sheet holds at most 50 tables, pivots
and charts together, and a chart reads at most 10,000 cells.

### Use a chart from the keyboard {#chart-keyboard}

Type the chart's name in the **Name box** to select it. Then:

| Keys on a selected chart | Action |
|---|---|
| Arrow keys | Move by one cell |
| Shift+Arrow keys | Resize to the next row or column line |
| Tab / Shift+Tab | Next / previous chart; after the last one, back to the cells |
| Enter | Open the editor |
| Esc | Back to the cell under the chart's corner |
| Ctrl+D (⌘D on macOS) | Duplicate |
| Delete | Delete |
| Shift+F10 or the context-menu key | Open the menu |

You can hold an arrow key: the chart is saved once, when you let go, and one Ctrl+Z takes the whole move back. A screen reader hears the
chart's name, type, cell and place among the charts, and where it went after each move.

### See the numbers of a chart {#show-data}

Choose **Show data** in the chart's menu. The rows it is drawn from open as a table, up to the first 1,000. They are your rows: your row
filters and masks apply, and a masked column says so. You do not need write access.

![The data of the chart Open orders by region: a table with the columns region and Sum of total](/img/platform/sheets/sheets-chart-data-light.png)

### Give a chart its own sheet {#own-sheet}

Choose **Move to own sheet** in the chart's menu (**⋮**). The chart moves to a new sheet named after it, fills the area and follows the
size of the window. Ctrl+Z takes the move back.

![The chart Open orders by region on a sheet of its own, with its menu open: Edit chart, Move back to Plan, Show data, Save to dashboard, Delete](/img/platform/sheets/sheets-chart-own-sheet-light.png)

To put it back, choose **Move back to** *(sheet)*. The chart returns to its old cell and size, and its own sheet is removed. If the old
sheet was deleted or is full, Egret asks which sheet to use and puts the chart at B2.

### Charts on dashboards {#dashboards}

A [dashboard tile](../dashboards/cards.md#sheet-chart-cards) follows the chart wherever it moves in the workbook. **Open in Sheets** on the
tile opens the sheet with the chart and selects it.

Before you delete a chart that a dashboard shows, or the sheet or table it needs, Egret names the dashboards: *Revenue is on 2 dashboards:
Sales weekly and Board pack*. It names only dashboards you can open. A chart on no dashboard is deleted at once; Ctrl+Z brings it back.

## Further reading

- [Objects on a sheet](./objects.md)
- [Sheet tabs](./sheet-tabs.md)
- [Comments on rows of a table](./working-together.md#row-comments)
- [Objects on a sheet, for API clients](./collaboration-api.md#sheet-objects)
