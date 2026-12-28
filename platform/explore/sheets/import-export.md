---
sidebar_position: 5
---

# Import and export

Download a tab, or the cells you selected, as a CSV or Excel file, and bring a CSV or Excel file into a workbook as a new
[sheet tab](./sheet-tabs.md). Both live in the **File** menu of the workbook screen.

![The File menu of the workbook Revenue 2026 on the data tab Orders: Import file…, Export tab as Excel (.xlsx), Export tab as CSV, and the two Export selection items greyed out with Select cells on a data or sheet tab to export them](/img/platform/sheets/sheets-file-menu-io-light.png)

## Who can import and export

| Action | You need |
|---|---|
| Export a tab or a selection | Read access to the workbook and the `sheet:export` permission (seeded for `ws_editor` and `ws_admin`) |
| Import a file | A workbook you can change (`sheet:write` and write access to the workbook) |

A workspace viewer (`ws_viewer`) gets neither: the **Export** items are not in the **File** menu at all, and
**Import file…** is greyed out with *You can view this workbook but not edit it*. An editor who can only read one
workbook can still export it, because exporting does not change it.

## Export

1. Open the tab you want. To export part of it, select the cells first (on a data tab or a sheet tab).
2. Open **File** and choose one of:
   - **Export tab as Excel (.xlsx)** or **Export tab as CSV**: the whole tab.
   - **Export selection as Excel (.xlsx)** or **Export selection as CSV**: only the selected cells. Greyed out with
     *Select cells on a data or sheet tab to export them* when nothing is selected, and on pivot and chart tabs.

You can also right-click a tab in the tab strip and choose **Download as CSV** or **Download as Excel (.xlsx)**. On a
chart tab the items read **Download data as CSV** and **Download data as Excel (.xlsx)**: the file holds the chart's
result table.

When connected tables stand on the sheet, both menus say under each format what the file holds of them. The Excel hint names the workspace's export row limit: a sheet and its tables past it are cut there, and the Downloads box says so.

![The File menu on a sheet with connected tables. Under Export tab as Excel: Its tables' rows up to the 1,000,000-row export limit, on their own sheets when long. Under Export tab as CSV: Tables in place; a long one may have only its first rows](/img/platform/sheets/sheets-export-tables-menu-light.png)

### Export a connected table {#export-a-table}

The file of a sheet has its [connected tables](./objects.md) too, but in a CSV a long table may have only its first rows. To get all
rows of one table in a file of its own:

- Open the menu at the right end of the table's caption, or right-click the caption, and choose **Download as CSV** or **Download as
  Excel (.xlsx)**. You need `sheet:export`, not the right to edit: a reader's menu has only these two items.
- Or click the table, open **File** and choose **Export table “Orders” as Excel (.xlsx)** or **as CSV**. When the sheet has one table you do
  not have to click it first; with several, the items are greyed out with *Select a table first*.

![The menu of the table Orders for a reader: Download as CSV and Download as Excel (.xlsx)](/img/platform/sheets/sheets-export-table-reader-light.png)

The file holds every row of the table, with its filters, sort and visible columns, as you see it.

### What the file holds {#what-the-file-holds}

The file holds the tab as **you** see it:

| Tab | What the file holds |
|---|---|
| Data tab | Every row of the view, with its filters, sort, visible columns (in their order) and calculated columns, as of the snapshot on screen. Masked values stay masked and row filters stay applied |
| Sheet tab | The values of the used cells (formula results, not the formulas). An Excel file also keeps [how the tab looks](#formats-in-an-excel-file) |
| Pivot or chart tab | The result table, flat |

The first row holds the column names; in a CSV of a sheet tab these are the column letters A, B, C… An Excel file of a
sheet tab has no such row: every cell stays at its own address, so C3 is C3 in the file, also when you export a
selection. The file is named *Workbook - Tab.csv* or *Workbook - Tab.xlsx*.

A table that fills its whole sheet (**Fill the sheet** in its menu) exports like a data tab. Other connected tables are part of
the [file of their sheet](#connected-tables-in-the-file).

### Connected tables in the file

A [connected table](./connected-tables.md) on a sheet tab stands in the file where it stands on the sheet: a line with its name, its
column names, then its rows. Its filters, sort, visible columns and calculated columns apply. The rows are read as **you**, so masks
and row filters apply as they do on screen. Every other cell keeps its address.

What happens when the table is larger than its place on the sheet depends on the file:

| | Excel | CSV |
|---|---|---|
| The table fits its place | All rows, in place | All rows, in place |
| More rows or columns than its place shows | The first rows in place, and **all** rows and columns on a worksheet of its own, named after the table | See below |
| You export a selection | The selected cells only | The selected cells only |
| You may not read its source | Its name only | Its name only |

In Excel, the line with the name says where the rest is: *Orders: first 8 of 48,210 rows. All rows are on the sheet "Orders".* A name
that Excel does not take for a worksheet is changed: at most 31 characters, `_` for characters such as `/` and `:`, and `(2)` after a
name that is already there.

A CSV file has only one grid:

- **All rows run on below the table's place** when it is the only table with more rows than its place shows, and no filled cell,
  pivot or other table stands below it in its columns. Cells beside it stay on their rows.
- **Otherwise the file has the first rows,** as many as its place shows. The Downloads box says so: *The file has the first 8 rows of
  "Orders". For all rows, export the sheet as Excel or download the table by itself.*
- **Columns that do not fit the table's place** are in the file when nothing stands to the right of it. Otherwise the message names
  how many columns the file has.

![The Downloads box after a CSV of a sheet with three tables. Missing: the rows of Payroll, no access to its source. Missing: only the first 8 rows of Orders. Note: Customers has the latest data](/img/platform/sheets/sheets-export-tables-notes-light.png)

*Missing* marks rows that are not in the file; *Note* marks data that is only newer than on your screen. With more than three notes, press
**Show … more notes**. The Downloads box also tells you about:

- **A table that is not in the file:** *The rows of "Orders" are not in this file: you do not have access to its source.* The file has
  the table's name, which anyone who opens the workbook sees, but no column names, no rows and no number of rows.
- **A table with other data than on your screen:** *"Orders" has the latest data in this file: its data of when you opened the sheet, or
  of the last refresh, can no longer be read.* This happens when the table's columns changed in the meantime.

Tables and formulas are read at the same snapshot, so `=SUM(Orders[total])` is the sum of the rows in the file. Two things make it
differ: the formula also counts rows that the table's own filter hides, and rows that the row limit cut from the file.

The table's own colours, fonts and conditional formatting are not in the file. Its number formats are.

### Formats in an Excel file

An Excel file of a sheet tab, or of a selection on one, looks like the tab:

| In the file | Not in the file |
|---|---|
| Number, date and time formats | Formulas: a cell holds its result |
| Font, size, bold, italic, underline, strikethrough, text colour, fill and borders | Text set to *clip*: Excel has no such setting, so long text runs over the next empty cell |
| Alignment and wrapped text | Merged areas that the edge of a selection or the row limit cuts through, and those past 200,000 merged cells in all |
| Merged cells, column widths, row heights, hidden rows and columns | Sizes past Excel's own limits: a column stops at 1,790 pixels, a row at 546 |
| Frozen rows and columns | [Conditional formatting rules](#rules-in-an-excel-file) that would give other colours in the file |
| [Conditional formatting rules](./collaboration-api.md#conditional-formatting), with their order and *stop*; alternating colours as plain fills | Alternating colours over more than 200,000 cells in all |

A CSV file holds values only. Data, pivot and chart tabs export as a plain table in both kinds of file.

### Rules in an Excel file

The Excel file of a sheet tab holds its conditional formatting rules, so the colours follow when somebody changes a number in
Excel. Some rules are left out:

- **Rules you may not see the colours of:** those that read a column masked for you, or a source you may not read.
- **Rules that read what is not in the file:** another sheet, or, when you export a selection or the row limit cuts the file,
  filled cells outside it. A custom formula that reads a cell under a connected table is left out too: on the sheet that cell is
  blank, in the file it holds a value. A colour scale is left out as well when some of its numbers are outside, unless all its ends are fixed
  numbers.
- **Rules the file cannot show the same,** which is rare: a text rule on cells that hold numbers of more than 15 digits, a text
  of more than 255 characters once `*`, `?` and `~` are written the way Excel wants them, or a rule that
  connected tables cut into more than 20 ranges.
- **Rules that only say *not bold*, *not italic*, *not underlined* or *not struck through*.** The file cannot hold these. A rule
  that also sets something else is kept without that part.

The download says how many were left out, without naming columns: *2 conditional formatting rules and ranges of alternating
colours were left out of the file; its colours are not exported.* CSV files and the files of data tabs hold no rules, and count
them all.

Some things look different in Excel:

- **Stop on a colour scale** does not exist there. The scale is kept, but later rules also apply to its cells.
- **Some rules appear as formulas**, such as `=AND(ISNUMBER(A1),A1>100)` or `=LEN(A1)=0`. On its own, Excel counts text as more
  than any number, a blank cell as 0 and a cell with only spaces as empty, and would colour cells that Egret leaves alone. When
  you import the file again, Egret reads them back as the rules they were.
- **One rule on several separate ranges can be several rules**, one for each range.
- **Errors are text in the file, and a formula that shows nothing is a blank cell.** Your number, text and empty cell rules allow
  for that. A custom formula does not: `=A1<100` colours a cell that looks blank, and `=ISTEXT(A1)` one with an error. Write
  `=AND(ISNUMBER(A1),A1<100)` to avoid it.
- **A *does not contain* rule** leaves cells that show nothing without a colour when there are also blank cells, numbers or errors
  in its range.

Rules stay off the cells of a connected table, as on the sheet.

Alternating colours do not move with new or sorted rows in Excel, and come back from an import as plain fills.

### Progress and cancel

The export runs on the server. A **Downloads** box at the bottom right of the screen shows each export with the rows
written so far (*Exporting Revenue 2026 - Orders.xlsx… 120,000 rows*) and a **Cancel** button. It stays while you switch
tabs. When the file is ready the browser downloads it and the line says *Downloaded …*; close it with **×**.

![The Downloads box at the bottom right: Exporting Revenue 2026 - Orders.xlsx… 120,000 rows, with Cancel](/img/platform/sheets/sheets-export-progress-light.png)

- **The download is one-time.** The file is deleted once it has been downloaded, and after one hour if it never was.
  Reloading the page does not bring an export back. To get the file again, export again. A used or expired file says
  *This download has expired or was already used. Export again.*
- **Row limit.** An export writes at most the workspace's `export_max_rows` rows (1,000,000 by default; Excel files also
  stop at Excel's own 1,048,575 rows). On a sheet tab the rows of the sheet count first, then those of its connected tables. Past it the file is cut and the line says *Only the first 1,000,000 rows were
  exported (workspace limit).* See [Settings and limits](./settings.md#limits).
- You can run **two** exports at a time: *You already have 2 downloads in progress. Wait for one to finish.*
- An export that runs longer than 10 minutes stops: *The export took more than 10 minutes. Add a filter or export fewer
  columns.* The tables of a sheet are read one after another; when several are very large, export each by itself.
- Without `sheet:export` the server refuses the export with `403 export_forbidden` (*You can open this workbook but not
  download its data. Ask a workspace admin for export rights.*).

## Import

1. Open **File → Import file…** and pick an `.xlsx`, `.csv` or `.tsv` file, or drop the file anywhere on the workbook's
   grid.
2. The file is uploaded and a preview opens (see below).
3. Check each column's type, set the tab name and press **Import**.

The file becomes a **new sheet tab** at the end of the tab strip, and Egret opens it. Ctrl+Z removes it again in one
step. Nothing is added if you press **Cancel**; the upload is deleted.

A file whose name ends in anything other than `.xlsx`, `.csv` or `.tsv` (in any case) is refused before it is uploaded,
even when the browser reports it as CSV, with *Save the file as .xlsx or .csv and try again.* A name with no extension
is judged by the type the browser reports. A file over the workspace's `import_max_mb` (100 MB by default) is refused
too, with *This file is … MB; the limit is … MB.* Egret then reads the uploaded file's content to tell its format: files
saved as `.xls`, `.xlsb` or `.ods` under another name, and password-protected Excel files, get the same *Save the file
as .xlsx or .csv and try again.*

The same message appears for an Excel file that is damaged or built in an unusual way: a part inside it is listed twice
or is encrypted, it has more than 10,000 parts, it names no workbook or more than one, or one part is far too large once
unpacked (over 128 MB of shared text or 16 MB of styles). Try opening the file in Excel, LibreOffice or Google Sheets,
saving a new copy and importing that.

A file dropped where it cannot be imported (you can only view the workbook, or an import dialog is already open) is
ignored; the browser does not open it. When the workbook already has the most tabs allowed, the file is not uploaded
and Egret shows the same reason as the greyed-out **Import file…** item (*This workbook already has the most tabs
allowed (…).*).

**Import file…** is greyed out while an import dialog is open (*Finish the import that is open first*) and when the
workbook already has the most tabs allowed.

### The preview

![The import preview for Customers.xlsx: Worksheet, Date order, Decimal separator, First row is column names; a type select per column, with 1 cell does not fit under First order and that cell in red; 1,284 rows · 7,704 filled cells; the tab name Customers; Cancel and Import](/img/platform/sheets/sheets-import-preview-light.png)

| Control | What it does |
|---|---|
| **Worksheet** (Excel) | Which worksheet to import. Hidden worksheets are listed with *(hidden)* |
| **Encoding**, **Delimiter** (CSV) | How the text is read. Egret detects both; change them when the preview looks wrong (for example *Windows-1258 (Vietnamese)*) |
| **Date order** | How dates such as *03/04/2026* are read: *Day/Month/Year*, *Month/Day/Year* or *Year/Month/Day* |
| **Decimal separator** | *Point (1,234.5)* or *Comma (1.234,5)* |
| **First row is column names** | On: the first row names the columns. Off: it is imported as data, and the columns are named A, B, C… |
| **Keep formatting** (Excel) | On: fonts, colours, number formats, merged cells, column widths and conditional formatting come along, and the text beside it counts them. Off: values only |
| Type, per column | *Text*, *Number*, *Percent*, *Date*, *Date and time* or *True/false*. The type Egret detected is listed first |
| **Tab name** | The new tab's name, checked by the same [rules](./sheet-tabs.md#tab-names) as any tab |

The table shows the first rows of the file, with the number of rows and filled cells below it. Changing the worksheet,
the encoding or the delimiter reads the preview again but keeps a tab name you typed and the types you chose for
columns that still have the same place and name.

If you close the dialog while **Import** is running, the tab is still added once the file is stored.

**Cells that don't fit.** A cell that does not match its column's type is shown in red, and the column says how many
(*1 cell does not fit*). Such cells import **as text**, so nothing is lost. When you change a column's type, the column
says *Cells that do not fit import as text*. A value with a leading zero, such as a phone number or a tax code
(*0912345678*), makes the column *Text* so the zero is kept.

Below the table, notes say what else Egret changed, for example that formulas were imported as their last calculated
values, that some formats were left out, or that text longer than 32,767 characters was cut. A value that starts with
`=` is imported as text, never as a formula.

**Notices after the import.** When the server leaves out more than the preview said, a card at the bottom right says so once the tab is added.
It stays until you close it with **×**.

![The card Imported Sales.xlsx. More changed than the preview said: 1 conditional formatting rule was left out: custom formulas.](/img/platform/sheets/sheets-import-late-light.png)

If the sheet would take the workbook over its filled-cell limit (`max_cells`, 200,000 by default), the preview says so
in red (*This sheet has … filled cells; a workbook holds 200,000. Import fewer rows or columns.*) and **Import** is
greyed out. An upload is kept for an hour; after that **Import** says *This upload has expired. Upload the file again.*

On a phone the dialog takes almost the whole screen and the preview table scrolls sideways:

![The import preview at 390 px wide: the options stack, the preview table scrolls sideways, Import and Cancel at the bottom](/img/platform/sheets/sheets-import-preview-390.png)

### What an Excel import keeps

An Excel file brings its look with it:

| Kept | Changed or left out |
|---|---|
| Number, date and time formats of up to 100 characters | Excel's own short date, which follows each reader's region, becomes *yyyy-mm-dd* |
| Bold, italic, underline, strikethrough, sizes from 6 to 72, text colour and fill | The file's own default font and size become Egret's. So does a font Egret does not have; it has Inter, Arial, Calibri, Courier New, Georgia, Roboto Mono, Times New Roman and Verdana |
| Borders: thin, medium, thick, dashed, dotted and double | Other border styles become the closest of these. A gradient fill is left out |
| Left, centre and right; top, middle and bottom; wrapped text | Rotated text, indents, shrink to fit and other alignments |
| Merged cells: 10,000 areas and 200,000 merged cells per sheet | Merged areas past that; their cells keep their values |
| Column widths, row heights, hidden rows and columns, frozen rows and columns | Formats of empty cells outside the used part of the sheet |
| [Conditional formatting](./collaboration-api.md#conditional-formatting) with number, text, empty and custom formula rules and colour scales, in its order and with *stop* | Data bars, icon sets, top or bottom values, duplicate values, date rules, above or below average |
| Up to 100 rules on a sheet, 10 of them with a custom formula | Rules past that, on more than 20 ranges or with more than 255 characters; formulas that read another sheet or use a function Egret does not have |
| | *Stop* on a colour scale, charts and pictures |

The preview counts what is changed or left out, for example *2 cells lost all or part of their format.* or
*3 conditional formatting rules were left out: custom formulas, data bars.* Charts and pictures are left out without a
note. If the formats in the file cannot be read, the values are still imported, with *The formats in this file could not
be read; only the values are imported.*

In a file with formats, each cell also keeps its own kind. A title above a column of numbers makes the preview call the
column *Text*, but the numbers are imported as numbers. Give the column another type yourself and that type counts for
every cell. A plain file, and every CSV file, gets a bold first row that stays in view.

If you leave out columns through the API, widths, merged cells, rules and frozen columns follow the columns you keep. A rule
that reads a column you left out is dropped, and so is every custom formula when you change the order of the columns; the answer to
the commit counts them. To import values only, turn off **Keep formatting**, or send `keep_formats: false` with the [commit](../../reference/rest-api/sheets.md).

### Times

Excel stores a time as a part of a day: 09:00 is 0.375. Egret keeps that number and the cell's time format, so the sheet
shows *9:00* and you can calculate with it. This holds for midnight, for durations over 24 hours such as *30:15* (format
`[h]:mm`), and for workbooks from old versions of Excel for Mac that count days from 1904.

- The preview calls a column of times *Number* and shows the number, for example 0.375. The imported cell shows the time.
- Times in a column with dates make it *Date and time*. Choose *Text* to get the time as text, for example *09:00:00*.
- *mm:ss* shows minutes and seconds, and *mm:ss.0* to *mm:ss.000* parts of a second.
- A time with a format of more than 100 characters stays a time and shows as *9:00:00*.

### Limits of an import

| Limit | Value |
|---|---|
| File size | `import_max_mb`, 100 MB by default |
| Filled cells in the workbook | `max_cells`, 200,000 by default |
| Text in one cell | 32,767 characters, as in Excel; longer text is cut, with a note |
| Text in all cells of an Excel sheet | 128 MB |
| One piece of text, or space between two tags, inside an Excel file | 4 MB. No spreadsheet program writes this much; it stops files made to fill the server's memory |
| Files read at the same time | One for each person and two for each server. Another import waits up to 10 seconds, then says *Other files are being imported right now. Try again in a minute.* A place that comes free goes first to a workspace that is reading nothing |
| Reading one file | 120 seconds |

A file over one of the two text limits is refused with *Save the file as .xlsx or .csv and try again.*

## Further reading

- [Sheet tabs](./sheet-tabs.md)
- [Settings and limits](./settings.md)
