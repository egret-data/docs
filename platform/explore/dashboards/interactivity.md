---
sidebar_position: 6
---

# Interactivity

A dashboard is more than a wall of charts: clicking a value can open a menu of follow-up actions, set filters on the whole dashboard, or open another page. What a click does is the **On click** setting of each chart card. This page describes the three behaviours, the drill menu, and how to set them up.

![The drill menu after clicking a slice of the Priority mix chart](/img/platform/dashboards/drill-menu.png)

## Choose what a click does

1. Press **Edit** and click the chart card.
2. In the card's settings panel, open **On click** and choose a behaviour.
3. Fill in the details that appear below it, then press **Save**.

| Behaviour | What a click does |
|---|---|
| **Menu** (default) | Opens the drill menu at the pointer. |
| **Cross-filter** | Sets dashboard filters to the clicked values. |
| **Custom URL** | Opens an address you define in a new browser tab. |

The setting belongs to the card, not to the chart, so the same chart can behave differently on two dashboards. Switching behaviour resets the details of the previous one.

Clicks work on bars, points and slices of the chart types that have dimensions, on maps, on the value of a number card, a gauge or a progress bar, and on grouping cells of a table or pivot table. A table that lists raw rows with no grouping does not respond to clicks. In edit mode clicks select the card instead.

## The drill menu

With **Menu**, clicking a value opens a small menu with up to two kinds of entries.

| Entry | What it does |
|---|---|
| **Filter by *column* is *value*** | Sets the dashboard filter that is connected to that column to the clicked value. One entry is offered for each dimension of the clicked point (for a stacked bar, both the x value and the series). For a time-grouped date it reads "*column* ≥ *start* and < *end*", and the filter gets the start of the period. |
| **See these records** | Opens a dialog titled "Records where *column* = *value*" with the matching rows of the underlying dataset, narrowed by the card's active dashboard filters (including a value set by cross-filtering). |

The menu names a column as the card draws it: the chart's own **Column title**, else the dataset's **Display name**, else the database name.

**Filter by** needs a connected filter. If no filter on the dashboard is connected to the clicked column, the entry closes the menu and nothing else happens. A filter holds a single value, so only the first condition of a bucketed value is used.

**See these records** shows all columns of the chart's dataset for the first 1000 rows that match the clicked value and the dashboard filters connected to that card. A filter connected to a different card does not apply, and a filter with no value adds no condition. A click on a number card has no dimension and offers only **See these records**, titled "All records".

The menu opens at the pointer. Near the right or bottom edge of the window it moves left or up so that it stays whole, 8 px inside the window.

## Cross-filter

Cross-filtering turns a chart into a filter control: click a bar and every card connected to the filter reloads.

1. Add the filters you want to set and connect them to the cards ([Dashboard filters](./filters)).
2. On the chart card that will be clicked, set **On click** to **Cross-filter**.
3. The panel lists one row per dashboard filter, labelled "*filter name* ←". For each filter you want the click to set, choose the **column of this chart** whose value goes into it; leave **none** for the others.

![The settings of a chart set to Cross-filter, with a row for each filter](/img/platform/dashboards/edit-card-settings.png)

When a viewer clicks a bar, each mapped filter takes the value of the clicked point in the chosen column. All mapped filters change in one step, so the chips update together and the address carries every new value. In the demo, clicking the **1-URGENT** bar of **Revenue by priority** sets the **Priority** filter to `1-URGENT`:

```text
.../dashboards/<id>?priority=1-URGENT
```

Details to know:

- The columns offered are the chart's dimensions and plain columns, exactly as for connecting a filter.
- A click on a point that has no value for a chosen column leaves that filter unchanged.
- With **Auto-apply filters** off, the click is held as a draft until you press **Apply** ([Use filters and URL parameters](./using-filters#auto-apply-and-the-apply-bar)).
- A cross-filter replaces the filter's value; it does not add to a multi-value selection.

## Custom URL

A custom URL makes a value a link to another system, such as a ticket search or another dashboard.

1. Set **On click** to **Custom URL**.
2. Type the address in **url template**, for example:

```text
https://tickets.example.com/search?priority={{value}}
```

When a viewer clicks, Egret fills in the placeholders and opens the result in a new tab (without sending a referrer).

| Placeholder | Replaced by |
|---|---|
| `{{value}}` | The value of the first dimension of the clicked point |
| `{{column_name}}` | The value of that dimension of the clicked point, for example `{{orderpriority}}` |
| `{{slug}}` | The current value of the dashboard filter with that slug, written as for text cards |

Every inserted value is URL-encoded (as by `encodeURIComponent`), so a value such as `a b&c=d#e` arrives at the other system as that exact text instead of breaking the link or adding parameters. Write the template without encoding the placeholders yourself. A filter with several values is inserted as its comma-separated text (`a, b`), encoded as a whole. The final address must start with `http://` or `https://`; anything else is blocked and the click does nothing. A template that is empty does nothing.

## Hover tools on every card

These do not depend on **On click**.

| Tool | Where | What it does |
|---|---|---|
| Pencil, **Edit question** | Top right of the card, on hover | Opens the chart in the chart editor. Also the card title is a link to it. |
| Download | Next to the pencil | Opens the data export ([Export, reports and print](./export-and-reports)). |
| Info icon | After the title | Opens the card description, if one is set. |

## Limits and known issues

- A cross-filter cannot add to a multi-value selection; it replaces it.

## Further reading

- [Dashboard filters](./filters)
- [Cards and card settings](./cards)
- [Use filters and URL parameters](./using-filters)
