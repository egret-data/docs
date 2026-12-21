---
sidebar_position: 7
---

# Your first dbt run

This tutorial takes you from a fresh demo stack to a green dbt run. You open the sample project `jaffle-shop`, build it in your own schema, then run the job `build-all` and watch it succeed in **Runs**. It takes about 10 minutes.

:::warning Draft: screenshots pending
The steps below follow the demo stack's seed (`jaffle-shop`, environment `dev-demo`, job `build-all`). The screenshots and some button labels are marked as pending until they are checked on a running stack.
:::

You need the [demo stack](./quick-start) running (`just demo-up`). Sign in at [http://egret.localtest.me:8080](http://egret.localtest.me:8080) with **Admin sign-in (break-glass)**: `admin@egret.local` / `Admin12345!`. The local administrator is in the workspace `default` and holds every dbt permission, so every step works as written.

The sample project `jaffle-shop` is served from a git host stub inside the demo network, so nothing leaves your machine. The seed also created the environment `dev-demo` (catalog `memory`, schema `jaffle_shop`) and the job `build-all`, which runs `dbt build`.

## 1. Open the Pipelines app

Press **Pipelines** in the top bar, next to **Explorer**. **Pipelines** is the app for everything dbt: projects, changes, deployments, runs and health. See [Pipelines app](../explore/dbt-studio/pipelines-app).

<!-- TODO(screenshot): top bar with the Pipelines button, then Pipelines Home, on a fresh demo stack. Name: first-dbt-run-home.png -->

## 2. Open the sample project

Under **Build**, press **Develop** and open `jaffle-shop`. Studio starts a private session for you with a clone of the repository; the first start can take a minute.

<!-- TODO(screenshot): Studio with jaffle-shop open: file explorer, editor, console. Name: first-dbt-run-studio.png -->

## 3. Run `dbt build` in your own schema

In the console, run `dbt build`. Every command in Studio runs as you and writes only to your personal schema, so you cannot break anything shared. The **Results** tab shows each model and test as it finishes.

<!-- TODO(screenshot): Results tab after a successful dbt build. Name: first-dbt-run-build.png -->

Models and tests that pass are green. If a model fails, the log under it says why; the [Studio guide](../explore/dbt-studio) lists the common errors.

## 4. Run the job `build-all`

A **job** runs dbt commands in an **environment**, on a schedule or by hand. The seed made one, `build-all`, in `dev-demo`.

1. Go back to the project's page and open the **Jobs** tab.
2. Find `build-all` and press the play icon (tooltip **Run now**).

<!-- TODO(screenshot): Jobs tab with build-all and its Run now play icon. Name: first-dbt-run-jobs.png -->

The run is queued, then running. For the job's fields and schedule, see [Environments and jobs](../explore/dbt-studio/environments-and-jobs).

## 5. See the green run

Press **Runs** in the sidebar. The newest row is your run of `build-all`, with the status **Succeeded** when it finishes (a few minutes on the first run, because the job starts its own dbt process). Open it to read the log of each step.

<!-- TODO(screenshot): Runs list with the build-all run at status Succeeded, then the run page. Name: first-dbt-run-runs.png -->

That is a complete loop: edit and build in Studio, then run the same project as a job in an environment. See [Runs](../explore/dbt-studio/runs) for what a run page shows.

## What next

- [Connect your own repository](../explore/dbt-studio/connect-your-repo) to run your own dbt project.
- [Environments and jobs](../explore/dbt-studio/environments-and-jobs): schedules, notifications and run-as accounts.
- [Health](../explore/dbt-studio/health) and [Backfills](../explore/dbt-studio/backfills): keep a project in good shape.
- [Your first dashboard](./first-dashboard): chart the data the project built.

If something goes wrong, [Run the demo stack](./run-the-demo-stack#troubleshooting) lists the common problems; `just demo-logs egret` shows the server's log.
