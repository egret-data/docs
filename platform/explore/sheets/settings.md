---
sidebar_position: 5
---

# Settings and limits

Two things control Egret Sheets in a workspace: the **Egret Sheets** module switch, which turns the feature on or off, and
three **limits** stored per workspace. This page is for platform and workspace admins.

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

All three are whole numbers of at least 1, always present and never `null`: a read returns all three, and an update that
sends `null` is refused. Two further limits are fixed in code and cannot be changed:
500 columns per tab and 1 MiB per workbook document.

There is no settings screen for the limits in this release; change them through the API.

### Fixed limits for formulas and sheet tabs

These limits are fixed in code in this release and are not workspace settings:

| Limit | Value |
|---|---|
| Calculated columns per data tab | 50 |
| Formula length, nesting, parts | 8,192 characters, 64 levels, 2,000 parts |
| Sheet tab size | 100,000 rows × 702 columns (A–ZZ) |
| Filled cells per workbook, all sheet tabs together | 200,000 (`413 sheet_too_large`) |
| Cells touched by one change | 100,000 (`413 sheet_too_large`) |
| Calculation time per change | 5 seconds (`503 sheet_eval_timeout`) |
| Copy or paste in a sheet tab | 100,000 cells |

`max_tabs` counts data tabs and sheet tabs together. See [Sheet tabs → Limits](./sheet-tabs.md#limits).

<!-- TODO(B9): spec §7.4 lists sheets.max_cells, sheets.max_calc_columns, sheets.max_sheet_rows, sheets.model_cache_mb
(EGRET_SHEETS__MODEL_CACHE_MB) and sheets.paste_from_data (allow | block). None is a setting yet; the B6 model cache uses a
fixed 512 MB. Document the keys, and the paste switch (who may change it, the "paste_blocked" message), when B9 lands. -->

A lower `window_max_rows` lowers the load one scroll puts on the engine at the price of more requests. The grid reads it
when a tab loads its first rows. If you lower it while people have a workbook open, their grid gets one `400` on its next
large request, re-reads the limit and retries with smaller windows. Only when that fails too does the screen say *The rows
could not be read: this workspace allows smaller reads than the grid asked for. Retry to read the limit again.*, with
**Retry**.

### Read the limits

`GET /api/v1/ws/{ws}/sheets/settings` returns the effective limits. It needs `sheet:read`, so any reader can see them.

```json
{"max_tabs": 20, "window_max_rows": 500, "copy_max_cells": 100000}
```

### Change the limits

`PUT /api/v1/ws/{ws}/sheets/settings` needs `workspace:manage_members` (workspace admins). Send only the keys you change;
the others keep their value. The answer is the full set of effective limits after the change.

```bash
curl -X PUT "$BASE/api/v1/ws/sales/sheets/settings" \
  -H 'Content-Type: application/json' -H "X-Egret-CSRF: $CSRF" -b cookies.txt \
  -d '{"copy_max_cells": 50000}'
```

One unknown key or out-of-range value refuses the whole request with `400`, and the error's `details.field` names the
key, for example *copy_max_cells must be between 1 and 1000000 (got 0)*. A change is written to the audit log as
`sheet.settings_update` with the limits before and after; a request that changes nothing writes no event.

## Audit events

Egret Sheets writes these events to the [audit log](../../control-plane/audit-log.md), each with the workbook id and
version: `sheet.create`, `sheet.update` (the version only, not the document), `sheet.duplicate`, `sheet.trash`,
`sheet.restore`, `sheet.delete`, `sheet.version_restore`, `sheet.open` and `sheet.refresh`, plus `sheet.settings_update`
for the limits. Share changes are recorded by the shared object-grant audit with the kind `sheet`.

## Further reading

- [Egret Sheets](./index.md)
- [Sheet tabs](./sheet-tabs.md)
- [Workspace details → Features](../../control-plane/workspaces/workspace-detail.md#features)
- [Egret Sheets API](../../reference/rest-api/sheets.md)
