---
sidebar_position: 3
---

# The flow editor

:::note Legacy workflows are read-only
Legacy workflows are read-only in the UI and in the API: you can browse flows, their source, executions, triggers, namespaces, files and KV keys. Only **Kill**, **Unqueue**, trigger on/off switches, pausing, resuming or deleting a running backfill, and the read-only checks (`validate`, `graph`, `eval`, the flow export and source-replace previews, and the latest-execution lookup) remain. Every other write route answers `403` with code `legacy_workflows_read_only`, whatever permission the caller holds. Build new jobs as pipelines.
:::

The flow's **Source** tab shows its YAML in a read-only code editor with documentation and a problem list beside it, and the panels are yours to arrange. The editor carries the banner *Read only. Legacy workflows are no longer edited here; build new jobs as pipelines.*

![The read-only Source editor with the code panel on the left and the Docs panel on the right](/img/platform/workflows/flow-editor.png)

## Panels and tabs

The editor is made of panels, each with its own row of tabs. By default there are two panels:

| Panel | Tabs |
|---|---|
| Left | **Code** |
| Right | **Docs**, **Problems** |

Two more tabs can be reopened from the **+** button at the right end of a panel's tab row (**Reopen a tab**): **Topology** and **Files**.

| Tab | What it shows |
|---|---|
| **Code** | The flow's YAML in a read-only code editor. It cannot be closed. |
| **Docs** | Documentation for the task or trigger under the cursor, or for the flow itself outside any task. |
| **Problems** | Everything wrong with the flow: errors from the server and mismatches with the schema. |
| **Topology** | A graph of the flow's tasks. |
| **Files** | The namespace's files, read-only. See [Namespace files](../namespaces/files.md). |

Use the **⋮** menu of a panel (**Tab actions**) to **Move to panel…**, **Split left** or **Split right**, or **Close** the active tab. You can also drag a tab to another panel. The layout is remembered per flow in your browser.

## Read the YAML

The **Code** tab gives you completion, hover documentation and structure errors. They come from the same JSON schema that the **Docs** tab shows, and the schema is built for your workspace, so it offers only the task types and properties that this deployment can run. For example it offers `io.kestra.plugin.core.flow.Loop` and not `ForEach`, and it offers script and plugin tasks only when the workspace and the deployment can run them.

- Press **Ctrl+Space** for suggestions. Suggestions depend on where you are: top-level keys, task properties, or the `type:` values.
- Hover a key to read its documentation.
- There is no **Save** action and no save shortcut: the source is read-only.

### Docs

The **Docs** tab follows the cursor, 150 ms behind it. Put the cursor on a task and the tab shows that task type's name, a description, its properties (with type, default and whether it is required) and its outputs. If you wrote a type under an alias such as `core.log`, the tab says *Alias: written here as core.log*. Outside any task it shows the flow's own properties.

### Problems

![The Problems tab listing three errors with their lines](/img/platform/workflows/flow-editor-problems.png)

The **Problems** tab lists each finding with its message, its path and its line. Select a finding to move the cursor to its range in the code. The tab title carries the number of errors. Findings come from two places:

- **Server validation** catches things the schema cannot, such as a duplicate task id, an unknown task type, a task the deployment cannot run, or a `secret()` call outside a plugin task.
- **Schema checks** run in the browser and mark values that do not fit the schema, such as a type that is not one of the offered values.

Errors are in red and warnings in grey. Without `workflow:manage` the tab says *Only the schema is checked here*, because server validation needs that permission. There is no **Create version** or **Run** action.

Typical messages:

| Message starts with | Meaning |
|---|---|
| `task '…' has type '…ForEach'` | Kestra 2.0 has no `ForEach` task. Use `Loop`. |
| `… does not recognise as a task type` | The `type:` is misspelled or not supported at all. |
| `task id '…' is declared more than once` | Two tasks in the flow share an id. |
| `this egret deployment has no container runner` | A script task needs `workflow.container_runner`. The flow is fine; this deployment cannot run it. |
| `` `concurrency.behavior` is … but is not yet enforced `` | A warning: `CANCEL` and `FAIL` are accepted and ignored; only `QUEUE` is enforced. See [Flow concurrency](./concurrency.md). |
| `` …: `colour` is not a property of a flow; egret ignores it `` | A warning (`unknown_property`): a key the flow, a task, a retry or a trigger does not have, often a typo such as `mesage:`. The key does nothing. |
| `` …: `warningOnRetry` is accepted, but egret does not act on it `` | A warning (`ignored_property`): a Kestra property egret reads and ignores, such as a retry's `warningOnRetry` or `logLevel` on a task. `Pause` `onResume` is not one of them: it works, and its inputs are checked like flow inputs, with findings at paths such as `tasks.gate.onResume.retries`. |
| `trigger '…' will never fire: …` | A warning (`schedule_not_resolvable`): the scheduler would refuse this schedule (a bad cron, an unknown time zone, an invalid `lateMaximumDelay`). See [Schedule triggers](../triggers/schedule.md). |
| `trigger '…': inputs.… contains template syntax` | A warning (`schedule_input_templated`): a schedule input with `{{ }}`, which every tick would refuse. |

### Topology

The **Topology** tab draws the flow as a graph. Use **Horizontal** or **Vertical** to change the direction, the zoom buttons to scale the graph, **Expand all** and **Collapse all** to open or fold flowable tasks, and **List view** for a text list of the same nodes. Edges are labelled (`then`, `else`, a switch case) and error and finally branches are drawn on their own paths.

![The Topology tab beside the code: the If task big_order with its then and else branches, the Switch beyond it](/img/platform/workflows/flow-editor-topology.png)

A large flow first opens at a readable zoom on its start and first task rather than fitted to the panel; press the fit button (the third zoom control) to see the whole graph, or scroll and drag to move along it.

The same graph, coloured by state, appears on a finished run: see [Execution details](../executions/detail.md).

## Save, version and run

These actions are gone from the legacy UI. See [Flows](./index.md) for what the page shows. There is no **Save**, **Create version**, **Run** or **Delete** action, and no unsaved-changes dialog.

## Limits and known issues

- The **Problems** list can show many schema warnings next to a few real errors when a task type is wrong, because every allowed value is reported. Look at the errors in red first.

## Further reading

- [Flow YAML reference](./yaml-reference.md)
- [Task catalogue](./task-catalogue.md)
- [Expressions](./expressions.md)
