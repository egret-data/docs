---
sidebar_position: 4
---

# Sheet tabs

A **sheet tab** is a free A1 grid inside a workbook, next to its data tabs. Use it for inputs, assumptions and summaries:
type values and text, write formulas, format cells, and pull totals or lookups from data tabs with `SUMIFS` or `XLOOKUP`.

Unlike a data tab, a sheet tab is yours to edit. Egret stores **what you type** (values, text and formula text), the
formats and the row and column sizes. It never stores the **results** of formulas: they are worked out on the server for
each person who opens the workbook, so a formula over a data tab shows each viewer the total over their own rows.

![The sheet tab Plan next to the data tab Orders in the tab strip, with the name box showing A1 and the Format menu of the menu bar open: number formats, decimal places, Custom format…, Bold, Italic, Underline, alignment and Clear formatting](/img/platform/sheets/sheets-sheet-tab-light.png)

## Add a tab

You need a workbook you can change.

1. Press **+** (*Add tab*) at the end of the tab strip.
2. Choose:
   - **New sheet tab**: adds an empty sheet tab named *Sheet1* (or the next free *Sheet* number) and opens it.
   - **New data tab…**: opens **New data tab** (*Choose the data the new tab shows. It stays read-only and follows its
     source.*). Pick the source as in [Create a workbook](./index.md#create-a-workbook), set the **Tab name** and press
     **Add tab**.

A workbook holds at most `max_tabs` tabs of both kinds together (20 by default; see
[Settings and limits](./settings.md)). At the limit, **+** and **Duplicate** are greyed out with *This workbook already
has the most tabs allowed (20).*

A new sheet tab is 1,000 rows by 26 columns (A–Z). It grows as you fill it, up to **100,000 rows** and **702 columns**
(A–ZZ).

## Manage tabs

Right-click a tab (or press Shift+F10 or the context-menu key on it) for:

| Item | What it does |
|---|---|
| **Rename** | Edit the name in place; Enter keeps it, Esc cancels. Double-click or F2 does the same |
| **Duplicate** | Adds a copy right after the tab, named *Name (2)* (then *(3)*, …), and opens it |
| **Move left**, **Move right** | Moves the tab one place. You can also drag a tab to a new place |
| **Delete** | Asks *Delete the tab “…”?* (*The tab leaves this workbook. Undo brings it back until you leave the screen.*); confirm with **Delete tab**. Greyed out on the last tab |

A copy of a sheet tab starts with the same cells, formats and sizes as the original. The two tabs share their stored
content until one of them is edited; from then on each tab keeps its own.

### Tab names

A tab name is 1 to 31 characters and unique in the workbook, ignoring case. Names are compared after spaces at either end
are trimmed and the letters are put in Unicode NFC form, so *Café* typed with a combining accent clashes with *Café* typed
with the accented letter.
When a name is refused, the field says why:

| Rule | Message |
|---|---|
| Not empty | *Type a name for the tab.* |
| At most 31 characters | *A tab name can be at most 31 characters.* |
| None of `[ ] : * ? / \` | *A tab name can't contain any of these characters:* `[ ] : * ? / \` |
| Does not start with `__` | *A tab name can't start with two underscores (__).* |
| Does not start or end with `'` | *A tab name can't start or end with an apostrophe (').* |
| Unique | *Another tab is already called “…”. Choose a different name.* |

The server checks the same rules for sheet-tab names when the workbook is saved: a name that breaks one is refused with
`400 invalid_input`, `details.field` = `tabs[i].name`, and the same message.

If you click away from a refused name, the old name stays and Egret says *“…” was not saved:* with the reason. The line
clears itself after a few seconds.

Renaming a tab rewrites every formula on every sheet tab that refers to it, including data-tab references such as
`Orders[Revenue]`. The new name is written in quotes when it needs them: renaming *Inputs* to *Q1 plan* turns
`=Inputs!A1` into `='Q1 plan'!A1`, and a name that looks like a cell, such as *Q2*, becomes `'Q2'!A1`. Text inside
`"strings"` is never changed. Renaming a calculated column does not rewrite formulas yet (see
[Formulas and calculated columns](./formulas.md#edit-rename-delete-move-and-format)).

## Enter and edit cells

| To | Do |
|---|---|
| Replace a cell | Select it and start typing |
| Edit a cell's content | Press F2 or Enter, or double-click it |
| Keep the edit and move | Enter / Shift+Enter (down / up), Tab / Shift+Tab (right / left). After a run of Tab, Enter returns to the column where the run started |
| Cancel the edit | Esc |
| Put the same input in every selected cell | Type it, then Ctrl+Enter. References shift for each cell as in a fill |
| Start a new line inside a cell | Alt+Enter while editing |
| Clear the selection | Delete (contents only; formats stay) |
| Start over in a cell | Backspace opens it empty |

The **formula bar** above the grid shows the active cell's address and what is stored in it: the formula, not its result.
Click it to edit the cell there, with the same help as in the cell; Enter or Tab keeps the edit and Esc cancels it. If you
can only read the workbook, it shows the input without letting you change it.

A formula starts with `=`; see [Formulas and calculated columns](./formulas.md) for the syntax, the editor and the
errors. While you type a formula, the arrow keys point at cells; F2 switches between pointing and moving the cursor, and
F4 cycles `A1 → $A$1 → A$1 → $A1`.

To enter text that would otherwise be read as a formula or a number, start it with `'`: `'=not a formula` shows
`=not a formula` as text.

The cell shows what you typed at once and the result when the server answers. Numbers, dates and times are aligned right,
text left and errors centred in red; hover an error to read why.

## Format cells

| Keys | Format | Code |
|---|---|---|
| Ctrl+Shift+1 | Number | `#,##0.00` |
| Ctrl+Shift+2 | Time | `h:mm AM/PM` |
| Ctrl+Shift+3 | Date | `d-mmm-yy` |
| Ctrl+Shift+4 | Currency | `$#,##0.00` |
| Ctrl+Shift+5 | Percent | `0%` |
| Ctrl+Shift+6 | Scientific | `0.00E+00` |
| Ctrl+B, Ctrl+I, Ctrl+U | Bold, italic, underline (on or off, following the active cell) | |

On macOS use ⌘ instead of Ctrl. Number formats are Excel format codes, and the displayed text is formatted on the
server, so a cell shows what Excel would show for the same code.

The **Format** menu in the menu bar does the same for the selection, and more. The toolbar has buttons for the most used
items (**Format as currency**, **Format as percent**, the decimal places, **Bold**, **Italic**, **Underline**), and the
**More number formats** and **Align** drop-downs for the rest:

| Item | What it does |
|---|---|
| **Number**, **Currency**, **Percent**, **Plain text**, **Automatic**, **Date**, **Time**, **Scientific** | Sets the number format. **Automatic** removes it; **Plain text** shows the input as typed |
| **Decrease decimal places**, **Increase decimal places** | One fewer or one more decimal place on the current format (from `#,##0` when there is none) |
| **Custom format…** | Opens **Custom number format** for any Excel format code, up to 255 characters (*A format code can have at most 255 characters.*); **Apply** sets it |
| **Bold**, **Italic**, **Underline** | Turns each on or off |
| **Align left**, **Align center**, **Align right** | Aligns the cell text |
| **Clear formatting** | Removes all formats from the selection and keeps the contents |

**Edit → Delete values** (or Delete) removes the contents and keeps the formats. The **Format** items are greyed out on
other tabs and when you can only read the workbook; hover one to see why.

## Rows and columns

Right-click a column header, a row number or a cell (or use a column header's menu button) for the row or column menu.
It acts on every selected row or column when the one you clicked is part of the selection.

| Item | What it does |
|---|---|
| **Insert 1 column left** / **right**, **Insert 1 row above** / **below** | Inserts as many as are selected. Formulas that point past the insert are adjusted |
| **Delete column C**, **Delete rows 2–4**, … | Deletes them. Formulas that pointed at deleted cells show `#REF!` |
| **Hide …** / **Show …** | Hides (width or height 0) or shows them again at their previous size |
| **Freeze up to column C** / **row 5** | Keeps the columns left of and including C, or the rows up to 5, in view |
| **Unfreeze all** | Shown when something is frozen |

Columns are **120 px** wide and rows **21 px** high by default. Drag a column header's edge to change the width (24 to
2,000 px), or double-click it to fit the content.

Inserting or deleting rows and columns rewrites the formulas on **every** sheet tab of the workbook, not only on the one
you changed. A range that loses some of its rows or columns shrinks; a reference whose cells are all deleted, or that
would be pushed past row 100,000 or column ZZ, becomes `#REF!`. Undo puts back the cells, formats, sizes and formulas.
<!-- TODO(F3): rows cannot be resized from the UI; frozen rows draw a divider but do not stay pinned while scrolling. -->

## Copy, cut and paste

Select cells, then:

| Keys | What happens |
|---|---|
| Ctrl+C | Copies the cells. A dashed border marks them; it stays so you can paste again, until Esc or you type in a cell |
| Ctrl+X | Cuts them. The next paste moves the cells there, and formulas on every sheet tab that pointed at them follow. Formulas that pointed at the cells the paste overwrites show `#REF!` |
| Ctrl+V | Pastes. Inside the same workbook, formulas, formats and values come along and references shift as in Excel. A selection that is an exact multiple of the copied block repeats it |
| Ctrl+Shift+V | Pastes values only, without formulas or formats |

**From Excel, Google Sheets and LibreOffice.** Numbers, dates, true/false values, text and number formats are kept.
Formulas from outside Egret arrive as their **values**. A text cell that would be read as something else (it starts with
`=`, `+`, `-`, `@`, `'`, a digit or a currency sign, or it looks like a number, a date, TRUE/FALSE or an error) is stored
with a leading `'`, so it stays text.

**To Excel and Google Sheets.** A copy carries tab-separated text and an HTML table. A text cell that starts with `=`,
`+`, `-` or `@` is marked as text in the HTML, so Excel does not run it as a formula.

**From a data tab.** Pasting cells copied from a data tab stores their values in the sheet tab, where everyone who can open
the workbook sees them, whatever their own data access. The first time, Egret says so: *You pasted values from a data
tab. They are saved in this sheet and everyone who can open the workbook sees them, whatever their data access. Use
SUMIFS or XLOOKUP to show data that follows each viewer’s access.* The notice is shown once per browser. Each such paste
is written to the audit log as `sheet.paste`, with the tab, the data tab and the number of cells, never the values.

![The notice after pasting data-tab values into a sheet tab, with Dismiss](/img/platform/sheets/sheets-paste-notice-light.png)

A workspace admin can block these pastes with the `paste_from_data` setting (see
[Settings and limits](./settings.md#limits)). Then nothing is pasted and the message *Your admin has turned off pasting
values from data tabs into sheet tabs. Use SUMIFS or XLOOKUP to show data-tab values instead.* is shown in a banner at
the bottom of the grid until you click Dismiss (over the API: `403
paste_blocked`, *Your admin does not allow pasting data-tab values into sheet tabs; use SUMIFS or XLOOKUP instead*).
The block relies on the browser saying where the cells came from, so it is a guide rather than a security control: values
can still be typed in or pasted from elsewhere.

![The paste refused: Your admin has turned off pasting values from data tabs into sheet tabs, shown in a banner at the bottom of the grid until you click Dismiss](/img/platform/sheets/sheets-paste-blocked-light.png)

A copy or a paste takes at most **100,000 cells**: *This selection has … cells. Copy takes up to 100,000: select fewer
cells.* / *This paste would fill … cells. Paste up to 100,000 cells at a time.*

## Fill

| Do | What happens |
|---|---|
| Drag the fill handle (the square at the corner of the selection) | Continues the selection into the cells you drag over (see the series rules below). Formulas are copied with their references shifted. Dragging back inside the selection clears the cells you leave |
| Hold Ctrl while you release | Also counts up from a single number (*1* gives *2, 3, …*) instead of repeating it |
| Double-click the fill handle | Fills down as far as the block of data in the column to the left (or right) goes |
| Ctrl+D / Ctrl+R | Copies the top row down / the left column right across the selection. With one cell selected, copies the cell above / to the left |

The fill looks at the typed values and continues them by the first rule that fits; when none fits, it repeats them:

| Values | Fill gives |
|---|---|
| One number | The same number again (with Ctrl: counts up by 1) |
| Two or more numbers | Their trend: *1, 3* gives *5, 7, …*; uneven steps follow the best straight line, as in Excel |
| Dates | The next days, or the same step as between the dates |
| *Q1* … *Q4* | The next quarter, back to *Q1* after *Q4* |
| *Mon* or *Monday*, *Jan* or *January* | The next day or month, wrapping, in the same style and case |
| Text ending in a number, such as *Item1* or *Item09* | *Item2*, *Item10*, keeping the zeros |

Filling up or left continues the values backwards.

## Undo, saving and conflicts

Ctrl+Z undoes and Ctrl+Y (or Ctrl+Shift+Z) redoes, up to 100 steps. A paste or a fill is one step. Cell edits and
workbook changes (adding, renaming, moving or deleting a tab, calculated columns) share one list, so Ctrl+Z undoes them
in the order you made them. An undo is saved like any edit, as a new version in **Version history**.

Every edit is saved at once. If it cannot be saved, a bar above the grid says why and further edits wait until you deal
with it:

| Status and code | When | What the bar says |
|---|---|---|
| `413 sheet_too_large` | The change would take the workbook over its filled-cell limit (`max_cells`, **200,000** by default; `details.kind` = `filled`), or touch more than **100,000** cells at once (`details.kind` = `touched`). `details.limit` and `details.would` give the numbers | *Not saved: this workbook can hold 200,000 filled cells and this change would make 213,400. Remove some content, then try again.* or *Not saved: this change touches 120,000 cells, more than the 100,000 cells one change can touch at once. Change a smaller range.* |
| `503 sheet_eval_timeout` | Calculating took longer than **5 seconds**, or the server was too busy to start: it works out one change per workbook at a time, only a few workbooks at once, and each workspace gets at most half of those evaluation slots, so one busy workspace cannot hold up the others | *The calculation took too long, so the change was not saved. Simplify the formulas, then try again.* |
| `400 invalid_op` | One change in the batch cannot apply, for example a cell outside the sheet, a row past the workspace's `max_sheet_rows`, or a size over 2,000 px | *Change N could not be applied: …* |
| `403 paste_blocked` | A paste from a data tab while the workspace blocks it | *Your admin has turned off pasting values from data tabs into sheet tabs. Use SUMIFS or XLOOKUP to show data-tab values instead.* |
| `409 version_conflict` | Someone else saved the workbook since you opened it | *This sheet was changed by someone else, so your last change was not saved. Reload to see the latest version.* with **Reload**. After the reload, **Unsaved changes** lists what you typed, with **Copy** |
| `410 session_expired` | The tab's session is over 8 hours old | *This sheet's session expired. Reload to keep working.* |

The server's own messages, for API clients, are *This workbook can hold 200,000 filled cells; this change would make
213,400*, *One change can touch 100,000 cells; this one touches …* and *This workbook took too long to calculate*.

## Keyboard shortcuts

| Keys | Action |
|---|---|
| Typing | Replace the active cell |
| F2, Enter, double-click | Edit the active cell |
| Enter / Shift+Enter, Tab / Shift+Tab | Keep the edit and move down / up, right / left |
| Esc | Cancel the edit; clear the copy border |
| Delete | Clear contents |
| Ctrl+Enter | Put the input in every selected cell |
| Alt+Enter (while editing) | New line in the cell |
| F4 (in a formula) | Cycle `$` in the reference |
| Ctrl+Shift+1 … 6 | Number, time, date, currency, percent, scientific format |
| Ctrl+B / I / U | Bold / italic / underline |
| Ctrl+C / X / V | Copy / cut / paste |
| Ctrl+Shift+V | Paste values only |
| Ctrl+D / Ctrl+R | Fill down / right |
| Ctrl+Z, Ctrl+Y or Ctrl+Shift+Z | Undo, redo |
| Ctrl+PgDn / Ctrl+PgUp, Alt+↓ / Alt+↑ | Next / previous tab, from the grid or the tab strip |
| ← / →, Home / End (on a tab) | Move to the previous or next tab, or the first or last |
| F2 or double-click (on a tab) | Rename the tab |

On macOS use ⌘ instead of Ctrl. The keys to switch tabs work from a grid (a data tab or a sheet tab) and from the tab
strip, and the new tab's grid takes the focus; while you edit a cell or a formula they stay with the editor. Some
browsers, Chrome among them, keep Ctrl+PgDn / Ctrl+PgUp for their own tabs; use Alt+↓ / Alt+↑ there.

## Limits

| Limit | Value |
|---|---|
| Size of a sheet tab | `max_sheet_rows` rows (100,000 by default) × 702 columns (A–ZZ) |
| Filled cells in one workbook, all sheet tabs together | `max_cells` (200,000 by default) |
| Cells one change may touch | 100,000 |
| Changes sent in one request | 500 (the grid splits a larger batch, still one undo step) |
| Calculation time per change | 5 seconds |
| Cells sent when a tab opens | The first 50,000 by row; the rest are read as you scroll |
| Column width or row height | Up to 2,000 px |
| Copy or paste | 100,000 cells |
| Tabs per workbook | `max_tabs` (20 by default) |

`max_tabs`, `max_cells` and `max_sheet_rows` are workspace settings and can only be lowered; the other limits are fixed in
this release. A tab that already has rows past a lowered `max_sheet_rows` can still be edited, moved, cleared and shrunk,
but no new cell can be added past the limit.

## Further reading

- [Import and export](./import-export.md)
- [Formulas and calculated columns](./formulas.md)
- [Functions reference](./functions.md)
- [Settings and limits](./settings.md)
