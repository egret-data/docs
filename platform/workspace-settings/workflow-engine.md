---
sidebar_position: 9
---

# Workflow engine

The Workflows area (flows, executions, namespaces, triggers) now lives under **Advanced** in Workspace settings. DBT pipelines are the main way to schedule data work; the workflow engine stays for multi-step jobs that are not dbt.

![Workflow engine under Advanced](/img/platform/workspace-settings/workflow-engine-light.png)

## Open it

Go to **Manage → Workspace settings → Advanced → Workflow engine**. The page opens on **Flows**; every Workflows page keeps its tabs and works as before, now under this path.

- The sidebar no longer has a **Workflows** group. **Pipelines** (the [Pipelines app](../explore/dbt-studio/pipelines-app)) replaces it for scheduled dbt work.
- Old addresses (`/explore/<workspace>/workflows/...`) redirect to the same page under **Advanced → Workflow engine**, keeping the query and anchor, so saved links and bookmarks still work.
- A banner at the top says *Pipelines are managed from Data processing. Flows owned by releases are read-only here.* and links to **Pipelines**.

## Permissions

The section needs `workflow:manage` and the **Workflows** module on. Without `workflow:manage` the page shows *The workflow engine needs the workflow:manage permission.* See [Workflows runtime](../workflows/runtime) for what each role gets.

## Further reading

- [Workflows concepts](../workflows/concepts)
- [Pipelines](../explore/dbt-studio/pipelines)
