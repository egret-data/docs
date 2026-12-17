---
sidebar_position: 22
---

# Migration conformance suite

The conformance suite checks that a project moved from Airflow + Cosmos to Egret gives the same results on both sides. It runs the Egret pipeline on a fresh stack, compares what it produced with results recorded once from Airflow, and writes a report. It lives in the platform repository under `tests/conformance/`. Use this page to run it, read a report, add a project, or record golden results.

:::warning
The default drivers are real: `lib/stack` starts one Docker Compose stack per run (Postgres, Trino behind TLS, a Git host stub and Egret with the process job executor, no fixed host ports) and removes it with its volumes afterwards, and `lib/drive` logs in, creates the connection, project and environment, runs the scenario's dbt jobs and collects tables and nodes from the run's `run_results.json`. The Airflow golden recorder (`lib/golden`) does not exist yet, so no project has recorded golden results and every run ends with exit code 2 (golden missing). A red run is the intended state until golden results are recorded; the suite never reports a pass on empty input.
:::

## How a run works

```sh
tests/conformance/run.sh <project>
```

1. **Golden check.** `golden/tables.json`, `golden/nodes.json` and `golden/assets.json` must exist and have content. Otherwise the run stops with exit code 2 before it starts anything.
2. **No-Airflow guard.** The run stops with exit code 4 if an Airflow container, process or pod exists. Normal runs never start Airflow.
3. **Provision.** A fresh stack with a unique name and schema prefix per run.
4. **Scenario.** Each step in `scenario.yaml` runs under its own `timeout_s` (default 600 s). A step that fails or times out ends the run with exit code 5 and is named in the report.
5. **Collect, compare, report.** Nodes, assets and tables go to `out/<project>/actual/`, are compared with `golden/`, and `out/<project>/report.md` is written.
6. **Teardown.** Always, also after a failure halfway through. `CONFORMANCE_KEEP_STACK=1` leaves the stack up for debugging; the final report is still written and records the skipped teardown.

### Exit codes

| Code | Meaning |
|---|---|
| 0 | Egret matches the golden results. |
| 1 | At least one difference in tables, nodes or assets. |
| 2 | Usage error, or golden results missing or empty. |
| 3 | A step is not provisioned. |
| 4 | An Airflow container, process or pod exists. |
| 5 | Provisioning or a scenario step failed or timed out. |
| 6 | Teardown failed. A leaked stack makes a green run red. |

## What is compared

- **Tables.** Row count and an order-independent checksum. The same rows in a different order match. Columns listed under `ignored_columns` in `scenario.yaml` are dropped first. Tables are collected from every non-system schema of the engine catalog; system schemas such as `information_schema`, `_statistics_` and `sys` are excluded on StarRocks as well as Trino. On both engines, a table name that appears in more than one schema fails the run instead of being compared against the wrong table.
- **Nodes.** The outcome of each node: `success`, `fail` or `skip`. A missing or extra node is a difference.
- **Assets.** The emitted asset events, as a multiset. A missing event or an extra one on the Egret side is a difference.

## Add a project

A project folder holds `source.lock` (the pinned Git URL and commit of the Airflow project), `airflow/` (the original DAGs), `egret/pipeline.yaml` (written by hand from [Move from Airflow + Cosmos](./move-from-airflow-cosmos)), `scenario.yaml`, and `golden/`. Write each gap you find between Airflow and Egret in `egret/GUIDE_GAPS.md`; do not work around it silently.

## Record golden results

```sh
tests/conformance/run.sh --record-golden <project>
```

This is the only mode that may start Airflow. Golden files are deterministic: sorted keys, no timestamps and no run ids. Commit them in a reviewed change.

## Check the suite itself

```sh
make -C tests/conformance test     # compare and harness tests
make -C tests/conformance mutate   # breaks the harness in 69 places; every one must turn a test red
```

## CI

The `conformance` workflow runs nightly and on demand on the self-hosted runner, and on a pull request with the `run-conformance` label. It uploads `report.md`, `steps.tsv` and `compare.json`. A provision error is a red run, never a skip.

Before the harness runs, the workflow builds the stack images for the matrix project with `tests/conformance/ci-build-images.sh`: it pulls the base images pinned in `lib/stack` and builds `egret-demo-egret-dbt`, `egret-demo-trino-tls` and `egret-demo-githost-stub` from the checked-out commit with the same Compose build as `just demo-dbt-up` (build-only; it never starts the demo stack). The runner keeps those images and the BuildKit caches between runs, and the builder's cargo jobs are capped for the runner's memory limit. After the harness, also on failure, the workflow removes dangling images and prunes the BuildKit cache to 20 GB; tagged base images and volumes are kept.

## Further reading

- [Move from Airflow + Cosmos](./move-from-airflow-cosmos)
