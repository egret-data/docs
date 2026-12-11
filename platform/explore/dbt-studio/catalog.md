---
sidebar_position: 18
---

# Catalog (preview)

The **Catalog** lists every model, source, seed and snapshot of the release an environment runs, and how each one is doing: last build, tests, freshness and build time. Open it from **dbt → Catalog** in the sidebar. Click a name to open the node's page.

:::warning Preview: runs on sample data
The Catalog endpoints answer `501 not_implemented` on the server for now, so the screen shows **The catalog is not available on this server yet.** The screenshots below come from the built-in mock, not from a real project. Nothing here is verified against real runs.
:::

![The Catalog list in light theme](/img/platform/dbt-studio/catalog-list-light.png)

## The list

Pick the **Project** (when there is more than one) and the **Environment**; the environment defaults to production and is kept in the URL (`?env=`). Columns: **Name**, **Status**, **Owner**, **Materialization**, **Last build**, **Tests**, **Freshness** and **Build time, 7 days**. The list loads 50 nodes at a time; press **Load more** for the next page.

| Filter | Options |
|---|---|
| Search | Name or owner. Press Enter |
| **Type** | model, source, seed, snapshot |
| **Status** | Failing, Tests failing, Tests warn, Late, OK, Unknown, Not run |
| **Layer** | staging, intermediate, marts |
| **Owner** | The owners found in the list |

**Clear filters** resets them. An environment with no release shows **No release in … yet** and a link to **Open Deploy**.

![The Catalog list at a narrow width in dark theme](/img/platform/dbt-studio/catalog-list-narrow.png)

## A node

The page header shows the node's status, its type, materialization, contract and owner, and the table it publishes (for example `lake.prod.orders_enriched`). **Alert me** opens [New dbt alert](../alerts-and-reports/dbt-alerts) for this node. **Open in Studio** opens the project's Studio. The environment picker changes which environment's state you see. The tab is kept in the URL (`?tab=`).

### Overview

Owner, layer, grain, unique key, partition, access, file and tags; the description; **Last 7 days** (runs, success rate, median build time, rows of the last build) with a link to the last run; and a **Columns** table with type, description and the tests on each column.

![A node's Overview tab](/img/platform/dbt-studio/catalog-node-overview.png)

### Runs

Build time per day for the last 14 days as bars (a failed day is red), dashed lines where a release was deployed, and a table of the runs with an **Open run** link.

![A node's Runs tab](/img/platform/dbt-studio/catalog-node-runs.png)

### Tests

Every test on the node with its column, severity, last result (with the number of failed rows) and the last results as dots.

![A node's Tests tab](/img/platform/dbt-studio/catalog-node-tests.png)

### Freshness

The current state, the policy (for example "warn 6h · error 12h") and the file and line it is written at, and the lag over the last 14 days.

![A node's Freshness tab](/img/platform/dbt-studio/catalog-node-freshness.png)

A freshness policy lives in the project's YAML. On a **source**, **Add freshness policy** (or **Change freshness policy**) asks for the **Warn after** and **Error after** limits and, optionally, the **Load-time column** the age is measured from. Leave the column empty to use the one the source already names as its `loaded_at_field`; if it names none, the server asks you for one. Then it shows the exact lines to paste and the file to paste them in. It saves nothing: the policy takes effect when you merge the change and deploy.

A freshness rule can be written for a source only. On a model, seed or snapshot the same button opens a short note saying so and offers no YAML; set the rule on the source it reads from.

![What a model's Freshness tab says when you add a policy](/img/platform/dbt-studio/catalog-freshness-model.png)

Rules: a limit is a whole number above zero, at least one limit is set, and **Warn after** is shorter than **Error after**.

![The YAML shown by Add freshness policy](/img/platform/dbt-studio/catalog-freshness-snippet.png)

### Lineage

The graph of two levels upstream and downstream of the node, with the health of each neighbour below it. Double-click a node in the graph to open its page.

![A node's Lineage tab](/img/platform/dbt-studio/catalog-node-lineage.png)

### Cost

Build time only: the median over 7 days, the last build and a small chart. Build time is measured by dbt. Engine cost (CPU, bytes) is not measured yet.

## Links from Health

On [Health](./health), a failing model, the model behind a failing test and a late source link to their Catalog page.

## Permissions

| Permission | What it allows |
|---|---|
| `dbt:read` | See the Catalog and a node (the Overview, Freshness and Lineage tabs) |
| `dbt:run:read` | The **Runs**, **Tests** and **Cost** tabs of a node. Without it these tabs are shown locked, and the tooltip names the permission |
| `dbt:develop` | **Add** or **Change freshness policy**. Without it the button is disabled, and the tooltip names the permission |

## Limits and known issues

- Preview: the server routes are not implemented yet; the screens have only been exercised against the mock.
- **Open in Studio** opens the project, not the node's file.
- A test has no page of its own; it shows in the **Tests** tab of the model it guards.

## Further reading

- [Health](./health)
- [Runs](./runs)
