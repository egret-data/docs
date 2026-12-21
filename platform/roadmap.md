---
sidebar_position: 13
---

# Roadmap

Plans change; this page shows direction, not dates.

| Release | Goal | Status |
|---|---|---|
| R1 dbt finish | Finish P4.4 and P4.5 (backfill, health, data diff, freshness, alert); close, e2e, docs and screenshots | Done |
| R1.5 Migrate from Airflow + Cosmos | Parity with what Airflow 3 + Cosmos give a data engineer, plus a migration path. P0: migration importer/guide, dbt inside larger Workflows flows, assets from outside dbt with AND/OR conditions, wait-until steps, automatic retries, deadline alerts, pools, StarRocks adapter and dbt version choice, `run-operation`. Then P1 (partitions beyond daily, parallel steps, Slack notify, OpenLineage/artifact export, Iceberg maintenance). Gaps: `docs/en/reviews/-dbt-data-engineer-gap-analysis.md` | Done |
| R2 Polish pass, area by area | For each area: Explore (SQL Lab, datasets, charts, dashboards), alerts/reports, Data API, Data Apps, Workflows, Governance (incl. real Data Lineage), Control plane, Workspace settings. Per area: UX audit per role (DE, DA, DG, biz, dev), fix all its open KI, consistent UI, docs and screenshots refreshed | In progress |
| R3 Production-ready | Production Helm topology, HA/replicas, backup/restore, upgrade guide, hardening, observability; CI free of flakes | In progress |
| R4 Community | 10-minute first run, contributor guide, good-first-issues, public roadmap, docs per role | In progress |
| R5 Egret Sheets (connected spreadsheet) | New feature for biz users and DA, inspired by Row Zero (see §3a). Spreadsheet on governed lakehouse data, no copy to laptops | Planned |
| Later | dbt: Egret-managed repos, autofix; workflows: realtime plugin triggers | Planned |
