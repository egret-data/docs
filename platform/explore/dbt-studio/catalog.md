---
sidebar_position: 18
---

# Catalog (preview)

The **Catalog** lists the models, sources, seeds, snapshots and tests of an environment's current release, with their last run. Open it from **dbt → Catalog**.

:::warning Preview: model freshness is not on the server yet
List, node detail, history, tests and lineage answer from real runs. Source **freshness** comes from `dbt source freshness` (`sources.json`); a source with no rule answers *not configured*, a model answers *not configured* until model freshness lands.
:::

## What you see

- **List**: search by name, filter by type, status, owner and layer, page with **Load more**. The release defaults to the environment's pinned release; pick another release of the same project to compare.
- **Node**: description, columns, tests attached to it, last run, and a 7-day strip.
- **History**: one point per run (status, build time, rows, release), newest first.
- **Tests**: every test on the node with its last result and failure count.
- **Lineage**: parents and children of the node.

An environment with no release shows an empty list. A release whose manifest is not stored answers **manifest unavailable** (409). A node that is not in the selected release but has run history in the environment answers 200 with `in_release=false` (its history stays readable); with no manifest and no history it is 404 `node_not_found`.

## Permissions

`dbt:read` opens the list, node and lineage. History and tests also need `dbt:run:read`. Nothing crosses workspaces: another workspace's project or node is 404.

## Further reading

- [Health](./health)
- [Runs](./runs)
