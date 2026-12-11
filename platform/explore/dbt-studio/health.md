---
sidebar_position: 17
---

# Health (preview)

**Health** answers one question for a dbt environment: is the data fine today? It shows what broke, whether sources are fresh, which daily partitions ran, and which models are slowest. Open it from **dbt → Health** in the sidebar. The same four summary cards also sit at the top of the dbt **Home** page.

:::warning Preview: part on real data
Summary, project health and failures answer from real runs: every run records each model, test and seed result, and the last 30 days of finished runs are imported once at start. **Freshness** of sources is real too: a job step `dbt source freshness` writes `sources.json` and the run stores the result per source. The **Partitions** grid is not on the server yet (an empty grid), and model freshness is not either, and **Rerun** is off until pipelines land. The screenshots below come from the built-in mock.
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

Sources and models with a freshness policy, worst first: error, warn, unknown, fresh. Columns: **Checked**, **Last data**, **Late by** and the policy (for example "warn 6h · error 12h"). **Check now** runs a freshness check for one row and needs `dbt:job:run` (and a place on the environment's access list, if it has one). It queues one `dbt source freshness` run of kind `freshness` and answers its run id. The run belongs to no job: it is not counted with the environment's jobs, is not the environment's state, is left out of the totals above, and is deleted with the environment. It shows in **Runs** with its kind. It answers `409 freshness_not_configured` for a source with no `freshness` rule, `409 freshness_check_running` while a check of that environment runs, and `409 not_pinned` when no release is deployed to the environment.

To write a rule, the page asks the server for a snippet (`dbt:develop`): it answers the YAML (`warn_after` and `error_after` as `{count, period}` in whole days, else hours, minutes or seconds, plus `loaded_at_field`), the file of the source, and `insert` or `replace` depending on whether the source already has a rule. It writes nothing. Only sources and the `loaded_at_field` measure are supported; the line is not known. Until a source has been checked it shows *unknown*; a source with no `freshness` rule in dbt shows *not configured* and is not an error.

### Limits and permissions

- A source shows *unknown* until a job runs the `dbt source freshness` step: no step, no result.
- Read only the first 50 MiB of `sources.json`. A result counts only if its id is a source of the release; names are cut at 200 characters and one file adds at most 5000 results. Anything else is ignored.
- The freshness lag chart keeps 30 daily points. Alerts and results are kept for `history_retention_days` (default 180).

| What | Needs |
| --- | --- |
| Health page | `dbt:read` and `dbt:run:read` |
| Catalog and the freshness API (list and a node's freshness) | `dbt:read` |
| The `freshness_late` Inbox item | `dbt:run:read` |
| **Check now** | `dbt:job:run` |

When a source turns late (warn or error), one `freshness_late` item lands in the Inbox of everyone with `dbt:run:read`. It is told once: later runs that stay late add nothing, and it is told again only after the source was fresh in between. Fresh closes it.

## Partitions and runs

A 7-day grid per pipeline with daily partitions. If no pipeline has partitions in the environment, the section says so.

## Slowest models

Build time per model with a sparkline. Build time is what dbt measured. CPU and bytes scanned are not measured.

![The Health page at a narrow width in dark theme](/img/platform/dbt-studio/health-dark.png)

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
- Model freshness, partitions and **Rerun** are not on the server yet.

## Further reading

- [Runs](./runs)
- [Pipelines](./pipelines)
- [Catalog](./catalog)
