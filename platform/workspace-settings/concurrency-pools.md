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
