---
sidebar_position: 8
---

# Concurrency pools

:::warning Not available yet
Concurrency pools are **not enabled** on the platform server. The four pool routes (list, create, change, delete) answer `501 not_implemented` after their permission check. Nothing on this page can be done today. It describes what the screen is for and what you see until pools are switched on, and it waits for the platform branch that builds them to land in platform main.
:::

A pool is meant to cap how many runs of the pipelines that use it go at once, for example to keep several pipelines from writing to the same lake or warehouse together. A pipeline names its pool in its file. Until pools exist, pipelines run without a shared limit.

## What you see today

**Manage → Workspace settings → Concurrency pools** opens (you need `dbt:read`; the item is hidden without it). The page has its title and description, and in place of the list it says **Pools are not available on this server yet.** There are no pool rows, no slot numbers, and no way to create, change or delete a pool.

The **New pool** button is drawn on the page, but there is nothing behind it that can save a pool. This page has no screenshot because the screens that exist in the platform code were only tried on a mock of the API, with sample pools that a real server cannot return.

## Permissions

| Action | Permission |
|---|---|
| See the page | `dbt:read` |
| Create, change, delete a pool (when pools exist) | `dbt:manage` |

`dbt:manage` is defined for managing pools, but there is nothing to manage yet. Today it is what lets someone create, change and delete dbt projects and attach a git credential to one.

## Limits and known issues

- Pools are not available: list, create, change and delete all answer `501 not_implemented`.
- A pool named in a pipeline file is not checked, and does not limit anything.

## Further reading

- [Pipelines](../explore/dbt-studio/pipelines)
- [Permissions reference](../reference/permissions)
