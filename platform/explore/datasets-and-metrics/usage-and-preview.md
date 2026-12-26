---
sidebar_position: 6
---

# Usage and preview

The last two tabs of a dataset answer two practical questions: *who depends on this dataset?* (**Usage**) and *what does the data look like, with my settings applied?* (**Preview**).

![The Usage tab of the Sales by country dataset listing its charts and dashboards, light theme](/img/platform/sql-datasets/ds-usage-light.png)
![The Usage tab of the Sales by country dataset listing its charts and dashboards, dark theme](/img/platform/sql-datasets/ds-usage-dark.png)

## Usage

Open the **Usage** tab to see where the dataset is used. It has two sections:

- **Charts** lists every live chart built on the dataset. The line counts them, for example *5 charts built on this dataset* for the **Sales by country** dataset in the screenshots above, and each row shows a chart's name with the icon of its chart type, and an open icon. Click a row to open the chart in the chart editor.
- **Dashboards** lists every live dashboard that shows at least one of those charts. A dashboard appears once even when it holds several charts of the dataset; click a row to open the dashboard.

Charts and dashboards in the Trash are not listed here; the delete dialog lists the charts too, because a delete takes them with it.

A dataset with no charts shows *No charts use this dataset yet.* with a **Create a chart** button that opens the chart editor with this dataset already chosen, and its Dashboards section shows *No dashboards use this dataset yet.* Press **Create chart** in the dataset header for the same effect.

Use this tab before you:

- delete a [calculated column](./calculated-columns#delete-a-calculated-column), whose delete dialog does not list the charts;
- change the SQL of a virtual dataset, or refresh after a column was dropped from the source.

Deleting a [metric](./metrics#delete-a-metric) or [the dataset](./organize#delete-a-dataset) lists the affected charts in its own dialog.

The Usage tab reads charts and dashboards in one request, `GET /api/ws/{workspace}/datasets/{id}/usage`; the server finds the dashboards from their cards. Reading the list needs read access to the dataset, not manage access. The Dashboards section also needs `dashboard:read`: without it the section is empty rather than an error, so dashboard names never leak.

:::warning Deleting a dataset deletes its charts
Deleting a dataset permanently also deletes every chart built on it, including charts in the Trash. The delete dialog lists them and asks for the dataset's name.
:::

## Preview

The **Preview** tab shows the first 100 rows of the dataset with the dataset's column settings applied, so you can check a format or a role without building a chart.

![The Preview tab with currency and date formats applied](/img/platform/sql-datasets/ds-preview.png)

The tab opens with the line *Preview — first 100 rows* and a **Refresh** button that reads the rows again (the button reads **Loading…** while it works). The grid below is a plain table. Each header shows the column's **Display name**, or the column name when it has none.

What Preview applies from the **Columns** tab:

- Each column's **Display name**, as the header.
- Each column's **Format**: currency, percent, decimals, prefix or suffix for numbers; the date pattern for dates; link, email or image display for text.
- The **Role** as a default when there is no explicit format: **Currency** shows money, **Email**, **URL** and **Image** show links and images.

What Preview shows besides the source columns:

- **Calculated columns.** Preview selects every dataset column in order, source and calculated alike, computing each calculated column from its formula.

What Preview does not show:

- **Metrics.** They are aggregations and need a chart.

Preview is bounded: it always reads at most 100 rows through a fixed query and cannot be given SQL. A reader who only has access to this dataset can still see Preview, because it runs on the dataset's own definition and not on free-form SQL.

### Messages

| Message | Meaning |
|---|---|
| Skeleton rows | The first read is in progress. |
| An error box with the server's text | The engine or Egret refused the read, for example because the database is unreachable or the connection's identity may not read the table. The text is the server's message. |
| *No rows.* | The source returned no rows. |

## Using the REST API

Both tabs are plain API calls, which is useful for scripts and for checking a dataset without opening the page. They need a signed-in session; a `POST` also needs the CSRF header (see the [REST API reference](../../reference/rest-api)).

```bash
# Charts and dashboards using a dataset (Usage tab)
curl -s "$BASE/api/ws/default/datasets/$DATASET_ID/usage" -b "$COOKIES"

# First rows of the dataset (Preview tab)
curl -s -X POST "$BASE/api/ws/default/datasets/$DATASET_ID/data" -b "$COOKIES" \
  -H "X-Egret-CSRF: $CSRF" -H "content-type: application/json" \
  -d '{"limit": 100}'
```

The usage call returns `{"charts": [...], "dashboards": [...]}`. Each chart is `{id, name, viz_type, trashed}`, live charts first. Each dashboard is `{id, name, chart_ids}`, sorted by name, where `chart_ids` are the distinct ids of the dataset's charts that dashboard shows. Add `?include_trashed=true` to list the charts in the Trash as well. `dashboards` is empty when the caller lacks `dashboard:read`. The data call returns `columns` (name and type) and `rows`. The optional `limit` is clamped to the range 100 to 1,000 (200 when you send none); the page asks for 100. The endpoint accepts no SQL, by design.

## Tips

- Keep **Preview** open in a second browser tab while you edit formats in the first one, and press **Refresh** after each change.
- Use **Usage** to decide who to tell before you change a dataset: the chart names usually identify the team.
- Use **Preview** after **Refresh** to confirm that a virtual dataset's new SQL returns what you expect before charts run it.

## Limits and known issues

- Preview shows the source's first rows in the engine's order, not a random sample; with no `ORDER BY` the order can change between reads.
- The 100-row limit is fixed in the page.
- Usage lists live charts and live dashboards only; dashboards in the Trash are not listed. Without `dashboard:read`, the Dashboards section is empty and dashboard names are not returned.

## Further reading

- [Columns](./columns)
- [Creating a dataset](./creating-a-dataset)
- [Charts](../charts)
