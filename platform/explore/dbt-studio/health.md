---
sidebar_position: 17
---

# Health (preview)

**Health** answers one question for a dbt environment: is the data fine today? It shows what broke, whether sources are fresh, which daily partitions ran, and which models are slowest. Open it from **Operate → Health** in the Pipelines app. Three of the same summary cards (Tests, Freshness and Build time) also sit on the dbt **Home** page, beside the pipeline cards.

:::warning Preview: part on real data
Summary, project health and failures answer from real runs: every run records each model, test and seed result, and the last 30 days of finished runs are imported once at start. **Freshness** of sources is real too: a job step `dbt source freshness` writes `sources.json` and the run stores the result per source. The **Partitions** grid shows the last 7 days of each pipeline that has a partition scheme, and a model answers freshness *not configured*, because a rule is written for sources only. **Rerun** is real: it uses the pipeline run routes (see [Run now and rerun](./pipeline-run-now#rerun)). The screenshots below come from the built-in mock. A server where dbt is not switched on answers `503 dbt_not_configured`.
:::

![The Health page in light theme, with summary cards, failures and freshness](/img/platform/dbt-studio/health-light.png)

## Scope

At the top, pick the **Projects** project, the environment, and the day. The environment defaults to production, and the choice is kept in the URL (`?env=`). Use ‹ and › to move one day. A **Viewing** banner with a **Today** button shows when you are not on today. Days are UTC. A day older than the history kept shows only what is left; a future day is refused.

## Summary cards

Four cards on the Health page: **Pipelines**, **Tests**, **Freshness** and **Build time**. On **Home** the **Pipelines** card is left out, because the pipeline cards already show it. Each links to the section of the page that explains it. The **Pipelines** card counts the pipelines in the release an environment pins, and a pipeline is *failing* by one rule everywhere (see [What counts as failing](#what-counts-as-failing)). They refresh every minute. A project with no release shows **No dbt project yet** or an **Open Deploy** link instead of numbers.

![The dbt Home page: three pipeline cards, then the Tests, Freshness and Build time cards](/img/platform/dbt-studio/health-home-strip.png)

The three health cards on **Home** need the `dbt:run:read` permission and are left out without it.

## What broke

Failed models and tests of the day, with **Failing since** and a **Rerun** button that reruns from the failed step. **Rerun** is disabled, with the reason as a tooltip, if you cannot rerun. A clean day shows **Nothing failed**. Use **Show all failures** and **Load more** to page through the full list.

## Is data fresh

Sources and models with a freshness policy, worst first: error, warn, unknown, fresh. Columns: **Checked**, **Last data**, **Late by** and the policy (for example "warn 6h · error 12h"). **Alert me** on a failure or freshness row opens [New dbt alert](../alerts-and-reports/dbt-alerts) for that node (needs `alert:manage`). **Check now** runs a freshness check for one row and needs `dbt:job:run` (and a place on the environment's access list, if it has one). It queues one `dbt source freshness` run of kind `freshness` and answers its run id. The run belongs to no job: it is not counted with the environment's jobs, is not the environment's state, is left out of the totals above, and is deleted with the environment. It shows in **Runs** with its kind. It answers `409 freshness_not_configured` for a source with no `freshness` rule, `409 freshness_check_running` while a check of that environment runs, and `409 not_pinned` when no release is deployed to the environment.

![Check now on raw.orders: the row is Fresh and a note says the check started](/img/platform/dbt-studio/health-check-now-done.png)

If the server has no job executor, **Check now** answers `503 dbt_not_configured` and a message says **dbt Studio is not switched on for this server. An administrator needs to configure the part that runs dbt sessions.** The table does not change, and trying again does not help until an administrator turns it on. **Rerun from failed** says the same. A server older than this version answers `501`, and the message says **Check now is not available on this server yet.**

![Check now on a server without a job executor: a message says dbt Studio is not switched on and the table is unchanged](/img/platform/dbt-studio/health-check-now-unavailable.png)

If the source has no freshness rule, the answer is `409 freshness_not_configured` and the message says **This source has no freshness rule, so there is nothing to check.** If a check is already running, it says **A freshness check is already running here.** (`409 freshness_check_running`).

![Check now on a source without a freshness rule: a message says there is nothing to check](/img/platform/dbt-studio/health-check-now-no-rule.png)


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

A 7-day grid per pipeline with daily partitions, counted in the pipeline's own time zone. A pipeline without a partition scheme has a row with no cells. If no pipeline has partitions in the environment, the section says so.

### What counts as failing

A pipeline is **failing** in an environment when the latest finished run of that pipeline there ended in error or timed out **within the last 7 days**, **or** when any partition of the last 7 days is *failed*. A later successful run ends the first reason, and a failed run older than 7 days that nothing re-ran no longer counts. A pipeline without partitions is judged by its latest run alone. A cancelled run is neither.

The **Pipelines** card (*failing of total*) and the health of each project in the Home list use this same rule, so they agree. A project row is *failing* when a model, seed or snapshot of the day failed to build, when the latest finished run of an enabled job (any age) failed, or when a pipeline is failing. It is *degraded* when only tests failed or warned, and *ok* otherwise.

A row says why a pipeline is failing when its latest run in the last 7 days failed, next to its cells, or instead of them for a pipeline without a partition scheme:

- **Latest run failed** or **Latest run timed out**, and how long ago it finished.
- The short error, when the run recorded one. It is shown as plain text on one line; hover to read it in full. Secret values in it, such as passwords and tokens, are masked before it is shown. The masking works on the text alone, so it has limits:

  - After a short label such as `pw`, `pass` or `session_id` (also written with spaces around `=` or `:`), a value of up to six digits is still shown, because dbt prints counts like `PASS=3`. From seven digits it is masked (`session_id=1234567890` shows `session_id=***`).
  - An unquoted password with a space (`password=hunter two`, or `hunter\ two`) is masked together with the words after it (up to four words in all), until one is part of an ordinary message (`failed`, `expired`, `and`), a `key=value` or a closing character such as `,`. A password with a space in quotes is always masked to the closing quote.
  - A `Basic` credential is recognised by the shape of base64 (`Basic Zm9v`, `Basic dXNlcjpwYXNz`). A plain word or name after `Basic` (`Basic OAuth`, `Basic McDonald`) is kept. Unpadded base64 made of letters only, with a length that is not a multiple of 4, can be shown.
  - Labels are matched by name: common ones such as `password`, `passw0rd`, `passcode`, `token`, `secret`, `api_key`, `private_key` and `auth=` are masked, but a name the list does not know is not. A short label such as `pass` or `pw` also masks a harmless value (`pass=ok` shows `pass=***`), because a word cannot be told from a password.
  - Labels are read as ASCII: a full-width spelling such as `ＰＷ=` or a look-alike letter is not recognised. In an ODBC string a password that contains a comma (`Pwd=a,b`) is masked as one value, but a value split by spaces is not.
- **Open the run**, a link to that run.

A pipeline with no cells and no failed run is listed as before. A run that failed and was followed by a good run shows no message. The same holds when a single partition failed but the latest run succeeded: Health shows no last-run message for that pipeline, and the failed partition is visible only in the partition grid.

![A pipeline whose latest run failed, in Partitions and runs](/img/platform/dbt-studio/health-partitions-failed.png)

## Slowest models

Build time per model with a sparkline. Build time is what dbt measured. CPU and bytes scanned are not measured.

![The Health page at a narrow width in light theme](/img/platform/dbt-studio/health-narrow.png)

![The Health page in dark theme](/img/platform/dbt-studio/health-dark.png)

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
- Model freshness is not configured (a rule is written for sources only), and a pipeline with a partition scheme but no run yet shows only *missing* cells. **Rerun** works for a failed pipeline run; a job run, a CI run or a backfill's own run is not rerun there (`409 run_not_rerunnable`).

## Further reading

- [Runs](./runs)
- [Pipelines](./pipelines)
- [Catalog](./catalog)
