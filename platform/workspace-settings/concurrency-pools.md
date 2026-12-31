---
sidebar_position: 8
---

# Concurrency pools

A pool caps how many runs of the pipelines that use it go at once, for example to keep several pipelines from writing to the same lake or warehouse together. A pipeline names its pool in its file (`pool: <name>`). Runs beyond the cap are not refused: they wait their turn and show as **Waiting**.

**Manage → Workspace settings → Concurrency pools** lists the pools of the workspace. You need `dbt:read` to see the pools and their numbers (slots, in use, waiting); changing pools needs `dbt:manage`. Which runs hold a slot and which wait names runs, so it needs `dbt:run:read` as well, the permission the runs list asks for.

## Create a pool

1. Press **New pool**.
2. Give it a **Name**: lower case letters, digits and `_`, starting with a letter, 41 characters at most. The name cannot be changed later.
3. Set **Production slots** and **Staging slots**, each from 1 to 256. The two environment types are counted separately: a staging run never takes a production slot.
4. Optionally add a description and save.

A name already used in the workspace is refused with `pool_exists` (409). Slots outside 1 to 256 are refused with `slots_invalid` (422).

## How slots work

- A run takes a slot when it starts and gives it back when it ends in any way: succeeded, failed, cancelled or timed out.
- When every slot of its environment type is taken, the run is **Waiting** and has a place in the queue. Waiting runs are served in the order they arrived, per environment type.
- A run whose pipeline names no pool, or a pool that does not exist, is not held back.
- Opening a pool shows, to people with `dbt:run:read`, who **holds** slots (numbered in the order the slots were taken) and who is in the **queue** (numbered by place in line), with how long each has waited.

## Change a pool

You can change the description and the number of slots. Raising slots lets waiting runs start at once. Lowering slots below what is in use never stops a running run: the runs that hold slots finish, and no waiting run starts until fewer slots are in use than the new number.

## Delete a pool

A pool can be deleted only when no pipeline of a pinned release names it. Otherwise the server answers `pool_in_use` (409) with the list of pipelines; change those pipelines first. A pool that does not exist answers `pool_not_found` (404).

Deleting a pool never stops a run. A run that holds a slot keeps running and loses its slot (it no longer counts against anything). A run that is waiting for the pool stops waiting and starts at the next scheduler tick, without a limit, because a pool that does not exist holds nothing back.

The list of pools, with slots in use, runs waiting and the pipelines that use each:

![Concurrency pools list, light theme](/img/platform/dbt-studio/pools-light.png)

## A pool's page

Click a pool's name in the list to open it. The page shows, for **Production** and **Staging**, how many slots the pool has, how many are in use and how many runs wait. With `dbt:read` alone that is all: the page says that the run lists need `dbt:run:read`, and the server leaves `holders` and `queue` out of its answer. With `dbt:run:read` too, under that:

- **Holding a slot** lists the runs that hold a slot now: run (a link to the run), pipeline, environment, the order in which they took a slot, and since when.
- **Queue** lists the runs waiting for a slot, in the order they will get one, with the pipeline, environment, place and how long each has waited.
- **Used by** links to the pipelines that name the pool.

A pool that does not exist says **This pool does not exist**; you need `dbt:read` to open the page.

On a server where dbt is not switched on (`503 dbt_not_configured`), the list and a pool's page both say "dbt is not switched on for this server" and ask an administrator to configure the part that runs dbt sessions; they show no numbers and no buttons.

![Pools on a server where dbt is not switched on, light theme](/img/platform/dbt-studio/pools-not-configured-light.png)

![Pool page with dbt:read only: the counts and a note that the run lists need dbt:run:read](/img/platform/dbt-studio/pool-detail-no-run-read-light.png)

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
| See the pools, their slots and counts, and open a pool | `dbt:read` |
| See which runs hold a slot and which wait | `dbt:read` and `dbt:run:read` |
| Create, change, delete a pool | `dbt:manage` |

Creating, changing and deleting a pool is audited as `dbt.pool.create`, `dbt.pool.update` and `dbt.pool.delete`. Pools belong to one workspace: another workspace never sees them.

## Limits and known issues

- A pool named in a pipeline file that does not exist is not refused when the file is saved; its runs just run without a limit.
- A run that waits for a slot while a run on Egret's pipeline engine is `running` shows **Waiting** here; its stored status stays as the engine reports it.
- A run at the head of a queue that cannot start for another reason (for example the workspace is at its run cap) holds back the runs behind it.

## Further reading

- [Runs across the workspace](../explore/dbt-studio/runs#runs-across-the-workspace)
- [Pipelines](../explore/dbt-studio/pipelines)
- [Permissions reference](../reference/permissions)
