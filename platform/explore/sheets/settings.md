---
sidebar_position: 9
---

# Settings and limits

Two things control Egret Sheets in a workspace: the **Egret Sheets** module switch, which turns the feature on or off, and
a few **limits and switches** stored per workspace. This page is for platform and workspace admins.

## Turn Egret Sheets on or off

Egret Sheets is a workspace module like Dashboards or Data Apps, **on by default**.

1. Go to **Control Plane → Infrastructure → Workspaces** and open the workspace.
2. On the **Features** tab, switch **Egret Sheets** on or off and press **Save**.

See [Workspace details](../../control-plane/workspaces/workspace-detail.md#features). Through the API it is the `sheets`
key of `PUT /api/admin/workspaces/{id}/features` (platform admin):

```bash
curl -X PUT "$BASE/api/admin/workspaces/$WS_ID/features" \
  -H 'Content-Type: application/json' -H "X-Egret-CSRF: $CSRF" -b cookies.txt \
  -d '{"features": {"sheets": false}}'
```

With the module off:

- **Sheets** disappears from the Explore sidebar and the **Open in Sheets** buttons are hidden.
- Every `/api/v1/ws/{ws}/sheets…` request, the settings below included, answers `503` with code `sheets_not_enabled`
  (a caller without a session still gets `401`).
- Nothing is deleted. Workbooks, versions and shares come back as they were when you switch the module on again.

## Limits

The limits apply to every workbook in the workspace. A workspace that never set a limit uses the default. The limits can
be read and changed only while Egret Sheets is on for the workspace.

| Key | What it limits | Default | Allowed values |
|---|---|---|---|
| `max_tabs` | Tabs one workbook may hold, data tabs and sheet tabs together. A save with more tabs is refused | 20 | 1 – 20 |
| `window_max_rows` | Rows one window request may ask for (the grid fetches rows in windows as you scroll). A `POST …/window` with a larger `limit` is refused with `400`, `details.field` = `limit`. The grid reads this value and sizes its windows to it (never above 500), so a smaller value means more, smaller requests, not failed ones | 500 | 1 – 500 |
| `copy_max_cells` | Cells one copy from the grid may carry. The API serves it, but the grid does not read it yet and applies a fixed 100,000 ([KI-464](../../known-issues.md#egret-sheets)) | 100,000 | 1 – 1,000,000 |
| `max_cells` | Filled cells one workbook may hold, all sheet tabs together. A change or save over it is refused with `413 sheet_too_large` | 200,000 | 1 – 200,000 |
| `max_calc_columns` | Calculated columns one data tab may hold. A save with more is refused with `400`, `details.field` = `tabs[i].calculated`. A tab already over a lowered limit can still be saved while it keeps or reduces its calculated columns (see [Formulas](./formulas.md#add-a-calculated-column)) | 50 | 1 – 50 |
| `max_sheet_rows` | Rows a sheet tab may use. A change that writes a row past it is refused with `400 invalid_op` (*Row … is past this workspace's limit of … rows per sheet tab*). A tab that already has rows past a lowered limit can still be edited, moved, cleared and shrunk, but no new cell can be added past the limit (*This tab is already past this workspace's limit of … rows per sheet tab: existing cells there can be edited or cleared, but no new ones added*) | 100,000 | 1 – 100,000 |
| `paste_from_data` | Whether cells copied from a data tab may be pasted into a sheet tab. `allow` writes the values and records `sheet.paste` in the audit log; `block` refuses the paste with `403 paste_blocked` and writes nothing. It also covers copying a table into cells, on the screen and through the API (`403 extract_blocked`, [Copy a table into cells](./connected-tables.md#extract)). See [Sheet tabs → Copy, cut and paste](./sheet-tabs.md#copy-cut-and-paste) | `allow` | `allow`, `block` |
| `viz_max_rows` | Rows one pivot or chart result may hold. Past it the result is cut and a warning says so ([Pivot tables](./pivots.md#running-warnings-and-errors)). It can only lower the built-in limit | 10,000 | 100 – 10,000 |
| `export_max_rows` | Rows one export may write. Past it the file is cut and the Downloads box says *Only the first … rows were exported (workspace limit).* An Excel file also stops at 1,048,575 rows. See [Import and export](./import-export.md#progress-and-cancel) | 1,000,000 | 1 – 1,000,000 |
| `import_max_mb` | Size of one imported file, in MB. A larger upload is refused with `413 import_too_large` (*This file is … MB; the limit is … MB.*) | 100 | 1 – 100 |

`max_tabs`, `max_cells`, `max_calc_columns`, `max_sheet_rows` and `viz_max_rows` can only tighten the built-in limits: their largest
allowed value is the default. A change applies from the next request; open workbooks need no reload.

**Duplicate** and restoring a **version** check the current limits too, so a lowered limit cannot be got round by copying
an old workbook or version. Nothing is written when they refuse: `413 sheet_too_large` for `max_cells`, or
`400 invalid_input` with `details.field` = `tabs` (`max_tabs`), `tabs[i].calculated` (`max_calc_columns`) or
`tabs[i].content` (*this sheet tab uses row …, past this workspace's limit of … rows per sheet tab*). A duplicate is a
new workbook, so each data tab must be within `max_calc_columns`. A restored version over it is accepted when each such
tab has the same calculated columns as the current version, or fewer.

Saving a workbook works the same way. Over a lowered `max_cells`, a save that does not add filled cells (a rename, say)
still passes; one that adds filled cells is refused with `413 sheet_too_large`. A sheet tab already saved may stay past a
lowered `max_sheet_rows`, but a new sheet tab that copies another tab's content is held to it and refused with
`400 invalid_input`, `details.field` = `tabs[i].content`.

Every key is always present and never `null`: a read returns all of them, and an update that sends `null` is refused. The
numbers are whole numbers of at least 1; `paste_from_data` is the string `allow` or `block`. Two further limits are fixed
in code and cannot be changed: 500 columns per tab and 1 MiB per workbook document.

`paste_from_data` = `block` is a **guide, not a security control**. The browser tells the server that the cells came from a
data tab, so the switch stops pastes made in the Egret grid but not someone who types or copies the values another way, or
calls the API without that flag. Anyone who can read a data tab can still put what they see into a sheet tab. To keep
data from people, use [data access](../../data-governance/overview.md) and share workbooks only with people who may see it.

The three import, export and schedule limits are set on the [settings screen](#settings-screen); the others only through the API.

### Fixed limits for formulas and sheet tabs

These limits are fixed in code in this release and are not workspace settings:

| Limit | Value |
|---|---|
| Formula length, nesting, parts | 8,192 characters, 64 levels, 2,000 parts |
| Columns per sheet tab | 702 (A–ZZ) |
| Cells touched by one change | 100,000 (`413 sheet_too_large`) |
| Calculation time per change | 5 seconds, including any wait for the server (`503 sheet_eval_timeout`) |
| Copy or paste in a sheet tab | 100,000 cells |

`max_tabs` counts data tabs and sheet tabs together. See [Sheet tabs → Limits](./sheet-tabs.md#limits).

### Server setting

Sheet tabs keep a calculation model per viewer in memory on the server. Pivots and charts keep their results per viewer too (60 seconds, never shared between people). `EGRET_SHEETS__MODEL_CACHE_MB` (`[sheets]
model_cache_mb`) caps that cache for the whole server: 512 MB by default, 16 to 65,536. It is a deployment setting, not a
workspace one; see [Configuration keys](../../reference/configuration-keys.md#sheets).

`EGRET_SHEETS__VIZ_CACHE_MB` (`[sheets] viz_cache_mb`) caps the result cache of pivots and charts: 64 MB by default, 1 to 16,384.

`EGRET_SHEETS__MAX_STREAMS` (`[sheets] max_streams`) caps the [live workbook streams](./collaboration-api.md#live-stream) one
API server process serves at once: 1,000 by default, 0 to 20,000. `0` turns them off.

A lower `window_max_rows` lowers the load one scroll puts on the engine at the price of more requests. The grid reads it
when a tab loads its first rows. If you lower it while people have a workbook open, their grid gets one `400` on its next
large request, re-reads the limit and retries with smaller windows. Only when that fails too does the screen say *The rows
could not be read: this workspace allows smaller reads than the grid asked for. Retry to read the limit again.*, with
**Retry**.

### Read the limits

`GET /api/v1/ws/{ws}/sheets/settings` returns the effective limits. It needs `sheet:read`, so any reader can see them.

```json
{"max_tabs": 20, "window_max_rows": 500, "copy_max_cells": 100000, "max_cells": 200000,
 "max_calc_columns": 50, "max_sheet_rows": 100000, "paste_from_data": "allow", "viz_max_rows": 10000,
 "export_max_rows": 1000000, "import_max_mb": 100}
```

### Change the limits

`PUT /api/v1/ws/{ws}/sheets/settings` needs `workspace:manage_members` (workspace admins). Send only the keys you change;
the others keep their value. The answer is the full set of effective limits after the change.

```bash
curl -X PUT "$BASE/api/v1/ws/sales/sheets/settings" \
  -H 'Content-Type: application/json' -H "X-Egret-CSRF: $CSRF" -b cookies.txt \
  -d '{"copy_max_cells": 50000, "paste_from_data": "block"}'
```

One unknown key or out-of-range value refuses the whole request with `400`, and the error's `details.field` names the
key, for example *copy_max_cells must be between 1 and 1000000 (got 0)* or *paste_from_data must be one of allow, block*. A change is written to the audit log as
`sheet.settings_update` with the limits before and after; a request that changes nothing writes no event.

## Settings screen {#settings-screen}

Workspace admins with the `sheet:manage` permission can set the import, export, schedule and edit-together settings on a screen: go to
**Manage → Workspace settings → Egret Sheets**. The entry shows only while the Egret Sheets module is on for the workspace.
A person without `sheet:manage` who opens the page sees *Only a workspace admin can change the Egret Sheets settings.*
and nothing else.

![Workspace settings → Egret Sheets with the three limits and the list of schedules](/img/platform/sheets/sheets-admin-settings-light.png)

### Import, export and schedules

Change the values and press **Save limits**. The button stays off, with the reason beside it, while nothing has changed
or a value is not valid.

| Field | What it does | Allowed values |
|---|---|---|
| **Largest import (MB)** | The biggest `.xlsx`, `.csv` or `.tsv` file a person may upload to a workbook. A larger file is refused before it is read | Whole numbers from 1 to 100. Can only be lowered from the default of 100 |
| **Most rows in one export** | An export stops at this many rows and says it was cut. Row filters and masks still apply to every row written | Whole numbers from 1 to 1,000,000. Can only be lowered from the default of 1,000,000 |
| **Refresh schedules** | **Allowed** lets owners schedule a workbook refresh. **Blocked** refuses new schedules; existing ones keep running | **Allowed** (default) or **Blocked** |
| **Edit together** | **Off**: one person edits a workbook at a time. **On**: up to 20 people edit together, and every change is sent as it is typed. See [Edit together](./edit-together.md) | **Off** (default) or **On** |

A value with a decimal point, a minus sign or a number outside the range shows *Enter a whole number from … to …* under the
field and cannot be saved. Owners can still pause or delete their own schedules while schedules are blocked.

Saving **Edit together** needs `workspace:manage_members`. The server refuses **On** while it keeps workbook documents at
format 1 (`sheets.doc_schema = 1`): the page shows the server's message *invalid input: Editing together needs document
schema 2 (sheets.doc_schema)* and keeps your pick. Keep it **Off** until every API server runs the version that knows it, then
set **On**; see the [order of an upgrade](./edit-together.md#upgrade-order).

:::note
Saving these limits and **Edit together** needs the server side that ships with the Egret Sheets 4 release. They ship
together with it.
:::

### Schedules

The **Schedules** list shows every workbook in the workspace that has a refresh schedule: the workbook, its owner, the
schedule and its time zone, the next run and the result of the last run.

- Press **Pause** on a row to stop that schedule. The row then shows **Paused**. Admins can only pause: the schedule keeps
  its settings, and the owner turns it on again from the workbook's refresh settings.
- A schedule that paused itself because the owner lost access also shows **Paused**. The list does not say why; the
  banner in the workbook does: the owner was removed or deactivated, was demoted to viewer, or was denied the workbook
  or its folder. Restore the owner's access, then the owner turns the schedule back on; anyone
  who can write the workbook can duplicate the workbook and schedule the copy.
- With no schedules the list says *No schedules yet*.
- A person who may open the page but cannot read the list (the server answers `403`) sees *Only a workspace admin can see
  the schedules.* in place of the list. The limits above still work.

:::note Where schedules run
Scheduled refreshes run when `automation.enabled` is true (the default). The workflow worker and scheduler settings do
not affect them. See [Scheduled refreshes](./refresh.md).
:::

## Audit events

Egret Sheets writes these events to the [audit log](../../control-plane/audit-log.md), each with the workbook id and
version: `sheet.create`, `sheet.update`, `sheet.duplicate`, `sheet.trash`, `sheet.restore`, `sheet.delete`,
`sheet.version_restore`, `sheet.open`, `sheet.refresh`, `sheet.paste`, `sheet.extract`, `sheet.extract_update`, `sheet.explode`, `sheet.drill` (a pivot drill-through: the number of fields, no values) and `sheet.dashboard_add` (a chart saved to a dashboard), plus `sheet.settings_update` for the settings and `sheet.refresh_paused` when a schedule pauses because its owner lost access (`code`: `owner_no_access`).
None of them carries cell values or the document:

| Event | Detail |
|---|---|
| `sheet.update` for a document save | The version |
| `sheet.update` for cell edits on a sheet tab | `tab`, `ops` (the number of changes in the request) and `cells_touched` |
| `sheet.paste` | `tab` (where the values went), `from_data_tab` and `cells` (how many) |
| `sheet.extract`, `sheet.extract_update`, `sheet.explode` | `tab`, `object` (the table), `rows`, `columns` and `cells` written, `skipped` (number of columns left out), `unknown` (number of columns written although Egret cannot tell whether they are masked) and `linked` |
| `sheet.refresh_paused` | `code`: `owner_no_access` (the scheduled refresh paused because the owner lost write access) |

The [editing and comments API](./collaboration-api.md) also writes `sheet.edit_start`, `sheet.edit_take_over`, `sheet.comment_create`, `sheet.comment_update`, `sheet.comment_delete`,
`sheet.comment_resolve` and `sheet.comment_reopen`. They carry
ids and counts, never the text of a comment, a cell address or a mentioned person. Choosing the row key of a connected table writes
`sheet.row_key` with the table's id in the workbook and the number of columns, never their names.

Share changes are recorded by the shared object-grant audit with the kind `sheet`.

## Further reading

- [Egret Sheets](./index.md)
- [Sheet tabs](./sheet-tabs.md)
- [Pivot tables](./pivots.md) and [Charts](./charts.md)
- [Workspace details → Features](../../control-plane/workspaces/workspace-detail.md#features)
- [Egret Sheets API](../../reference/rest-api/sheets.md)
