---
sidebar_position: 8
---

# dbt alerts (preview)

A dbt alert tells you when something in a dbt project is wrong: a model or test fails, data is late, a pipeline fails, or a build takes much longer than usual. It lives in **Alerts & Reports** like any other alert, with a **dbt** tag.

:::warning Preview: runs on sample data
The dbt endpoints answer `501 not_implemented` on the server for now. The screenshot comes from the built-in mock, and the alert is not evaluated against real runs. Nothing here is verified against a real project.
:::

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

## Edit one

Open it from the **Alerts** tab. The **Condition** tab shows what it watches in one line and keeps it as saved; to watch something else, create a new alert. **Schedule** and **Notification** work as for any [alert](./create-an-alert). Slack and webhook destinations can be added there.

## Permissions

`alert:manage` and `dbt:read`. Without either, **Alert me** is not shown.
