---
sidebar_position: 3
---

# Start here as a data engineer

For people who model data with dbt, automate runs and pipelines, and publish endpoints to other systems.

1. **Open a project in dbt Studio.** Open the [Pipelines app](../explore/dbt-studio/pipelines-app) and read the [dbt Studio](../explore/dbt-studio) overview to edit models, preview and run `dbt build` in the browser.
2. **Connect your repository.** Attach your Git host under [Git connection](../explore/dbt-studio/git-connection) and open a [change request](../explore/dbt-studio/change-requests) for review.
3. **Set up environments and jobs.** Choose where a project deploys and which commands run in [Environments and jobs](../explore/dbt-studio/environments-and-jobs), then follow each execution in [Runs](../explore/dbt-studio/runs).
4. **Build a pipeline.** Combine dbt commands, waits and notifications in [Pipelines (preview)](../explore/dbt-studio/pipelines), then run it on demand with [Run now and rerun](../explore/dbt-studio/pipeline-run-now) or over a range with [Backfills](../explore/dbt-studio/backfills). Run now needs `pipeline:manage` and backfills need `pipeline:backfill`; both also need `dbt:job:run`. All three permissions (`pipeline:manage`, `pipeline:backfill` and `dbt:job:run`) are granted to `ws_admin` only, so `ws_editor` cannot run or backfill.
5. **Publish an endpoint.** Turn a query into a REST endpoint with the [Data API overview](../data-api/overview), [publish a version](../data-api/endpoints/publishing) and [call it with curl](../data-api/calling-endpoints).
6. **Watch data quality.** Check failures, freshness and partitions in dbt [Health (preview)](../explore/dbt-studio/health) and browse models in the [Catalog (preview)](../explore/dbt-studio/catalog).
