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

![A workbook with one sheet: a connected table of 4,821 orders, a pivot of Total by region and status beside it and a bar chart of Total by region under the pivot, with the menu bar, toolbar, name box and formula bar above the grid](/img/platform/sheets/sheets-workbook-light.png)

A workbook holds one or more **data tabs**. Each data tab shows one source and is **read-only**: you change how the data is
shown (sort, filters, columns), never the data itself. You can add [calculated columns](./formulas.md) to a data tab, and
add **sheet tabs**, free A1 grids for inputs and summaries (see [Sheet tabs](./sheet-tabs.md)).

:::note
In this release data tabs are built for **Trino** databases. On another engine (StarRocks), row counts, selection
summaries, the Ctrl+Arrow jump and deep windows (a jump past the first screen or a sorted view) answer
`400 unsupported_engine`.
:::

## The Sheets list

Open **Explore → Sheets** (`/explore/{workspace}/sheets`; a workbook opens at `/explore/{workspace}/sheets/{id}`). The
entry appears when the workspace has the `sheets` module on (see [Settings and limits](./settings.md)) and you hold
`sheet:read`. The list shows the workbooks you can read, with **Name**, **Owner** and **Updated** columns (**Name** and
**Updated** are sortable) and a **Search workbooks…** box. **Owner** shows the workbook's creator: *You* for your own
workbooks, otherwise the creator's display name the list sends with each workbook (`created_by_name` in the API), or
*—* when the name is not known (for example a deleted account). The page needs no access to the member list for this.

Each row's actions menu has **Open**; with `sheet:write` also **Duplicate** (makes *Copy of …*, owned by you, without the
original's shares) and **Move to "Folder name"**, **Remove from folder** or **Move to new folder…** when you may move that
workbook; and **Move to Trash** when you own the workbook or hold `sheet:manage`. The toolbar holds **Bookmarks**,
**Bulk select**, **Trash** and **New folder** beside **+ Workbook** (see [Folders, bookmarks and bulk select](#folders-bookmarks-and-bulk-select)).

The **Trash** button is shown to holders of `sheet:manage`, and to anyone whose Trash holds a workbook they created
(see [Trash](#trash)). Someone with neither does not see it.

If the module is off the page says *Egret Sheets is not turned on for this workspace.*, and a workbook link says the
same instead of opening.

![The Sheets list with three workbooks, the Name, Owner and Updated columns, the Trash button and + Workbook](/img/platform/sheets/sheets-list-light.png)

## Folders, bookmarks and bulk select {#folders-bookmarks-and-bulk-select}

### Bookmarks

Each row has a star at the start of the **Name** cell. Click it to bookmark the workbook; the star turns solid. Bookmarks
are **personal**: they belong to your account, and nobody else sees them. To list only your bookmarked workbooks, press
**Bookmarks** in the toolbar; with none, the page says *No bookmarked workbooks.* Press the button again to see
everything. Bookmarking needs only `sheet:read`.

### Folders

Folders group workbooks into a flat, one-level list. They are shared: everyone who can see the Sheets list sees the same
sheet folders, which are separate from folders for charts, dashboards or datasets.

Press **New folder** in the toolbar, type a name in the dialog and press **Create** (a toast says *Folder created*).
Folder names are trimmed and must be unique among the workspace's sheet folders, ignoring case. Creating a folder needs
`sheet:write`; renaming or deleting one also needs write access to that folder.

Once the workspace has at least one sheet folder, the list is grouped under collapsible headings — the folders in
alphabetical order, then **Uncategorized** — each with the number of workbooks in it. Click a heading to collapse or
expand it; Egret remembers this in your browser. The summary line counts the workbooks and the folders
(*2 workbooks · 2 folders*). With no folders the list is flat again. The **Trash** view is always flat: it gives no
folder headings and counts no folders.

A workbook moves between folders in any of these ways:

- **Row menu.** Open **…** on the workbook and choose **Move to "Folder name"**. **Remove from folder** puts it back in
  *Uncategorized*. **Move to new folder…** asks for a name, creates the folder and moves the workbook into it in one
  step (toast *Moved*).
- **Drag and drop.** Drag a row onto a folder heading, or onto *Uncategorized*.
- **Bulk select.** Press **Bulk select**, tick workbooks, then press **Move n to folder…** and pick a folder,
  **Uncategorized** or **New folder…**.

Moving a workbook needs `sheet:write` on the workbook and either owning it or holding `sheet:manage` on it, plus write
access to the target folder. A person without that right is offered no move commands on the row and cannot drag it; the
row menu keeps **Open** (and **Duplicate** with `sheet:write`). A creator who is **Blocked** on the folder or was demoted
to **Viewer** cannot move the workbook, and nobody can move a workbook into a folder that is **Blocked** for them. A row they may not trash or move gets no checkbox in bulk select. A refused move shows the reason as a
toast, in the same words the other Explore lists use, and the workbook stays where it was. Moving changes no document,
history version or edit lease.

A folder heading's **⋯** menu has:

| Item | What it does | Needs |
|---|---|---|
| **Share…** | Gives users or groups access to the folder and the workbooks in it; an Editor share also lets them write | `sheet:manage` |
| **Rename** | Renames the folder | `sheet:write` on the folder |
| **Delete** | Deletes the folder; its workbooks move to *Uncategorized* | `sheet:write` on the folder |

**Delete** asks first (*Delete folder?*); the dialog names the folder and says what happens to what is in it ("The 2
workbooks in it move to Uncategorized; none is deleted.", or "It is empty."). Deleting a folder never deletes its
workbooks. A folder share reaches the workbooks inside it while they are in it, and moving a workbook out takes that
share away again. Deleting a folder removes the shares that were on it, so they no longer apply to the workbooks that
move back to *Uncategorized*; it never lifts a Block. Renaming or deleting a folder needs `sheet:write` on that folder,
and creating or moving a workbook into a folder needs write access to that folder; a person blocked on the folder gets
`403` (`folder_write_required`). A folder that still has an active **Blocked** grant cannot be deleted: the delete
answers `409` (`folder_has_blocks`), asking you to remove the Blocked grants first. A workbook whose folder was already
deleted before this version also keeps its Block: the upgrade carries each deny on that gone folder to the workbook
before clearing the folder id, and does not carry allow shares. Folders are flat and do not move.

While **Search workbooks…** or the **Bookmarks** filter is active, the matching workbooks stay under their headings and
folders with no match are hidden. A workbook whose folder was deleted by someone else while the list is open shows
under *Uncategorized*.

From a workbook that sits in a folder, **File → New workbook** opens the **New workbook** dialog with that folder, so
the new workbook is created there; **File → Import file…** adds the imported tab to that workbook (already in the same
folder), and **Make a copy** keeps the workbook's folder when you may write there.

![The Sheets list grouped into the folders Finance and Ops, then Uncategorized, with a starred workbook and the Bookmarks, Bulk select, Trash, New folder and + Workbook buttons](/img/platform/sheets/sheets-list-folders-light.png)

### Bulk select

The checklist toolbar button turns on a checkbox column for the workbooks you may move or trash (the header checkbox
selects every visible row). Tick several, then use **Move n to folder…** or **Move n to Trash** next to the search box.
Collapsed folders are not included in **select all**. **Move n to Trash** asks first (*2 workbooks move to the Trash.
You can restore them from there.*).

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
   | **SQL** | A **Database** and a **SQL query**. It must be a read-only statement, checked the same way as in SQL Lab, and it runs as the person viewing the workbook under the engine's policy. Needs `query:run` as well |

3. Edit **Workbook name** if you like. It follows the source until you change it; a SQL source is called *SQL query*.
4. Press **Create**. The workbook opens with one data tab on that source. When the dialog was opened from a workbook that
   sits in a folder (**File → New workbook**), the new workbook is created in that folder.

![The New workbook dialog on the Table source type, with iceberg, sales, orders and the workbook name Revenue 2026 filled in](/img/platform/sheets/sheets-new-workbook-light.png)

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

A SQL statement with `{{param}}` placeholders cannot become a workbook: a data tab has no way to fill the parameters,
so SQL Lab does not offer **Open in Sheets** for it. Replace the placeholders with values first.

If you cannot read the source, the page says *You do not have access to* the object, with a link to
[Access requests](../../workspace-settings/access-requests.md).

![A workbook tab whose source the viewer cannot read: You do not have access to sales.orders, with the Access requests link](/img/platform/sheets/sheets-access-message-light.png)

## Work with a workbook

The workbook screen is laid out like a desktop spreadsheet, top to bottom:

- **Title row**: the workbook name and the save state. The name is plain text: click it to edit it. Enter ends the edit, and
  Esc puts the old name back.
- **Menu bar**: **File**, **Edit**, **View**, **Insert**, **Format**, **Data** and **Help** (see [Menus](#menus)).
- **Toolbar**: one row with the most used menu items: **Undo**, **Redo**, zoom, number formats, font and size, text and cell
  formats, alignment, **Insert chart**, **Insert pivot table** and **Refresh**. What does not fit is under **…** (*More*).
  Hover a button for its name and shortcut; see [The toolbar](./sheet-tabs.md#the-toolbar).
- **Name box and formula bar** (see [Name box and formula bar](#name-box-and-formula-bar)).
- **The grid** of the active tab, with the **side panel** on its right when one is open (see
  [Side panel](#side-panel)).
- **Tabs and status bar** at the bottom: the tab strip on the left, the status bar to its right, and **Data as of** at
  the right end, showing when the data was read (in UTC). See [Data freshness](#data-freshness) for what that time
  means.

The **Undo**, **Redo**, **Columns**, **History** and **Move to Trash** buttons of earlier releases are gone from the top of
the screen: they are now in the **Edit**, **Data** and **File** menus.

### Menus

| Menu | Items |
|---|---|
| **File** | **New workbook**, **Open…** (the Sheets list), **Make a copy**, **Import file…**, **Export tab as Excel (.xlsx)**, **Export tab as CSV**, **Export selection as Excel (.xlsx)**, **Export selection as CSV**, **Export table as Excel (.xlsx)** and **Export table as CSV** (on a sheet with a connected table), **Version history**, **Move to trash** |
| **Edit** | **Undo** (Ctrl+Z), **Redo** (Ctrl+Y), **Cut** (Ctrl+X), **Copy** (Ctrl+C), **Paste** (Ctrl+V), **Delete values** (Delete), **Go to row…** |
| **View** | **Gridlines**, **Zoom ▸** (see [Zoom](./sheet-tabs.md#zoom)), **Pivot or chart editor**, **Data connections panel** |
| **Insert** | **Connected table…**, **Pivot table**, **Chart**, **Sheet** |
| **Format** | **Number ▸**, **Text ▸** (bold, italic, underline, strikethrough, font, font size), **Alignment ▸** (horizontal, vertical, wrapping), **Merge cells ▸**, **Borders ▸**, **Text colour ▸**, **Fill colour ▸**, **Paint format**, **Clear formatting** (Ctrl+\\); see [Format cells](./sheet-tabs.md#format-cells) |
| **Data** | **Refresh**, **Refresh settings…** (see [Refresh point](#refresh-point)), **Columns…**, **Extract to cells…**, **Update extract…**, **Explode table…**, **Move or resize table…** (see [Tables, pivots and charts on a sheet](./connected-tables.md)) |
| **Help** | **Keyboard shortcuts**, **Egret Sheets docs** |

An item that cannot run is greyed out, and hovering it says why: for example *Select a cell on a sheet tab to format it*
for **Format** items on a data tab, *Open a data tab to use this* for **Refresh** on a sheet tab, or *You can view this
workbook but not edit it* for every editing item in a **View only** workbook. Some items to note:

- **Import file…** and the **Export** items are described in [Import and export](./import-export.md). The **Export**
  items are left out of the menu for anyone without `sheet:export`.
- **Paste** in the menu is greyed out because a browser menu cannot read the clipboard; press **Ctrl+V** (⌘+V).
- **Format**, **Cut** and **Delete values** work on [sheet tabs](./sheet-tabs.md). A data tab's display formats are set in
  its [column menu](#sort-and-filter).
- **Gridlines** turns the grid lines of sheet tabs on or off. The choice is kept in your browser, for every workbook.
- **Data → Refresh** opens the data tab again, as reopening the workbook does (see [Data freshness](#data-freshness)).
- **Move to trash** is greyed out unless you own the workbook or hold `sheet:manage` (see [Trash](#trash)).

The menu bar is one Tab stop: ← and → move between the menus, ↓ or Enter opens one, and Esc closes it and gives focus
back to the menu name. Alt+Shift and a letter (⌃⌥ on macOS) opens a menu from the grid, and Esc then goes back to the same
cell. The toolbar is one Tab stop too: ← and → move between its buttons, Home and End go to the first and last. F6 moves from
one part of the screen to the next.

### Name box and formula bar

The **name box** left of the formula bar shows the active cell (`B5`) or the selected range (`A1:D20`). Type an address in
it and press Enter to jump there:

| You type | Goes to |
|---|---|
| `B5` | That cell of the active tab |
| `A1:D20` | Selects that range of the active tab |
| `Sheet2!C3`, `'Sheet 2'!C3` | That cell of another tab (quote a name with spaces; `''` is a quote inside the name) |
| `Orders` | The tab of that name (case does not matter) |

An address outside the grid, an unknown tab or a formula is refused with a short message under the box (for example *This
sheet has 702 columns.*); Esc puts the current address back and returns to the grid. The **▾** next to the box (*Go to
tab*) lists every tab.

There is **one formula bar** for the whole workbook. What it shows depends on the tab:

- On a **sheet tab**, the active cell's input, which you edit as in the cell (see [Sheet tabs](./sheet-tabs.md)).
- On a **data tab**, the formula of the selected [calculated column](./formulas.md#edit-rename-delete-move-and-format);
  any other column shows *Select a calculated column to see and edit its formula.*
- On a cell of a **pivot**, *Pivot table (read-only)*; in a **connected table**, *Table cells are read-only.*

### Side panel

**Version history**, **Columns** and the **pivot** and **chart** editors open in one panel on the right of the grid, so
the grid stays in view. Only one panel is open at a time: opening another replaces it. Drag its left edge to change its
width; **×** (*Close panel*) or Esc closes it and puts focus back where it was.

Selecting a pivot opens its editor in the panel, and leaving it closes it. A chart's editor opens with a double-click or Enter. Closing an
editor keeps the pivot or chart as it is; **View → Pivot or chart editor** opens it again. Without `sheet:write` there is no editor.
See [Pivot tables](./pivots.md) and [Charts](./charts.md).

Below 769 px wide (768 px and narrower) the panel is a **bottom sheet** instead: it spans the full width, sits on the
bottom edge and takes at most 45% of the screen height. It cannot be resized there. The result stays in view above it,
and the page keeps room at its end, so you can scroll the tabs and status bar clear of the sheet.

Boolean columns show a check box that cannot be ticked; a copy gives `TRUE` or `FALSE`. A solid line marks the edge of the
frozen columns.

### Masked columns

When the column's values are masked for you by a policy, the header shows an eye-with-a-slash icon. Hover it to read
*Values in this column are masked by a policy*. The mask itself is applied by the engine, so the grid, the selection
summary and a copy all carry the masked values.

The icon appears only when the server **knows** the column is masked. Over the API this is the `masked` field of each
column in the tab's `columns` list, a `boolean | null`:

| `masked` | Meaning | Header |
|---|---|---|
| `true` | Every engine profile serving the table masks the column for you | Icon with the tooltip |
| `false` | No engine profile transforms the column | No icon |
| `null` | Egret cannot tell | No icon |

The flag is computed only for a tab whose database connection is **delegated** (the engine runs your queries as you) and
belongs to your workspace. On any other connection the engine runs as your email or a service account, so Egret cannot
say what it masks for you and `masked` is `null`. A **dataset** over a physical table gets a real flag like a table tab.

`null` is also what you get for a **SQL**, virtual (SQL) **dataset** or **saved query** source, for a table with no catalog, when you have no
engine username, when the catalog is not registered, when the lookup fails, and when the profiles disagree or the policy
cannot be decided. A missing icon therefore does **not** mean the column is unmasked.

### Scroll and jump

Scroll as in any spreadsheet. The grid fetches rows from the engine as you go, at most `window_max_rows` rows per request
(500 by default). The first time you jump far into a large table, or sort it, Egret builds a position index for that
view. While it builds, a **Preparing rows…** bar sits above the grid. It fills with the progress the server reports
(*Preparing rows… 40%*) and moves without a figure until the first report arrives. The figure is coarse: it advances
in steps as parts of the build finish, not evenly over time, and there is no time estimate. The rows appear when the
build is done.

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

![The column menu open on the numeric order_id column](/img/platform/sheets/sheets-column-menu-light.png)

The **Format** choices are **General**, **Number (1,234)**, **Number (1,234.56)**, **Percent (12.3%)**, **US dollar
($1,234.56)**, **Date (2026-12-22)**, **Date (22/12/2026)**, **Date (Dec 22, 2026)** and **Plain text**. Number formats are
offered for numeric columns, date formats for date and timestamp columns.

### Columns

**Data → Columns…** (or **View → Data connections panel**) opens the **Columns** pane in the side panel, listing every column, hidden ones included. For each column you can set the **Label**, change
the **Format**, hide or show it, **Freeze up to here**, **Move left** or **Move right**, and add a filter. You can
also drag a header to reorder columns, drag a header edge to change the width, or double-click the edge to fit the column to
its content.

### Tabs

Right-click a tab (or press Shift+F10 or the context-menu key on it) for **Rename** and **Delete**; double-click a tab or
press F2 on it to rename it. In the name field, Enter keeps the new name and Esc cancels. Deleting asks *Delete the tab
“…”?* and warns that *Undo brings it back until you leave the screen*; confirm with **Delete tab**. **Delete** is greyed
out on the last tab. Renaming and deleting need a workbook you can change.

![The tab menu open on the Customers tab, with Rename, Duplicate, Move left, Move right (greyed out on the last tab), Delete, Download as CSV and Download as Excel (.xlsx)](/img/platform/sheets/sheets-tab-menu-light.png)

From the keyboard, ← and → move between tabs (wrapping at the ends), Home and End go to the first and last tab, and Enter
or Space opens the tab.

The menu also has **Duplicate**, **Move left** and **Move right**. The tab strip sits under the grid. **+** (*Add sheet*) at
its left adds a sheet tab or a data tab, up to `max_tabs` (20 by default); **Insert → Sheet** and **Insert → Data table…**
do the same. The **☰** button next to it (*All sheets*) lists every tab, which helps when long names or many tabs do not fit;
the active tab always scrolls into view. See [Sheet tabs](./sheet-tabs.md#manage-tabs).

### Status bar and selection summary

The status bar, at the bottom to the right of the tabs, shows a data tab's row count (*Counting rows…* until it is known) and **Go to row**. Select cells in
one column and it shows **Count**, **Sum**, **Avg**, **Min** and **Max**, computed by the engine on the full selection,
not on the rows already loaded. **Count** is the number of non-empty cells; for a non-numeric column only **Count** is
given and the other four stay empty.

- A selection across several columns shows *Select cells in one column to see a summary*.
- A range of more than 100,000 rows shows *Selection too large to summarise*. Selecting the whole column summarises
  every row of the view.

On a sheet tab the status bar shows **Sum**, **Avg** and **Count** of the selected cells (Sum and Avg once at least
two of them are numbers). **Sum** is exact: `0.1 + 0.2` is `0.3`, and a total of up to 30 integer digits is shown in full,
not rounded. Past 30 integer digits Sum and Avg switch to a short exponent form with six significant digits, cut
rather than rounded, and no decimals: a 47-digit total starting `1234567` shows as `1.23456e+46`. **Avg** is rounded
to two decimal places. On a pivot or chart tab the status bar shows only **Data as of** of the
data tab it reads.

![D2:D7 selected on a sheet tab with 0.1, 0.2, 1234.5678, 0.07, 19.99 and 5; the status bar shows Sum 1,259.9278, Avg 209.99 and Count 6](/img/platform/sheets/sheets-status-sheet-sum-light.png)

![Ten cells selected in the amount column; the status bar shows 1,000,000 rows, Go to row and the Count, Sum, Avg, Min and Max of the selection](/img/platform/sheets/sheets-status-summary-light.png)

### Copy

Select cells and press Ctrl+C (⌘+C) to copy them, then paste into Excel or Google Sheets. The clipboard gets both
tab-separated text and an HTML table, so a paste into a spreadsheet keeps the cells apart. Cells copy as they are
displayed, with the column's format; masked columns copy their masked values. Rows that are not loaded yet are fetched
first, so copying a long range can take a moment; meanwhile the line under the toolbar says *Copying…*.

A copy has two caps:

- At most **100,000 cells**. A larger selection is refused before anything is read: *This selection has … cells. Copy
  takes up to 100,000: select fewer cells.* The grid uses this fixed cap; it does not read the workspace limit
  `copy_max_cells` yet ([KI-464](../../known-issues.md#egret-sheets)).
- At most **10 MB** of text. A selection within the cell cap whose text is larger is refused after it is read: *This
  selection is … MB as text. Copy takes up to 10 MB: select fewer cells or columns.*

If the row count is not known yet, the line says *Row count is still loading. Try copying again in a moment.*

## Autosave and versions

Changes save on their own about 1.5 seconds after you stop; sort and filter changes save at once. The title shows
**Saved**, **Unsaved changes**, **Saving…** or **Not saved: reconnecting** (Egret keeps retrying). **Saved** counts the
document and the cell text of every sheet tab of the workbook, including tabs that are not open: text still waiting in
another tab keeps it from saying **Saved** (and text waiting while offline shows **Not saved: reconnecting**). Leaving the
page with unsaved changes asks first.

If the server refuses the save with `413` because the workbook document is over 1 MiB, the title says *This workbook is too large
to save. Remove some content, then try again; your edits stay on this page until it saves.* Egret does **not** retry, because sending the same
document again cannot succeed; your next edit tries to save again. Leaving the page still asks first.

Every save is a new **version**. Saves within 60 seconds are merged into one version: by the same person, or by anyone while
[Edit together](./edit-together.md) is on. A workbook keeps its last 200 versions.

**File → Version history** opens the **Version history** pane in the [side panel](#side-panel), beside the grid rather
than over it, so the grid stays in view while you browse. **×** (*Close panel*) closes it. Each entry shows the names of
everyone who wrote in it (*Lan*, *Lan and Minh*, or *Lan, Minh and 2 others* with every name in the tooltip and for screen
readers), the time and a label such as *Restored from v12*. In the API, a version list entry keeps `author` as the first
author's id and adds `authors`, everyone who wrote in it with an `id` and a `display_name`: *Unnamed user* for a live member
with no usable name, *Deleted user* when they are gone or outside the workspace, never an email or a part of one.
**Preview** shows that version; **Restore** writes it back as a **new** version, so nothing is overwritten.

By default one person edits a workbook at a time; see [Work together in a workbook](./working-together.md). When a workspace
admin turns on [Edit together](./edit-together.md), up to 20 people edit it together.

Each save sends the workbook's `ETag` back as `If-Match`. If someone else, such as an API client, saved the workbook since you opened it, the
server answers `409` and the title says *This workbook changed
elsewhere. Your edit is kept as an unsaved copy.* Press **Reload** to load their version. Your edit is listed in **Version history**
as **Unsaved copy**, with **Preview unsaved copy** and **Restore unsaved copy**. The unsaved copy lives in your browser
tab only; it is gone when you leave the page.

If a save lands while a sheet tab is being read, Egret reads it again on its own. When that keeps happening, the tab says
*The workbook changed while it was being read, so this part could not be shown.* Press **Try again**.

![Under the workbook name after a conflict: This workbook changed elsewhere. Your edit is kept as an unsaved copy., with Reload](/img/platform/sheets/sheets-conflict-light.png)

![The Version history panel with three versions; the current one cannot be restored](/img/platform/sheets/sheets-history-light.png)

If you hold `sheet:read` but not `sheet:write`, or cannot change this workbook, it opens as **View only**: *you can read
this workbook but not change it.*

## Trash

**Move to Trash** (in the list) or **File → Move to trash** (in the workbook) hides a workbook from the list. A trashed workbook is read-only: saving it,
duplicating it or restoring one of its versions answers `404`.

Moving to the Trash, restoring and deleting permanently are allowed for the workbook's **owner** (its creator) or anyone
with `sheet:manage`. The owner needs no other permission: a creator who now holds only `sheet:read` can still trash,
restore and delete their own workbooks. In the list, **Move to Trash** is shown only to the owner and `sheet:manage` holders; in the
workbook, **File → Move to trash** is greyed out for anyone else. The server refuses anyone else with `403`.

The **Trash** button on the list is shown to holders of `sheet:manage`, and to the creator of a workbook that is in the
Trash. A person with `sheet:write` alone, who has trashed nothing, does not see it, because it would lead to an empty
page. The Trash lists the trashed workbooks you created and those you hold `sheet:manage` on. The server filters this
list, so the page shows every row it returns, each with its actions. `sheet:manage` is checked
per workbook, so a workspace-wide grant shows every trashed workbook, while a grant on a folder or a single workbook
shows only those. **Restore** and **Delete permanently** (*This cannot be undone.*) are on each
row listed. Only a workbook already in the Trash can be deleted permanently.

A trashed workbook cannot be shared or tagged (the server answers 404), and its tag list answers 404 to anyone
without `sheet:manage`. Existing shares can still be removed. See
[Shared objects](../../workspace-settings/shared-objects.md#trashed-objects).

## Data freshness

When a tab opens, Egret reads the current Iceberg snapshot of each table behind it and **pins** the tab to those
snapshots, so every window, count and summary of the session reads the same data, even while the table is written to.
The **Data as of** chip shows when the tab was opened (in UTC).

A tab that cannot be pinned opens **live**: each read sees the table as it is at that moment. That is the case for SQL
sources, views, tables on StarRocks or without a catalog, and when neither the engine's service account nor you may read
the table's `$history` (see [Permissions](#permissions)). The chip still shows the time the tab was opened; it does not tell a live tab from a pinned
one ([KI-469](../../known-issues.md#egret-sheets)).

To read newer data, press **Data → Refresh** (or **Refresh** on the toolbar) on a data tab: it opens the tab again, which
pins it to the current snapshots, as reopening the workbook does. The API also has `POST …/tabs/{tab}/refresh`, which
re-pins the tab; the screen does not call it in this release ([KI-461](../../known-issues.md#egret-sheets)).

### Refresh point

By default a workbook reads the latest data each time a tab opens (refresh mode `on_open`). In the modes `manual` and
`scheduled` it has a **refresh point** instead: one snapshot per table, shared by everyone who opens the workbook.

To choose the mode:

1. Open **Data → Refresh settings…**.
2. Pick when the data tabs get new data:

   | Option | Mode in the API | What it does |
   |---|---|---|
   | **Every time a tab opens** (default) | `on_open` | Each tab reads the latest data when it opens. There is no refresh point |
   | **Manually** | `manual` | Everyone sees the data of the refresh point until an editor presses **Refresh now** |
   | **On a schedule** | `scheduled` | The point moves at the times you set, reading as the workbook's owner. **Refresh now** works too |

3. For **On a schedule**, set **Repeat** (**Hourly**, **Daily** or **Weekly**), the **Day**, **Hour** and **Minute** it
   needs, and the **Time zone**. Turn **Run this schedule** off to pause it and keep its times.
4. Press **Save**. **Manually** and **On a schedule** take the first refresh point at once. Tabs that are already open
   follow the new setting the next time they open.

![The Refresh settings dialog with On a schedule selected, a daily schedule at 08:00 Asia/Bangkok, the times of the data, the next run and the last run, and the buttons Refresh now, Close and Save](/img/platform/sheets/sheets-refresh-settings-light.png)

**Refresh now** is in the dialog once **Manually** or **On a schedule** is saved. It moves the point to the current data
for everyone, then opens the data tab on screen again (or the tab that the pivot or chart on screen reads: a data tab,
or the sheet tab behind a chart on a range). Other tabs show the new data when you next open them; so do the formulas of
an open sheet tab. If one data tab cannot be read, the run fails, the point stays where it was, and the dialog names the
tab and the reason. While another refresh of the workbook is running, it says *A refresh is already running.*

Who can do what:

- Changing the mode and **Refresh now** need edit access to the workbook. Viewers can open the dialog, but it is read-only.
- Only the workbook's owner can set, change or remove a schedule. A workspace admin can
  [pause a schedule or block new ones](./settings.md#schedules).
- Schedules run when `automation.enabled` is true (the default); daily and weekly schedules run once per local day
  across clock changes and hourly schedules run every real hour; see [Scheduled refreshes](./refresh.md).

The API has the same settings: `GET` and `PUT /api/v1/ws/{ws}/sheets/{id}/refresh`, and `POST …/refresh/run` for
**Refresh now**.

With a refresh point:

- Data tabs, [sheet-tab formulas](./formulas.md#data-tabs-in-sheet-tab-formulas) that read them, pivots and charts on
  them, and [sheet chart cards](../dashboards/cards.md#sheet-chart-cards) on dashboards all read the data of the point.
- **Data as of** on a data tab shows the time of the point, and **Data → Refresh** opens the tab at the same point again.
  The API's `POST …/tabs/{tab}/refresh` reads the latest data for the caller only and leaves the point where it is.
- Each viewer still reads as themselves: the point fixes which data is read, never who may read it.
- A source that cannot be pinned is read live, and a table the point does not hold yet is read at its latest snapshot.

Iceberg tables keep old snapshots for a limited time. When the engine no longer keeps the point's snapshot of a table,
the data tab and everything that reads it use the **latest** data. A line above the grid says so when you open the data
tab, or a sheet tab whose formulas read it: *Data from 08:15, 19 Dec is no longer kept. Showing the latest data.*
(`point_expired` in the API). On a data tab, **Data as of** then shows the time the tab was opened instead of the time
of the point. A calculated column that looks up values in such a table reads the latest data of that table only. When
the engine fails for another reason, the read is an error: it never shows other data in its place.

The latest data is also used when columns of the table were renamed or removed after the point: *The columns of
sales.orders may have changed since 08:15, 19 Dec. Showing the latest data.* An open tab opens again by itself then. New
columns, or another order of them, change nothing.

![A data tab with the line Data from 08:15, 19 Dec is no longer kept. Showing the latest data. and Dismiss above the grid, and Data as of 2026-12-24 02:10 UTC in the status bar](/img/platform/sheets/sheets-open-notice-light.png)

The same place shows the other notes the server sends when a tab opens:

| Notice | Code in the API | Meaning |
|---|---|---|
| *Part of this data is newer than the last refresh.* | `point_partial` | The refresh point does not hold this table yet, so its latest snapshot is read |
| *Live data: this source cannot be held at a point in time.* | `live_source` | The source cannot be pinned, so it is read live |
| *2 settings refer to columns that are no longer in sales.orders.* | `stale_refs` | A sort, filter or other setting names a column the source no longer has; it is skipped |

**Dismiss** hides the notices until the tab is opened again.

An API client that reads or exports a data tab without a `session` reads the refresh point too.

Only a pinned tab gets a **session**: the open answers a signed `session` token (and `pinned: true`) that every read
of the tab sends back. A live tab (a SQL source, a view, or a table that could not be pinned) gets `session: null` and
`pinned: false`; it has nothing to expire and each read sees the current data.

A pinned tab's session is valid for **8 hours**. After that a read answers `410 session_expired`. The grid opens the tab
again once on its own and retries, so you normally do not notice; an API client must open the tab again
(`POST …/tabs/{tab}/open`) and use the new `session`.

## Sharing and row-level access

### Share a workbook

1. Open the workbook and press **Share** at the top right.
2. Choose **User** or **Group**, type the email or the group name, and choose a role.
3. Optionally set **Access expires** to a date. Leave it blank for no expiry.
4. Press **Add**. A toast says *Access granted*, and the person or group joins the list.

![The Share dialog of the Revenue workbook: the row for adding a user or group, and the list with finance-analysts as Viewer and carla@example.com as Editor](/img/platform/sheets/sheets-share-dialog-light.png)

| Role | Effect on this workbook |
|---|---|
| **Viewer** | Read it. A member who already has `sheet:read`, as in every default role, gains nothing |
| **Editor** | Also save changes to it, but only through the API. On screen, a member without `sheet:write` in the workspace (a workspace viewer) still gets the workbook read-only ([KI-471](../../known-issues.md#egret-sheets)). An Editor cannot share it: that needs `sheet:manage` |
| **Blocked (No access)** | No access, even if a workspace role or another share would allow it |

Share with members of the workspace. A share does not let anyone else in: a person outside the workspace who opens the
workbook sees *Forbidden*. To let a member edit on screen, give them a workspace role with `sheet:write`, such as
`ws_editor`; that role covers every workbook they can open, not just this one.

**People & groups with access** lists the workbook's own shares; the bin on a row removes one. Pick another role on a row to
replace the role; the expiry stays. To change the expiry, add the person or group again with the same role and the new
date. If the workbook is in a folder, **Inherited from folder**
lists the folder's shares, which cannot be changed here.

**Share** is shown only to people with `sheet:manage` in the workspace (workspace admins by default). Creating the
workbook is not enough. Names are suggested as you type if you also hold the platform permission `policy:read`; without it,
type the full email or group name.

Every share is also listed under [Shared objects](../../workspace-settings/shared-objects.md). To share from a script, use
`PUT /api/ws/{workspace}/objects/sheet/{id}/grants` (see the [Sharing API](../../reference/rest-api/shares.md)).

### Each person sees their own data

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
| `sheet:manage` | Share workbooks; see trashed workbooks in the Trash; trash, restore and delete workbooks you do not own. Checked per workbook: a folder or workbook grant covers only those | `ws_admin` |
| `sheet:export` | With read access to a workbook, download its tabs or a selection as CSV or Excel (see [Import and export](./import-export.md)). Without it the export items are hidden and the server answers `403 export_forbidden` | `ws_editor`, `ws_admin` |
| `sheet:comment` | With read access to a workbook, write [comments](./working-together.md#comments) in it. Custom roles do not get it on upgrade | `ws_viewer`, `ws_editor`, `ws_admin` |
| `query:run` | Needed in addition to `sheet:write` to add a **SQL** tab (create, save) and, with `sheet:read`, to open one | `ws_editor`, `ws_admin` |

A **SQL** tab runs arbitrary SQL, so creating a workbook with one, saving a document that adds one, and opening one need
the workspace's `query:run`; without it the server answers `403 forbidden`. An editor without `query:run` can still save
other changes to a workbook whose SQL tabs someone else wrote.

Opening a workbook also needs read access on its source: the dataset (`dataset:read`) or saved query
(`saved_query:read`) object, or the engine's own policy for a table. A SQL source must be a read-only statement and runs
as the viewer under the engine's policy. See
[Permissions](../../reference/permissions.md).

To keep every window of a session on the same data, Egret pins an Iceberg table to its current snapshot when a tab
opens. It reads the snapshot id from the table's `$history` metadata table **as the engine's service account** (the
delegator), then runs every data query as you at that snapshot. On a Trino engine that impersonates with a delegator
account, Egret writes a policy that lets the delegator read only the three snapshot columns of `$history`, even where a
mask, row filter or deny restricts you ([KI-341](../../known-issues.md#resolved)), so you need no grant on `$history`
and the delegator reads no row data. See
[The delegator's snapshot read](../../deploy-operate/engines-and-ranger.md#the-delegators-snapshot-read).

If the service account's read fails, Egret reads the snapshot id as you. If the engine refuses that read too, or the
table has no `$history` (a view or a non-Iceberg table), or the read is rejected as invalid, the tab opens **live**
(unpinned), so later windows can see newer data. Any other failure of that read fails the open with a generic `5xx`.

When the engine refuses a read under its policy, the request answers `403 source_forbidden` with the source in `object` (the message is *you do not have read
access to* that source) and without the engine's own message. The screen says *You do not have access to* the object,
followed by *Access requests lets you ask for it*, with the link.

## Keyboard shortcuts

These keys work on data tabs. **Help → Keyboard shortcuts** (Ctrl+/, ⌘/ on macOS) lists the shortcuts in the workbook. Sheet tabs add editing, formatting, paste and fill keys; see
[Sheet tabs](./sheet-tabs.md#keyboard-shortcuts).

| Keys | Action |
|---|---|
| Arrow keys, Tab, Shift+Tab, Enter, Shift+Enter | Move the active cell |
| Shift+Arrow, Shift+click | Extend the selection |
| Ctrl+↓ / Ctrl+↑ (⌘ on macOS) | Jump to the last or first filled cell of the column |
| Ctrl+G (⌘+G) | **Go to row** |
| Ctrl+C (⌘+C) | Copy the selection |
| Right-click a header, Shift+F10, context-menu key | Open the column menu (of the active cell's column, from the keyboard) |
| Ctrl+Z, Ctrl+Y (⌘ on macOS) | **Undo**, **Redo** |
| Alt+Shift+F, E, V, I, O, D, H (⌃⌥ on macOS) | Open the **File**, **Edit**, **View**, **Insert**, **Format**, **Data** or **Help** menu |
| F6 / Shift+F6 | Next / previous part of the screen |
| Alt+↓ / Alt+↑ (⌥ on macOS) | Next / previous tab |
| ← / → (in the menu bar), ↓ or Enter, Esc | Move between menus, open one, close it |
| Enter (in the name box) | Jump to the typed cell, range or tab; Esc returns to the grid |
| Esc | Close a menu, dialog or the side panel; focus goes back to where it was |
| ← / →, Home / End (on a tab) | Move to the previous or next tab, or the first or last |
| Enter or Space (on a tab) | Open the tab |
| F2 or double-click (on a tab) | Rename the tab |
| Shift+F10, context-menu key or right-click (on a tab) | Open the tab menu |

## Limits and known issues

- Data tabs are built for Trino; on StarRocks the count, summary, edge and deep-window reads answer
  `400 unsupported_engine`.
- An unsorted data tab on Trino has a fixed order: columns whose name ends in `id` or `key` first (at most three), then
  the others from left to right, empty values last. Add a sort to choose your own. The first screen therefore reads the
  whole key column, or the whole table when no column looks like a key, so a very large table opens more slowly.
- Rows that are equal in every column except a `map`, `json` or `array` column can swap places while you scroll. When the
  source is not pinned to a snapshot (a view or a query), the order holds while its data does not change.
- On StarRocks, and on a source with no column that can be sorted, the first 500 rows have no fixed order, so the grid
  reads them in one request. A client of the API should do the same (`offset` 0, `limit` 500). In smaller pages, or with
  `window_max_rows` below 500, a row can appear twice or be missing.
- Data tabs are read-only: no editing or pasting. Formulas go in [calculated columns](./formulas.md) or on
  [sheet tabs](./sheet-tabs.md), which have [their own limits](./sheet-tabs.md#limits).
- Limits per workbook: at most `max_tabs` tabs (20 by default), 500 columns per tab, a 1 MiB workbook document (a larger
  save is refused with `413`, shown as *This workbook is too large to save…*; see
  [Autosave and versions](#autosave-and-versions)).
- **Data → Refresh** opens the current data tab again; nothing on the screen opens every tab again at once, and the screen
  does not call `POST …/tabs/{tab}/refresh` ([KI-461](../../known-issues.md#egret-sheets)).
- The position index (the boundary index behind deep scrolling, sorting and **Go to row**) is held in the memory of the
  API server process. It is not saved: after a restart, or on another API replica, the first deep read of a view builds
  it again. (The design called for a Postgres table; this release keeps it in memory, at most 256 views per process;
  [KI-470](../../known-issues.md#egret-sheets).)
- No **Open in Sheets** on a saved query in the UI yet; see
  [Known issues](../../known-issues.md#egret-sheets).
- After a row-filter or mask change, sorting may take up to **5 minutes** to use the new policy when it breaks ties
  between equal values (Egret caches the key columns it orders by).
- The position index behind deep scrolling and **Go to row** is reused for up to **10 minutes**. On a table that is not
  pinned to a snapshot, it can therefore lag up to 10 minutes behind a refresh of the source.
- When Egret cannot prepare the rows for a view, the grid, the status bar and the Ctrl+Arrow jump say so in plain words
  instead of an error code. **Applies to** names the tab reads that can answer each one: `window`, `summary`, `edge`
  and `count` are `POST …/tabs/{tab}/window`, `/summary`, `/edge` and `/count`. `count` never builds the position
  index, so it has no `202` and no `window_build_*` errors:

  | Status and code | Applies to | When | What the screen says |
  |---|---|---|---|
  | `202` (no code) | window, summary, edge | The position index is still building; the body is `{"building": true, "progress": 0…1}` with `Retry-After` | The **Preparing rows…** bar |
  | `503 window_build_too_large` | window, summary, edge | The engine ran out of memory building the index | *This view is too large to sort or scroll deeply. Add a filter or pick fewer columns.* |
  | `503 window_build_unavailable` | window, summary, edge | The index could not be built this time (retryable) | *The rows could not be prepared right now. Try again in a moment.*, with a **Retry** button |
  | `503 sheets_not_enabled` | every Sheets route | The workspace has the module off | *Egret Sheets is not turned on for this workspace.* |
  | `400 invalid_input` on `sort[i].column` | window, summary, edge | The sort column's type has no order: `map`, `json`, `array`, `row`, `interval`, the geo types (`geometry`, `sphericalgeography`), `ipprefix` and the sketch types | *“…” can't be sorted: its type has no order. The sort was undone.* |
  | `400 invalid_input` on `sort` | window, summary, edge | The source has no column rows can be ordered by | *This source has no column that can be sorted, so its rows cannot be paged.* |
  | `400 invalid_input` on `limit` | window | A window asked for more rows than `window_max_rows` | *The rows could not be read: this workspace allows smaller reads than the grid asked for. Retry to read the limit again.*, with a **Retry** button |
  | `400 unsupported_engine` | count, summary, edge, window | A count, summary, edge or deep-window read on a non-Trino engine | The server's message |
  | `410 session_expired` | window, count, summary, edge (pinned tabs only) | The tab's session is older than 8 hours | Nothing: the grid reopens the tab and retries once |
  | `5xx` | every tab read, and open | The engine failed the query for another reason, or the snapshot read at open failed other than by a refusal, a missing `$history` or an invalid input (those open the tab live) | A generic error. The engine's message is not sent to the browser; it is in the API server log |

  The grid reads the workspace `window_max_rows` ([Settings and limits](./settings.md#limits)) before it loads rows and
  asks for windows no larger than that, up to 500, so a limit below 500 works. The last message appears only when the limit
  fell *after* the grid read it, or could not be read, and a second try with smaller windows was refused as well.

## Further reading

- [Formulas and calculated columns](./formulas.md)
- [Functions reference](./functions.md)
- [Sheet tabs](./sheet-tabs.md)
- [Conditional formatting and alternating colours](./conditional-formatting.md)
- [Tables, pivots and charts on a sheet](./connected-tables.md)
- [Import and export](./import-export.md)
- [Settings and limits](./settings.md)
- [Editing and comments API](./collaboration-api.md)
- [Egret Sheets API](../../reference/rest-api/sheets.md)
- [Permissions](../../reference/permissions.md)
