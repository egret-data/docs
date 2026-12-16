---
sidebar_position: 2
---

# Namespace files

:::note Legacy workflows are read-only
Legacy workflows are read-only in the UI and in the API: you can browse flows, their source, executions, triggers, namespaces, files and KV keys. Only **Kill**, **Unqueue**, trigger on/off switches, pausing, resuming or deleting a running backfill, and the read-only checks (`validate`, `graph`, `eval`, the flow export and source-replace previews, and the latest-execution lookup) remain. Every other write route answers `403` with code `legacy_workflows_read_only`, whatever permission the caller holds. Build new jobs as pipelines.
:::

Namespace files are files stored with a namespace: scripts, SQL, small data files. Flows in the namespace read them, so you can keep a script in one place and use it from several flows. This page covers the **Files** tab of a namespace and the same files inside the flow editor. Legacy workflows are read-only, so every write action here is disabled.

![The Files tab with a folder tree on the left and a file open in the editor](/img/platform/workflows/namespace-files.png)

## Open the Files tab

1. Go to **Manage → Workspace settings → Pipelines → Legacy workflows**, then open **Namespaces** and a namespace.
2. Choose **Files** in the side menu.

On a namespace with no files the tab says *No files yet. Files here are scripts and data this namespace's flows read, for example through namespaceFiles on a script task.* It offers **New file** and **Import files**, both disabled with the read-only reason.

## Create and import files (disabled)

| Button | What it does |
|---|---|
| **New file** | Disabled: legacy workflows are read-only. |
| **New folder** | Disabled: legacy workflows are read-only. |
| **Import files** | Disabled: legacy workflows are read-only. |
| **Import a folder** | Disabled: legacy workflows are read-only. |
| **Export as zip** | Downloads every file of the namespace as a zip. Still enabled. |

A line under the buttons says *Legacy workflows are read-only. Build new jobs as pipelines.* The four write buttons are disabled; **Export as zip** still works.

## Browse and view

The left side is a tree of folders and files. **Search files** filters by *Path contains…*. Select a file to open it in a tab on the right; you can have several open. A text file opens in a read-only code editor with its path, its revision number and size (*Revision 1 · 62 bytes*), and **Revisions** and **Download** buttons. There is no **Save** button. An image file shows a preview, and another binary file says *is a binary file, so it cannot be shown here* and offers a download.

Each row has an actions menu (**⋯**):

| Action | What it does |
|---|---|
| **Rename** | Disabled: legacy workflows are read-only. |
| **Move to…** | Disabled: legacy workflows are read-only. |
| **Revisions** | Opens the history of the file (files only). |
| **Download** | Saves the file (files only). Still enabled. |
| **Copy path** | Copies the path, such as `/scripts/greet.py`. Still enabled. |
| **Delete** | Disabled: legacy workflows are read-only. |

Rename, move and delete are disabled with the read-only reason for every viewer. **Revisions**, **Download** and **Copy path** still work.

## Revisions

**Revisions** opens a drawer listing the file's revisions. Select one to read it; restoring it is disabled with the read-only reason. Earlier revisions are kept.

## Use files in a flow

A namespace file has a path such as `/scripts/greet.py`. Flows use it in these ways:

- **Core tasks:** `DownloadFiles` copies namespace files into the execution, and `UploadFiles` copies execution files into the namespace; `DeleteFiles` and `PurgeFiles` remove them. The reference is in the [task catalogue](../flows/task-catalogue.md#4-namespace-files).
- **Script tasks:** `namespaceFiles` on a script task or on `WorkingDirectory` makes files available in the task's directory, and `inputFiles` accepts `nsfile:///` URIs.
- **The flow editor:** the **Files** tab of the editor shows this tree read-only, so you can read a script in a tab beside the flow's YAML; saving is disabled.

```yaml
id: namespace-file-download
namespace: docs.demo
tasks:
  - id: download
    type: io.kestra.plugin.core.namespace.DownloadFiles
    namespace: docs.demo
    files:
      - /data/targets.csv
  - id: show
    type: io.kestra.plugin.core.log.Log
    message: "Downloaded {{ outputs.download.files | keys | first }}"
```

:::note Script tasks were not run
The `DownloadFiles` and `UploadFiles` tasks were run on the Docker demo stack, and the example above prints `Downloaded /data/targets.csv`. Passing a namespace file to a script task needs a container runner, which the demo stack does not have, so that use is described from the source.
:::

## Limits and known issues

- A namespace may hold at most `workflow.storage.max_namespace_files` files (10 000 by default). A listing or search that goes past it fails and names the cap.
- A path may be at most 512 bytes. A single file is limited by `workflow.storage.max_file_bytes` (1 GiB by default).
- Files are always served as binary data; the editor decides from the extension and the bytes whether to show them as text.
- A running flow writes files only to its own namespace.

## Further reading

- [Namespaces](./index.md)
- [KV store](./kv-store.md)
- [The flow editor](../flows/editor.md)
