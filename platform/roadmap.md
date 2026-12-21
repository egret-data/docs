---
sidebar_position: 13
---

# Roadmap

Plans change; this page shows direction, not dates.

| Release | Goal | Status |
|---|---|---|
| R1 dbt finish | Finish dbt Studio: backfill, health, data diff, freshness and alerts, with end-to-end tests, docs and screenshots | Done |
| R1.5 Migrate from Airflow + Cosmos | Parity with what Airflow 3 + Cosmos give a data engineer, plus a migration path: a manual migration guide, non-dbt pipeline steps (SQL, script, HTTP, wait-until, notify, sub-pipeline) as a parallel graph with fan-out, external assets with AND/OR conditions, automatic retries, deadline alerts, pools, a StarRocks adapter, dbt version choice, run-operation, partitions beyond daily, a Runs grid, design approval, Slack notify, OpenLineage/artifact export and Iceberg maintenance | Done |
| R2 Polish pass, area by area | For each area: Explore (SQL Lab, datasets, charts, dashboards), alerts/reports, Data API, Data Apps, Workflows, Governance (incl. real Data Lineage), Control plane, Workspace settings. Per area: UX audit per role (DE, DA, DG, biz, dev), fix all its open known issues, consistent UI, docs and screenshots refreshed | In progress |
| R3 Production-ready | Production Helm topology, HA/replicas, backup/restore, upgrade guide, hardening, observability; CI free of flakes | In progress |
| R4 Community | 10-minute first run, contributor guide, good-first-issues, public roadmap, docs per role | In progress |
| R5 Egret Sheets (connected spreadsheet) | New feature for biz users and DA, inspired by Row Zero. Spreadsheet on governed lakehouse data, no copy to laptops | Planned |
| Later | dbt: Egret-managed repos, autofix; workflows: realtime plugin triggers | Planned |
