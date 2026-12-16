---
sidebar_position: 6
---

# Release notes

Changes in the platform that clients, pipeline authors and operators may need to react to, newest first.

## 2026-12-16 — dbt pipelines: external assets and asset conditions (G2)

- **External assets and AND/OR asset conditions.** A project can declare `ext.` assets that no Egret step produces, publish their partitions through the API, use them in `wait_asset` with `all` / `any` conditions, and start pipelines from an `asset` trigger with `all` / `any` conditions. Publishing needs the new workspace permission `dbt:asset:publish` (`ws_admin` and `ws_editor` by default; a service account gets it only by explicit grant; the grant covers every environment of every project, production included). See [External assets and conditions](../explore/dbt-studio/pipelines#external-assets-and-conditions).
- **`kind: asset` trigger API change.** In `DbtPipelineTrigger`, `asset` is now optional (nullable) and a new optional `condition` holds an `AssetCondition` (a leaf, `all` or `any`). Existing requests and pipeline files that send `asset: <name>` stay valid: it is the single-leaf sugar form. A client reading a trigger must handle a missing or `null` `asset`: a `condition:` trigger has `asset: null` (or absent) and `condition` set; the two are mutually exclusive.
- **One run per partition.** Every asset trigger — a single `asset:` trigger included — starts a given pipeline at most once per partition, even if that run failed. Republishing a partition does not start downstream again; rerun or backfill the downstream pipeline for that partition. See [Start a pipeline from an asset condition](../explore/dbt-studio/pipelines#start-a-pipeline-from-an-asset-condition).
