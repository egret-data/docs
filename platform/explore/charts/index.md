---
sidebar_position: 1
---

# Charts

A chart is a saved question about a [dataset](../datasets-and-metrics/index.md): which dimensions to group by, which metrics to measure, how to draw the result. Charts are the building blocks of [dashboards](../dashboards/index.md), and they can be sent on a schedule by a subscription.

![The Charts list with its toolbar, search box, type filter and the chart rows](/img/platform/charts/list.png)

Egret has 19 chart types. This section documents the **Charts** page, the editor you build charts in, and one page per chart type with every setting in the order the editor shows it.

## The Charts list

Go to **Explore → Charts**. The list shows one row per chart with its **Name**, **Type** and when it was **Updated**. A star in front of the name marks a bookmark. A summary line above the table counts the charts (and folders) that match the current filters.

| Control | What it does |
|---|---|
| **Search charts…** | Matches the chart name or its type name, as you type. |
| **Type** | Filters to one chart type. The menu lists only the types you have at least one chart of. |
| **Name**, **Type**, **Updated** headers | Click to sort. The default is **Updated**, newest first. Click again to reverse. |
| Star toolbar button (**Bookmarks**) | Shows only bookmarked charts. |
| Checklist toolbar button (**Bulk select**) | Adds a checkbox to every row. Select charts, then move them to a folder or **Move N to Trash**. It appears once at least one chart exists. |
| Trash toolbar button (**Trash**) | Switches the page to the Trash view (see [Trash](#trash)). |
| Folder toolbar button (**New folder**) | Creates a folder. Folder names are free text. |
| **+ Chart** | Starts a new chart. |

The star beside a chart name toggles its bookmark. Bookmarks belong to you, not to the workspace.

### Who can change charts

Charts are read with `chart:read` and changed with `chart:manage` (both built-in **Editor** and **Admin** roles hold `chart:manage`; **Viewer** does not). The interface reads your workspace permissions from `/me/workspaces`: without `chart:manage`, **+ Chart**, **New folder** and **Bulk select** are withheld, the row menu keeps **Open** only, and folders are not renamed or dragged. **Bookmarks** still work; the **Trash** view needs the workspace-level `chart:manage` permission (see [Trash](#trash)).

![The Charts list for a Viewer: no + Chart, New folder or Bulk select, and an Open-only row menu](/img/platform/charts/list-readonly-viewer.png)

The check is the workspace-level `chart:manage` decision: someone with only a per-chart **Editor** share still sees the read-only controls, though the server accepts their writes ([KI-402](../../known-limitations.md)).

### Row actions

The **⋯** menu at the end of a row offers:

- **Open**: the same as clicking the name.
- **Duplicate**: creates a copy named *name* **(copy)** in the same workspace, and shows a **Duplicated** toast. The copy's name follows the same rules as a new chart, so a source name whose copy would exceed 255 characters is refused (`422 chart_name_too_long`).
- **Move to "*folder*"**: one item per folder, disabled for the folder the chart is already in. **Remove from folder** appears for a chart that is in a folder.
- **Move to new folder…**: asks for a name, creates the folder and moves the chart into it.
- **Share…**: opens the sharing dialog for the chart.
- **Subscribe…**: opens a new **Alerts & Reports** report with this chart already chosen as its target.
- **Move to Trash**: asks first (*Move to Trash?*, "*name*" moves to the Trash. You can restore it from there.); press **Move to Trash** to confirm.

### Folders

Press the folder toolbar button (**New folder**) to create a folder; the dialog asks for a name. Once you have a folder, the list is grouped into collapsible sections: the folders in alphabetical order, then **Uncategorized**. Each header shows the number of charts in the section and a **⋯** menu to share, rename or delete the folder. Drag a row onto a folder header, or use the row menu, to move a chart. Deleting a folder does not delete its charts: they move to **Uncategorized**. **Delete** asks first (*Delete folder?*); the dialog names the folder and says how many charts move ("The 6 charts in it move to Uncategorized; none is deleted.") or that it is empty. Press **Delete folder** to confirm. Renaming or deleting a folder needs write access to that folder (`chart:manage`), and moving a chart into a folder needs write access to the target folder; a person blocked on the folder gets `403` (`folder_write_required`). A folder that still has an active **Blocked** grant cannot be deleted: the delete answers `409` (`folder_has_blocks`) and the message asks you to remove the Blocked grants first. Folders are flat and do not move.

![The Charts list grouped into the folders Chart gallery and KPIs, then Uncategorized, with the row menu of a chart open on its folder commands](/img/platform/charts/list-folders.png)

While a search, type filter or bookmark filter is active, the sections stay, but folders with no matching chart are hidden.

### Bulk select

The checklist toolbar button turns on a checkbox column. Tick charts (the header checkbox selects every visible row), then use **Move *n* to folder…** or **Move *n* to Trash** next to the **Type** filter. Collapsed folders are not included in **select all**. **Move *n* to Trash** asks first ("2 charts move to the Trash. You can restore them from there.").

![Bulk select with two charts in the KPIs folder selected and the Move 2 to folder… and Move 2 to Trash buttons](/img/platform/charts/list-bulk.png)

### Trash

**Move to Trash** is reversible. The trash toolbar button switches the page to the **Trash** view, with its own search box. Each trashed chart has **Restore** and **Delete permanently** in its menu. The Trash view has no folders, bookmarks or bulk select, and its summary counts only the trashed charts (*1 chart*), not the folders. **+ Chart** is not shown there. The Trash view needs the workspace-level `chart:manage` permission: a **Viewer** gets `403`, while a per-object `:manage` grant can still restore a chart by id. Duplicating a trashed chart, or a live chart whose dataset is trashed, is refused with `404`; restore first.

![The Trash view with one trashed chart and its Restore and Delete permanently menu](/img/platform/charts/list-trash.png)

**Delete permanently** cannot be undone, and asks you to type `delete` before the **Delete** button turns on.

![The Delete permanently confirmation](/img/platform/charts/list-delete-confirm.png)

## Create a chart

1. Go to **Explore → Charts** and press **+ Chart**. On an empty workspace the button is **Create your first chart**.
2. On **Choose a visualization**, pick a chart type. Use **Search chart types…** to filter by name or description.
3. In the editor, open the **Data** tab and pick a **Dataset**.
4. Fill in the fields the preview asks for. The preview shows **Set up your *type*** with a hint such as **Add: X-axis, a metric** until the required fields are set.
5. Press **Save**, enter a **Name** and an optional **Description**, and press **Save** again.

![A new bar chart before any field is set: the preview asks for the missing fields](/img/platform/charts/new-empty.png)

After saving, Egret opens the chart at its own address and the button on the toolbar changes from **Save** to **Update**. The chart's name and description are then edited on the toolbar itself.

You can also start from a dataset: the dataset's detail page has a **Create chart** button. See [The chart editor](./the-chart-editor.md) for the editor layout, running queries, exporting and drilling.

![The chart type gallery](/img/platform/charts/type-gallery.png)

## Choose a chart type

Every card in the gallery shows a name and a one-line description. Pick the one that fits the question.

| You want to | Use |
|---|---|
| Compare a metric across categories | [Bar](./bar.md) or [Row](./row.md) (many categories, sorted) |
| Show a trend over time | [Line](./line.md) or [Area](./area.md) |
| Mix a count and an amount on one chart | [Combo](./combo.md) |
| See how two metrics relate, optionally sized by a third | [Scatter](./scatter.md) |
| Show each category's share of a total | [Pie](./pie.md) |
| Show one headline number | [Big number](./number.md) |
| Show one number against a target | [Progress](./progress.md) or [Gauge](./gauge.md) |
| Show the latest value and its change | [Trend](./trend.md) |
| Show drop-off between stages | [Funnel](./funnel.md) |
| Show how increases and decreases add up | [Waterfall](./waterfall.md) |
| Show the spread of a value per category | [Box plot](./box-plot.md) |
| Show flows from one category to another | [Sankey](./sankey.md) |
| Shade regions or pin coordinates on a map | [Map](./map.md) |
| List rows, or aggregate and sort them | [Table](./table.md) |
| Cross-tabulate rows against columns with totals | [Pivot Table](./pivot-table.md) |
| Read one record field by field | [Object detail](./object-detail.md) |

The rest of the section covers the settings that several types share:

- [Settings shared by bar, row, line, area, combo and scatter charts](./cartesian-settings.md)
- [Column formatting and number formats](./column-formatting.md)
- [Conditional formatting](./conditional-formatting.md)

## Save and update

On a new chart, **Save** on the editor toolbar opens the **Save chart** dialog with **Name** and **Description**; its **Save** creates the chart and moves you to its page.

![The Save chart dialog with the name and description](/img/platform/charts/editor-save-dialog.png)

On an existing chart, the name is the box at the top of the editor and the description is the line under it (placeholder *Add a description*). **Update** saves the chart in one step, with no dialog: the button reads **Saving…** while the request runs, then a *Saved* message appears. Saving overwrites the chart in place: there is no version history for charts.

Saving fails with a message in these cases:

| Message | Cause |
|---|---|
| **Pick a dataset** | No dataset is selected. |
| **Name required** | The **Name** field is empty or blank. |
| **This chart needs …** | A required field for the type is missing, for example **This chart needs X-axis and a metric**. |

If you change anything and try to close or reload the tab without saving, the browser shows its own "leave site?" prompt. Moving to another page inside Egret does not prompt.

## Filters

Every chart can restrict its query with fixed filters. In the editor, the **Data** tab has a **Filters** section under the dimension and metric fields, with the current chips and a **+ Add filter** button.

![The Filters section with filter chips and the Add filter popover open, showing the Column, Operator and Value fields](/img/platform/charts/chart-filter-builder.png)

- **+ Add filter** opens a popover: **Column** → **Operator** → **Value** → **Apply**. The column picker lists every column of the dataset, including calculated columns; metrics are not filterable here. **Apply** is disabled until the value is valid, and **Cancel** discards the edit.
- **Apply** adds the filter (ANDed with the existing filters) and saves it with the chart in `params.spec.filters`. Changing a filter marks the query stale; with **Auto** on it re-runs, otherwise press **Run**. Switching the dataset clears the filters.
- Clicking a chip in the **Filters** section opens the same popover prefilled. **Apply** replaces only that chip; the chips shown above the preview are display and remove only.
- A chip shows the operator and value, for example `amount ≥ 100`, `country is one of DE, FR`, `name contains "acme"`, `created_at between 2026-01-01 and 2026-01-31`.

The operators offered depend on the column type (`is_temporal` first, then `type_generic` `numeric` or `boolean`; any other type is text):

| Column type | UI label | Stored as |
|---|---|---|
| Text | is / is not | `eq` / `ne` |
| Text | contains / does not contain | `like` / `not_like`, value `%v%` |
| Text | starts with / ends with | `like`, value `v%` / `%v` |
| Text | is one of / is not one of | `in` / `not_in`, value list of strings |
| Number | = ≠ > ≥ < ≤ | `eq ne gt ge lt le`, number |
| Number | between (inclusive) | two filters on the column: `ge a` + `le b` (requires `a ≤ b`) |
| Number | is one of / is not one of | `in` / `not_in`, value list of numbers |
| Date / time | on | `ge d` + `lt d+1` (not `eq`) |
| Date / time | before / after | `lt d` / `ge d+1` |
| Date / time | on or before / on or after | `lt d+1` / `ge d` |
| Date / time | between (both days inclusive) | `ge start` + `lt end+1` (requires `start ≤ end`) |
| Boolean | is true / is false | `eq true` / `eq false` |
| Any | is empty / is not empty | `is_null` / `is_not_null` (no value) |

Dates are entered and stored as `YYYY-MM-DD`. Every date/time range is stored half-open over whole days: **on** is `ge d` + `lt d+1`, **before** is `lt d`, **after** is `ge d+1`, **on or before** is `lt d+1`, **on or after** is `ge d`, and **between** is `ge start` + `lt end+1`. That keeps a timestamp on day d on the right side of the boundary (included by **on or before d**, excluded by **after d**) and is the same shape a drilled bucket produces.

`%` and `_` typed into **contains**, **does not contain**, **starts with**, **ends with** or a raw **matches** pattern are SQL wildcards (there is no portable `ESCAPE`). The popover says so under those operators. Use **is one of** to match exact text values; **is one of** never matches NULL, so use **is empty** for NULLs.

Validation before **Apply**: a value is required except for **is empty** / **is not empty**; numbers must be finite; an **is one of** list is trimmed, blanks are ignored and duplicates dropped; **between** bounds must be ordered; dates must be valid `YYYY-MM-DD` dates. Numeric filter values above 2^53 are rounded by the browser. The server still validates the saved filter and answers **400** for an unknown column or bad value.

### Filters with drill and dashboards

- **Drill** replaces every filter on the drilled column (a time bucket drills to a half-open range). **+ Add filter** always appends, even on a column that already has one; both are ANDed, so a chart can combine a drilled range with a fixed condition.
- Saved filters are read back into chips: a number column with one `ge` and one `le` shows as one **between** chip, and a date column with one `ge` and one `lt` shows as **between** (or **on** when the range is one day); a conflicting pair (end before start) does not pair and stays as two separate chips. A drilled hour bucket whose bounds carry times does not pair and stays as two separate chips. A single date `lt d` reads as **before d** and `ge d` as **on or after d**; a saved **after d** (`ge d+1`) and **on or before d** (`lt d+1`) read back as **on or after d+1** / **before d+1**, the same range when applied. A `like`/`not_like` pattern that is not `%v%`, `v%` or `%v` shows as **matches "pattern"** and is edited as a raw pattern.
- A saved filter on a column removed from the dataset shows as a destructive error chip with the tooltip *Column no longer in dataset — remove this filter*, and can only be removed. The run still returns the server's **400** until the chip is removed.
- On a [dashboard](../dashboards/index.md), a chart's saved filters are fixed: dashboard filters are ANDed on top and cannot loosen them.

## Create a chart through the API

`POST /api/ws/{workspace}/charts` ([Charts API](../../reference/rest-api/charts.md)) takes the chart's name, `dataset_id`, `viz_type` and a `params` object. The server checks the shape of `params` and answers **400** with a message naming the field when it is wrong:

- `params.version` must be `2`. A body without `version` is the old shape and is refused.
- `params.spec` is the query: `metrics`, `dimensions`, `columns`, `filters`, `orderby`, `row_limit` (at least 1), `rollup_groups` and optionally `temporal_units`.
- `params.settings` must be an object (it can be empty). It holds how the chart is drawn, **including which column goes on which axis**.

The axis mapping lives in `settings`, not in `spec.dimensions`. `spec` decides what the query returns; `settings` decides where the editor puts each returned column. A chart saved with only `spec` runs, but opens with an empty X-axis.

```json
{
  "dataset_id": "<dataset uuid>",
  "name": "Revenue by region",
  "description": "",
  "viz_type": "bar",
  "params": {
    "version": 2,
    "spec": {
      "metrics": ["total_revenue"],
      "dimensions": ["region"],
      "columns": [],
      "filters": [],
      "orderby": [],
      "row_limit": 1000,
      "rollup_groups": []
    },
    "settings": {
      "cartesian.xAxis": "region",
      "cartesian.yMetrics": ["total_revenue"]
    }
  }
}
```

Settings keys are prefixed by the chart family. Bar, row, line, area, combo and scatter charts share the `cartesian.*` keys (`cartesian.xAxis`, `cartesian.yMetrics`, `cartesian.series`, `cartesian.stacked`, …); other types use their own, for example `table.columns` and `table.metrics`, `pie.dimension` and `pie.metric`, `funnel.dimension` and `funnel.metric`, `pivot.rows`, `pivot.cols` and `pivot.metrics`. The server does not check the keys, so an unknown key is kept as it is. The quickest way to get the exact keys for a type is to build the chart in the [chart editor](./the-chart-editor.md), save it, and read it back with `GET /api/ws/{workspace}/charts/{id}`. `viz_type` must be one of the 19 type names the editor lists (`bar`, `line`, `pie`, `table`, `pivot_table`, `scalar`, …); any other value is refused. Column and metric names in `params` are not checked when you save; an unknown name shows up when the chart runs.

## Limits and known issues

- A chart returns at most **10,000** rows. Larger **Row limit** values are clamped.
- A chart runs a single query against one dataset.
- Chart types and settings that Egret does not have, compared to other BI tools, are listed on each type's page under **Limits and known issues**.

## Further reading

- [The chart editor](./the-chart-editor.md)
- [Datasets & metrics](../datasets-and-metrics/index.md)
- [Dashboards](../dashboards/index.md)
- [Alerts & reports](../alerts-and-reports/index.md)
