---
sidebar_position: 8
---

# dbt alerts

A dbt alert tells you when something in a dbt project is wrong: a model or test fails, data is late, a pipeline fails, or a build takes much longer than usual. It lives in **Alerts & Reports** like any other alert, with a **dbt** tag.

## Create one

Press **Alert me** on a [Catalog](../dbt-studio/catalog.md) node, or on a failing or late row of [Health](../dbt-studio/health.md). The **New dbt alert** dialog opens with the node filled in.

![The New dbt alert dialog](/img/platform/alerts/dbt-alert-dialog.png)

| Setting | What it does | Default |
|---|---|---|
| **When** | **A model or test fails**, **Data is late (freshness error)**, **Data is late (freshness warn)**, **A pipeline fails**, or **Build time is above a limit** (a percentage of the 14-day median, from 10 to 1000). | The kind that fits the row you came from |
| **Watch** | This model, a tag, a pipeline, or the whole project, in the environment you were looking at. | This model |
| **Send to** | One or more email addresses, separated by commas. | The owner of the model when it is an email address, otherwise you |
| **Check every** | 5 minutes, 15 minutes or 1 hour. | 5 minutes |
| **Quiet period** | How long to stay silent after it fires: 1, 4 or 24 hours. | 4 hours |
| **Send one message when everything is fine again** | A single "resolved" message when the open incidents drop to zero. | On |

Press **Create alert**. The confirmation has a **View in Alerts & Reports** button.

The alert counts open incidents of the chosen kind and fires when there is at least one. It is not the pipeline's `notify.on_failure`: that notice only fires when that pipeline's own run fails, while a dbt alert also watches tests, freshness and build time, and can cover a tag or a whole project.

## Find it in the list

A dbt alert is in the **Alerts** tab with a **dbt** tag next to its name. Its **Type** reads **dbt alert** when you open it.

![The Alerts list with a dbt alert](/img/platform/alerts/dbt-alert-list-light.png)

## Edit one

Open it from the **Alerts** tab and go to **Condition**. A line at the top says what it watches in words. Below it you can change:

| Setting | What it does |
|---|---|
| **When** | The kind of incident, as in the dialog above. |
| **Where** | Only the places the kind can watch: model or test fails: project, model, tag or pipeline; data is late: project, model or tag; a pipeline fails: project or pipeline; build time: the whole project. Pick one other than the project and fill in its name. Changing **When** moves an unfit place back to the whole project. |
| **Limit (%)** | Only for **Build time is above a limit**: a whole number from 10 to 1000. |
| **Tell me when it is fixed** | One more message when the last open incident closes. |

The project and environment stay as saved. To watch another project, create a new alert from its Catalog or Health page. A limit outside 10 to 1000, or an empty tag, pipeline or model name, is refused with a message before anything is sent.

![The Condition tab of a dbt alert](/img/platform/alerts/dbt-alert-editor-light.png)

**Schedule** and **Notification** work as for any [alert](./create-an-alert). Slack and webhook destinations can be added there.

## When saving is refused

| You see | Why | What to do |
|---|---|---|
| **Choose what this alert watches before saving.** or **Choose the project and the environment this alert watches.** (beside the condition) | The alert has no condition saved, or no project and environment are picked yet. | Pick a kind in **When**. An alert saved without a condition also shows **Project** and **Environment** pickers: choose both. |
| **The server did not accept this condition. Check what it watches, where, and the limit (10 to 1000 percent), then try again.** (beside the condition) | A limit outside 10 to 1000, a scope the kind cannot use (the scope is at most 500 characters), or a name the project does not know. | Check the scope, the project and environment, and the limit, then save again. The message clears as soon as you edit a field. |
| **This dbt project or environment is not in this workspace any more.** | The project or environment was deleted or belongs to another workspace. | Create the alert again from the Catalog or Health page. |
| **You cannot save a dbt alert here. It needs permission to manage alerts and to read this workspace's dbt projects and their runs. Ask a workspace admin.** | You are missing one of the three permissions. | Ask a workspace admin. |

Saving can also succeed with a **warning**. The alert is saved and each warning shows as a notice. A warning appears only for a model, tag or pipeline, when the server cannot find it in the release pinned to the environment:

- *the environment has no release with a manifest yet, so … cannot be checked*
- *node … is not in the pinned release*, *no node has the tag … in the pinned release*, *pipeline … is not in the pinned release*

The alert starts to fire once that name exists in a release.

## Permissions

Saving a dbt alert needs `alert:manage`, `dbt:read` and `dbt:run:read`. Without `alert:manage` or `dbt:read`, **Alert me** is not shown. Without `dbt:run:read` the button is shown, but saving is refused with the **You cannot save a dbt alert here** sentence above.
