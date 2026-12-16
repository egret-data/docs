---
sidebar_position: 1
---

# Flows

:::note Legacy workflows are read-only
Legacy workflows are read-only in the UI and in the API: you can browse flows, their source, executions, triggers, namespaces, files and KV keys. Only **Kill**, **Unqueue**, trigger on/off switches, pausing, resuming or deleting a running backfill, and the read-only checks (`validate`, `graph`, `eval`, the flow export and source-replace previews, and the latest-execution lookup) remain. Every other write route answers `403` with code `legacy_workflows_read_only`, whatever permission the caller holds. Build new jobs as pipelines.
:::

A flow is a YAML document that describes a job: its inputs, the tasks to run and what starts it. The **Flows** page lists every flow in the workspace, and each flow has its own page with a read-only source view, a version history, its executions and its triggers.

![The Flows page listing flows grouped by namespace](/img/platform/workflows/flows-list.png)

## Find a flow

Go to **Manage → Workspace settings → Pipelines → Legacy workflows**; the page opens on **Flows**. Flows are grouped in a tree by namespace: `docs.demo` appears as `docs` and then `demo`, with the flow count in brackets. A count includes the namespaces below: on the demo stack `demo (23)` holds the 21 flows of `docs.demo` and the 2 of `docs.demo.sales`.

| Control | What it does |
|---|---|
| **Search flows** | Matches the flow id or the namespace. |
| **Namespace** | Shows one namespace, or **All**. |
| **State** | **Active**, **Disabled**, or **All**. |
| Summary line | Counts the flows that match, split into active and disabled. |
| **Trash** | Switches to the flows in the trash (see [Trash](#trash)). |

A table row shows the flow's **State**, its latest **Version** (**Draft** while no version exists), when it was last **Updated** and who it was **Created by**. Press a flow's name to open it.

## View a flow's source

There is no **New flow** button, and old `flows/new` links redirect to the flow list. Open a flow and choose the **Source** tab to read its YAML in a read-only editor. The editor shows the banner *Read only. Legacy workflows are no longer edited here; build new jobs as pipelines.*

Creating, editing, saving, versioning, running and deleting flows are disabled. Build new jobs as pipelines.

## A flow's page

Open a flow to see five tabs. The header has no actions: legacy workflows are read-only.

![A flow's page with the read-only Source editor and the Docs panel](/img/platform/workflows/flow-editor.png)

The header shows the flow id, a state chip (**Active**, or **Disabled** when the flow or its YAML says `disabled: true`), its latest version (with a **Changes since v1** badge when the saved draft differs from it) and its namespace. A flow with no version yet reads **Draft, no version yet**; it is still **Active**, because the chip says whether the flow runs and a draft runs. The info button beside the version (**What is a version?**) says: *A version is a numbered snapshot of the saved draft, to compare and restore. Runs, schedules and webhooks always use the saved draft, whether or not it has a version.*

| Tab | What it shows |
|---|---|
| **Source** | The read-only flow editor. See [The flow editor](./editor.md). |
| **Revisions** | The versions of this flow. See below. |
| **Executions** | The runs of this flow only, with the same filters as the [Executions](../executions/index.md) page. |
| **Triggers** | This flow's triggers and their switches. See [Triggers](../triggers/index.md). |
| **Metrics** | The metrics this flow's runs recorded, charted over time. See [Metrics](../metrics.md). |

![The Executions tab of a flow, with its runs only](/img/platform/workflows/flow-executions.png)

## Run a flow

There is no **Run** button on the flow page, and the run form is gone. Legacy workflows are read-only in the UI and in the API, so the start route answers `403` with code `legacy_workflows_read_only` too. Only a trigger starts a run; see [Start an execution](../executions/index.md#start-an-execution).

## Versions and revisions

A version is a snapshot of the saved draft; versions do not change what a trigger uses. The **Revisions** tab lists versions with their **Version** number, **Note**, **Author** and **Created** time. The newest has a **Latest** badge, and a version that equals the current draft has a **Matches draft** badge. Select a version to read its YAML and use **Compare with** (**Nothing**, **Current draft** or another version) to see a side-by-side diff. The selected version and the comparison are kept in the address (`?v=1&compare=draft`).

A flow that has never had a version shows *No versions yet*, with *Legacy workflows are read-only, so none are created.* Creating a version and **Restore to draft** are gone.

![The Revisions tab comparing v1 with the current draft](/img/platform/workflows/flow-revisions.png)

## Disable a flow

A flow whose YAML has `disabled: true` shows the **Disabled** chip, cannot be run or replayed, and its triggers do not fire. Legacy workflows cannot be edited in the UI or through the API, so the flag stays as it is.

## Trash

There is no **Delete** action on a flow's page. Press **Trash** on the **Flows** page to see the trash (the address gets `?view=trash`). It lists each trashed flow with its **Flow** name, **Version** (**Draft** when it never had one) and when it was **Deleted**, newest first. **Restore** and **Delete permanently** stay listed but are disabled with *Legacy workflows are read-only. Build new jobs as pipelines.*

The executions of a permanently deleted flow stay in the **Executions** list, but they can no longer be replayed.

## Limits and known issues

- The `concurrency:`, `checks:`, `sla:` and `quotas:` keys are accepted but not enforced yet, and flow-level `finally:` and `afterExecution:` are accepted but do not run. See the [YAML reference](./yaml-reference.md).

## Further reading

- [Flow YAML reference](./yaml-reference.md)
- [The flow editor](./editor.md)
- [Task catalogue](./task-catalogue.md)
- [Executions](../executions/index.md)
