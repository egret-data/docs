---
sidebar_position: 1
---

# Egret Sheets

Egret Sheets opens a catalog table, a dataset, a saved query or a SQL statement as a **workbook**: a spreadsheet-style grid
over live data. You scroll through millions of rows, sort and filter on the query engine, see totals for a selection and
copy cells into Excel or Google Sheets. Every read runs as **the person looking at the workbook**, so their own row filters
and column masks apply, not the author's.

Use a workbook when you want to look through rows the way you would in a spreadsheet. To build charts or a page of
figures, use [Charts](../charts/index.md) and [Dashboards](../dashboards/index.md) instead.

<!-- TODO(D1, screenshots from F6): sheets-list-light.png — the Sheets list with a few workbooks. -->
<!-- TODO(D1, screenshots from F6): sheets-workbook-light.png and sheets-workbook-dark.png — a workbook on a 1M-row table with the status bar showing a selection summary. -->

A workbook holds one or more **data tabs**. Each data tab shows one source and is **read-only**: you change how the data is
shown (sort, filters, columns), never the data itself.

:::note
In this release data tabs read **Trino** databases only. Row counts, selection summaries and the Ctrl+Arrow jump answer
`400 unsupported_engine` on any other engine.
:::

## The Sheets list

Open **Explore → Sheets** (`/explore/{workspace}/sheets`; a workbook opens at `/explore/{workspace}/sheets/{id}`). The
entry appears when the workspace has the `sheets` module on (see [Settings and limits](./settings.md)) and you hold
`sheet:read`. The list shows the workbooks you can read, with **Name** and **Updated** columns (both sortable) and a
**Search workbooks…** box.

Each row's actions menu has **Open**; with `sheet:write` also **Duplicate** (makes *Copy of …*, owned by you, without the
original's shares); and **Move to Trash** when you own the workbook or hold `sheet:manage`.

If the module is off the page says *Egret Sheets is not turned on for this workspace.*

## Create a workbook

You need `sheet:write`, and read access to the source.

### From the Sheets list

1. Go to **Explore → Sheets** and press **+ Workbook** (on an empty list: **Create your first workbook**).
2. In **New workbook**, pick the **Source type**:

   | Source type | What you choose |
   |---|---|
   | **Table** | A **Database**, then the **Catalog**, **Schema** and **Table** names |
   | **Dataset** | A dataset of this workspace |
   | **Saved query** | A saved query of this workspace |
   | **SQL** | A **Database** and a **SQL query**. It must be a read-only statement, checked the same way as in SQL Lab, and it runs as the person viewing the workbook under the engine's policy |

3. Edit **Workbook name** if you like. It follows the source until you change it; a SQL source is called *SQL query*.
4. Press **Create**. The workbook opens with one data tab on that source.

<!-- TODO(D1, screenshots from F6): sheets-new-workbook-light.png — the New workbook dialog on the Table source type. -->

### Open in Sheets

The same workbook can be started from where the data lives. Each place shows **Open in Sheets** only when the workspace
has the module on and you hold `sheet:write`. From SQL Lab and a dataset page the workbook is named after the source and
opens at once; from a table page it opens **New workbook** with the source filled in, and you press **Create**.

| Where | Source of the new workbook |
|---|---|
| **SQL Lab**, after a query finishes | The statement that ran, on the connection it ran on (only the selection, if you ran a selection), even if you have edited the editor since. Not offered for a statement with `{{param}}` placeholders |
| A **dataset**'s page | That dataset |
| A **table**, **view** or **materialized view** page under **Data** | That table, prefilled in the **New workbook** dialog. The workbook is created in the first workspace the catalog is assigned to where you have Sheets on and `sheet:write` |

There is no **Open in Sheets** button on a saved query; use **New workbook → Saved query**
([KI-465](../../known-issues.md#egret-sheets)).

If you cannot read the source, the page says *You do not have access to* the object, with a link to
[Access requests](../../workspace-settings/access-requests.md).

## Work with a workbook

The top bar holds the workbook name (edit it in place), the save state, **Undo** and **Redo**, **Columns**, **History** and
**Move to Trash**. Under it is the tab strip, with a **Data as of** chip showing when the data was read (in UTC).

Boolean columns show a check box that cannot be ticked; a copy gives `TRUE` or `FALSE`. A solid line marks the edge of the
frozen columns.

### Scroll and jump

Scroll as in any spreadsheet. The grid fetches rows from the engine as you go, at most `window_max_rows` rows per request
(500 by default). The first time you jump far into a large table, Egret builds a position index for that view; while it
builds, the rows load after a short wait.

- **Go to row** in the status bar (or Ctrl+G / ⌘+G) asks for a row number from 1 to the row count and lands on it.
- **Ctrl+↓ / Ctrl+↑** (⌘ on macOS) jumps to the last or first filled cell in the column, as in a desktop spreadsheet. The
  server finds the edge, so it works past the rows already loaded.

### Sort and filter

Open a column's menu with the menu button in its header, by right-clicking the header, or from the keyboard with
Shift+F10 or the context-menu key (it opens the menu of the active cell's column). When the menu or one of its dialogs
closes, focus goes back to the grid. In a **View only** workbook the menu only says *View only: you can read this
workbook but not change it.*

| Menu item | What it does |
|---|---|
| **Sort A → Z**, **Sort Z → A** | Sorts the whole view on the engine by this column |
| **Clear sort** | Shown when the column is sorted |
| **Filter…** | Adds a filter on this column |
| **Hide column** / **Show column** | Hides or shows the column |
| **Freeze up to this column** | Keeps this column and the ones left of it in view when you scroll sideways |
| **Rename…** | Sets a display label. The source column keeps its name |
| **Format** | Number, percent, currency, date or text display (see below) |

The filter operators are **is**, **is not**, **contains**, **starts with**, **is greater than**, **is less than**,
**is empty** and **is not empty**. Active filters show as chips above the grid; remove one with its **×**. Sort and filter
changes are saved at once and the view reopens with them, so the row count follows them.

<!-- TODO(D1, screenshots from F6): sheets-column-menu-light.png — the column menu open on a numeric column. -->

The **Format** choices are **General**, **Number (1,234)**, **Number (1,234.56)**, **Percent (12.3%)**, **US dollar
($1,234.56)**, **Date (2026-12-22)**, **Date (22/12/2026)**, **Date (Dec 22, 2026)** and **Plain text**. Number formats are
offered for numeric columns, date formats for date and timestamp columns.

### Columns

**Columns** opens a panel listing every column, hidden ones included. For each column you can set the **Label**, change
the **Format**, hide or show it, **Freeze up to here**, **Move left** or **Move right**, and add a filter. You can
also drag a header to reorder columns and drag a header edge to change the width.

### Tabs

Right-click a tab (or press Shift+F10 or the context-menu key on it) for **Rename** and **Delete**; double-click a tab or
press F2 on it to rename it. In the name field, Enter keeps the new name and Esc cancels. Deleting asks *Delete the tab
“…”?* and warns that *Undo brings it back until you leave the screen*; confirm with **Delete tab**. **Delete** is greyed
out on the last tab. Renaming and deleting need a workbook you can change.

From the keyboard, ← and → move between tabs (wrapping at the ends), Home and End go to the first and last tab, and Enter
or Space opens the tab.

The UI in this release does not add tabs: a new workbook has one tab, and more can only be added through the API (up to
`max_tabs`, 20 by default; [KI-463](../../known-issues.md#egret-sheets)).

### Status bar and selection summary

The status bar under the grid shows the row count (*Counting rows…* until it is known) and **Go to row**. Select cells in
one column and it shows **Count**, **Sum**, **Avg**, **Min** and **Max**, computed by the engine on the full selection,
not on the rows already loaded. **Count** is the number of non-empty cells; for a non-numeric column only **Count** is
given and the other four stay empty.

- A selection across several columns shows *Select cells in one column to see a summary*.
- A range of more than 100,000 rows shows *Selection too large to summarise*. Selecting the whole column summarises
  every row of the view.

### Copy

Select cells and press Ctrl+C (⌘+C) to copy them, then paste into Excel or Google Sheets. Masked columns copy their
masked values. The workspace limit `copy_max_cells` (see [Settings and limits](./settings.md)) is meant to cap the cells
in one copy, but the grid does not apply it yet ([KI-464](../../known-issues.md#egret-sheets)).

<!-- TODO(D1, verify against F6): grid copy behaviour. The S1 spec copies TSV + HTML through the grid's clipboard module with the copy_max_cells budget; at feat/r5-sheets-f4-workbook beb3a6e78 and feat/r5-sheets-f5-status 1a881c8c0 the grid still uses the built-in copy and nothing reads copy_max_cells. Re-check this section (and KI-464) when F6 lands. -->

## Autosave and versions

Changes save on their own about 1.5 seconds after you stop; sort and filter changes save at once. The title shows
**Saved**, **Unsaved changes**, **Saving…** or **Not saved: reconnecting** (Egret keeps retrying). Leaving the page
with unsaved changes asks first.

Every save is a new **version**. Saves by the same person within 60 seconds are merged into one version, and a workbook
keeps its last 200 versions.

**History** opens the version list: each entry shows the author, the time and a label such as *Restored from v12*.
**Preview** shows that version; **Restore** writes it back as a **new** version, so nothing is overwritten.

Each save sends the workbook's `ETag` back as `If-Match`. If someone else saved the workbook since you opened it, the
server answers `409` and the title says *This workbook changed
elsewhere. Your edit is kept as an unsaved copy.* Press **Reload** to load their version. Your edit is listed in **History**
as **Unsaved copy**, with **Preview unsaved copy** and **Restore unsaved copy**. The unsaved copy lives in your browser
tab only; it is gone when you leave the page.

<!-- TODO(D1, screenshots from F6): sheets-history-light.png — the History panel with a restored version. -->

If you hold `sheet:read` but cannot change the workbook, it opens as **View only**: *you can read this workbook but not
change it.*

## Trash

**Move to Trash** (in the workbook or the list) hides a workbook from the list. A trashed workbook is read-only: saving it,
duplicating it or restoring one of its versions answers `404`.

Moving to the Trash, restoring and deleting permanently are allowed for the workbook's **owner** (its creator) or anyone
with `sheet:manage`. The list shows **Move to Trash** only to them; the button in the workbook's top bar is shown to every
`sheet:write` holder, and the server refuses a non-owner without `sheet:manage` with `403`
([KI-460](../../known-issues.md#egret-sheets)).

The **Trash** button on the list is shown to holders of `sheet:write` or `sheet:manage`. With `sheet:manage` the Trash
lists every trashed workbook; without it, only the ones you own. Each row there has **Restore** and **Delete
permanently** (*This cannot be undone.*). Only a workbook already in the Trash can be deleted permanently.

## Sharing and row-level access

The workbook screen has no **Share** button in this release ([KI-462](../../known-issues.md#egret-sheets)). Share a
workbook through the object grant API, `PUT /api/ws/{workspace}/objects/sheet/{id}/grants` (see the
[Sharing API](../../reference/rest-api/shares.md)); granting needs `sheet:manage`. Once shared, the workbook is listed under
[Shared objects](../../workspace-settings/shared-objects.md), where its shares can be changed like any other object's.
Sharing gives access to the **workbook**, never to the data behind it. Each viewer's reads run as themselves:

- Two people with different row filters who open the same workbook each see only their own rows, and their row counts
  and summaries differ accordingly.
- A masked column shows masked values in the grid, the summary and a copy.
- A person who cannot read the source sees *You do not have access to* the object with the **Access requests** link, not an
  empty grid.

## Permissions

| Permission | Lets you | Seeded for |
|---|---|---|
| `sheet:read` | See **Sheets**, list and open workbooks you can read, read their data, read the limits | `ws_viewer`, `ws_editor`, `ws_admin` |
| `sheet:write` | Create, edit and duplicate workbooks; trash, restore and delete the ones you own | `ws_editor`, `ws_admin` |
| `sheet:manage` | Share workbooks; see every trashed workbook; trash, restore and delete workbooks you do not own | `ws_admin` |
| `sheet:export` | Reserved for export, which arrives in a later phase; no route checks it yet | `ws_editor`, `ws_admin` |

Opening a workbook also needs read access on its source: the dataset (`dataset:read`) or saved query
(`saved_query:read`) object, or the engine's own policy for a table. A SQL source must be a read-only statement and runs
as the viewer under the engine's policy. See
[Permissions](../../reference/permissions.md).

## Keyboard shortcuts

| Keys | Action |
|---|---|
| Arrow keys, Tab, Shift+Tab, Enter, Shift+Enter | Move the active cell |
| Shift+Arrow, Shift+click | Extend the selection |
| Ctrl+↓ / Ctrl+↑ (⌘ on macOS) | Jump to the last or first filled cell of the column |
| Ctrl+G (⌘+G) | **Go to row** |
| Ctrl+C (⌘+C) | Copy the selection |
| Right-click a header, Shift+F10, context-menu key | Open the column menu (of the active cell's column, from the keyboard) |
| Esc | Close a menu or dialog; focus goes back to the grid |
| ← / →, Home / End (on a tab) | Move to the previous or next tab, or the first or last |
| Enter or Space (on a tab) | Open the tab |
| F2 or double-click (on a tab) | Rename the tab |
| Shift+F10, context-menu key or right-click (on a tab) | Open the tab menu |

## Limits and known issues

- Data tabs read Trino databases only.
- Data tabs are read-only: no editing, pasting, formulas or calculated columns in this release.
- Limits per workbook: at most `max_tabs` tabs (20 by default), 500 columns per tab, a 1 MiB workbook document (a larger
  save is refused with `413`).
- There is no **Refresh** button yet; reopen the workbook to read fresh data. The API has `POST …/tabs/{tab}/refresh`
  ([KI-461](../../known-issues.md#egret-sheets)).
- No **Share** button, no way to add a tab and no **Open in Sheets** on a saved query in the UI yet; see
  [Known issues](../../known-issues.md#egret-sheets).

## Further reading

- [Settings and limits](./settings.md)
- [Egret Sheets API](../../reference/rest-api/sheets.md)
- [Permissions](../../reference/permissions.md)
