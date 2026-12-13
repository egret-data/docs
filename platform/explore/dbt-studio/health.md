---
sidebar_position: 17
---

# Health (preview)

**Health** answers one question for a dbt environment: is the data fine today? It shows what broke, whether sources are fresh, which daily partitions ran, and which models are slowest. Open it from **dbt → Health** in the sidebar. Three of the same summary cards (Tests, Freshness and Build time) also sit on the dbt **Home** page, beside the pipeline cards.

:::warning Preview: runs on sample data
The Health routes are real on the server (platform #1136). A server where dbt is not switched on answers `503 dbt_not_configured` instead. The screenshots below come from the built-in mock, not from a running pipeline. Nothing here is verified against real runs.
:::

![The Health page in light theme, with summary cards, failures and freshness](/img/platform/dbt-studio/health-light.png)

## Scope

At the top, pick the **Projects** project, the environment, and the day. The environment defaults to production, and the choice is kept in the URL (`?env=`). Use ‹ and › to move one day. A **Viewing** banner with a **Today** button shows when you are not on today. A day older than the history kept shows empty lists.

## Summary cards

Four cards on the Health page: **Pipelines**, **Tests**, **Freshness** and **Build time**. On **Home** the **Pipelines** card is left out, because the pipeline cards already show it. Each links to the section of the page that explains it. They refresh every minute. A project with no release shows **No dbt project yet** or an **Open Deploy** link instead of numbers.

![The dbt Home page: three pipeline cards, then the Tests, Freshness and Build time cards](/img/platform/dbt-studio/health-home-strip.png)

The three health cards on **Home** need the `dbt:run:read` permission and are left out without it.

## What broke

Failed models and tests of the day, with **Failing since** and a **Rerun** button that reruns from the failed step. **Rerun** is disabled, with the reason as a tooltip, if you cannot rerun. A clean day shows **Nothing failed**. Use **Show all failures** and **Load more** to page through the full list.

## Is data fresh

Sources and models with a freshness policy, worst first: error, warn, unknown, fresh. Columns: **Checked**, **Last data**, **Late by** and the policy (for example "warn 6h · error 12h"). **Alert me** on a failure or freshness row opens [New dbt alert](../alerts-and-reports/dbt-alerts) for that node (needs `alert:manage`). **Check now** runs a freshness check for one row and needs `dbt:job:run`. It can answer that freshness is not configured, that a check is already running, or that the server is not set up to run dbt.

![Check now on raw.orders: the row is Fresh and a note says the check started](/img/platform/dbt-studio/health-check-now-done.png)

If the server has no job executor, **Check now** answers `503 dbt_not_configured` and a message says **dbt Studio is not switched on for this server. An administrator needs to configure the part that runs dbt sessions.** The table does not change, and trying again does not help until an administrator turns it on. **Rerun from failed** says the same. A server older than this version answers `501`, and the message says **Check now is not available on this server yet.**

![Check now on a server without a job executor: a message says dbt Studio is not switched on and the table is unchanged](/img/platform/dbt-studio/health-check-now-unavailable.png)

If the source has no freshness rule, the answer is `409 freshness_not_configured` and the message says **This source has no freshness rule, so there is nothing to check.** If a check is already running, it says **A freshness check is already running here.** (`409 freshness_check_running`).

![Check now on a source without a freshness rule: a message says there is nothing to check](/img/platform/dbt-studio/health-check-now-no-rule.png)

## Partitions and runs

A 7-day grid per pipeline with daily partitions. If no pipeline has partitions in the environment, the section says so.

## Slowest models

Build time per model with a sparkline. Build time is what dbt measured. CPU and bytes scanned are not measured.

![The Health page at a narrow width in light theme](/img/platform/dbt-studio/health-narrow.png)

![The Health page in dark theme](/img/platform/dbt-studio/health-dark.png)

## Permissions

| Permission | What it allows |
|---|---|
| `dbt:run:read` | See **Health** and the Home strip |
| `dbt:job:run` | **Check now** and **Rerun** |

## Limits and known issues

- Preview: the server routes are not implemented yet.
- The screen has only been exercised against the mock.

## Further reading

- [Runs](./runs)
- [Pipelines](./pipelines)
