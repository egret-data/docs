---
sidebar_position: 9
---

# Legacy workflows

The legacy workflow pages (flows, executions, namespaces, triggers) are now **read-only**. They remain for browsing existing multi-step flows and their executions; new jobs are built as [pipelines](../explore/dbt-studio/pipelines).

![Legacy workflows under Pipelines](/img/platform/workspace-settings/workflow-engine-light.png)

## Open it

There are two ways in, and both open the same page:

- **Manage → Workspace settings → Pipelines → Legacy workflows**.
- In the [Pipelines app](../explore/dbt-studio/pipelines-app), the **Legacy** group at the bottom of the menu has **Legacy workflows**.

The page opens on **Flows**.

- The sidebar no longer has a **Workflows** group. **Pipelines** replaces it for scheduled work.
- A banner at the top says *Legacy workflows are read-only: you can look at flows and executions and switch triggers on or off, but not create or edit flows. Build new jobs as pipelines.* and links to **Pipelines**.

## What you can still do

- Browse flows and open one to read its source (the tab is called **Source**).
- Switch a flow's triggers on or off (needs `workflow:manage`).
- Open executions and see their logs and outputs.
- Browse namespace files and KV keys; every write action is disabled with the read-only sentence.

## Read-only execution and Trash

In an execution, the write actions are disabled with the read-only reason shown once under the buttons; **Kill** and **Unqueue** remain enabled.

![An ended execution with the read-only reason printed once under the disabled actions](/img/platform/workspace-settings/legacy-execution-light.png)

The Trash lists trashed flows with **Restore** and **Delete permanently** disabled:

![The Trash with Restore and Delete permanently disabled](/img/platform/workspace-settings/legacy-trash-light.png)

## What was removed

- **New flow** is gone from the list and the empty state; `flows/new` redirects to the flow list.
- The flow editor is read-only: no Save, Create version, Run or Delete.
- Execution write actions (Restart, Pause, Replay, Edit labels, Delete, Force run), task-run action menus, Delete logs, Trash restore and delete, starting a backfill, and namespace file and KV writes are disabled. **Kill** and **Unqueue** still work, as do trigger on/off switches and pausing, resuming or deleting a running backfill.

## Addresses

The legacy workflows pages live under `/explore/{workspace}/settings/pipelines/legacy-workflows` (for example `/explore/{workspace}/settings/pipelines/legacy-workflows/flows`).

Old addresses under `/explore/{workspace}/settings/advanced/workflow-engine/...` and `/explore/{workspace}/workflows/...` redirect to the same page under `/explore/{workspace}/settings/pipelines/legacy-workflows/...` for two releases. The rest of the path, the query string and the anchor are kept.

## Permissions

The section needs `workflow:manage` and the **Workflows** module on. Without `workflow:manage` the page shows *The workflow engine needs the workflow:manage permission.* See [Workflows runtime](../workflows/runtime) for what each role gets.

## Further reading

- [Workflows concepts](../workflows/concepts)
- [Pipelines](../explore/dbt-studio/pipelines)
