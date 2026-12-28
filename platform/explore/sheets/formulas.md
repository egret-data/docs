---
sidebar_position: 2
---

# Formulas and calculated columns

Egret Sheets understands Excel formulas in two places:

- On a **data tab**, as a **calculated column**: one formula such as `=[@Revenue]-[@Cost]` that the query engine works
  out for every row of the source, as the person looking at the workbook. You sort, filter and summarise a calculated
  column like any source column.
- On a **sheet tab**, as **cell formulas** in an A1 grid, for inputs, assumptions and summaries. See
  [Sheet tabs](./sheet-tabs.md).

Both use the same Excel syntax and the same list of functions; see the [Functions reference](./functions.md) for which
function works where.

![The calculated column Fee rate selected on the Orders data tab: its formula =[@fee]/[@amount] in the formula bar, and the hover on a #DIV/0! cell says Division by zero in row 2](/img/platform/sheets/sheets-calc-column-light.png)

## Write a formula

A formula starts with `=` and uses Excel's English syntax: `,` between arguments, `.` as the decimal point, and the
operators `+ - * / ^ & = <> < <= > >= %`, unary minus and parentheses.

### References

| Write | Means | Where |
|---|---|---|
| `[@Revenue]` | The **Revenue** value of the same row. Inside a row formula `[Revenue]` means the same | Data tab |
| `Sales[Revenue]` | The whole **Revenue** column of the data tab **Sales**. Only as an argument of an aggregate or a lookup | Data and sheet tab |
| `A1`, `$A$1`, `A1:C9`, `A:A`, `1:1` | A cell, an absolute cell, a range, a whole column, a whole row | Sheet tab |
| `Inputs!B2`, `'Q1 plan'!B2` | A cell on another sheet tab | Sheet tab |

Quote a tab name that has spaces or symbols: `'Sales 2026'[Revenue]`. Inside `[ ]`, put a `'` before a `[`, `]`, `#` or
`'` in a column name (the Excel rule). A tab name can't start or end with `'`, so a quoted name is never ambiguous.

On a sheet tab, a reference to another sheet tab must spell the tab name exactly, including case: with a tab called
*Data*, `=data!A1` gives `#REF!` (*This formula refers to a sheet that does not exist*). Excel would accept it.

A cell reference on a data tab is an error: *Cell references work on sheet tabs only; use [@Column] here*.

### Values

Egret follows Excel's rules on both kinds of tab:

- A blank (a source `NULL`, an empty cell) is `0` in arithmetic, `""` when joined with `&` and FALSE in logic.
- Text that looks like a number is converted in arithmetic: `"3"+1` is `4`, `"a"+1` is `#VALUE!`.
- `ROUND` rounds half away from zero.
- Text positions start at 1. `FIND` is case-sensitive; `SEARCH` is not and understands the wildcards `*`, `?` and `~`.
- Criteria such as `">10"`, `"<>x"`, `"=a*"` or `"east"` work as in Excel and ignore case. `"="` matches blank cells and
  `"<>"` non-blank cells.
- Errors pass through a formula as in Excel. `IFERROR` and `IFNA` catch them, and `IF` raises an error only from the
  branch it takes. `ISNUMBER`, `ISTEXT` and `ISBLANK` give FALSE for an error, and `COUNTA` counts error cells.
- A result too large for a number gives `#NUM!`.

### Size limits

A formula may be up to **8,192 characters**, nest up to **64** levels and hold up to **2,000** parts (functions,
references and values). A larger one is refused with *This formula is too large or too deeply nested*.

On a data tab, all the calculated columns of one tab together must also fit in one query. When they do not, the
columns that do not fit are marked broken with the same message, and the others keep working.

On a sheet tab, a formula may cover at most **4,194,304 cells** in its ranges (counted by the size of each range, filled
or not): *This formula covers more than 4,194,304 cells; use smaller ranges*. Ranges built by a formula, such as
`A1:INDIRECT("B5")`, are refused: *Ranges built by a formula are not supported; use a fixed range such as A1:B10*. Both give
`#VALUE!`. A formula the calculation engine cannot read safely, for example `=Sheet1!INDIRECT("A1")`, gives `#ERROR!`
with *This formula could not be read*.

## Add a calculated column

You need a workbook you can change.

1. Open the column menu of the column the new one should follow and choose **Add calculated column**. (In the
   **Columns** pane, opened with **Data → Columns…**, **Add calculated column** adds it at the end.)
2. In **Add calculated column**, type a **Name** and the **Formula**, for example `=[@Revenue]-[@Cost]`.
3. Press **Add column** (or Enter).

The name must be new in the tab, ignoring case, among both source and calculated columns: *A column named “…” already
exists.* A tab holds at most **50** calculated columns: *A tab can have at most 50 calculated columns.*

The server checks the workspace limit `max_calc_columns` (50 by default, see [Settings and limits](./settings.md)) when
the workbook is saved. A save with more calculated columns on one tab is refused with `400`, `details.field` =
`tabs[i].calculated`: *at most 50 calculated columns per tab (got 51)*. The dialog always counts to 50, so with a lower
limit the refusal comes from the save.

When an admin lowers `max_calc_columns` below what a tab already has, the workbook keeps working: a save that keeps the
tab's calculated columns (same number and formulas, so renames pass) or removes some is accepted. Adding a column or
changing a formula on that tab is refused until it is under the limit. A tab over the limit when it is read shows the
extra columns as errors: *This tab has more calculated columns than the workspace allows*.

The server checks each calculated column when the workbook is saved, and refuses a bad one with `400 invalid_input`,
`details.field` = `tabs[i].calculated[j].id`, `.name` or `.formula`:

| Rule | Message |
|---|---|
| The id is `c_` plus 1 to 30 lowercase letters, digits or `_` | *a calculated column id must match c_[a-z0-9_]{1,30}* |
| The id is unique in the tab | *duplicate calculated column id `c_net`* |
| The name is not blank | *a calculated column needs a name* |
| The name, trimmed and ignoring case, is not used by another calculated column or a source column | *another column is already named `Net`* |
| The formula starts with `=` | *a formula starts with `=`* |
| The formula is at most 8,192 characters | *a formula is at most 8192 characters* |

The new column is computed on the engine over all rows, as each viewer, so a viewer with a row filter sees results over
their own rows only.

### Edit, rename, delete, move and format

| Do | How |
|---|---|
| Edit the formula | Choose **Edit formula** in the column menu, or select the column header or any of its cells: the formula appears in the formula bar above the grid. Change it and press Enter; Esc puts back the saved formula |
| Rename | **Rename…** in the column menu. Formulas that use the old name are rewritten when the workbook saves: `[@Old]` in the same tab and `Tab[Old]` in other tabs. Renaming a data tab rewrites `Tab[…]` the same way |
| Delete | **Delete column** in the column menu, then **Delete** in *Delete column “…”?*. Formulas that used it show an error. Undo brings it back |
| Move | Drag the header, or **Move left** / **Move right** in the **Columns** pane |
| Format | **Format** in the column menu, as for a source column |

![The column menu of the calculated column Fee rate, with Rename…, Edit formula, Format, Add calculated column and Delete column](/img/platform/sheets/sheets-calc-column-menu-light.png)

When nothing or a source column is selected, the formula bar says *Select a calculated column to see and edit its
formula.* If you can only read the workbook, it shows the formula without letting you change it.

### Sort, filter and summarise

A calculated column sorts, filters and summarises on the engine like a source column. The **Filter…** dialog of a calculated column has one more operator, **is an error**, which keeps
the rows where the formula gave an error. In a sort on a calculated column, values come first (in the order you chose),
then errors, then blanks, in both directions.

## Rules on data tabs

A calculated column is one SQL expression with one type, so a few things differ from a spreadsheet cell:

- **One type per column.** Results of different types are refused, for example *Both results of IF must be numbers, or
  both text*. Mixed numbers (whole and decimal) are fine.
- **`IF` with two arguments** gives a blank, not FALSE, when the condition is false and the other result is not a true
  or false value.
- **Circular references.** A column that refers to itself through other columns is marked broken and its cells show
  `#REF!` with *This formula refers to itself through Net → Margin → Net*.
- **Whole columns** (`Sales[Revenue]`) go only inside `SUM`, `AVERAGE`, `MIN`, `MAX`, `COUNT`, `COUNTA`, a conditional
  aggregate (`SUMIFS` and the like) or a lookup. All ranges of one function must come from the same tab.
- **Lookups** look in **another** data tab on the **same database**, and find exact matches only, first to last:
  - `XLOOKUP` with `match_mode` 0 and `search_mode` 1 (the defaults); other modes are refused.
  - `INDEX` only as `INDEX(Tab[column], MATCH(value, Tab[key], 0))`; `MATCH` only inside that form.
  - `VLOOKUP` only as `VLOOKUP(value, Tab[key], 1, FALSE)` (or `0` for FALSE). A data-tab range is one column, so it
    returns the matching key itself; use `XLOOKUP` to return another column. Approximate match (`TRUE` or no fourth
    argument) is refused with *On data tabs VLOOKUP finds exact matches only: end it with FALSE (or 0)*, and a column
    number other than 1 with *On data tabs VLOOKUP looks in one column, so the column number must be 1; use XLOOKUP to
    return another column*.
  - Lookups across databases are refused: *Lookups work between data tabs on the same database*.
  - When a key appears more than once, the first row wins. No match gives `#N/A`.
  - A lookup reads the other tab's **source** columns. Calculated columns of another tab cannot be looked up yet: they
    show `#REF!` like an unknown column.
  - A lookup tab you cannot read (no access to its table, or the tab cannot be opened) gives `#REF!` in the cells that
    use it.
- **`TODAY()` and `NOW()`** are the time the tab was opened, to the minute, in **UTC**. They do not move while you scroll;
  **Refresh** or reopening the tab moves them on. When the tab is read without an open session (for example over the API
  without `session`), they are the start of the current 10-minute window instead, so they can be up to **10 minutes**
  behind.
- **Trino only.** Calculated columns are compiled for Trino. On a data tab over another engine (StarRocks), every
  calculated column shows `#VALUE!` with *Calculated columns need a Trino connection*; the source columns read as usual.
- **`TEXT`** accepts the codes `0`, `#,##0`, decimals such as `0.00`, a trailing `%`, the date and time parts `yyyy`,
  `yy`, `m`, `mm`, `mmm`, `mmmm`, `d`, `dd`, `ddd`, `dddd`, `h`, `hh`, `s`, `ss`, `AM/PM`, and the separators `- / : . ,`
  and space. Any other code gives *This format code works on sheet tabs only*.
- **Criteria read from a cell.** `COUNTIF(Sales[Name], [@Crit])` and the other conditional aggregates can take the
  criterion from a column of the row. An equality criterion (a plain value) works on any number of rows. A criterion
  with an operator or a wildcard (`">5"`, `"a*"`) read this way works only when the source tab has at most **50,000**
  rows; above that the cell shows `#VALUE!` with *This criterion reads operators or wildcards from a cell, which only
  works on tabs of up to 50,000 rows; use a fixed criterion or filter the tab first*.
- Some functions work on sheet tabs only for now; the [Functions reference](./functions.md) marks them.

### Known differences from Excel

On a data tab, these formulas give a different result than Excel. They are checked against the query engine on every
build, and the list shrinks as they are fixed:

| Formula | Excel | Data tab | Why |
|---|---|---|---|
| `IF(cond, value)` with a false condition | FALSE | Blank | A column has one type, so the missing branch is a blank of the column's type |
| `IFERROR(x, 0)`, `IFNA(x, "none")` where `x` is blank | `0` (or empty text) | Blank | A blank passes through unchanged |
| `COUNT("3", 1)` | 2 | 1 | A text literal that looks like a number is not counted |
| `COUNT(1/0, 1)` | 1 | 2 | An error argument is counted instead of skipped |
| `SUM([@Note], 1)`, also `AVERAGE`, `MIN`, `MAX`, where `Note` is text | Ignores the text | `#VALUE!` | Text from a column is not skipped |
| `TEXT([@Note], "0")` where `Note` is text | The text | `#VALUE!` | `TEXT` takes numbers and dates only |
| `YEAR`, `MONTH`, `DAY` of a date plus a number, a date written as text, or a serial number | The year, month or day | `#VALUE!` | They take a date column only |
| `IFERROR`, `IFNA` or `SWITCH` with a number on one side and text on the other | Either value | Refused | A column has one type |
| An inline array such as `{1,2,3}` | Supported | Refused | Not supported on data tabs; use a lookup against another tab |

On sheet tabs, these formulas behave as in Excel.

## The formula editor

The same editor is used in the formula bar of a data tab, in **Add calculated column** and in a sheet-tab cell.

- **Autocomplete.** Typing a function name after `=`, an operator, `(` or `,` lists up to 8 matching functions with
  their syntax and summary. Tab, or a click, inserts the name and `(`. Enter accepts only after you move through the list
  with the arrow keys.
- **Argument help.** Inside a function, a tooltip shows its syntax with the current argument in bold and what that
  argument is for.
- **Checking as you type.** About a quarter of a second after you stop typing, Egret checks the formula and underlines
  the wrong part in red, with the reason under the editor.
- **Coloured references.** Each reference in the text gets its own colour; the same reference keeps its colour.
- **F4** cycles a cell reference at the cursor through `A1 → $A$1 → A$1 → $A1`. **F2** switches between moving the
  cursor and pointing at cells with the arrow keys.

If the server cannot give formula help, the editor says *Formula help is not available yet. You can still save a
formula; it is checked when the workbook saves.*

![Add calculated column with =SU typed in Formula: autocomplete lists SUM, SUMIF and SUMIFS with their category, and SUM(value1, [value2], …) Adds numbers beside them](/img/platform/sheets/sheets-calc-dialog-autocomplete-light.png)

![Add calculated column with =ROUND([@amount]/2, typed: the argument help shows ROUND(value, digits) with digits in bold and The digits](/img/platform/sheets/sheets-formula-editor-signature-light.png)

<!-- TODO(F2): clicking a header to insert [@Col] / Tab[Col] and the matching coloured borders on the grid exist in the editor but are not wired to the grid yet; document them when they are. -->

## Errors

A formula that cannot give a value shows an Excel error. On a data tab, hover an error cell to read why, followed by the
row: *Division by zero: Cost is 0 in row 1,204*.

| Error | Common reasons and what the hover says |
|---|---|
| `#DIV/0!` | *Division by zero: … is 0* |
| `#N/A` | *No match found* (a lookup, or `IFS`/`SWITCH` with no match) |
| `#VALUE!` | *… is not a number*, *A value is not a valid date*, *A value has the wrong type*, a formula too large, a mixed result type, a refused lookup form or format code |
| `#REF!` | *There is no column named …*, *There is no tab named …*, *This formula refers to itself through …*, *A column this formula uses was deleted* |
| `#NAME?` | *Egret does not support … yet* (a function that is not in the list), *This formula is not valid* |
| `#NUM!` | *A number is out of range*; *A date in this formula is out of range* (a sheet-tab formula whose date falls outside the dates Egret can calculate, such as `=DATE(2020,99999999,1)` or `=EDATE(1,99999999)`; the rest of the sheet calculates as usual) |
| `#CIRC!` | A circular reference between sheet-tab cells |
| `#ERROR!` | *This formula could not be read* (a sheet-tab formula the calculation engine cannot read safely) |

A calculated column whose formula cannot be compiled is **broken**: it stays in the tab and every cell shows the error.
A **Broken formulas** list above the formula bar names each broken column with its reason and a **Fix** button that
selects the column and puts the cursor in the formula bar.

When the server refuses a save because of one calculated column (see the rules in
[Add a calculated column](#add-a-calculated-column)), that column is listed too, with *Not saved:* and the server's
reason, for example *Not saved: The formula calls a function that does not exist.* The line goes away once you delete the
column or change its name or formula.

![The Broken formulas list: 1 column has a broken formula, the Rounded column with Not saved: The formula calls a function that does not exist, and Fix](/img/platform/sheets/sheets-broken-formulas-light.png)

Egret never shows the query engine's own error text; the reasons above are its own sentences.

## Data tabs in sheet-tab formulas

A sheet-tab cell can aggregate or look up data-tab columns, for example:

```text
=SUMIFS(Sales[Revenue], Sales[Region], B2)
=XLOOKUP(A2, Customers[id], Customers[name], "not found")
```

These functions can take data-tab columns on a sheet tab: `SUM`, `AVERAGE`, `MIN`, `MAX`, `COUNT`, `COUNTA`, `SUMIF`,
`SUMIFS`, `COUNTIF`, `COUNTIFS`, `AVERAGEIF`, `AVERAGEIFS`, `MINIFS`, `MAXIFS`, `XLOOKUP`, `VLOOKUP` and
`INDEX`/`MATCH`. The other arguments can be anything a sheet-tab cell can hold: a value, a cell such as `B2`, or another
formula. The call follows the [rules on data tabs](#rules-on-data-tabs), so lookups find exact matches only.

Such a cell is worked out on the engine **for each viewer**, as that person: their row filters and column masks apply,
so two people who open the same workbook can see different totals in the same cell. The formula uses every row of the
data tab the viewer may read, not the rows the tab's filters show. The answer is **never stored**: it lives only in the
viewer's open workbook. When the workbook opens, each data tab is pinned to its current snapshot where it can be, so
every data-tab formula in that session reads the same data until **Refresh**.

In a workbook with a [refresh point](./index.md#refresh-point), the formula reads the data of that point, the same data
the data tab shows. If the engine no longer keeps that data, the data tab and the formula both read the latest data.

**Calculated columns** of a data tab can be read too, for example `SUM(Orders[Net])`. Two kinds cannot, and behave as an
unknown column: a calculated column that itself reads another data tab, and one whose formula has an error.

**Nested lookups.** An argument may use the answer of another data-tab call, for example
`=XLOOKUP(XLOOKUP(A2, Orders[id], Orders[customer]), Customers[id], Customers[name])`. Each level waits for the one it
uses, up to **4 levels**; deeper calls show `#N/A` with *Too many nested data-tab lookups (more than 4 levels)*. Calls
on the same data tab at the same level run as one query, split into several when there are more than 200.

| Case | Cell | Message |
|---|---|---|
| A data-tab column outside one of the functions above, such as `=Sales[Revenue]` or `=Sales[Revenue]*2` | `#VALUE!` | *Use a data tab column inside SUM, SUMIFS, … or XLOOKUP* |
| A data tab you cannot read | `#REF!` | *You do not have access to …* (the table) |
| A column that is masked for you | `#VALUE!` | *The column … is masked for you* |
| `INDEX` or `MATCH` in another form than the ones above, such as `=INDEX(Sales[Revenue], 3)`. Other formulas keep their values | `#VALUE!` | *On data tabs INDEX works only as INDEX(Tab[column], MATCH(value, Tab[key], 0))* |
| More than **20** data-tab queries in one calculation (one query per data tab and nesting level, more when a level has over 200 calls) | `#VALUE!` | *This sheet reads too many data-tab columns at once; split it into smaller sheets* |
| The value was not read: the 5-second calculation had no time left to start its query (a query that has already started is only given the time that is left) | `#VALUE!` | *The calculation ran out of time before this value could be read; try again* |
| Columns of two data tabs in one function | `#VALUE!` | *Use columns of one data tab inside a single function* |
| Columns of data tabs on two databases in one function | `#VALUE!` | *Data tabs on different databases cannot be used in one formula function* |
| Data-tab calls that wait on each other | `#VALUE!` | *This formula refers to itself* |

A **calculated column** built on a column that is masked for you is not refused: it is computed on the already-masked
values, as on the data tab itself.

The last two errors are not kept: the next calculation (the next edit, or reopening the workbook) asks the engine again.
A query never runs longer than the time left of the calculation (see the 5-second limit in
[Sheet tabs](./sheet-tabs.md#limits)).

Results read from data tabs are reused for at most **60 seconds**; after that the next calculation reads them again, so a
change to your access (a new row filter or mask, or a grant revoked at the engine) shows in sheet-tab cells within about a minute.

If you lose access to a data tab after the workbook opened, the cells that use it give `#REF!` with *There is no tab named …* instead of *You do not have access to …*.

To combine two data tabs, use one function per tab: `=SUM(Orders[amount]) - SUM(Refunds[amount])`.

## Who sees what

- Calculated columns and sheet-tab results, including sheet-tab formulas that read a data tab, are computed for the
  viewer and **never stored**: the workbook keeps only the formula text and what was typed. Each viewer's row filters
  and masks apply.
- A calculated column over a **masked** column gives what the engine gives for masked input (the masked text or a blank),
  never the clear value. Its header shows the masked icon when any column it depends on is masked for you: directly,
  through other calculated columns, or through a lookup into another tab.
- Values **pasted** from a data tab into a sheet tab are stored, and everyone who can open the workbook sees them; see
  [Copy, paste and fill](./sheet-tabs.md#copy-cut-and-paste).

## Further reading

- [Functions reference](./functions.md)
- [Sheet tabs](./sheet-tabs.md)
- [Egret Sheets](./index.md)
