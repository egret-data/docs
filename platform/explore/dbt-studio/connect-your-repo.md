---
sidebar_position: 4
---

# Connect your repository

The demo stack comes with a sample dbt project. This page shows how to bind your own git repository to a workspace so you can develop, review and run it. It is a short path; each step links to the full page.

:::warning Draft: screenshots pending
Screenshots for this page are pending.
:::

## What you need

- The `dbt:manage` permission in the workspace, and the `dbt` feature switched on (see [Turn on dbt Studio](./index.md#turn-on-dbt-studio)).
- A Trino connection in the workspace that Studio can use (on the demo stack, `trino-demo`).
- A git repository with a dbt project, reachable from the Egret server, and a token for it if it is private. The demo's git host stub is only for the sample project.

## Steps

1. **Store the token** as a workspace secret of the basic-auth kind, with the token as its password.
2. **Create the project.** Open the **Pipelines** app and press **+ Project**. Enter the repository URL, the default branch, the **Subdirectory** if the dbt project is not at the root, the engine and the development catalog, and attach the secret as the **Git credential**. Press **Test connection**, then save. See [Create a project](./index.md#create-a-project).
3. **Connect the git host** so change requests become pull requests: open the project's **Git connection** tab, choose the secret and add the webhook. See [Git connection](./git-connection). Only GitHub is supported.
4. **Add an environment and a job.** Without an environment a project cannot run jobs. See [Environments and jobs](./environments-and-jobs), including the grants its run-as account needs.
5. **Run it.** Open the project in **Develop**, run `dbt build`, then run the job from the **Jobs** tab and check **Runs**. The [first dbt run](../../get-started/first-dbt-run) walks through this on the sample project.

<!-- TODO(screenshot): the + Project form filled in for a private GitHub repo, with the Test connection result. Name: connect-your-repo-form.png -->

## Check it worked

**Test connection** lists the engine's capabilities and fails with a message that names what is wrong (a token without rights, an unreachable host). The **Git connection** tab shows whether the last token check worked and when the host last called the webhook.
