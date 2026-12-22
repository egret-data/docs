---
sidebar_position: 4
---

# Sheet tabs

A **sheet tab** is a free A1 grid inside a workbook, next to its data tabs. Use it for inputs, assumptions and summaries:
type values and text, write formulas, format cells, and pull totals or lookups from data tabs with `SUMIFS` or `XLOOKUP`.

Unlike a data tab, a sheet tab is yours to edit. Egret stores **what you type** (values, text and formula text), the
formats and the row and column sizes. It never stores the **results** of formulas: they are worked out on the server for
each person who opens the workbook, so a formula over a data tab shows each viewer the total over their own rows.

<!-- TODO(screenshot): a sheet tab with inputs, a SUMIFS cell over a data tab and the tab strip with both kinds of tab. Name: sheets-sheet-tab-light.png (F6) -->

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

A tab name is 1 to 31 characters and unique in the workbook, ignoring case. When a name is refused, the field says why:

| Rule | Message |
|---|---|
| Not empty | *Type a name for the tab.* |
| At most 31 characters | *A tab name can be at most 31 characters.* |
| None of `[ ] : * ? / \` | *A tab name can't contain any of these characters:* `[ ] : * ? / \` |
| Does not start with `__` | *A tab name can't start with two underscores (__).* |
| Unique | *Another tab is already called “…”. Choose a different name.* |

If you click away from a refused name, the old name stays and Egret says *“…” was not saved:* with the reason.

<!-- TODO(B6/B8): the server does not check tab names yet (doc::validate only checks keys); the rules above are enforced by the tab strip. Renaming a tab should rewrite formulas that refer to it (spec §4.1); not on the B6 branch. -->

## Enter and edit cells

| To | Do |
|---|---|
| Replace a cell | Select it and start typing |
| Edit a cell's content | Press F2 or Enter, or double-click it |
| Keep the edit and move | Enter / Shift+Enter (down / up), Tab / Shift+Tab (right / left). After a run of Tab, Enter returns to the column where the run started |
| Cancel the edit | Esc |
| Clear the selection | Delete (contents only; formats stay) |
| Start over in a cell | Backspace opens it empty |

A formula starts with `=`; see [Formulas and calculated columns](./formulas.md) for the syntax, the editor and the
errors. While you type a formula, the arrow keys point at cells; F2 switches between pointing and moving the cursor, and
F4 cycles `A1 → $A$1 → A$1 → $A1`.

To enter text that would otherwise be read as a formula or a number, start it with `'`: `'=not a formula` shows
`=not a formula` as text.

The cell shows what you typed at once and the result when the server answers. Numbers, dates and times are aligned right,
text left and errors centred in red; hover an error to read why.

<!-- TODO(F3): Ctrl+Enter (same input into every selected cell, op set_all) and Alt+Enter (new line in a cell) are in the
spec and the edit reducer but the cell editor does not send them; set_all also answers 501 until B8. -->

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

<!-- TODO(F3/F6): a Format menu (Automatic, Number, Percent, Currency, Date, Time, Scientific, Custom format… up to 255
characters, Bold/Italic/Underline, Align left/center/right) exists in chrome/FormatMenu.tsx but is not mounted in the
workbook toolbar. Document it once it is reachable. -->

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

<!-- TODO(B8): insert_rows/delete_rows/insert_cols/delete_cols answer 501 until B8; the menu items exist in the UI. -->
<!-- TODO(F3): rows cannot be resized from the UI; frozen rows draw a divider but do not stay pinned while scrolling. -->

## Copy, cut and paste

Select cells, then:

| Keys | What happens |
|---|---|
| Ctrl+C | Copies the cells. A dashed border marks them; it stays so you can paste again, until Esc or you type in a cell |
| Ctrl+X | Cuts them. The next paste moves the cells there, and formulas that pointed at them follow |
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
is written to the audit log as `sheet.paste`.

<!-- TODO(B9): the admin switch sheets.paste_from_data (allow | block) is planned in B9 and not built. When blocked, the UI
already says "Your admin has turned off pasting values from data tabs into sheet tabs. Use SUMIFS or XLOOKUP to show
data-tab values instead." Document the switch on settings.md once B9 lands. Verify the sheet.paste audit event then too. -->

A copy or a paste takes at most **100,000 cells**: *This selection has … cells. Copy takes up to 100,000: select fewer
cells.* / *This paste would fill … cells. Paste up to 100,000 cells at a time.*

## Fill

| Do | What happens |
|---|---|
| Drag the fill handle (the square at the corner of the selection) | Copies the selection into the cells you drag over, shifting references |
| Hold Ctrl while you release | Continues a series instead: numbers, dates, *Mon…Sun*, *Jan…Dec*, *Item1, Item2…*, *Q1…Q4* |
| Double-click the fill handle | Fills down as far as the block of data in the column to the left (or right) goes |
| Ctrl+D / Ctrl+R | Copies the top row down / the left column right across the selection. With one cell selected, copies the cell above / to the left |

<!-- TODO(B8): copy, move and fill ops (and the series rules, spec S2-9) answer 501 on the B6 branch; the UI sends them.
Check the series list and the double-click rule against B8. -->

## Undo, saving and conflicts

Ctrl+Z undoes and Ctrl+Y (or Ctrl+Shift+Z) redoes, up to 100 steps. A paste or a fill is one step. An undo is saved like
any edit, as a new version in **History**.

Every edit is saved at once. If it cannot be saved, a bar above the grid says why and further edits wait until you deal
with it:

| Status and code | When | What the bar says |
|---|---|---|
| `413 sheet_too_large` | The change would take the workbook over **200,000** filled cells, or touch more than **100,000** cells at once | *Not saved: this change would make the workbook too large. Remove some content, then try again.* |
| `503 sheet_eval_timeout` | Calculating took longer than **5 seconds** | *The calculation took too long, so the change was not saved. Simplify the formulas, then try again.* |
| `400 invalid_op` | One change in the batch cannot apply, for example a cell outside the sheet or a size over 2,000 px | *Change N could not be applied: …* |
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
| F4 (in a formula) | Cycle `$` in the reference |
| Ctrl+Shift+1 … 6 | Number, time, date, currency, percent, scientific format |
| Ctrl+B / I / U | Bold / italic / underline |
| Ctrl+C / X / V | Copy / cut / paste |
| Ctrl+Shift+V | Paste values only |
| Ctrl+D / Ctrl+R | Fill down / right |
| Ctrl+Z, Ctrl+Y or Ctrl+Shift+Z | Undo, redo |
| Ctrl+PgDn / Ctrl+PgUp, Alt+↓ / Alt+↑ (on a tab) | Next / previous tab |
| ← / →, Home / End (on a tab) | Move to the previous or next tab, or the first or last |
| F2 or double-click (on a tab) | Rename the tab |

On macOS use ⌘ instead of Ctrl. The tab keys work while a tab has keyboard focus.

## Limits

| Limit | Value |
|---|---|
| Size of a sheet tab | 100,000 rows × 702 columns (A–ZZ) |
| Filled cells in one workbook, all sheet tabs together | 200,000 |
| Cells one change may touch | 100,000 |
| Changes sent in one request | 500 (the grid splits a larger batch, still one undo step) |
| Calculation time per change | 5 seconds |
| Cells sent when a tab opens | The first 50,000 by row; the rest are read as you scroll |
| Column width or row height | Up to 2,000 px |
| Copy or paste | 100,000 cells |
| Tabs per workbook | `max_tabs` (20 by default) |

These limits are fixed in this release; only `max_tabs` is a workspace setting.

## Further reading

- [Formulas and calculated columns](./formulas.md)
- [Functions reference](./functions.md)
- [Settings and limits](./settings.md)
