---
sidebar_position: 17
---

# Box plot

A box plot shows the spread of a numeric value for each category: the middle half of the values as a box, the median as a line, the mean as a diamond, whiskers for the range and, optionally, individual points. Use it to compare distributions, such as line prices by shipping mode.

![The Display tab of a box plot of line prices per ship mode](/img/platform/charts/boxplot-display.png)

## Create a box plot

1. Go to **Explore → Charts**, press **+ Chart** and pick **Box plot**.
2. Choose a **Dataset** (for example *Order lines*).
3. Set **Category** to the column to compare (`shipmode`) and **Value column** to the numeric column whose spread you want (`extendedprice`).
4. Press **Save**.

Unlike most charts, a box plot's query aggregates each category on the database: it returns the five box numbers, the mean and any outlying values per category instead of the raw rows. The category and the value are both picked from the dataset's columns, not its metrics.

## Data

| Field | What it does |
|---|---|
| **Dataset** | The dataset to read. |
| **Category** | The column to group the boxes by. Required. Placeholder **Pick a column…**. |
| **Value column** | The numeric column to summarise. Required. Placeholder **Pick a numeric column…**. |
| **Sort**, **Row limit** | Query controls. **Row limit** caps the rows returned by the query; the box statistics still summarise every matching row. The one summary row per category comes first, then outliers use what is left of **Row limit**. |

:::note
The query summarises **every row** that matches the chart's filters, however large the table. **Row limit** (at most 10,000) limits the rows returned to the chart, not the rows summarised: one summary row per category is always returned first, and outliers fill the remaining budget. If the limit leaves no room for every outlier, the chart shows **N outliers not shown** above the plot.

Quartiles on Trino and StarRocks come from the engine's approximate percentile functions (`approx_percentile` and `percentile_approx`), so **Q1**, **median** and **Q3** are estimates. The minimum, maximum and mean are exact. Because the whisker fences are derived from those approximate quartiles, the outlier set can differ slightly from an exact calculation.
:::

### The Row limit notice

Older saved charts and cached results that still return raw rows work out the quartiles in the browser; when such a result is as long as **Row limit** allows, the database may have had more, and a notice appears above the box plot in the chart editor, on dashboards and in reports:

> This box plot is worked out from the first 5,000 rows only. The query stopped at its Row limit, so there may be more data that is not in the boxes. Raise the Row limit or filter the data down to see every row.

![A box plot with the Row limit notice above it](/img/platform/charts/boxplot-row-limit-warning.png)

The number in the notice is the number of rows the chart received. A result that is exactly as long as the limit also shows the notice, because Egret cannot tell it from a cut-off result. Current charts aggregate in the query, so they summarise the whole table and never show this raw-row notice ([KI-048](../../known-issues)). When the Row limit leaves no room for every outlier, the chart instead shows how many outliers were dropped:

> 12 outliers not shown. The Row limit is filled by the box rows first, so some outliers were left out. Raise the Row limit or filter the data down to see them.

**Min/Max** whiskers use the true minimum and maximum from the summary row, so they stay exact even when outlier rows are capped.

## Display

### Whiskers extend to

A radio group.

| Option | What it does |
|---|---|
| **1.5 × interquartile range** (default) | Whiskers reach the furthest value within 1.5 × the interquartile range of the box. Values beyond are outliers. |
| **Min/Max** | Whiskers reach the smallest and largest value. There are no outliers. |

### Show points

A radio group: **None**, **Outliers only** (not offered with **Min/Max**) and **All points**. The default is **Outliers only**; with **Min/Max** whiskers it becomes **None**. Current server-aggregated results return only the outlier values as points, so **All points** is disabled with the hint *Only outliers are available for server-computed box plots*; older raw-row results still draw every row.

### Show mean

A switch, on by default. Draws the mean as a diamond on each box.

### Show values on data points

A switch that prints values. When on, **Values to display** appears: **Median only** (default) or **All** (the whisker ends, quartiles and median).

### Color

A swatch for the one color the chart derives from: box fill, border, mean and points. Click for the palette or **Custom…**.

### Shorten large numbers

**Auto**, **Compact** or **Full**.

### Goal value and Goal label

A reference line at the value you type. **Goal label** (placeholder **Goal**) appears once a value is set.

### Formatting

One row for the category and one for the value column. See [Column formatting and number formats](./column-formatting).

## Axes

- **X-axis**: **X label** (switch plus an **Auto** text box) and **Show lines and tick marks** (**Hide**, **Show**, **Rotate 45°**, **Rotate 90°**).
- **Y-axis**: **Y label** (switch plus text box), **Auto y-axis range** (off reveals **Y min** and **Y max**), **Unpin from zero** (a switch, offered while the range is automatic), **Y scale** (**Linear**, **Log**), **Show lines and tick marks** and **Number of tick marks**.

**Unpin from zero** matters more here than elsewhere: a distribution of values between 40 and 60 spends most of a zero-based axis on empty space below the lowest whisker.

## Reading a box plot

- The **box** spans the first to the third quartile, so half of the values lie inside it. The line inside is the **median**.
- The **diamond** is the **mean**. When the mean sits above the median, a few large values are pulling the average up.
- The **whiskers** reach the furthest value within 1.5 times the box height (or the minimum and maximum with **Min/Max**). Dots beyond a whisker are **outliers**.
- Hover a box for its statistics: **Max**, **Q3**, **Median**, **Q1**, **Min** and **Mean**.

![The box plot with every point drawn and the values printed](/img/platform/charts/boxplot-points.png)

With **Show points** set to **All points**, an older raw-row result draws every row as a dot over its box, which shows how the values cluster; a server-aggregated result disables **All points**, because only outlier values are returned. With **Show values on data points**, the median is printed on each box; choose **All** under **Values to display** to print the whisker ends and quartiles too.

## Limits and known issues

- **Q1**, **median** and **Q3** are approximate on Trino and StarRocks (`approx_percentile` / `percentile_approx`); the whisker ends and mean are exact. The outlier set can differ slightly from an exact calculation because its fences come from the approximate quartiles.
- The query summarises the whole filtered table; **Row limit** caps the returned rows, not the rows counted. One summary row per category comes first, then outliers up to the remaining budget; outliers left out are reported in the **N outliers not shown** notice.
- **Min/Max** whiskers take the true minimum and maximum from the summary row, so they stay exact even when outlier rows are capped.
- Rows whose value is NULL or not a number are ignored; a non-numeric **Value column** is refused.
- A category needs at least one numeric value to get a box.
- The **Axes** tab has no **Compact** option for category names.
- Long or unicode axis titles are shortened with an ellipsis to fit the plot edge; the chart tooltip names the full title on hover.

## Further reading

- [Bar chart](./bar), [Scatter chart](./scatter)
