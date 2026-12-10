---
sidebar_position: 8
---

# Concurrency pools

A pool caps how many runs of the pipelines that use it go at once. Use one to keep several pipelines from writing to the same lake or warehouse together. Pipelines without a pool run without a shared limit. Pools belong to the workspace; a pipeline names its pool in its file.

![Concurrency pools](/img/platform/workspace-settings/pools-light.png)

## Open the pools

Go to **Manage → Workspace settings → Concurrency pools**. You need `dbt:read` to see them; the section only shows for people who have it.

Each row shows the pool's name, its **Production slots** and **Staging slots** (used of total, and how many runs wait), and the pipelines that use it.

## Create or change a pool

1. Press **New pool**.
2. Give it a name (it cannot be renamed later) and an optional description.
3. Set **Production slots** and **Staging slots**. Slots are how many runs may hold the pool at once.
4. Press **Save**.

![New pool](/img/platform/workspace-settings/pool-new-light.png)

You can lower slots below the number in use. The dialog says so, and the new limit applies as runs finish; nothing is stopped.

A name that is taken, or a slot count that is not valid, is refused on the form with the reason.

## Delete a pool

A pool nothing uses can be deleted; this cannot be undone. If a pipeline still uses it, the dialog names the pipelines. Move them to another pool first.

![A pool in use cannot be deleted](/img/platform/workspace-settings/pool-in-use-light.png)

## Permissions

| Action | Permission |
|---|---|
| See pools | `dbt:read` |
| Create, change, delete | `dbt:manage` |

Buttons you may not use stay visible but disabled; hover for the permission needed.

## Limits and known issues

- Pools are shown on a mock until the pipelines API lands; on a server without it the page says *Pools are not available on this server yet.*

## Further reading

- [Pipelines](../explore/dbt-studio/pipelines)
- [Permissions reference](../reference/permissions)
