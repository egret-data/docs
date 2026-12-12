---
sidebar_position: 17
---

# Health (preview)

**Health** answers one question for a dbt environment: is the data fine today? It shows what broke, whether sources are fresh, which daily partitions ran, and which models are slowest. Open it from **dbt → Health** in the sidebar. The same four summary cards also sit at the top of the dbt **Home** page.

:::warning Preview: part on real data
Summary, project health and failures answer from real runs: every run records each model, test and seed result, and the last 30 days of finished runs are imported once at start. **Freshness** checks and the **Partitions** grid are not on the server yet (they show *not configured* and an empty grid), and **Rerun** is off until pipelines land. The screenshots below come from the built-in mock.
:::

![The Health page in light theme, with summary cards, failures and freshness](/img/platform/dbt-studio/health-light.png)

## Scope

At the top, pick the **Projects** project, the environment, and the day. The environment defaults to production, and the choice is kept in the URL (`?env=`). Use ‹ and › to move one day. A **Viewing** banner with a **Today** button shows when you are not on today. Days are UTC. A day older than the history kept shows only what is left; a future day is refused.

## Summary cards

Four cards: **Pipelines**, **Tests**, **Freshness** and **Build time**. Each links to the section of the page that explains it. They refresh every minute. A project with no release shows **No dbt project yet** or an **Open Deploy** link instead of numbers.

![The health cards on the dbt Home page](/img/platform/dbt-studio/health-home-strip.png)

The strip on **Home** needs the `dbt:run:read` permission and is left out without it.

## What broke

Failed models and tests of the day, with **Failing since** and a **Rerun** button that reruns from the failed step. **Rerun** is disabled, with the reason as a tooltip, if you cannot rerun. A clean day shows **Nothing failed**. Use **Show all failures** and **Load more** to page through the full list.

## Is data fresh

Sources and models with a freshness policy, worst first: error, warn, unknown, fresh. Columns: **Checked**, **Last data**, **Late by** and the policy (for example "warn 6h · error 12h"). **Check now** runs a freshness check for one row and needs `dbt:job:run`. It can answer that freshness is not configured, or that a check is already running.

## Partitions and runs

A 7-day grid per pipeline with daily partitions. If no pipeline has partitions in the environment, the section says so.

## Slowest models

Build time per model with a sparkline. Build time is what dbt measured. CPU and bytes scanned are not measured.

![The Health page at a narrow width in dark theme](/img/platform/dbt-studio/health-narrow.png)

## Permissions

| Permission | What it allows |
|---|---|
| `dbt:read` and `dbt:run:read` | See **Health** and the Home strip |
| `dbt:job:run` | **Check now** and **Rerun** |

## Limits and known issues

- A day older than the retention returns an empty list with `truncated_by_retention=true`.
- History is kept for `history_retention_days` (default 180, see [configuration keys](../../reference/configuration-keys.md)).
- Build time is the time dbt measured; there is no cost figure.
- A failing model keeps its **Failing since** across runs until it passes; a skipped model does not change it.
- Freshness, partitions and **Rerun** are not on the server yet.

## Further reading

- [Runs](./runs)
- [Pipelines](./pipelines)
- [Catalog](./catalog)
