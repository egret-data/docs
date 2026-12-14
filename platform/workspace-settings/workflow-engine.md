---
sidebar_position: 9
---

# Legacy workflows

The legacy workflow pages (flows, executions, namespaces, triggers) live under **Pipelines** in Workspace settings. Pipelines are the main way to schedule data work; legacy workflows remain for multi-step jobs that are not pipelines.

![Legacy workflows under Pipelines](/img/platform/workspace-settings/workflow-engine-light.png)

## Open it

Go to **Manage → Workspace settings → Pipelines → Legacy workflows**. The page opens on **Flows**; every legacy workflows page keeps its tabs and works as before, now under this path.

- The sidebar no longer has a **Workflows** group. **Pipelines** (the [Pipelines app](../explore/dbt-studio/pipelines-app)) replaces it for scheduled work.
- A banner at the top says *Pipelines are managed from Data processing. Flows owned by releases are read-only here.* and links to **Pipelines**.

## Addresses

The legacy workflows pages live under `/explore/{workspace}/settings/pipelines/legacy-workflows` (for example `/explore/{workspace}/settings/pipelines/legacy-workflows/flows`).

Old addresses under `/explore/{workspace}/settings/advanced/workflow-engine/...` and `/explore/{workspace}/workflows/...` redirect to the same page under `/explore/{workspace}/settings/pipelines/legacy-workflows/...`. The rest of the path, the query string and the anchor are kept, so saved links and bookmarks still work.

## Permissions

The section needs `workflow:manage` and the **Workflows** module on. Without `workflow:manage` the page shows *The workflow engine needs the workflow:manage permission.* See [Workflows runtime](../workflows/runtime) for what each role gets.

## Further reading

- [Workflows concepts](../workflows/concepts)
- [Pipelines](../explore/dbt-studio/pipelines)
