---
sidebar_position: 8
---

# Concurrency pools

:::warning Not turned on in this version
Concurrency pools are **not turned on in this version**; they are planned for a later release ([platform #1132](https://github.com/egret-data/platform/issues/1132)). Nothing on this page can be done today. It describes what the screen is for and what you see until pools are turned on.
:::

A pool is meant to cap how many runs of the pipelines that use it go at once, for example to keep several pipelines from writing to the same lake or warehouse together. A pipeline names its pool in its file. Until pools exist, pipelines run without a shared limit.

## What you see today

**Manage → Workspace settings → Pipelines → Concurrency pools** opens (you need `dbt:read`; the item is hidden without it). The page has its title and description, and in place of the list it says **Pools are not turned on in this version**. There are no pool rows, no slot numbers, no **New pool** button and no way to create, change or delete a pool.

The page shows no sample data. The screenshots are under [Pipelines](../explore/dbt-studio/pipelines#pools-are-not-turned-on-in-this-version).

The list of pools, with slots in use, runs waiting and the pipelines that use each:

![Concurrency pools list, light theme](/img/platform/dbt-studio/pools-light.png)

## A pool's page

The screens below are built and tested against the agreed API; the server still answers `501` until pools are turned on, so you cannot see them on a real workspace yet.

Click a pool's name in the list to open it. The page shows, for **Production** and **Staging**, how many slots the pool has, how many are in use and how many runs wait. Under that:

- **Holding a slot** lists the runs that hold a slot now: run (a link to the run), pipeline, environment, the order in which they took a slot, and since when.
- **Queue** lists the runs waiting for a slot, in the order they will get one, with the pipeline, environment, place and how long each has waited.
- **Used by** links to the pipelines that name the pool.

A pool that does not exist says **This pool does not exist**; you need `dbt:read` to open the page.

On a server where dbt is not switched on (`503 dbt_not_configured`), the list and a pool's page both say "dbt is not switched on for this server" and ask an administrator to configure the part that runs dbt sessions; they show no numbers and no buttons.

![Pools on a server where dbt is not switched on, light theme](/img/platform/dbt-studio/pools-not-configured-light.png)

![Pool page, light theme](/img/platform/dbt-studio/pool-detail-light.png)
![Pool page, dark theme](/img/platform/dbt-studio/pool-detail-dark.png)

## Slots and errors

A pool has 1 to 256 slots per environment type. The form refuses anything else, and the server answers `slots_invalid`. Other errors: `pool_exists` (the name is taken) and `pool_in_use`, which lists the pipelines that still use the pool; change those first, then delete. Without `dbt:manage` the **New pool**, edit and delete buttons stay visible but disabled, with the reason.

A run held back by a pool has the status **Waiting** and says which pool and place it holds; see [Runs](../explore/dbt-studio/runs).

![A run waiting for a pool, light theme](/img/platform/dbt-studio/run-waiting-light.png)
![A run waiting for a pool, dark theme](/img/platform/dbt-studio/run-waiting-dark.png)

## Permissions

| Action | Permission |
|---|---|
| See the page | `dbt:read` |
| Create, change, delete a pool (when pools exist) | `dbt:manage` |

`dbt:manage` is defined for managing pools, but there is nothing to manage yet. Today it is what lets someone create, change and delete dbt projects and attach a git credential to one.

## Limits and known issues

- Pools are not turned on in this version: the page shows only that message.
- A pool named in a pipeline file is not checked, and does not limit anything.

## Further reading

- [Pipelines](../explore/dbt-studio/pipelines)
- [Permissions reference](../reference/permissions)
