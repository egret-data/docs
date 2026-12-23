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

![A workbook on a 1,000,000-row table: the Orders and Customers tabs, the Data as of chip and the row count in the status bar](/img/platform/sheets/sheets-workbook-light.png)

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
original's shares); and **Move to Trash** when you own the workbook or hold `sheet:manage`.

The **Trash** button is shown to holders of `sheet:manage`, and to anyone whose Trash holds a workbook they created
(see [Trash](#trash)). Someone with neither does not see it.

If the module is off the page says *Egret Sheets is not turned on for this workspace.*, and a workbook link says the
same instead of opening.

![The Sheets list with three workbooks, the Name, Owner and Updated columns, the Trash button and + Workbook](/img/platform/sheets/sheets-list-light.png)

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
4. Press **Create**. The workbook opens with one data tab on that source.

![The New workbook dialog on the Table source type](/img/platform/sheets/sheets-new-workbook-light.png)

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

The top bar holds the workbook name (edit it in place), the save state, **Undo** and **Redo**, **Columns**, **History** and
**Move to Trash** (owner or `sheet:manage` only). Under it is the tab strip, with a **Data as of** chip showing when the data was read (in UTC).
See [Data freshness](#data-freshness) for what that time means.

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

**Columns** opens a panel listing every column, hidden ones included. For each column you can set the **Label**, change
the **Format**, hide or show it, **Freeze up to here**, **Move left** or **Move right**, and add a filter. You can
also drag a header to reorder columns and drag a header edge to change the width.

### Tabs

Right-click a tab (or press Shift+F10 or the context-menu key on it) for **Rename** and **Delete**; double-click a tab or
press F2 on it to rename it. In the name field, Enter keeps the new name and Esc cancels. Deleting asks *Delete the tab
“…”?* and warns that *Undo brings it back until you leave the screen*; confirm with **Delete tab**. **Delete** is greyed
out on the last tab. Renaming and deleting need a workbook you can change.

![The tab menu open on the Customers tab, with Rename and Delete](/img/platform/sheets/sheets-tab-menu-light.png)

From the keyboard, ← and → move between tabs (wrapping at the ends), Home and End go to the first and last tab, and Enter
or Space opens the tab.

The menu also has **Duplicate**, **Move left** and **Move right**, and **+** at the end of the strip adds a sheet tab or a
data tab, up to `max_tabs` (20 by default). See [Sheet tabs](./sheet-tabs.md#manage-tabs).

### Status bar and selection summary

The status bar under the grid shows the row count (*Counting rows…* until it is known) and **Go to row**. Select cells in
one column and it shows **Count**, **Sum**, **Avg**, **Min** and **Max**, computed by the engine on the full selection,
not on the rows already loaded. **Count** is the number of non-empty cells; for a non-numeric column only **Count** is
given and the other four stay empty.

- A selection across several columns shows *Select cells in one column to see a summary*.
- A range of more than 100,000 rows shows *Selection too large to summarise*. Selecting the whole column summarises
  every row of the view.

![Ten cells selected in the order_id column; the status bar shows 1,000,000 rows, Go to row and the Count, Sum, Avg, Min and Max of the selection](/img/platform/sheets/sheets-status-summary-light.png)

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
**Saved**, **Unsaved changes**, **Saving…** or **Not saved: reconnecting** (Egret keeps retrying). Leaving the page
with unsaved changes asks first.

If the server refuses the save with `413` because the workbook document is over 1 MiB, the title says *This workbook is too large
to save. Remove some content, then try again; your edits stay on this page until it saves.* Egret does **not** retry, because sending the same
document again cannot succeed; your next edit tries to save again. Leaving the page still asks first.

Every save is a new **version**. Saves by the same person within 60 seconds are merged into one version, and a workbook
keeps its last 200 versions.

**History** opens the **Version history** panel on the right, beside the grid rather than over it, so the grid stays in
view while you browse. The **×** button (*Close version history*) closes it. Each entry shows the author, the time and a
label such as *Restored from v12*.
**Preview** shows that version; **Restore** writes it back as a **new** version, so nothing is overwritten.

Each save sends the workbook's `ETag` back as `If-Match`. If someone else saved the workbook since you opened it, the
server answers `409` and the title says *This workbook changed
elsewhere. Your edit is kept as an unsaved copy.* Press **Reload** to load their version. Your edit is listed in **History**
as **Unsaved copy**, with **Preview unsaved copy** and **Restore unsaved copy**. The unsaved copy lives in your browser
tab only; it is gone when you leave the page.

![The title bar after a conflict: This workbook changed elsewhere. Your edit is kept as an unsaved copy., with Reload](/img/platform/sheets/sheets-conflict-light.png)

![The Version history panel with three versions; the current one cannot be restored](/img/platform/sheets/sheets-history-light.png)

If you hold `sheet:read` but not `sheet:write`, or cannot change this workbook, it opens as **View only**: *you can read
this workbook but not change it.*

## Trash

**Move to Trash** (in the workbook or the list) hides a workbook from the list. A trashed workbook is read-only: saving it,
duplicating it or restoring one of its versions answers `404`.

Moving to the Trash, restoring and deleting permanently are allowed for the workbook's **owner** (its creator) or anyone
with `sheet:manage`. The owner needs no other permission: a creator who now holds only `sheet:read` can still trash,
restore and delete their own workbooks. **Move to Trash** is shown only to the owner and `sheet:manage` holders, in both
the list and the workbook's top bar. The server refuses anyone else with `403`.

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

To read newer data, reopen the workbook. The API also has `POST …/tabs/{tab}/refresh`, which re-pins the tab to the
current snapshots; there is no **Refresh** button in this release ([KI-461](../../known-issues.md#egret-sheets)).

Only a pinned tab gets a **session**: the open answers a signed `session` token (and `pinned: true`) that every read
of the tab sends back. A live tab (a SQL source, a view, or a table that could not be pinned) gets `session: null` and
`pinned: false`; it has nothing to expire and each read sees the current data.

A pinned tab's session is valid for **8 hours**. After that a read answers `410 session_expired`. The grid opens the tab
again once on its own and retries, so you normally do not notice; an API client must open the tab again
(`POST …/tabs/{tab}/open`) and use the new `session`.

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
| `sheet:manage` | Share workbooks; see trashed workbooks in the Trash; trash, restore and delete workbooks you do not own. Checked per workbook: a folder or workbook grant covers only those | `ws_admin` |
| `sheet:export` | Reserved for export, which arrives in a later phase; no route checks it yet | `ws_editor`, `ws_admin` |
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

These keys work on data tabs. Sheet tabs add editing, formatting, paste and fill keys; see
[Sheet tabs](./sheet-tabs.md#keyboard-shortcuts).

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

- Data tabs are built for Trino; on StarRocks the count, summary, edge and deep-window reads answer
  `400 unsupported_engine`.
- Data tabs are read-only: no editing or pasting. Formulas go in [calculated columns](./formulas.md) or on
  [sheet tabs](./sheet-tabs.md), which have [their own limits](./sheet-tabs.md#limits).
- Limits per workbook: at most `max_tabs` tabs (20 by default), 500 columns per tab, a 1 MiB workbook document (a larger
  save is refused with `413`, shown as *This workbook is too large to save…*; see
  [Autosave and versions](#autosave-and-versions)).
- There is no **Refresh** button yet; reopen the workbook to read fresh data. The API has `POST …/tabs/{tab}/refresh`
  ([KI-461](../../known-issues.md#egret-sheets)).
- The position index (the boundary index behind deep scrolling, sorting and **Go to row**) is held in the memory of the
  API server process. It is not saved: after a restart, or on another API replica, the first deep read of a view builds
  it again. (The design called for a Postgres table; this release keeps it in memory, at most 256 views per process;
  [KI-470](../../known-issues.md#egret-sheets).)
- No **Share** button and no **Open in Sheets** on a saved query in the UI yet; see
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
- [Settings and limits](./settings.md)
- [Egret Sheets API](../../reference/rest-api/sheets.md)
- [Permissions](../../reference/permissions.md)
